#!/usr/bin/env node
// Checks a generated Contractor Skills job site folder (the ./dataripple-jobs folder a skill wrote).
// Developer tool only; no skill runs it. Zero dependencies, zero network calls.
//
// Usage (from the repo root): node scripts/check-job-site.mjs <jobs-folder> [--json] [--full-refresh] [--expect-order=<newest>,<older>,...]
// It re-adds every estimate, the change orders and invoices pages and the overview's contract and
// payment numbers from the data- attributes, greps every page for external references
// and <script src>, checks the labels and footer, and checks that every page lists the same jobs,
// newest first. --full-refresh promotes cached root-card and other-job-sidebar warnings to failures
// after a /job-site refresh. Exit code 1 on any failure.
import { readFileSync, readdirSync, existsSync, lstatSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Collects pass/fail lines for one run. */
export class CheckLog {
  constructor() { this.lines = []; this.failures = 0; }
  check(ok, msg) { this.lines.push(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) this.failures += 1; return ok; }
  warn(msg) { this.lines.push(`WARN  ${msg}`); }
  info(msg) { this.lines.push(`INFO  ${msg}`); }
  print() { for (const l of this.lines) console.log(l); console.log(`\n${this.failures === 0 ? 'OK' : 'FAILED'}: ${this.failures} failure(s).`); }
}

/** Reads the HTML pages of a jobs folder. */
export class JobSiteFolder {
  static PAGES = ['index.html', 'inputs.html', 'scope.html', 'inspection.html', 'estimate.html', 'change-orders.html', 'invoices.html', 'after.html'];
  static JOB_DIR = /^\d{4}-\d{2}-\d{2}-[a-z0-9-]+$/;

  constructor(root) { this.root = resolve(root); }

  jobDirs() {
    return readdirSync(this.root)
      .filter((d) => JobSiteFolder.JOB_DIR.test(d) && lstatSync(join(this.root, d)).isDirectory())
      .sort();
  }

  htmlFiles() {
    const out = [];
    const walk = (abs) => {
      for (const name of readdirSync(abs).sort()) {
        const p = join(abs, name);
        if (lstatSync(p).isDirectory()) walk(p);
        else if (name.endsWith('.html')) out.push(relative(this.root, p).split(sep).join('/'));
      }
    };
    walk(this.root);
    return out;
  }

  read(rel) { return readFileSync(join(this.root, rel), 'utf8'); }
  has(rel) { return existsSync(join(this.root, rel)); }

  mediaImageFiles(job) {
    const media = join(this.root, job, 'media');
    if (!existsSync(media) || !lstatSync(media).isDirectory()) return [];
    return readdirSync(media).filter((name) => lstatSync(join(media, name)).isFile()
      && /\.(?:avif|bmp|gif|heic|heif|jpe?g|png|svg|tiff?|webp)$/i.test(name)).sort();
  }
}

/** No request may leave the computer: only the one footer link may point at the web. */
export class OfflineCheck {
  static FOOTER_URL = 'https://dataripple.com/contractor-skills';
  static FOOTER_HREF = OfflineCheck.FOOTER_URL.replace(/&/g, '&amp;');
  static FOOTER_TEXT = 'Made with Contractor Skills by DataRipple';
  static FOOTER_LINK_TEXT = 'Made with Contractor Skills by DataRipple';
  static URL = /(?:https?:)?\/\/[a-z0-9][a-z0-9.-]*\.[a-z]{2,}[^\s"'<>)]*/gi;
  static ATTR_REMOTE = /\b(?:src|href|action|poster|srcset)\s*=\s*["']?\s*(?:https?:|\/\/|ftp:)/gi;
  static SCRIPT_SRC = /<script\b[^>]*\bsrc\s*=/i;
  static SCRIPT_OR_HANDLER = /<script\b|\son[a-z]+\s*=/i;
  static TRACKING = /\b(?:gtag|dataLayer|sendBeacon|XMLHttpRequest|WebSocket|EventSource|fetch\s*\(|fbq|_paq|hotjar|mixpanel)\b|<(?:iframe|form|object|embed|base)\b|@import|@font-face/i;

  constructor(folder, log) { this.folder = folder; this.log = log; }

  run() {
    const files = [...this.folder.htmlFiles(), ...(this.folder.has('style.css') ? ['style.css'] : [])];
    let urls = 0;
    for (const rel of files) {
      const t = this.folder.read(rel);
      const found = (t.match(OfflineCheck.URL) || []);
      const others = found.filter((u) => u !== OfflineCheck.FOOTER_HREF && u !== OfflineCheck.FOOTER_URL);
      urls += found.length;
      this.log.check(others.length === 0, `${rel}: no external URL except the footer${others.length ? ` (found ${others.join(', ')})` : ''}`);
      const remote = t.match(OfflineCheck.ATTR_REMOTE) || [];
      const remoteNonFooter = remote.length - (rel.endsWith('.html') && t.includes(`href="${OfflineCheck.FOOTER_HREF}"`) ? 1 : 0);
      this.log.check(remoteNonFooter <= 0, `${rel}: no remote src/href besides the footer link`);
      this.log.check(!OfflineCheck.SCRIPT_SRC.test(t), `${rel}: no <script src>`);
      this.log.check(!OfflineCheck.SCRIPT_OR_HANDLER.test(t), `${rel}: no script elements or inline event handlers`);
      const track = t.match(OfflineCheck.TRACKING);
      this.log.check(!track, `${rel}: no tracking, remote loading or forms${track ? ` (found ${track[0]})` : ''}`);
      if (rel.endsWith('.html')) {
        const footer = /<footer class="foot">([\s\S]*?)<\/footer>/.exec(t);
        const inFooter = footer ? footer[1].split(OfflineCheck.FOOTER_HREF).length - 1 : 0;
        const onPage = t.split(OfflineCheck.FOOTER_HREF).length - 1;
        this.log.check(
          inFooter === 1 && onPage === 1 && footer[1].includes(OfflineCheck.FOOTER_TEXT) && footer[1].includes(OfflineCheck.FOOTER_LINK_TEXT),
          `${rel}: footer line present once, linking the estimator, and nowhere else on the page`
        );
        this.log.check(!t.includes('{{'), `${rel}: no unfilled {{placeholders}}`);
        this.log.check(!/\bfree\b/i.test(t.replace(/<[^>]+>/g, ' ')), `${rel}: no "free" wording`);
      }
    }
    this.log.info(`${files.length} files scanned, ${urls} URL occurrences in total (footer only)`);
  }
}

/** Verifies the shared stylesheet keeps the 390px chip navigation and print-safe page shell. */
export class ResponsivePrintCheck {
  constructor(folder, log) { this.folder = folder; this.log = log; }

  run() {
    const rel = 'style.css';
    const css = this.folder.has(rel) ? this.folder.read(rel) : '';
    const mobileStart = css.indexOf('@media (max-width: 860px)');
    const phoneStart = css.indexOf('@media (max-width: 520px)');
    const printStart = css.indexOf('@media print');
    const mobile = mobileStart >= 0 && phoneStart > mobileStart ? css.slice(mobileStart, phoneStart) : '';
    this.log.check(mobileStart >= 0 && phoneStart > mobileStart, `${rel}: responsive tablet and phone breakpoints exist`);
    this.log.check(mobile.includes('.brand') && mobile.includes('.job ul { display: flex') && mobile.includes('.job:not([open])'), `${rel}: narrow navigation keeps the brand row and wraps the open job links into page chips without JavaScript`);
    this.log.check(printStart >= 0 && /@page\s*\{\s*size:\s*Letter/i.test(css), `${rel}: print stylesheet declares Letter paper`);
    const print = css.slice(printStart);
    const hidesSide = /\.side\s*\{\s*display:\s*none\s*!important/i.test(print);
    const hidesFooter = /\.foot\s*\{\s*display:\s*none\s*!important/i.test(print);
    this.log.check(printStart >= 0 && hidesSide && hidesFooter, `${rel}: print hides navigation and the screen-only footer link`);
  }
}

/**
 * The one rounding rule for every amount (plugin/skills/contractor-skills/templates/money-rules.md):
 * to cents, half away from zero, so a credit rounds by its size exactly like a charge (-0.125 -> -0.13).
 */
export class Money {
  static round(n) {
    if (!Number.isFinite(n) || n === 0) return n;
    const negative = n < 0;
    const [coefficient, exponentText = '0'] = Math.abs(n).toPrecision(15).toLowerCase().split('e');
    const exponent = Number(exponentText);
    const [whole, fraction = ''] = coefficient.split('.');
    const digits = BigInt(`${whole}${fraction}`);
    const centPower = exponent - fraction.length + 2;
    let cents;
    if (centPower >= 0) {
      cents = digits * (10n ** BigInt(centPower));
    } else {
      const divisor = 10n ** BigInt(-centPower);
      const quotient = digits / divisor;
      const remainder = digits % divisor;
      cents = quotient + (remainder * 2n >= divisor ? 1n : 0n);
    }
    const amount = Number(`${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`);
    return negative ? -amount : amount;
  }
  static close(a, b) { return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) < 0.005; }

  /** Percent with two decimal places, rounded from integer cents without float toFixed. */
  static percent(part, whole) {
    if (!Number.isFinite(part) || !Number.isFinite(whole) || whole === 0) return NaN;
    const partCents = BigInt(Math.round(Money.round(part) * 100));
    const wholeCents = BigInt(Math.round(Money.round(whole) * 100));
    if (wholeCents === 0n) return NaN;
    const negative = (partCents < 0n) !== (wholeCents < 0n);
    const numerator = (partCents < 0n ? -partCents : partCents) * 10000n;
    const denominator = wholeCents < 0n ? -wholeCents : wholeCents;
    const quotient = numerator / denominator;
    const remainder = numerator % denominator;
    const rounded = quotient + (remainder * 2n >= denominator ? 1n : 0n);
    return Number(negative ? -rounded : rounded) / 100;
  }

  /** Visible money is always a dollar amount with two displayed cents, or an explicit not-given label. */
  static text(markup) {
    return String(markup || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/&minus;/gi, '-').replace(/&amp;/gi, '&').replace(/\s+/g, ' ').trim();
  }

  static visibleAmount(markup) {
    const text = Money.text(markup);
    const match = /(?:-\s*\$\s*|\$\s*-?\s*)\d[\d,]*\.\d{2}/.exec(text);
    if (!match) return null;
    const raw = match[0];
    const negative = /^-/.test(raw.trim()) || /\$\s*-/.test(raw);
    const amount = Number(raw.replace(/[^\d.]/g, ''));
    return Number.isFinite(amount) ? (negative ? -amount : amount) : null;
  }

  static decimal(n) {
    if (!Number.isFinite(n)) return String(n);
    const rounded = Money.round(n);
    const cents = BigInt(Math.round(Math.abs(rounded) * 100));
    return `${rounded < 0 ? '-' : ''}${cents / 100n}.${String(cents % 100n).padStart(2, '0')}`;
  }
}

/** Re-adds one estimate page from its data- attributes. */
export class EstimateMath {
  static money(n) { return Money.round(n); }
  static num(s) { return s === undefined || s === '' ? NaN : Number(String(s).replace(/[$,\s]/g, '')); }

  constructor(rel, html) { this.rel = rel; this.html = html; }

  attr(tag, name) {
    const m = new RegExp(`\\b${name}="([^"]*)"`).exec(tag);
    return m ? m[1] : undefined;
  }

  lines() {
    return [...this.html.matchAll(/<tr\b[^>]*\bdata-line-total="[^"]*"[^>]*>/g)].map((m) => ({
      qty: EstimateMath.num(this.attr(m[0], 'data-qty')),
      unit: EstimateMath.num(this.attr(m[0], 'data-unit-cost')),
      total: EstimateMath.num(this.attr(m[0], 'data-line-total')),
    }));
  }

  toPriceCount() {
    return (this.html.match(/<tr\b[^>]*class="[^"]*\bto-price\b/g) || []).length;
  }

  onlyToPrice() { return this.toPriceCount() > 0 && this.lines().length === 0; }

  hasNumericContractTotal() {
    const attrs = new DataAttrs(this.html);
    const numericAttribute = ['data-total', 'data-total-incl-tax'].some((name) =>
      attrs.rows(name).some((row) => Number.isFinite(DataAttrs.num(row[name]))));
    if (numericAttribute) return true;
    return new HtmlElements(this.html).elements('tr').some((row) => {
      const heading = new HtmlElements(row.innerHtml).elements('th').map((cell) => cell.innerHtml).join(' ');
      return /\b(?:contract\s+(?:total|amount)|total)\b/i.test(Money.text(heading))
        && Money.visibleAmount(row.innerHtml) !== null;
    });
  }

  value(name) {
    const m = new RegExp(`<[^>]*\\b${name}="([^"]*)"[^>]*>`).exec(this.html);
    return m ? { tag: m[0], value: EstimateMath.num(m[1]) } : null;
  }

  run(log) {
    const lines = this.lines();
    const toPrice = this.toPriceCount();
    log.check(this.html.includes('Internal estimate - not a customer quote'), `${this.rel}: "Internal estimate - not a customer quote" label present`);
    if (lines.length === 0) {
      if (toPrice > 0) {
        log.check(!this.hasNumericContractTotal(), `${this.rel}: all-To-price estimate has no numeric contract total`);
      }
      log.info(`${this.rel}: no priced lines (empty state or nothing to price yet); ${toPrice} To price lines`);
      return { rel: this.rel, lines: 0, toPrice, ok: true, total: null, tax: 0, totalInclTax: null };
    }
    let ok = true;
    let sum = 0;
    lines.forEach((l, i) => {
      const expect = EstimateMath.money(l.qty * l.unit);
      const good = Number.isFinite(l.total) && Math.abs(expect - l.total) < 0.005;
      ok = log.check(good, `${this.rel}: line ${i + 1} ${l.qty} x ${l.unit} = ${Money.decimal(expect)} (page says ${l.total})`) && ok;
      sum += Number.isFinite(l.total) ? l.total : 0;
    });
    sum = EstimateMath.money(sum);
    const sub = this.value('data-subtotal');
    const cont = this.value('data-contingency');
    const tot = this.value('data-total');
    ok = log.check(Boolean(sub) && Math.abs(sub.value - sum) < 0.005, `${this.rel}: subtotal re-added = ${Money.decimal(sum)} (page says ${sub ? sub.value : 'missing'})`) && ok;
    let contValue = 0;
    if (cont) {
      const pct = EstimateMath.num(this.attr(cont.tag, 'data-contingency-pct'));
      const expect = EstimateMath.money(sum * pct / 100);
      contValue = cont.value;
      ok = log.check(Math.abs(expect - cont.value) < 0.005, `${this.rel}: contingency ${pct}% of ${Money.decimal(sum)} = ${Money.decimal(expect)} (page says ${cont.value})`) && ok;
    }
    const expectTotal = EstimateMath.money(sum + contValue);
    ok = log.check(Boolean(tot) && Math.abs(tot.value - expectTotal) < 0.005, `${this.rel}: total re-added = ${Money.decimal(expectTotal)} (page says ${tot ? tot.value : 'missing'})`) && ok;
    const taxTag = this.value('data-tax');
    const taxRow = taxTag ? taxTag.tag : '';
    const tax = taxTag ? taxTag.value : 0;
    const taxRate = taxRow ? this.attr(taxRow, 'data-tax-rate') : undefined;
    const taxable = this.value('data-taxable-subtotal');
    const inclusive = this.value('data-total-incl-tax');
    let totalInclTax = expectTotal;
    if (taxTag || inclusive) {
      const expectedTax = taxRate === 'none' ? 0 : EstimateMath.money((taxable ? taxable.value : NaN) * Number(taxRate) / 100);
      ok = log.check(Boolean(taxable) && Number.isFinite(expectedTax) && EstimateMath.money(expectedTax) === EstimateMath.money(tax), `${this.rel}: tax is rounded once for this source document (${taxRate === 'none' ? 'none' : `${taxRate}% of ${taxable ? Money.decimal(taxable.value) : 'missing'}`} = ${Money.decimal(expectedTax)}, page says ${Money.decimal(tax)})`) && ok;
      totalInclTax = EstimateMath.money(expectTotal + tax);
      ok = log.check(Boolean(inclusive) && ContractMoneyCheck.close(inclusive.value, totalInclTax), `${this.rel}: tax-inclusive contract total = ${Money.decimal(totalInclTax)} (page says ${inclusive ? Money.decimal(inclusive.value) : 'missing'})`) && ok;
    }
    return { rel: this.rel, lines: lines.length, toPrice, subtotal: sum, contingency: contValue, total: expectTotal, tax, totalInclTax, ok };
  }
}

/** Every page lists the same jobs in the same order, newest first, and links resolve. */
export class SidebarCheck {
  jobsIn(html) {
    const block = (/<!-- jobs:start -->([\s\S]*?)<!-- jobs:end -->/.exec(html) || [])[1];
    if (block === undefined) return null;
    return [...block.matchAll(/<details\b[^>]*data-job="([^"]+)"/g)].map((m) => m[1]);
  }

  constructor(folder, log, expectOrder = null) { this.folder = folder; this.log = log; this.expectOrder = expectOrder; }

  /** Dates in folder names never go up as you read down the list (newest first). */
  static datesDescending(list) {
    return list.every((job, i) => i === 0 || list[i - 1].slice(0, 10) >= job.slice(0, 10));
  }

  run() {
    const jobs = this.folder.jobDirs();
    const reference = this.folder.has('index.html') ? this.jobsIn(this.folder.read('index.html')) || [] : [];
    const newestFirst = this.expectOrder || reference;
    this.log.check(JSON.stringify([...newestFirst].sort()) === JSON.stringify(jobs), `sidebar lists every job folder exactly once [${newestFirst.join(', ')}]`);
    this.log.check(SidebarCheck.datesDescending(newestFirst), 'sidebar order is newest date first');
    this.log.check(this.folder.has('index.html'), 'jobs folder index.html exists');
    this.log.check(this.folder.has('style.css'), 'shared style.css exists');
    for (const job of jobs) {
      for (const page of JobSiteFolder.PAGES) this.log.check(this.folder.has(`${job}/${page}`), `${job}/${page} exists`);
    }
    const pages = this.folder.htmlFiles().filter((p) => p === 'index.html' || jobs.some((j) => p.startsWith(`${j}/`)));
    const expected = JSON.stringify(newestFirst);
    for (const rel of pages) {
      const html = this.folder.read(rel);
      const listed = this.jobsIn(html);
      this.log.check(listed !== null && JSON.stringify(listed) === expected, `${rel}: sidebar lists ${listed ? listed.length : 0} jobs, newest first ${listed ? `[${listed.join(', ')}]` : '(markers missing)'}`);
      const base = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/') + 1) : '';
      const broken = [...html.matchAll(/\bhref="([^"#:]+\.(?:html|css))"/g)]
        .map((m) => m[1])
        .filter((h) => !this.folder.has(join(base, h)));
      this.log.check(broken.length === 0, `${rel}: local links resolve${broken.length ? ` (missing ${broken.join(', ')})` : ''}`);
      const own = rel.includes('/') ? rel.split('/')[0] : null;
      if (own) {
        const openTag = [...html.matchAll(/<details\b[^>]*>/g)].map((m) => m[0])
          .find((tag) => /\sopen(?=[\s>=])/.test(tag.replace(/"[^"]*"/g, '""')));
        const open = openTag ? (/\bdata-job="([^"]+)"/.exec(openTag) || [])[1] : undefined;
        this.log.check(open === own, `${rel}: its own job is the open one in the sidebar`);
      }
    }
    this.log.info(`jobs found: ${newestFirst.join(', ') || 'none'}`);
  }
}

/** Page-level labels the spec requires. */
export class LabelCheck {
  static DRAWING = /<figure\b[^>]*\bclass="[^"]*\billustration\b[^"]*"[^>]*>([\s\S]*?)<\/figure>/i;

  constructor(folder, log) { this.folder = folder; this.log = log; }

  run() {
    for (const job of this.folder.jobDirs()) {
      const after = this.folder.has(`${job}/after.html`) ? this.folder.read(`${job}/after.html`) : '';
      // The page shell has a sidebar logo SVG; only the illustration template's marked figure is a drawing.
      const drawing = LabelCheck.DRAWING.exec(after);
      if (drawing && /<svg\b/i.test(drawing[1])) this.log.check(after.includes('Illustration, not to scale'), `${job}/after.html: drawing labeled "Illustration, not to scale"`);
      const scope = this.folder.has(`${job}/scope.html`) ? this.folder.read(`${job}/scope.html`) : '';
      this.log.check(/Not in scope/.test(scope), `${job}/scope.html: has a "Not in scope" section`);
      const insp = this.folder.has(`${job}/inspection.html`) ? this.folder.read(`${job}/inspection.html`) : '';
      this.log.check(/Draft report from photos|No site inspection/.test(insp), `${job}/inspection.html: draft label or empty state`);
    }
  }
}

/** Reads plain-number data- attributes from one page. */
export class DataAttrs {
  constructor(html) { this.html = html || ''; }

  static num(s) { return s === undefined || s === '' ? NaN : Number(String(s).replace(/[$,\s]/g, '')); }

  /** Every opening tag that carries attribute `key`, as a map of its data- attributes. */
  rows(key) {
    return [...this.html.matchAll(new RegExp(`<[a-z]+\\b[^>]*\\b${key}="[^"]*"[^>]*>`, 'g'))].map((m) => {
      const out = {};
      for (const a of m[0].matchAll(/\b(data-[a-z-]+)="([^"]*)"/g)) out[a[1]] = a[2];
      return out;
    });
  }

  /** The raw value of one attribute, or null when no tag carries it. */
  rawOne(name) {
    const m = new RegExp(`\\b${name}="([^"]*)"`).exec(this.html);
    return m ? m[1] : null;
  }

  /** The numeric value of one attribute, or null when no tag carries it. */
  one(name) {
    const raw = this.rawOne(name);
    return raw === null ? null : DataAttrs.num(raw);
  }
}

/** Reads balanced <section> elements so an inner section cannot truncate its parent document. */
export class HtmlSections {
  constructor(html) {
    this.html = html || '';
    this.sections = this.read();
  }

  read() {
    const sections = [];
    const stack = [];
    const tokens = /<!--[\s\S]*?-->|<section\b[^>]*>|<\/section\s*>/gi;
    for (const match of this.html.matchAll(tokens)) {
      const token = match[0];
      if (token.startsWith('<!--')) continue;
      if (/^<\/section/i.test(token)) {
        const start = stack.pop();
        if (start === undefined) continue;
        sections.push({
          start: start.index,
          end: match.index + token.length,
          openingTag: start.tag,
          html: this.html.slice(start.index, match.index + token.length),
        });
      } else if (!/\/\s*>$/.test(token)) {
        stack.push({ index: match.index, tag: token });
      }
    }
    return sections.sort((a, b) => a.start - b.start);
  }

  static attribute(tag, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const match = new RegExp(`\\b${escaped}=["']([^"']*)["']`, 'i').exec(tag);
    return match ? match[1] : undefined;
  }

  hasClass(section, name) {
    const classes = HtmlSections.attribute(section.openingTag, 'class') || '';
    return classes.split(/\s+/).includes(name);
  }

  withClass(name) { return this.sections.filter((section) => this.hasClass(section, name)); }

  byId(id) {
    return this.sections.find((section) => HtmlSections.attribute(section.openingTag, 'id') === id) || null;
  }
}

/** Reads balanced instances of one HTML element, including nested instances of that element. */
export class HtmlElements {
  constructor(html) { this.html = html || ''; }

  elements(name) {
    const escaped = String(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const tokens = new RegExp(`<!--[\\s\\S]*?-->|<${escaped}\\b[^>]*>|<\\/${escaped}\\s*>`, 'gi');
    const stack = [];
    const elements = [];
    for (const match of this.html.matchAll(tokens)) {
      const token = match[0];
      if (token.startsWith('<!--')) continue;
      if (/^<\//.test(token)) {
        const opening = stack.pop();
        if (opening === undefined) continue;
        elements.push({
          start: opening.index,
          end: match.index + token.length,
          openingTag: opening.tag,
          innerHtml: this.html.slice(opening.innerStart, match.index),
          html: this.html.slice(opening.index, match.index + token.length),
        });
      } else if (!/\/\s*>$/.test(token)) {
        stack.push({ index: match.index, innerStart: match.index + token.length, tag: token });
      }
    }
    return elements.sort((a, b) => a.start - b.start);
  }
}

/** Checks the approved overview hierarchy, its paid bar, and the seven real lifecycle steps. */
export class OverviewStructureCheck {
  static STEPS = ['inspection', 'estimate', 'change-orders', 'deposit', 'progress', 'final-invoice', 'paid-in-full'];
  static STATES = ['done', 'current', 'next', 'skipped'];
  static STATUS_TEXT = { done: 'Done', current: 'Current', next: 'Next', skipped: 'Skipped' };

  constructor(folder, log, job) { this.folder = folder; this.log = log; this.job = job; }

  page(name) { return this.folder.has(`${this.job}/${name}`) ? this.folder.read(`${this.job}/${name}`) : ''; }

  text(markup) { return String(markup).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim(); }

  pricesAllToPriceLines(text, count) {
    const match = /\bPrice the (\d+) lines? marked To price\b/i.exec(text);
    return match !== null && Number(match[1]) === count;
  }

  lifecycle(html) {
    const items = [...html.matchAll(/<li\b([^>]*)>([\s\S]*?)<\/li>/gi)];
    const rows = items.map((match) => {
      const attrs = {};
      for (const attr of match[1].matchAll(/\b(data-[a-z-]+)="([^"]*)"/g)) attrs[attr[1]] = attr[2];
      const status = /<span\b[^>]*class="[^"]*\bstep-status\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i.exec(match[2]);
      const detail = /<span\b[^>]*class="[^"]*\bstep-detail\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i.exec(match[2]);
      return { step: attrs['data-step'], state: attrs['data-state'], status: status ? this.text(status[1]) : '', detail: detail ? this.text(detail[1]) : '' };
    });
    const ordered = JSON.stringify(rows.map((row) => row.step)) === JSON.stringify(OverviewStructureCheck.STEPS);
    this.log.check(ordered, `${this.job}/index.html: lifecycle has the seven steps in inspection → estimate → change orders → deposit → progress → final invoice → paid-in-full order`);
    this.log.check(rows.every((row) => OverviewStructureCheck.STATES.includes(row.state)), `${this.job}/index.html: every lifecycle step has a real done|current|next|skipped state`);
    this.log.check(rows.every((row) => row.status === OverviewStructureCheck.STATUS_TEXT[row.state]), `${this.job}/index.html: lifecycle state text matches each machine state`);
    const current = rows.filter((row) => row.state === 'current').length;
    this.log.check(current === 1 || (current === 0 && rows.every((row) => ['done', 'skipped'].includes(row.state))), `${this.job}/index.html: lifecycle has one current step, or no applicable work remains`);
    this.log.check(rows.filter((row) => row.state === 'skipped').every((row) => /\bNone\b/i.test(row.detail)), `${this.job}/index.html: skipped lifecycle steps say None instead of inventing a milestone`);
    new LifecycleStateCheck(this.folder, this.log, this.job).run(rows, html);
  }

  run() {
    const rel = `${this.job}/index.html`;
    const html = this.page('index.html');
    const sections = new HtmlSections(html);
    const head = html.indexOf('<header class="overview-head"');
    const balance = sections.byId('balance-due');
    const next = sections.byId('whats-next');
    const lifecycle = sections.byId('job-lifecycle');
    const photos = sections.byId('inspection-photos');
    const ledger = sections.byId('contract-payments');
    const note = html.indexOf('<aside id="calculation-note"');
    const footer = html.indexOf('<footer class="foot"');
    const paidBarOffset = balance ? balance.html.indexOf('class="paid-bar"') : -1;
    const paidBar = paidBarOffset >= 0 ? balance.start + paidBarOffset : -1;
    this.log.check(head >= 0, `${rel}: overview starts with its job header`);
    for (const [name, section] of [['balance hero', balance], ["What's next", next], ['lifecycle strip', lifecycle], ['contract and payments ledger', ledger]]) {
      this.log.check(Boolean(section), `${rel}: ${name} section exists`);
    }
    this.log.check(paidBar >= 0, `${rel}: paid-share bar is inside the balance hero`);
    if (!balance || !next || !lifecycle || !ledger || head < 0) return;

    const mediaImages = this.folder.mediaImageFiles(this.job);
    const inspectionHasPhotos = /<img\b[^>]*\bsrc=["']media\//i.test(this.page('inspection.html'));
    if (mediaImages.length > 0 || inspectionHasPhotos) this.log.check(Boolean(photos), `${rel}: inspection photos appear on the overview when job photos exist`);
    else this.log.check(!photos, `${rel}: omits the inspection-photo section when the job has no photos`);
    if (photos) {
      const cards = new HtmlElements(photos.html).elements('figure').filter((card) => (HtmlSections.attribute(card.openingTag, 'class') || '').split(/\s+/).includes('inspection-photo'));
      this.log.check(cards.length > 0, `${rel}: photo section has a real inspection photo card`);
      this.log.check(/class="finding-flag\s+(?:urgent|soon|monitor)"/.test(photos.html), `${rel}: photo card carries an inspection finding flag`);
      this.log.check(/<figcaption\b/i.test(photos.html), `${rel}: photo card has a caption`);
      if (mediaImages.length > 0) {
        this.log.check(cards.length === mediaImages.length, `${rel}: overview has exactly one photo card per image in media/ (${cards.length} card(s) for ${mediaImages.length} image file(s))`);
        const cardSources = cards.flatMap((card) => [...card.html.matchAll(/<img\b[^>]*\bsrc=["']media\/([^"']+)["']/gi)].map((match) => match[1]));
        const expectedSources = mediaImages.map((name) => name.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
        this.log.check(cardSources.length === mediaImages.length && expectedSources.every((name) => cardSources.includes(name)), `${rel}: each image file in media/ is referenced by its matching overview photo card`);
      }
    }
    const ordered = [head, balance.start, paidBar, next.start, lifecycle.start, ...(photos ? [photos.start] : []), ledger.start, note, footer];
    this.log.check(ordered.every((position) => position >= 0) && ordered.every((position, index) => index === 0 || ordered[index - 1] < position), `${rel}: overview order matches the approved layout: header → balance hero/paid bar and What's next → lifecycle → photos when present → ledger → calculation note → footer`);
    this.log.check(/<div\b[^>]*class="paid-bar\b/.test(balance.html) && /class="bar-paid"/.test(balance.html) && /class="bar-owed"/.test(balance.html), `${rel}: balance hero includes the paid-share bar and remaining segment`);
    const heroMoney = new DataAttrs(balance.html);
    const revisedAmount = heroMoney.one('data-revised-contract');
    const balanceAmount = heroMoney.one('data-balance-due');
    const paidAmount = heroMoney.one('data-paid');
    const knownContract = revisedAmount !== null && balanceAmount !== null;
    const unknownContract = revisedAmount === null && balanceAmount === null && /\bcontract amount is not given yet\b/i.test(balance.html);
    this.log.check(paidAmount !== null && (knownContract || unknownContract), `${rel}: hero shows paid totals and either a numeric known contract/balance or an honest not-given contract state`);
    const nextList = /<ol\b[^>]*>([\s\S]*?)<\/ol>/i.exec(next.html)?.[1] || '';
    const nextCount = (nextList.match(/<li\b/gi) || []).length;
    this.log.check(nextCount >= 1 && nextCount <= 3, `${rel}: What's next has one to three document-grounded actions`);
    const invoiceRows = new DataAttrs(this.page('invoices.html')).rows('data-invoice');
    const estimateHtml = this.page('estimate.html');
    const estimateTotal = new DataAttrs(estimateHtml).one('data-total');
    const estimateMath = new EstimateMath(`${this.job}/estimate.html`, estimateHtml);
    if (invoiceRows.length === 0 && estimateMath.onlyToPrice()) {
      const nextText = this.text(nextList);
      const count = estimateMath.toPriceCount();
      this.log.check(this.pricesAllToPriceLines(nextText, count),
        `${rel}: What's next names pricing all ${count} To price lines`);
      this.log.check(!/\bInvoice the deposit\b/i.test(nextText),
        `${rel}: an all-To-price estimate never asks to invoice the deposit`);
    } else if (invoiceRows.length === 0 && estimateTotal !== null) {
      this.log.check(/\bInvoice the deposit\b/i.test(this.text(nextList)), `${rel}: a fresh estimated/contracted job with no invoices says to invoice the deposit next`);
    }
    const nextItems = new HtmlElements(nextList).elements('li');
    const openInvoices = invoiceRows.filter((invoice) => {
      const status = String(invoice['data-status'] || '').trim().toLowerCase();
      const balance = DataAttrs.num(invoice['data-balance']);
      const invoiceId = String(invoice['data-invoice'] || '').trim();
      return ['draft', 'sent'].includes(status) && Number.isFinite(balance) && balance > 0.005
        && invoiceId.length > 0;
    });
    // What's next is intentionally capped at three items. Require its first open invoice
    // (the highest-priority row in the source list) plus every other open invoice it names.
    const requiredInvoiceIds = new Set(openInvoices.slice(0, 1).map((invoice) => String(invoice['data-invoice']).trim()));
    const itemByInvoice = new Map();
    for (const invoice of openInvoices) {
      const invoiceId = String(invoice['data-invoice']).trim();
      const item = this.invoiceItem(nextItems, invoiceId);
      if (item) {
        itemByInvoice.set(invoiceId, item);
        requiredInvoiceIds.add(invoiceId);
      }
    }
    for (const invoice of openInvoices) {
      const invoiceId = String(invoice['data-invoice']).trim();
      if (!requiredInvoiceIds.has(invoiceId)) continue;
      const item = itemByInvoice.get(invoiceId);
      this.log.check(item !== undefined, `${rel}: What's next priority item references open invoice ${invoiceId}`);
      if (!item) continue;
      const amount = DataAttrs.num(invoice['data-amount']);
      const status = String(invoice['data-status'] || '').trim().toLowerCase();
      const balance = DataAttrs.num(invoice['data-balance']);
      const expectedAmount = status === 'draft' && Number.isFinite(amount) ? amount : balance;
      this.log.check(this.nextInvoiceAmountMatches(item, expectedAmount),
        `${rel}: What's next amount for invoice ${invoiceId} matches its ${status === 'draft' ? 'draft amount' : 'remaining balance'} (${Money.decimal(expectedAmount)})`);
    }
    const balanceDue = heroMoney.one('data-balance-due');
    if (balanceDue !== null && balanceDue < -0.005) {
      const creditItem = nextItems.find((item) => /\bcredit\b|\boverpaid\b/i.test(this.text(item.innerHtml)));
      const creditAmount = creditItem ? Money.visibleAmount(creditItem.innerHtml) : null;
      this.log.check(creditItem !== undefined && creditAmount !== null && ContractMoneyCheck.close(Math.abs(creditAmount), Math.abs(balanceDue)), `${rel}: What's next names the document-grounded credit due and its amount`);
    }
    this.log.check(/<table\b[^>]*class="[^"]*\bcontract-ledger\b/.test(ledger.html), `${rel}: contract and payments uses the ledger table`);
    this.lifecycle(lifecycle.html);
  }

  nextInvoiceAmountMatches(item, expectedAmount) {
    const amountElement = new HtmlElements(item.innerHtml).elements('span')
      .find((span) => (HtmlSections.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('next-amount'));
    if (amountElement) return ContractMoneyCheck.close(Money.visibleAmount(amountElement.innerHtml), expectedAmount);

    const text = Money.text(item.innerHtml);
    const amounts = [...text.matchAll(/(?:-\s*\$\s*|\$\s*-?\s*)\d[\d,]*\.\d{2}/g)].map((match) => {
      const amount = Money.visibleAmount(match[0]);
      const before = text.slice(Math.max(0, match.index - 55), match.index);
      const after = text.slice(match.index + match[0].length, match.index + match[0].length + 45);
      const labelledBefore = /\b(?:draft(?:\s+invoice)?(?:\s+(?:for|amount|total))?|(?:(?:remaining|outstanding)\s+)?balance(?:\s+(?:due|of))?|amount\s+due)\b[^$]{0,45}$/i.test(before);
      const labelledAfter = /^\s*(?:(?:is|as|was|of|for)\s+)?\b(?:the\s+)?(?:draft(?:\s+invoice)?(?:\s+(?:amount|total))?|(?:(?:remaining|outstanding)\s+)?balance(?:\s+due)?|amount\s+due)\b/i.test(after);
      return { amount, labelled: labelledBefore || labelledAfter };
    });
    const labelledAmounts = amounts.filter((entry) => entry.labelled);
    const candidates = labelledAmounts.length > 0 ? labelledAmounts : amounts;
    return candidates.some((entry) => ContractMoneyCheck.close(entry.amount, expectedAmount))
      && labelledAmounts.every((entry) => ContractMoneyCheck.close(entry.amount, expectedAmount));
  }

  invoiceItem(items, invoiceId) {
    const target = `inv-${invoiceId}`.toLowerCase();
    const linked = items.map((item) => {
      const links = new HtmlElements(item.innerHtml).elements('a');
      const targetsInvoice = (link) => {
        const href = HtmlSections.attribute(link.openingTag, 'href') || '';
        const fragment = href.includes('#') ? href.slice(href.lastIndexOf('#') + 1) : '';
        return fragment.toLowerCase() === target;
      };
      return { item, firstLinkTargetsInvoice: Boolean(links[0] && targetsInvoice(links[0])), anyLinkTargetsInvoice: links.some(targetsInvoice) };
    });
    const firstLinkMatch = linked.find((entry) => entry.firstLinkTargetsInvoice);
    if (firstLinkMatch) return firstLinkMatch.item;
    const linkedMatch = linked.find((entry) => entry.anyLinkTargetsInvoice);
    if (linkedMatch) return linkedMatch.item;
    const escaped = invoiceId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wholeToken = new RegExp(`(^|[^A-Za-z0-9])${escaped}(?![A-Za-z0-9])`, 'i');
    return items.find((item) => wholeToken.test(this.text(item.innerHtml)));
  }
}

/** Derives lifecycle completion/current/next states from the generated job documents. */
export class LifecycleStateCheck {
  constructor(folder, log, job) { this.folder = folder; this.log = log; this.job = job; }

  page(name) { return this.folder.has(`${this.job}/${name}`) ? this.folder.read(`${this.job}/${name}`) : ''; }

  paidRows(rows) { return rows.reduce((sum, row) => sum + (Number.isFinite(DataAttrs.num(row['data-paid'])) ? DataAttrs.num(row['data-paid']) : 0), 0); }

  fullyPaid(rows) {
    return rows.length > 0 && rows.every((row) => Number.isFinite(DataAttrs.num(row['data-balance'])) && DataAttrs.num(row['data-balance']) <= 0);
  }

  run(actualRows, overview) {
    const inspection = this.page('inspection.html');
    const estimateHtml = this.page('estimate.html');
    const estimate = new DataAttrs(estimateHtml).one('data-total');
    const estimateMath = new EstimateMath(`${this.job}/estimate.html`, estimateHtml);
    const estimateHasToPrice = estimateMath.toPriceCount() > 0;
    const estimateOnlyToPrice = estimateMath.onlyToPrice();
    const coRows = new DataAttrs(this.page('change-orders.html')).rows('data-co');
    const invoiceRows = new DataAttrs(this.page('invoices.html')).rows('data-invoice');
    const revised = new DataAttrs(this.page('index.html')).one('data-revised-contract');
    const paid = this.paidRows(invoiceRows);
    const hasInspection = /Draft report from photos|<h[1-6]\b[^>]*>\s*(?:Summary|Findings)\s*<\/h[1-6]>/i.test(inspection)
      && !/No site inspection for this job yet/i.test(inspection);
    const hasEstimate = estimate !== null && !estimateOnlyToPrice;
    const deposits = invoiceRows.filter((row) => row['data-type'] === 'deposit');
    const progress = invoiceRows.filter((row) => row['data-type'] === 'progress');
    const finals = invoiceRows.filter((row) => ['full', 'final'].includes(row['data-type']));
    const hasContractBasis = hasEstimate || revised !== null;
    const payableContract = revised !== null && revised > 0 && !estimateHasToPrice;
    const awaitingEstimate = (hasInspection && !hasEstimate) || estimateOnlyToPrice;
    const fullOrFinalIssued = finals.some((row) => ['sent', 'paid'].includes(row['data-status']));
    const expected = {
      inspection: hasInspection ? 'done' : 'skipped',
      estimate: hasEstimate ? 'done' : awaitingEstimate ? 'pending' : 'skipped',
      'change-orders': coRows.length === 0 ? awaitingEstimate ? 'pending' : 'skipped' : coRows.every((row) => row['data-status'] === 'approved') ? 'done' : 'pending',
      deposit: deposits.length > 0 ? this.fullyPaid(deposits) ? 'done' : 'pending' : fullOrFinalIssued ? 'skipped' : hasContractBasis || awaitingEstimate ? 'pending' : 'skipped',
      progress: progress.length > 0 ? this.fullyPaid(progress) ? 'done' : 'pending' : fullOrFinalIssued ? 'skipped' : hasContractBasis || awaitingEstimate ? 'pending' : 'skipped',
      'final-invoice': finals.length > 0 ? this.fullyPaid(finals) ? 'done' : 'pending' : (hasEstimate || revised !== null || awaitingEstimate) ? 'pending' : 'skipped',
      'paid-in-full': payableContract ? paid >= revised - 0.005 ? 'done' : 'pending'
        : hasEstimate || revised !== null || awaitingEstimate ? 'pending' : 'skipped',
    };
    const pending = OverviewStructureCheck.STEPS.filter((step) => expected[step] === 'pending');
    if (pending.length > 0) {
      expected[pending[0]] = 'current';
      for (const step of pending.slice(1)) expected[step] = 'next';
    }
    const actualByStep = new Map(actualRows.map((row) => [row.step, row.state]));
    for (const step of OverviewStructureCheck.STEPS) {
      this.log.check(actualByStep.get(step) === expected[step], `${this.job}/index.html: lifecycle ${step} state follows the job documents (${expected[step]}, page says ${actualByStep.get(step) || 'missing'})`);
    }
    const number = /\b(?:Step\s*)?(\d+)\s+of\s+7\b/i.exec(Money.text(overview));
    const expectedNumber = pending.length > 0 ? OverviewStructureCheck.STEPS.indexOf(pending[0]) + 1 : 7;
    this.log.check(Boolean(number) && Number(number[1]) === expectedNumber, `${this.job}/index.html: lifecycle position is ${expectedNumber} of 7 from the first remaining applicable step`);
  }
}

/** Checks every generated job-status pill against the template's fixed status vocabulary. */
export class JobStatusCheck {
  static VALUES = [
    'Overpaid, credit due', 'Paid in full', 'Final invoice paid', 'Final invoice sent', 'Final invoice drafted', 'In progress',
    'Deposit paid', 'Deposit invoiced', 'Deposit invoice drafted', 'Change order pending',
    'Change order approved', 'Estimated', 'Inspected', 'Job file started',
  ];

  constructor(folder, log, fullRefresh = false) { this.folder = folder; this.log = log; this.fullRefresh = fullRefresh; }

  attribute(tag, name) { return HtmlSections.attribute(tag, name); }

  text(markup) { return String(markup).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim(); }

  expected(job) {
    const overview = this.folder.has(`${job}/index.html`) ? this.folder.read(`${job}/index.html`) : '';
    const invoiceRows = new DataAttrs(this.folder.has(`${job}/invoices.html`) ? this.folder.read(`${job}/invoices.html`) : '').rows('data-invoice');
    const paid = Money.round(invoiceRows.reduce((sum, row) => sum + (Number.isFinite(DataAttrs.num(row['data-paid'])) ? DataAttrs.num(row['data-paid']) : 0), 0));
    const finals = invoiceRows.filter((row) => ['full', 'final'].includes(String(row['data-type'] || '').trim().toLowerCase()));
    const deposits = invoiceRows.filter((row) => row['data-type'] === 'deposit');
    const progress = invoiceRows.filter((row) => row['data-type'] === 'progress');
    const changeOrders = new DataAttrs(this.folder.has(`${job}/change-orders.html`) ? this.folder.read(`${job}/change-orders.html`) : '').rows('data-co');
    const estimateHtml = this.folder.has(`${job}/estimate.html`) ? this.folder.read(`${job}/estimate.html`) : '';
    const estimateData = new DataAttrs(estimateHtml);
    const estimate = estimateData.one('data-total');
    const estimateInclusive = estimateData.one('data-total-incl-tax');
    const overviewAttrs = new DataAttrs(overview);
    const originalFromOverview = overviewAttrs.one('data-original-contract');
    const estimateMath = new EstimateMath(`${job}/estimate.html`, estimateHtml);
    const estimateOnlyToPrice = estimateMath.onlyToPrice();
    const originalFromEstimate = estimateOnlyToPrice ? null : estimateInclusive === null ? estimate : estimateInclusive;
    const original = /\bdata-original-source="signed"/.test(overview) ? originalFromOverview : originalFromEstimate;
    const approved = Money.round(changeOrders.reduce((sum, row) => row['data-status'] === 'approved' && Number.isFinite(DataAttrs.num(row['data-co-total']))
      ? sum + DataAttrs.num(row['data-co-total']) : sum, 0));
    const revised = original === null ? null : Money.round(original + approved);
    const estimateHasToPrice = estimateMath.toPriceCount() > 0;
    const inspection = this.folder.has(`${job}/inspection.html`) ? this.folder.read(`${job}/inspection.html`) : '';
    const fullyPaid = (row) => Number.isFinite(DataAttrs.num(row['data-balance'])) && DataAttrs.num(row['data-balance']) <= 0;
    const finalPaid = finals.length > 0 && finals.every((row) => row['data-status'] === 'paid' && fullyPaid(row));
    if (revised !== null && paid > revised + 0.005) return 'Overpaid, credit due';
    if (revised !== null && revised > 0 && !estimateHasToPrice && Money.close(paid, revised)) return 'Paid in full';
    if (revised === null && finalPaid) return 'Final invoice paid';
    if (finals.some((row) => row['data-status'] === 'sent' && DataAttrs.num(row['data-balance']) > 0)) return 'Final invoice sent';
    if (finals.some((row) => row['data-status'] === 'draft')) return 'Final invoice drafted';
    if (progress.length > 0) return 'In progress';
    if (deposits.length > 0 && deposits.every(fullyPaid)) return 'Deposit paid';
    if (deposits.some((row) => row['data-status'] === 'sent' && DataAttrs.num(row['data-balance']) > 0)) return 'Deposit invoiced';
    if (deposits.some((row) => row['data-status'] === 'draft')) return 'Deposit invoice drafted';
    if (changeOrders.some((row) => row['data-status'] === 'draft')) return 'Change order pending';
    if (changeOrders.some((row) => row['data-status'] === 'approved')) return 'Change order approved';
    if (estimate !== null && !estimateOnlyToPrice) return 'Estimated';
    if (/Draft report from photos|<h[1-6]\b[^>]*>\s*(?:Summary|Findings)\s*<\/h[1-6]>/i.test(inspection)
      && !/No site inspection for this job yet/i.test(inspection)) return 'Inspected';
    return 'Job file started';
  }

  matches(span, expected, rel, label, hard) {
    const tag = span.openingTag;
    const dataStatus = this.attribute(tag, 'data-job-status');
    const rawVisible = this.text(span.innerHtml);
    const visible = (this.attribute(tag, 'class') || '').split(/\s+/).includes('job-meta')
      ? rawVisible.split('·').at(-1).trim() : rawVisible;
    const valid = JobStatusCheck.VALUES.includes(dataStatus) && dataStatus === visible && visible === expected;
    const message = `${rel}: ${label} derives from the job documents as "${expected}" (data says ${dataStatus || 'missing'}, visible says ${visible || 'missing'})`;
    if (hard) this.log.check(valid, message);
    else if (!valid) this.log.warn(message);
  }

  run() {
    const jobs = this.folder.jobDirs();
    const expectedByJob = new Map(jobs.map((job) => [job, this.expected(job)]));
    for (const rel of this.folder.htmlFiles()) {
      const html = this.folder.read(rel);
      const spans = new HtmlElements(html).elements('span');
      const pills = spans.filter((span) => (this.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('status-pill'));
      const sidebar = spans.filter((span) => (this.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('job-meta'));
      const pageJob = jobs.find((job) => rel.startsWith(`${job}/`));
      if (pageJob) {
        for (const pill of pills) this.matches(pill, expectedByJob.get(pageJob), rel, 'page status pill', true);
        this.log.check(pills.length === 1, `${rel}: has one status pill matching its job documents (found ${pills.length})`);
      } else if (rel === 'index.html') {
        for (const job of jobs) {
          const card = new HtmlElements(html).elements('a').find((anchor) => this.attribute(anchor.openingTag, 'data-job') === job);
          const cardPill = card ? new HtmlElements(card.html).elements('span').find((span) => (this.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('status-pill')) : null;
          if (cardPill) this.matches(cardPill, expectedByJob.get(job), rel, `${job} root-card status`, this.fullRefresh);
        }
        this.log.check(pills.length === jobs.length, `${rel}: has one status pill for each job card (found ${pills.length})`);
      }

      const details = new HtmlElements(html).elements('details');
      for (const detail of details) {
        const job = this.attribute(detail.openingTag, 'data-job');
        if (!expectedByJob.has(job)) continue;
        const meta = new HtmlElements(detail.html).elements('span').find((span) => (this.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('job-meta'));
        if (!meta) continue;
        const hard = this.fullRefresh || rel.startsWith(`${job}/`);
        this.matches(meta, expectedByJob.get(job), rel, `${job} sidebar status`, hard);
      }
      if (rel === 'index.html' || pageJob) this.log.check(sidebar.length === jobs.length, `${rel}: every sidebar job has one fixed status entry`);
    }
    return expectedByJob;
  }
}

/** Reconciles the invoices-page Summary, including its explicit zero-invoice state. */
export class InvoiceSummaryCheck {
  constructor(job, html, log) { this.job = job; this.html = html || ''; this.log = log; }

  text(markup) { return String(markup).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim(); }

  notGivenLabel(body, label) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`${escaped}\\b[^.]{0,100}\\bnot given\\b|\\bnot given\\b[^.]{0,100}${escaped}\\b`, 'i').test(body);
  }

  amount(attrs, name, expected, label) {
    const actual = attrs.one(name);
    if (expected === null) {
      this.log.check(actual === null, `${this.job}/invoices.html: Summary keeps ${label} not given rather than inventing ${name}`);
      return;
    }
    this.log.check(actual !== null && ContractMoneyCheck.close(actual, expected), `${this.job}/invoices.html: Summary ${label} matches the job ledger (${Money.decimal(expected)}${actual === null ? ', missing' : `; page says ${Money.decimal(actual)}`})`);
  }

  run({ invoiced, paid, unpaid, revised, balanceDue, noRate, strictTax, estimateRateNotGiven, unknownCoIds }) {
    const rel = `${this.job}/invoices.html`;
    const banner = new HtmlElements(this.html).elements('p').find((element) => (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/).includes('label'));
    const bannerText = banner ? this.text(banner.innerHtml) : '';
    const invoiceRows = new DataAttrs(this.html).rows('data-invoice');
    this.log.check(!/nothing on this page has been sent/i.test(bannerText), `${rel}: review banner does not contradict sent/paid rows`);
    if (invoiceRows.some((row) => String(row['data-status'] || '').trim().toLowerCase() === 'draft')) {
      this.log.check(/\bdraft invoices? (?:are|is) for (?:your )?review\b/i.test(bannerText), `${rel}: draft invoices have the exact review banner`);
    }
    const sections = new HtmlSections(this.html).sections;
    const summary = sections.find((section) => /<h[1-6]\b[^>]*>\s*(?:Summary|Job totals)\s*<\/h[1-6]>/i.test(section.html))
      || sections.find((section) => /data-invoiced-to-date=/.test(section.html));
    this.log.check(Boolean(summary), `${rel}: Summary section exists even when there are no invoices`);
    if (!summary) return;
    const attrs = new DataAttrs(summary.html);
    const body = this.text(summary.html);
    this.amount(attrs, 'data-invoiced-to-date', invoiced, 'Invoiced to date');
    this.amount(attrs, 'data-paid-to-date', paid, 'Paid');
    this.amount(attrs, 'data-unpaid-on-invoices', unpaid, 'Unpaid on these invoices');
    this.amount(attrs, 'data-job-balance-due', balanceDue, 'Total balance due on the job');
    this.log.check(/\bInvoiced to date\b/i.test(body), `${rel}: Summary labels Invoiced to date`);
    this.log.check(/\bPaid\b/i.test(body), `${rel}: Summary labels Paid`);
    this.log.check(/\bUnpaid on these invoices\b/i.test(body), `${rel}: Summary labels unpaid invoice amounts`);
    this.log.check(/\bTotal balance due on the job\b/i.test(body), `${rel}: Summary labels total job balance`);

    const contract = attrs.one('data-contract-total');
    const inclusive = attrs.one('data-contract-total-incl-tax');
    if (noRate) {
      this.log.check(!/\bcontract total including stated tax\b|\bcontract (?:amount|total) is tax-inclusive\b/i.test(body), `${rel}: unknown source tax rates are not described as tax-inclusive`);
      const named = new Set();
      if (estimateRateNotGiven) named.add('estimate');
      for (const id of unknownCoIds) named.add(id.toLowerCase());
      const textNamed = new Set();
      const source = String.raw`(?:estimate|CO-\d+)(?:\s+tax)?`;
      const list = new RegExp(String.raw`(${source}(?:(?:\s*,\s*(?:and\s+)?|\s+and\s+)${source})*)\s+(?:(?:is|are)\s+)?not included yet`, 'gi');
      for (const match of summary.html.matchAll(list)) {
        if (!/\btax\s*$/i.test(match[1])) continue;
        for (const id of match[1].match(/estimate|CO-\d+/gi) || []) textNamed.add(id.toLowerCase());
      }
      for (const id of named) this.log.check(textNamed.has(id), `${rel}: Summary names ${id === 'estimate' ? 'estimate tax' : `${id.toUpperCase()} tax`} as not included yet`);
    }
    if (revised === null) {
      this.log.check(contract === null && inclusive === null, `${rel}: unknown contract total has no invented numeric contract attribute`);
      this.log.check(this.notGivenLabel(body, 'Contract total'), `${rel}: Summary says contract total is not given`);
      this.log.check(this.notGivenLabel(body, 'Total balance due on the job'), `${rel}: Summary says job balance is not given when the contract total is unknown`);
    } else if (noRate) {
      this.amount(attrs, 'data-contract-total', revised, 'pre-tax contract amount');
      this.log.check(inclusive === null, `${rel}: unknown source tax rate is not mislabeled as a tax-inclusive contract total`);
      const contractRows = attrs.rows('data-contract-total');
      const status = contractRows[0]?.['data-contract-tax-status'];
      this.log.check(['estimate-rate-not-given', 'source-rate-not-given'].includes(status), `${rel}: unknown source tax rate is marked honestly (${status || 'missing'})`);
    } else if (strictTax) {
      this.amount(attrs, 'data-contract-total-incl-tax', revised, 'tax-inclusive contract amount');
      this.log.check(contract === null, `${rel}: known tax rates use a tax-inclusive contract attribute`);
    } else {
      const hasContract = contract !== null || inclusive !== null;
      this.log.check(hasContract, `${rel}: Summary records the known contract total`);
      if (contract !== null) this.amount(attrs, 'data-contract-total', revised, 'contract amount');
      if (inclusive !== null) this.amount(attrs, 'data-contract-total-incl-tax', revised, 'tax-inclusive contract amount');
    }
    if (revised !== null) this.log.check(noRate ? /\bContract (?:total|amount)\b/i.test(body) : /\bContract total\b/i.test(body), `${rel}: Summary labels the contract total${noRate ? ' or pre-tax contract amount' : ''}`);
  }
}

/** Verifies the hero's displayed money and paid-bar fractions against reconciled invoices. */
export class OverviewMoneyCheck {
  constructor(job, overview, log) { this.job = job; this.overview = overview || ''; this.log = log; }

  taggedElement(html, name) {
    for (const tag of ['strong', 'b', 'td', 'span']) {
      const found = new HtmlElements(html).elements(tag).find((element) => HtmlSections.attribute(element.openingTag, name) !== undefined);
      if (found) return found;
    }
    return null;
  }

  balanceTitle(html) {
    const title = new HtmlElements(html).elements('p')
      .find((element) => HtmlSections.attribute(element.openingTag, 'id') === 'balance-title');
    return title ? Money.text(title.innerHtml) : '';
  }

  value(attrs, name, expected, label) {
    const actual = attrs.one(name);
    if (expected === null) {
      const element = label === 'balance due' ? new HtmlElements(attrs.html).elements('strong')[0] : null;
      const visibleText = element ? Money.text(element.innerHtml) : '';
      const visiblyUnknown = label !== 'balance due' || (element && /\bnot given\b/i.test(visibleText) && Money.visibleAmount(element.innerHtml) === null);
      this.log.check(actual === null && visiblyUnknown, `${this.job}/index.html: hero ${label} visibly remains Not given without an invented amount`);
      return;
    }
    const element = this.taggedElement(attrs.html, name);
    const visibleRaw = element ? Money.visibleAmount(element.innerHtml) : null;
    const visible = label === 'balance due' && visibleRaw !== null && /\bCredit due\b/i.test(this.balanceTitle(attrs.html))
      ? -Math.abs(visibleRaw) : visibleRaw;
    this.log.check(actual !== null && ContractMoneyCheck.close(actual, expected), `${this.job}/index.html: hero ${label} data attribute matches the recomputed ledger amount`);
    this.log.check(visible !== null && ContractMoneyCheck.close(visible, actual) && ContractMoneyCheck.close(visible, expected), `${this.job}/index.html: hero ${label} visible money matches its data attribute and the recomputed amount`);
  }

  ledger({ original, approvedChangeOrders, revised, invoiced, paid, balanceDue, changeOrderRows }) {
    const sections = new HtmlSections(this.overview);
    const ledger = sections.byId('contract-payments');
    if (!ledger) return;
    const table = new HtmlElements(ledger.html).elements('table').find((element) => (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/).includes('contract-ledger'));
    if (!table) return;
    const expectedByName = {
      'data-original-contract': original,
      'data-approved-change-orders': approvedChangeOrders,
      'data-revised-contract': revised,
      'data-invoiced': invoiced,
      'data-paid': paid,
      'data-balance-due': balanceDue,
    };
    const coById = new Map(changeOrderRows.map((row) => [row['data-co'], DataAttrs.num(row['data-co-total'])]));
    const coStatusById = new Map(changeOrderRows.map((row) => [row['data-co'], String(row['data-status'] || '').trim().toLowerCase()]));
    const ledgerApprovedRefs = new Set();
    const expectedByLabel = [
      [/\bOriginal contract\b/i, original], [/\bApproved change orders\b/i, approvedChangeOrders],
      [/\bRevised contract\b/i, revised], [/\bInvoiced\b/i, invoiced], [/\bPaid\b/i, paid], [/\bBalance due\b/i, balanceDue],
    ];
    for (const row of new HtmlElements(table.html).elements('tr')) {
      const rowAttrs = {};
      for (const match of row.openingTag.matchAll(/\b(data-[a-z-]+)="([^"]*)"/g)) rowAttrs[match[1]] = match[2];
      const rowClass = (HtmlSections.attribute(row.openingTag, 'class') || '').split(/\s+/);
      const draftStatus = Object.entries(rowAttrs).some(([name, value]) => /(?:^|-)status$/i.test(name)
        && /\b(?:draft|proposed)\b/i.test(value));
      const coRef = rowAttrs['data-co-ref'];
      if (rowClass.includes('proposed') || draftStatus) {
        // A Proposed row is only allowed for a change order that really is still a draft; check its amount too.
        const coStatus = coRef ? coStatusById.get(coRef) : undefined;
        this.log.check(coStatus !== undefined && coStatus !== 'approved',
          `${this.job}/index.html: ledger Proposed row ${coRef || '(no data-co-ref)'} refers to a change order that is still a draft`);
        const proposedVisible = Money.visibleAmount(new HtmlElements(row.html).elements('td').map((cell) => cell.innerHtml).join(' '));
        const proposedTotal = coRef ? coById.get(coRef) : undefined;
        this.log.check(proposedVisible !== null,
          `${this.job}/index.html: ledger Proposed ${coRef || '(no data-co-ref)'} row shows its signed amount`);
        if (proposedVisible !== null && Number.isFinite(proposedTotal)) {
          this.log.check(ContractMoneyCheck.close(proposedVisible, proposedTotal),
            `${this.job}/index.html: ledger Proposed ${coRef} amount matches its change order total`);
        }
        continue;
      }
      // An approved CO only counts as present when its row shows a real amount (a placeholder row does not).
      if (coRef && new HtmlElements(row.html).elements('td').some((cell) => Money.visibleAmount(cell.innerHtml) !== null)) ledgerApprovedRefs.add(coRef);
      const coExpected = coRef ? coById.get(coRef) : undefined;
      const rowText = Money.text(new HtmlElements(row.html).elements('th').map((cell) => cell.innerHtml).join(' '));
      const labelExpected = expectedByLabel.find(([pattern]) => pattern.test(rowText))?.[1];
      const cells = new HtmlElements(row.html).elements('td');
      for (const cell of cells) {
        const visible = Money.visibleAmount(cell.innerHtml);
        const visibleText = Money.text(cell.innerHtml);
        if (visible === null && !/\bnot given\b/i.test(visibleText)) continue;
        const ownAttrs = {};
        for (const match of cell.openingTag.matchAll(/\b(data-[a-z-]+)="([^"]*)"/g)) ownAttrs[match[1]] = match[2];
        const attrName = Object.keys(ownAttrs).find((name) => Object.hasOwn(expectedByName, name))
          || ['data-co-effect', 'data-co-total', 'data-co-approved-effect'].find((name) => Object.hasOwn(ownAttrs, name))
          || Object.keys(rowAttrs).find((name) => ['data-co-effect', 'data-co-total', 'data-co-approved-effect'].includes(name));
        const expected = attrName && Object.hasOwn(expectedByName, attrName) ? expectedByName[attrName] : coExpected !== undefined ? coExpected : labelExpected;
        const rawAttr = attrName ? (ownAttrs[attrName] ?? rowAttrs[attrName]) : undefined;
        const attributeAmount = rawAttr === undefined ? null : DataAttrs.num(rawAttr);
        const label = attrName || coRef || 'contract ledger total';
        if (expected === null) {
          this.log.check(attributeAmount === null && /\bnot given\b/i.test(visibleText) && visible === null, `${this.job}/index.html: ledger ${label} visibly says Not given without inventing an amount`);
        } else {
          this.log.check(Number.isFinite(expected) && Number.isFinite(attributeAmount) && ContractMoneyCheck.close(attributeAmount, expected), `${this.job}/index.html: ledger ${label} data attribute matches the recomputed amount`);
          const isBalanceRow = attrName === 'data-balance-due' || rowClass.includes('ledger-balance') || /\bbalance due\b/i.test(rowText);
          const creditDue = isBalanceRow && (attributeAmount < -0.005 || /\bcredit due\b/i.test(`${rowText} ${visibleText}`));
          const signedVisible = visible === null ? null : creditDue ? -Math.abs(visible) : visible;
          this.log.check(signedVisible !== null && ContractMoneyCheck.close(signedVisible, attributeAmount) && ContractMoneyCheck.close(signedVisible, expected), `${this.job}/index.html: ledger ${label} visible money matches its data attribute and recomputed amount`);
        }
      }
    }
    for (const [id, status] of coStatusById) {
      if (status === 'approved') this.log.check(ledgerApprovedRefs.has(id), `${this.job}/index.html: ledger has a counted row for approved ${id}`);
    }
  }

  moneyFlags(html) {
    return ['p', 'div', 'span', 'li'].flatMap((tag) => new HtmlElements(html).elements(tag)).filter((element) => {
      const classes = (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/);
      return classes.includes('money-flag') || (classes.includes('note') && /^\s*<b>\s*Flag:\s*<\/b>/i.test(element.innerHtml));
    }).sort((a, b) => a.start - b.start).map((element) => Money.text(element.innerHtml));
  }

  clauses(text) {
    // Keep grouped currency commas and the "..., which is ..." continuation; split other clauses.
    return String(text).split(/,(?!\s*which\b)(?!\d{3}(?:\D|$))|;|[!?]|\.(?!\d)|\b(?:but|and)\b/i);
  }

  hasAffirmativeMatch(text, pattern) {
    const globalPattern = new RegExp(pattern.source, `${pattern.flags.replace(/g/g, '')}g`);
    for (const clause of this.clauses(text)) {
      for (const match of clause.matchAll(globalPattern)) {
        const before = clause.slice(Math.max(0, match.index - 36), match.index);
        const after = clause.slice(match.index + match[0].length, match.index + match[0].length + 36);
        const negatedBefore = /\b(?:no|not|none|without)(?:\s+\w+){0,2}\s*$/i.test(before);
        const negatedAfter = /^\s*[:,\-]?\s*(?:(?:is|are|was|were|has|have|had|does|do|did|currently|actually|still|due|owed|to|for|as|available|applied|recorded)\b\s*[:,\-]?\s*){0,3}\b(?:no|not|none|without)\b/i.test(after);
        if (!negatedBefore && !negatedAfter) return true;
      }
    }
    return false;
  }

  hasCreditFlag(flags) { return flags.some((flag) => this.hasAffirmativeMatch(flag, /\b(?:credit|overpaid)\b/i)); }

  isOverInvoiceFlag(flag) {
    const invoiceWord = String.raw`(?:invoic(?:e|es|ed|ing)|bill(?:s|ed|ing))`;
    const overageWord = String.raw`(?:above|over|exceed(?:s|ed|ing)?)`;
    const between = String.raw`(?:[^!?;:]|\.(?=\d))*?`;
    const contractTail = String.raw`(?:\s+(?:the\s+)?revised\s+contract)?`;
    const invoiceOverage = new RegExp(String.raw`\b${invoiceWord}\b${between}\b${overageWord}\b${contractTail}|\b${overageWord}\b${between}\b${invoiceWord}\b`, 'i');
    return this.clauses(flag).some((clause) => /\brevised contract\b/i.test(clause)
      && this.hasAffirmativeMatch(clause, invoiceOverage));
  }

  hasSeparateInvoiceAndCreditFlags(flags) {
    const overInvoiceFlagIndex = flags.findIndex((flag) => this.isOverInvoiceFlag(flag));
    return overInvoiceFlagIndex >= 0
      && flags.some((flag, index) => index !== overInvoiceFlagIndex && this.hasCreditFlag([flag]));
  }

  run({ original, approvedChangeOrders, revised, invoiced, paid, balanceDue, changeOrderRows = [] }) {
    const hero = new HtmlSections(this.overview).byId('balance-due');
    this.log.check(Boolean(hero), `${this.job}/index.html: hero money block exists`);
    if (!hero) return;
    const attrs = new DataAttrs(hero.html);
    const flags = this.moneyFlags(hero.html);
    this.value(attrs, 'data-revised-contract', revised, 'revised contract');
    this.value(attrs, 'data-balance-due', balanceDue, 'balance due');
    this.value(attrs, 'data-paid', paid, 'paid amount');
    const body = hero.html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ');
    const expectedBalanceLabel = balanceDue !== null && balanceDue < -0.005 ? 'Credit due' : 'Balance due';
    this.log.check(new RegExp(`\\b${expectedBalanceLabel}\\b`, 'i').test(this.balanceTitle(hero.html)),
      `${this.job}/index.html: hero's own balance title says ${expectedBalanceLabel}`);
    const denominator = new HtmlElements(hero.html).elements('span').find((span) => /\bof\b[\s\S]*\brevised contract\b/i.test(Money.text(span.innerHtml))
      || /\bcontract amount is not given yet\b/i.test(Money.text(span.innerHtml)));
    if (revised === null) {
      this.log.check(Boolean(denominator) && /\bcontract amount is not given yet\b/i.test(Money.text(denominator.innerHtml))
        && !/\bof\s+contract amount is not given yet\s+revised contract\b/i.test(Money.text(denominator.innerHtml))
        && Money.visibleAmount(denominator.innerHtml) === null, `${this.job}/index.html: unknown contract has natural not-given denominator wording and no numeric denominator`);
    } else {
      const visibleDenominator = denominator ? Money.visibleAmount(denominator.innerHtml) : null;
      this.log.check(Boolean(denominator) && /\bof\b[\s\S]*\brevised contract\b/i.test(Money.text(denominator.innerHtml))
        && visibleDenominator !== null && ContractMoneyCheck.close(visibleDenominator, revised), `${this.job}/index.html: visible "of revised contract" line matches the recomputed contract amount`);
    }
    if (balanceDue !== null && balanceDue < -0.005) {
      this.log.check(this.hasCreditFlag(flags), `${this.job}/index.html: overpayment has a visible credit flag`);
    }
    if (revised !== null && invoiced > revised + 0.005) {
      const credit = balanceDue !== null && balanceDue < -0.005;
      this.log.check(credit ? this.hasSeparateInvoiceAndCreditFlags(flags) : flags.some((flag) => this.isOverInvoiceFlag(flag)),
        `${this.job}/index.html: invoiced amount above contract has a separate visible flag`);
    }
    this.log.check(revised === null ? /\bcontract amount is not given yet\b/i.test(body) : /\bof\b.{0,100}\brevised contract\b/i.test(body), `${this.job}/index.html: hero states the revised contract amount or honestly says it is not given`);
    const percent = attrs.one('data-paid-percent');
    const visual = attrs.one('data-visual-percent');
    const actualPercent = revised === null || Math.abs(revised) < 0.005 ? 0 : Money.percent(paid, revised);
    const visualPercent = Math.min(100, Math.max(0, actualPercent));
    const paidBar = new HtmlElements(hero.html).elements('div').find((element) =>
      (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/).includes('paid-bar'));
    const ariaLabel = paidBar ? HtmlSections.attribute(paidBar.openingTag, 'aria-label') || '' : '';
    const ariaPercent = /(\d+\.\d{2})\s*percent\b/i.exec(ariaLabel);
    this.log.check(ariaPercent !== null && ContractMoneyCheck.close(Number(ariaPercent?.[1]), actualPercent),
      `${this.job}/index.html: paid-bar aria-label percent matches the reconciled invoice ledger (${actualPercent}%, page says ${ariaPercent?.[1] || 'missing'})`);
    const legend = new HtmlElements(hero.html).elements('p').find((element) => (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/).includes('balance-legend'));
    const legendText = legend ? Money.text(legend.innerHtml) : '';
    const legendPercentMatch = /(-?\d+\.\d{2})\s*%/.exec(legendText);
    const visiblePercent = legendPercentMatch ? Number(legendPercentMatch[1]) : NaN;
    const paidLegend = legend ? this.taggedElement(legend.html, 'data-paid') : null;
    const visiblePaid = paidLegend ? Money.visibleAmount(paidLegend.innerHtml) : null;
    this.log.check(ContractMoneyCheck.close(percent, actualPercent), `${this.job}/index.html: paid-share legend percent data attribute is the integer-rounded paid/revised fraction (${actualPercent}%, page says ${percent === null ? 'missing' : `${percent}%`})`);
    this.log.check(Number.isFinite(visiblePercent) && ContractMoneyCheck.close(visiblePercent, actualPercent), `${this.job}/index.html: visible paid-bar legend percent matches the recomputed paid/revised fraction (${actualPercent}%)`);
    this.log.check(visiblePaid !== null && ContractMoneyCheck.close(visiblePaid, paid), `${this.job}/index.html: visible paid amount in the legend matches the recomputed payments`);
    this.log.check(ContractMoneyCheck.close(visual, visualPercent), `${this.job}/index.html: paid-bar visual fraction is clamped without changing its money values (${visualPercent}%, page says ${Number.isFinite(visual) ? `${visual}%` : 'missing'})`);
    const paidWidth = /<span\b[^>]*class="[^"]*\bbar-paid\b[^"]*"[^>]*style="width:([\d.]+)%"/i.exec(hero.html);
    const owedWidth = /<span\b[^>]*class="[^"]*\bbar-owed\b[^"]*"[^>]*style="width:([\d.]+)%"/i.exec(hero.html);
    this.log.check(Boolean(paidWidth) && ContractMoneyCheck.close(Number(paidWidth?.[1]), visualPercent), `${this.job}/index.html: paid-bar fill width matches the clamped fraction`);
    this.log.check(Boolean(owedWidth) && ContractMoneyCheck.close(Number(owedWidth?.[1]), 100 - visualPercent), `${this.job}/index.html: unpaid bar width is the remainder of the clamped fraction`);
    const dueLegend = legendText;
    if (revised === null) {
      const due = legend ? new HtmlElements(legend.html).elements('span').find((element) => (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/).includes('legend-due')) : null;
      const dueAmount = due ? new HtmlElements(due.html).elements('b')[0] : null;
      const dueText = dueAmount ? Money.text(dueAmount.innerHtml) : '';
      this.log.check(/\bBalance not given\b/i.test(dueLegend) && dueAmount !== undefined && dueAmount !== null && /\bnot given\b/i.test(dueText) && Money.visibleAmount(dueAmount.innerHtml) === null, `${this.job}/index.html: unknown contract legend does not invent a numeric balance`);
    } else {
      const due = legend ? new HtmlElements(legend.html).elements('span').find((element) => (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/).includes('legend-due')) : null;
      const dueAmount = due ? new HtmlElements(due.html).elements('b')[0] : null;
      const dueLabel = /\b(Credit|Still owed)\b/i.exec(due ? Money.text(due.innerHtml) : '')?.[1]?.toLowerCase();
      const labelMatches = balanceDue < 0 ? dueLabel === 'credit' : balanceDue > 0 ? dueLabel === 'still owed'
        : dueLabel === 'credit' || dueLabel === 'still owed';
      const visibleDue = dueAmount ? Money.visibleAmount(dueAmount.innerHtml) : null;
      const expectedDue = Math.abs(balanceDue);
      this.log.check(labelMatches, `${this.job}/index.html: balance legend uses ${balanceDue < 0 ? 'Credit' : balanceDue > 0 ? 'Still owed' : 'a zero-balance label'} for the signed balance`);
      this.log.check(visibleDue !== null && ContractMoneyCheck.close(visibleDue, expectedDue), `${this.job}/index.html: visible balance legend amount equals the absolute recomputed balance (${Money.decimal(expectedDue)})`);
    }
    this.ledger({ original, approvedChangeOrders, revised, invoiced, paid, balanceDue, changeOrderRows });
  }
}

/**
 * The pages other skills add (change-orders.html, invoices.html) and the overview's contract and
 * payment numbers: Original contract, Approved change orders, Revised contract, Invoiced, Paid,
 * Balance due. Everything is re-added from the pages, the same way job-site.md tells the skills to.
 */
export class ContractMoneyCheck {
  static money(n) { return Money.round(n); }
  static close(a, b) { return Money.close(a, b); }

  /**
   * Labeled total attributes that may carry each overview amount in a document. Only these count:
   * a pre-tax subtotal row or any other $ text never satisfies the "appears in a document" check.
   */
  static LABELED = {
    'Original contract': [['estimate.html', 'data-total-incl-tax'], ['change-orders.html', 'data-co-original-contract']],
    'Approved change orders': [['change-orders.html', 'data-co-approved-total']],
    'Revised contract': [['change-orders.html', 'data-co-revised-contract'], ['invoices.html', 'data-contract-total-incl-tax']],
    'Invoiced to date': [['invoices.html', 'data-invoiced-to-date']],
    'Paid': [['invoices.html', 'data-paid-to-date']],
    'Balance due': [['invoices.html', 'data-job-balance-due']],
  };

  constructor(folder, log, job) { this.folder = folder; this.log = log; this.job = job; }

  page(name) { return this.folder.has(`${this.job}/${name}`) ? this.folder.read(`${this.job}/${name}`) : ''; }

  hasTaxMarker() {
    return /data-tax-rounding="per-source-document-once"/.test(this.page('index.html'));
  }

  /** Any source document carries tax data: estimate tax or a rate other than none, any CO rate other than none, or invoice tax billed. */
  hasTaxData() {
    const estimate = this.page('estimate.html');
    const estimateRates = [...estimate.matchAll(/\bdata-tax-rate="([^"]*)"/g)].map((m) => m[1].trim().toLowerCase());
    const estimateTax = [...estimate.matchAll(/\bdata-tax="([^"]*)"/g)].map((m) => DataAttrs.num(m[1]));
    const coRates = [...this.page('change-orders.html').matchAll(/\bdata-co-tax-rate="([^"]*)"/g)]
      .some((m) => {
        const rate = m[1].trim().toLowerCase();
        return rate !== '' && rate !== 'none' && rate !== 'not-given';
      });
    const billed = new DataAttrs(this.page('invoices.html')).rows('data-invoice').map((r) => DataAttrs.num(r['data-tax-billed']));
    return estimateRates.some((r) => r !== '' && r !== 'none' && r !== 'not-given') || estimateTax.some((t) => Number.isFinite(t) && t !== 0)
      || coRates || billed.some((t) => Number.isFinite(t) && t > 0);
  }

  /** Strict tax mode: on whenever the overview is marked, any source document has tax data, or the estimate's rate was not given. Computed once per job. */
  taxPolicy() {
    if (this.strict === undefined) this.strict = this.hasTaxMarker() || this.hasTaxData() || this.rateNotGiven();
    return this.strict;
  }

  /** Every value of the labeled total attributes for one overview label. */
  labeledAmounts(label) {
    const out = [];
    for (const [page, attr] of ContractMoneyCheck.LABELED[label] || []) {
      // No rate given: an invoice "including stated tax" total is never a valid source for the contract.
      if (attr === 'data-contract-total-incl-tax' && this.rateNotGiven()) continue;
      for (const m of this.page(page).matchAll(new RegExp(`\\b${attr}="([^"]*)"`, 'g'))) out.push(DataAttrs.num(m[1]));
    }
    // No rate given: the estimate records no tax-inclusive total, so its pre-tax total is the labeled original contract.
    if (label === 'Original contract' && this.estimateRateNotGiven()) {
      const total = new DataAttrs(this.page('estimate.html')).one('data-total');
      if (total !== null) out.push(total);
    }
    // No rate given: the invoices Summary carries the pre-tax contract amount, never a tax-inclusive one.
    if (label === 'Revised contract' && this.rateNotGiven()) {
      const total = new DataAttrs(this.page('invoices.html')).one('data-contract-total');
      if (total !== null) out.push(total);
    }
    return out;
  }

  rateNotGiven() {
    return this.estimateRateNotGiven() || this.changeOrderRateNotGiven();
  }

  estimateRateNotGiven() {
    return /\bdata-tax-rate="not-given"/.test(this.page('estimate.html'));
  }

  changeOrderRateNotGiven() {
    return this.changeOrderIdsWithUnknownTax().length > 0;
  }

  changeOrderIdsWithUnknownTax() {
    return new DataAttrs(this.page('change-orders.html')).rows('data-co')
      .filter((row) => row['data-status'] === 'approved' && String(row['data-co-tax-rate'] || '').trim().toLowerCase() === 'not-given')
      .map((row) => row['data-co']);
  }

  changeOrderIdPattern(id) {
    const escapedId = String(id).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escapedId}\\b`, 'i');
  }

  documentReferencesChangeOrder(doc, id) {
    return new DataAttrs(doc).rows('data-co-ref').some((row) => row['data-co-ref'] === id)
      || this.changeOrderIdPattern(id).test(doc);
  }

  // Sources named in "X tax is not included yet", including lists such as "Estimate tax and CO-1 tax are not included yet"
  // and the template's label form "estimate and CO-1 tax not included yet".
  sourcesNamedTaxNotIncluded(text) {
    const source = String.raw`(?:estimate|CO-\d+)(?:\s+tax)?`;
    const list = new RegExp(String.raw`(${source}(?:(?:\s*,\s*(?:and\s+)?|\s+and\s+)${source})*)\s+(?:(?:is|are)\s+)?not included yet`, 'gi');
    const named = new Set();
    for (const m of text.matchAll(list)) {
      if (!/\btax\s*$/i.test(m[1])) continue;
      for (const id of m[1].match(/estimate|CO-\d+/gi)) named.add(id.toLowerCase());
    }
    return named;
  }

  documentHasTaxInclusiveTotal(doc) {
    // The original estimate's stated-tax total can remain tax-inclusive while a later CO is unknown.
    const withoutOriginalContractLabel = doc.replace(/\bOriginal contract(?:\s*\([^)]*\))?\s*including stated tax\b/gi, '');
    // Catches "including stated tax", the invoice template's "including each source document's stated tax", and "including (sales) tax".
    // Negated wording ("not including tax") describes a pre-tax total, so it never counts.
    return /(?<!\bnot\s+)\bincluding\b[^<]{0,60}?\bstated tax\b|(?<!\bnot\s+)\bincluding (?:sales )?tax\b/i.test(withoutOriginalContractLabel);
  }

  /** A no-rate hint is not a claim that tax was explicitly waived. */
  explicitlyStatesNoTax(text) {
    return /\bno tax applies\b|\bno tax (?:is )?(?:charged|applied)\b|\bTax:\s*none\b/i.test(text);
  }

  /** True only when this invoice's own totals tax row says "Tax: none" (free text elsewhere does not count). */
  ownTaxRowStatesNoTax(doc) {
    // The totals tax row is the row carrying data-tax; its label cell may wrap the text in inline markup.
    return new HtmlElements(String(doc)).elements('tr')
      .filter((row) => /\bdata-tax(?:-rate)?="/.test(row.html))
      // A row that also says the rate is not given contradicts "Tax: none", so it is not proof tax was waived.
      .filter((row) => !/\bdata-tax-rate="\s*(?:not[- ]given|unknown)?\s*"/i.test(row.html))
      .some((row) => new HtmlElements(row.html).elements('th').concat(new HtmlElements(row.html).elements('td'))
        .some((cell) => /^Tax:\s*none\b/i.test(this.text(cell.innerHtml))));
  }

  /** The invoice document minus its Flags list: a flag saying a CO is NOT on this invoice does not carry it. */
  withoutFlags(doc) {
    const list = this.flagsList(doc);
    return list ? String(doc).slice(0, list.start) + String(doc).slice(list.end) : String(doc);
  }

  /** The balanced <ul> right after the Flags heading (nested lists stay inside it), with absolute offsets. */
  flagsList(doc) {
    const html = String(doc);
    const heading = /<h3\b[^>]*>\s*Flags\s*<\/h3>\s*/i.exec(html);
    if (!heading) return null;
    const offset = heading.index + heading[0].length;
    const list = new HtmlElements(html.slice(offset)).elements('ul').find((element) => element.start === 0);
    return list ? { ...list, start: offset, end: offset + list.end } : null;
  }

  text(markup) { return String(markup).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim(); }

  validateNotGivenTaxFlags(documents) {
    const sources = this.estimateRateNotGiven() ? ['estimate', ...this.changeOrderIdsWithUnknownTax()] : this.changeOrderIdsWithUnknownTax();
    for (const doc of documents) {
      const flags = this.flagsList(doc)?.innerHtml || '';
      // Balanced items: a parent warning keeps its nested source list in the same item.
      const flagItems = new HtmlElements(flags).elements('li').map((item) => this.text(item.innerHtml));
      const notIncluded = (t) => /\btax\b[\s\S]{0,100}\bnot included\b|\bnot included\b[\s\S]{0,100}\btax\b/i.test(t);
      // A CO's unknown tax only needs a flag on invoices that bill or list that CO (outside the Flags list itself);
      // an earlier invoice made before the CO existed cannot carry it.
      const body = this.withoutFlags(doc);
      for (const source of sources) {
        if (source !== 'estimate' && !this.documentReferencesChangeOrder(body, source)) continue;
        // The contractor explicitly said "no tax" for this invoice: that is an honest answer, not a missing rate.
        if (source === 'estimate' && this.ownTaxRowStatesNoTax(body)) continue;
        // The source and the "not included" wording must sit in the same Flags item.
        const names = (t) => (source === 'estimate' ? /\bestimate\b/i.test(t) : this.changeOrderIdPattern(source).test(t));
        this.log.check(flagItems.some((t) => notIncluded(t) && names(t)), `${this.job}/invoices.html: Flags warn that ${source} tax is not included yet`);
      }
    }
  }

  validateNotGivenChangeOrderInvoiceCarry() {
    const html = this.page('invoices.html');
    const documents = new HtmlSections(html).withClass('doc').map((section) => section.html);
    const hasFullOrFinalInvoice = new DataAttrs(html).rows('data-invoice')
      .some((row) => ['full', 'final'].includes(String(row['data-type'] || '').trim().toLowerCase()));
    for (const id of this.changeOrderIdsWithUnknownTax()) {
      const mentions = documents.filter((doc) => this.documentReferencesChangeOrder(this.withoutFlags(doc), id));
      if (hasFullOrFinalInvoice) {
        this.log.check(mentions.length > 0, `${this.job}/invoices.html: a full/final invoice references ${id} when carrying the approved change order`);
      }
      for (const doc of mentions) {
        this.log.check(doc.includes('Tax: not included (add your rate)'), `${this.job}/invoices.html: invoice carrying ${id} marks its tax as not included (add your rate)`);
        this.log.check(!/\bTax applies at \d+(?:\.\d+)?%/i.test(doc), `${this.job}/invoices.html: invoice carrying ${id} does not claim tax applies at an unstated rate`);
        this.log.check(!this.documentHasTaxInclusiveTotal(doc), `${this.job}/invoices.html: invoice carrying ${id} does not label its total as including stated tax`);
        this.log.check(!this.explicitlyStatesNoTax(doc), `${this.job}/invoices.html: invoice does not falsely state that ${id} has no tax`);
      }
    }
    this.validateNotGivenTaxFlags(documents);
  }

  documentHasAmount(label, value) {
    return this.labeledAmounts(label).some((amount) => ContractMoneyCheck.close(amount, value));
  }

  overviewLabel(block, label) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`<(?:span|th)\\b[^>]*>\\s*${escaped}\\s*<\\/(?:span|th)>`, 'i').test(block);
  }

  changeOrders() {
    const rel = `${this.job}/change-orders.html`;
    const html = this.page('change-orders.html');
    const rows = new DataAttrs(html).rows('data-co');
    if (rows.length === 0) {
      this.log.check(/class="empty"/.test(html), `${rel}: empty state when there are no change orders`);
      return { count: 0, approved: 0, tax: 0 };
    }
    let approved = 0;
    let approvedTax = 0;
    const strictTax = this.taxPolicy();
    const pill = [...html.matchAll(/<span\b[^>]*class="[^"]*"[^>]*>([^<]*)<\/span>/gi)]
      .find((match) => {
        const classes = (HtmlSections.attribute(match[0].slice(0, match[0].indexOf('>') + 1), 'class') || '').split(/\s+/);
        return classes.includes('pill') && !classes.includes('status-pill');
      })?.[1]?.trim() || '';
    const pillCount = rows.length === 1 ? '1 change order' : `${rows.length} change orders`;
    this.log.check(pill.startsWith(`${pillCount},`), `${rel}: pill says "${pillCount}"`);
    const documents = new HtmlSections(html).withClass('doc').map((section) => ({
      id: HtmlSections.attribute(section.openingTag, 'data-co-document'),
      html: section.html,
    }));
    rows.forEach((r) => {
      const total = DataAttrs.num(r['data-co-total']);
      const okStatus = r['data-status'] === 'draft' || r['data-status'] === 'approved';
      this.log.check(okStatus && Number.isFinite(total), `${rel}: ${r['data-co']} has status draft|approved (${r['data-status']}) and a plain-number total (${r['data-co-total']})`);
      const subtotal = DataAttrs.num(r['data-co-subtotal']);
      const taxable = DataAttrs.num(r['data-co-taxable-subtotal']);
      const tax = DataAttrs.num(r['data-co-tax']);
      const rate = r['data-co-tax-rate'];
      const taxAmountProvided = r['data-co-tax'] !== undefined && r['data-co-tax'] !== '';
      const normalizedRate = typeof rate === 'string' ? rate.trim().toLowerCase() : '';
      const noTax = normalizedRate === 'none';
      const notGiven = normalizedRate === 'not-given';
      const numericRate = /^(?:\d+(?:\.\d+)?|\.\d+)$/.test(normalizedRate) && Number.isFinite(Number(normalizedRate));
      const validRate = noTax || notGiven || numericRate;
      this.log.check(validRate, `${rel}: ${r['data-co']} states an explicit numeric data-co-tax-rate, "none", or "not-given"`);
      if (taxAmountProvided && !validRate) {
        this.log.check(false, `${rel}: ${r['data-co']} has a tax amount but no valid tax-rate metadata; tax is incomplete, not untaxed`);
      }
      if (noTax && taxAmountProvided) {
        this.log.check(Number.isFinite(tax) && ContractMoneyCheck.close(tax, 0), `${rel}: ${r['data-co']} reports zero tax when its tax rate is none (page says ${r['data-co-tax']})`);
      }
      if (notGiven) {
        const hasTaxableSubtotal = Object.hasOwn(r, 'data-co-taxable-subtotal');
        const hasTaxAmount = Object.hasOwn(r, 'data-co-tax');
        this.log.check(!hasTaxableSubtotal && !hasTaxAmount, `${rel}: ${r['data-co']} with a not-given rate has no taxable subtotal or tax amount`);
      }
      const hasTaxData = Number.isFinite(subtotal) && Number.isFinite(taxable) && Number.isFinite(tax) && validRate;
      if (strictTax && !notGiven) this.log.check(hasTaxData, `${rel}: ${r['data-co']} states its pre-tax total, taxable subtotal, rate (or none) and tax`);
      const doc = documents.find((match) => match.id === r['data-co']);
      this.log.check(Boolean(doc), `${rel}: ${r['data-co']} has a full change-order document`);
      if (doc) {
        if (notGiven) {
          this.log.check(doc.html.includes('Tax: not included (add your rate)'), `${rel}: ${r['data-co']} document says "Tax: not included (add your rate)"`);
          this.log.check(!this.explicitlyStatesNoTax(doc.html), `${rel}: ${r['data-co']} with an unspecified rate is not labeled no tax`);
          this.log.check(!/\bTax applies at \d+(?:\.\d+)?%/i.test(doc.html), `${rel}: ${r['data-co']} with an unspecified rate does not claim tax applies at a numeric rate`);
          this.log.check(!this.documentHasTaxInclusiveTotal(doc.html), `${rel}: ${r['data-co']} with an unspecified rate does not label a total as including stated tax`);
          const taxAmountRows = [...doc.html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) => m[1])
            .filter((row) => /<th\b[^>]*>\s*Tax(?:\s|:|<)/i.test(row) && !/<th\b[^>]*>\s*Tax\s+treatment\b/i.test(row))
            .filter((row) => /<td\b[^>]*>\s*[+\-]?\$?\s*\d[\d,]*\.\d{2}/i.test(row));
          this.log.check(taxAmountRows.length === 0, `${rel}: ${r['data-co']} with an unspecified rate has no tax amount row`);
          this.log.check(!/\bdata-co-taxable=/.test(doc.html), `${rel}: ${r['data-co']} with an unspecified rate has no taxable line values`);
          const lineRows = new DataAttrs(doc.html).rows('data-co-line-total');
          const lineSum = ContractMoneyCheck.money(lineRows.reduce((sum, line) => sum + DataAttrs.num(line['data-co-line-total']), 0));
          this.log.check(lineRows.length > 0 && ContractMoneyCheck.close(lineSum, subtotal), `${rel}: ${r['data-co']} pre-tax total re-added from its priced lines = ${Money.decimal(lineSum)} (summary says ${Number.isFinite(subtotal) ? Money.decimal(subtotal) : r['data-co-subtotal']})`);
        } else if (validRate) {
          if (noTax) this.log.check(doc.html.includes('No tax applies to this change order'), `${rel}: ${r['data-co']} document states no tax applies`);
          else this.log.check(doc.html.includes(`Tax applies at ${rate.trim()}%`), `${rel}: ${r['data-co']} document states tax applies at ${rate.trim()}%`);
        } else {
          this.log.check(false, `${rel}: ${r['data-co']} document tax treatment cannot be validated until the row states a numeric rate or "none"`);
        }
      }
      if (notGiven) {
        this.log.check(Number.isFinite(subtotal) && ContractMoneyCheck.close(total, subtotal), `${rel}: ${r['data-co']} total effect is its pre-tax amount while tax is not included (${Money.decimal(subtotal)}, page says ${Number.isFinite(total) ? Money.decimal(total) : r['data-co-total']})`);
      }
      if (hasTaxData) {
        const expectedTax = noTax ? 0 : ContractMoneyCheck.money(taxable * Number(rate) / 100);
        const expectedTotal = ContractMoneyCheck.money(subtotal + expectedTax);
        this.log.check(ContractMoneyCheck.close(tax, expectedTax), `${rel}: ${r['data-co']} rounds tax once per change order (${noTax ? 'none' : `${rate.trim()}% of ${Money.decimal(taxable)}`} = ${Money.decimal(expectedTax)}, page says ${Money.decimal(tax)})`);
        this.log.check(ContractMoneyCheck.close(total, expectedTotal), `${rel}: ${r['data-co']} total effect includes its one rounded tax (${Money.decimal(expectedTotal)}, page says ${Money.decimal(total)})`);
        if (strictTax && doc) {
          const lineRows = new DataAttrs(doc.html).rows('data-co-line-total');
          const lineSum = ContractMoneyCheck.money(lineRows.reduce((sum, line) => sum + DataAttrs.num(line['data-co-line-total']), 0));
          const taxableSum = ContractMoneyCheck.money(lineRows.filter((line) => line['data-co-taxable'] === 'true').reduce((sum, line) => sum + DataAttrs.num(line['data-co-line-total']), 0));
          this.log.check(lineRows.length > 0 && ContractMoneyCheck.close(lineSum, subtotal), `${rel}: ${r['data-co']} pre-tax total re-added from its priced lines = ${Money.decimal(lineSum)} (summary says ${Money.decimal(subtotal)})`);
          this.log.check(ContractMoneyCheck.close(taxableSum, taxable), `${rel}: ${r['data-co']} taxable line subtotal re-added = ${Money.decimal(taxableSum)} (summary says ${Money.decimal(taxable)})`);
        }
        if (r['data-status'] === 'approved') approvedTax += tax;
      }
      if (r['data-status'] === 'approved' && Number.isFinite(total)) approved += total;
    });
    this.validateNotGivenChangeOrderInvoiceCarry();
    return { count: rows.length, approved: ContractMoneyCheck.money(approved), tax: ContractMoneyCheck.money(approvedTax) };
  }

  invoices() {
    const rel = `${this.job}/invoices.html`;
    const html = this.page('invoices.html');
    const rows = new DataAttrs(html).rows('data-invoice');
    if (rows.length === 0) {
      this.log.check(/class="empty"/.test(html), `${rel}: empty state when there are no invoices`);
      return { count: 0, invoiced: 0, taxBilled: 0, paid: 0, unpaid: 0 };
    }
    let invoiced = 0;
    let taxBilled = 0;
    let paid = 0;
    let unpaid = 0;
    rows.forEach((r) => {
      const amount = DataAttrs.num(r['data-amount']);
      const billedTax = DataAttrs.num(r['data-tax-billed']);
      const got = DataAttrs.num(r['data-paid']);
      const balance = DataAttrs.num(r['data-balance']);
      this.log.check(['full', 'deposit', 'progress', 'final'].includes(r['data-type']), `${rel}: ${r['data-invoice']} type is full|deposit|progress|final (${r['data-type']})`);
      this.log.check(Number.isFinite(billedTax), `${rel}: ${r['data-invoice']} tax billed is a plain number (${r['data-tax-billed']})`);
      this.log.check(ContractMoneyCheck.close(ContractMoneyCheck.money(amount - got), balance), `${rel}: ${r['data-invoice']} balance ${amount} - ${got} = ${Money.decimal(ContractMoneyCheck.money(amount - got))} (page says ${r['data-balance']})`);
      invoiced += Number.isFinite(amount) ? amount : 0;
      taxBilled += Number.isFinite(billedTax) ? billedTax : 0;
      paid += Number.isFinite(got) ? got : 0;
      unpaid += Number.isFinite(balance) ? balance : 0;
    });
    return { count: rows.length, invoiced: ContractMoneyCheck.money(invoiced), taxBilled: ContractMoneyCheck.money(taxBilled), paid: ContractMoneyCheck.money(paid), unpaid: ContractMoneyCheck.money(unpaid) };
  }

  /** One overview number: absent (Not given) only when allowed, otherwise equal to the re-added value. */
  expect(attrs, name, value, label) {
    const page = attrs.one(name);
    let tagged = null;
    for (const tag of ['td', 'b', 'strong', 'span']) {
      tagged = new HtmlElements(attrs.html).elements(tag).find((element) => HtmlSections.attribute(element.openingTag, name) !== undefined);
      if (tagged) break;
    }
    if (value === null) {
      const notGiven = tagged ? /\bnot given\b/i.test(Money.text(tagged.innerHtml)) : /\bnot given\b/i.test(Money.text(attrs.html));
      this.log.check(page === null && notGiven, `${this.job}/index.html: ${label} visibly says "Not given" with no invented ${name}`);
      return;
    }
    const visibleRaw = tagged ? Money.visibleAmount(tagged.innerHtml) : null;
    const creditLabel = Boolean(tagged) && /\bcredit due\b/i.test(Money.text(tagged.innerHtml));
    const visible = name === 'data-balance-due' && visibleRaw !== null && (creditLabel || page < -0.005 || value < -0.005)
      ? -Math.abs(visibleRaw) : visibleRaw;
    this.log.check(ContractMoneyCheck.close(page, value), `${this.job}/index.html: ${label} data attribute matches the recomputed amount`);
    this.log.check(visible !== null && ContractMoneyCheck.close(visible, page) && ContractMoneyCheck.close(visible, value), `${this.job}/index.html: ${label} visible money matches its data attribute and recomputed amount`);
  }

  /** Job-level totals repeated on the change orders and invoices pages must match the overview (no stale page). */
  stalePages(t) {
    const pairs = [
      ['change-orders.html', 'data-co-original-contract', t.original, 'Original contract'],
      ['change-orders.html', 'data-co-approved-total', t.approved, 'Approved change orders'],
      ['change-orders.html', 'data-co-revised-contract', t.revised, 'Revised contract total'],
      this.rateNotGiven()
        ? ['invoices.html', 'data-contract-total', t.revised, 'Contract total (source-document tax not included yet)']
        : ['invoices.html', 'data-contract-total-incl-tax', t.revised, 'Contract total including stated tax'],
      ['invoices.html', 'data-invoiced-to-date', t.invoiced, 'Invoiced to date'],
      ['invoices.html', 'data-paid-to-date', t.paid, 'Paid'],
      ['invoices.html', 'data-job-balance-due', t.balanceDue, 'Total balance due on the job'],
    ];
    for (const [page, attr, value, label] of pairs) {
      const found = new DataAttrs(this.page(page)).one(attr);
      if (found === null || value === null) continue;
      this.log.check(ContractMoneyCheck.close(found, value), `${this.job}/${page}: ${label} (${attr}) matches the overview ${Money.decimal(value)} (page says ${Money.decimal(found)})`);
    }
  }

  run() {
    const overview = this.page('index.html');
    const block = (/<!-- money:start -->([\s\S]*?)<!-- money:end -->/.exec(overview) || [])[1];
    const calculationNote = (/<aside\b[^>]*id="calculation-note"[^>]*>([\s\S]*?)<\/aside>/i.exec(overview) || [])[1] || '';
    const strictTax = this.taxPolicy();
    if (this.hasTaxData()) {
      this.log.check(this.hasTaxMarker(), `${this.job}/index.html: taxed job is marked data-tax-rounding="per-source-document-once" (a source document has tax data)`);
    }
    const cos = this.changeOrders();
    const inv = this.invoices();
    if (!this.log.check(block !== undefined, `${this.job}/index.html: overview has the contract and payment numbers (money:start / money:end)`)) return null;
    const attrs = new DataAttrs(block);
    const taxExplanation = `${block}\n${calculationNote}`;
    const labels = ['Original contract', 'Approved change orders', 'Revised contract', 'Paid', 'Balance due'];
    for (const label of labels) {
      this.log.check(this.overviewLabel(block, label), `${this.job}/index.html: overview shows "${label}"`);
    }
    this.log.check(this.overviewLabel(block, 'Invoiced to date') || this.overviewLabel(block, 'Invoiced') || /<span>Invoiced<\/span>\s+to date/.test(block), `${this.job}/index.html: overview shows "Invoiced to date"`);
    const noRate = this.rateNotGiven();
    if (strictTax) {
      this.log.check(this.overviewLabel(block, 'Invoiced to date') || this.overviewLabel(block, 'Invoiced') || /<span>Invoiced<\/span>\s+to date/.test(block), `${this.job}/index.html: overview identifies Invoiced to date`);
      if (noRate) {
        const estimateNoRate = this.estimateRateNotGiven();
        const notIncluded = this.sourcesNamedTaxNotIncluded(taxExplanation);
        if (estimateNoRate) this.log.check(notIncluded.has('estimate'), `${this.job}/index.html: no rate given, so the overview says estimate tax is not included yet`);
        for (const id of this.changeOrderIdsWithUnknownTax()) {
          this.log.check(notIncluded.has(id.toLowerCase()), `${this.job}/index.html: ${id} tax is not included yet`);
        }
        this.log.check(!/\bContract totals include stated tax\b|\bcontract total including stated tax\b/i.test(taxExplanation), `${this.job}/index.html: no rate given, so the overview never calls the contract tax-inclusive`);
      } else if (attrs.one('data-revised-contract') !== null) {
        this.log.check(/Contract totals include stated tax|revised contract total including stated tax/i.test(taxExplanation), `${this.job}/index.html: overview says contract totals include stated tax`);
      }
    }
    const estimateData = new DataAttrs(this.page('estimate.html'));
    const estimateTotal = estimateData.one('data-total');
    const estimateInclusive = estimateData.one('data-total-incl-tax');
    const original = attrs.one('data-original-contract');
    const signed = /\bdata-original-source="signed"/.test(block);
    const estimateOnlyToPrice = new EstimateMath(`${this.job}/estimate.html`, this.page('estimate.html')).onlyToPrice();
    const estimateRateNotGiven = this.estimateRateNotGiven();
    if (estimateRateNotGiven) {
      this.log.check(estimateData.one('data-tax') === null && estimateInclusive === null && estimateData.one('data-taxable-subtotal') === null, `${this.job}/estimate.html: no rate given, so no tax amount or tax-inclusive total is recorded`);
      this.log.check(/Tax: not included \(add your rate\)/.test(this.page('estimate.html')), `${this.job}/estimate.html: no-rate tax row says "Tax: not included (add your rate)"`);
    }
    if (noRate) {
      const invoices = new DataAttrs(this.page('invoices.html'));
      this.log.check(invoices.one('data-contract-total-incl-tax') === null, `${this.job}/invoices.html: a source document with a not-given rate means the Summary has no data-contract-total-incl-tax`);
      if (invoices.one('data-contract-total') !== null) {
        const status = this.page('invoices.html');
        const expectedStatus = estimateRateNotGiven ? 'estimate-rate-not-given' : 'source-rate-not-given';
        this.log.check(new RegExp(`\\bdata-contract-tax-status="(?:${expectedStatus}|source-rate-not-given)"`).test(status), `${this.job}/invoices.html: no-rate contract total is marked data-contract-tax-status="${expectedStatus}"`);
      }
    }
    if (strictTax && estimateTotal !== null && !estimateRateNotGiven) {
      this.log.check(estimateInclusive !== null, `${this.job}/estimate.html: tax-inclusive estimate contract total is recorded`);
      this.log.check(estimateData.one('data-tax') !== null && estimateData.one('data-taxable-subtotal') !== null, `${this.job}/estimate.html: source-document tax and taxable subtotal are recorded`);
    }
    const sourceOriginal = estimateOnlyToPrice && !signed ? null : estimateInclusive === null ? estimateTotal : estimateInclusive;
    if (sourceOriginal !== null) {
      this.log.check(original !== null, `${this.job}/index.html: Original contract has a data-original-contract amount because the estimate provides a source total (${Money.decimal(sourceOriginal)})`);
    }
    if (original !== null) {
      this.log.check(attrs.one('data-revised-contract') !== null, `${this.job}/index.html: Revised contract is required when Original contract is known`);
      this.log.check(attrs.one('data-balance-due') !== null, `${this.job}/index.html: Balance due is required when Original contract is known`);
    }
    if (original !== null && sourceOriginal !== null && !ContractMoneyCheck.close(original, sourceOriginal)) {
      const msg = `${this.job}/index.html: original contract ${original} differs from the estimate's tax-inclusive total ${sourceOriginal}`;
      if (strictTax && !signed) this.log.check(false, `${msg} and the overview has no data-original-source="signed" marker`);
      else this.log.info(`${msg} (${signed ? 'marked as the signed contract amount' : 'fine only if the contractor gave a signed contract amount; the note should say so'})`);
    }
    const originalForTotals = signed ? original : sourceOriginal;
    const revised = originalForTotals === null ? null : ContractMoneyCheck.money(originalForTotals + cos.approved);
    this.expect(attrs, 'data-original-contract', originalForTotals, 'Original contract');
    this.expect(attrs, 'data-approved-change-orders', cos.approved, 'Approved change orders');
    this.expect(attrs, 'data-revised-contract', revised, 'Revised contract');
    this.expect(attrs, 'data-invoiced', inv.invoiced, 'Invoiced');
    this.expect(attrs, 'data-paid', inv.paid, 'Paid');
    if (strictTax) {
      if (revised === null) this.log.check(/(?:contract total|balance due)[^.]{0,100}\bnot given\b/i.test(taxExplanation), `${this.job}/index.html: note keeps the contract and balance not given when no source amount exists`);
      else if (noRate) this.log.check(/Balance due\s*=\s*revised contract amount\s*[−-]\s*payments received/i.test(taxExplanation), `${this.job}/index.html: note says Balance due is the revised contract amount less payments received`);
      else this.log.check(/Balance due\s*=\s*revised contract total including stated tax\s*[−-]\s*payments received/i.test(taxExplanation), `${this.job}/index.html: note says Balance due is tax-inclusive revised contract less payments received`);
    }
    this.log.check(/tax billed is already included|not added again/i.test(taxExplanation), `${this.job}/index.html: note prevents invoice tax from being counted twice`);
    const balanceDue = revised === null ? null : ContractMoneyCheck.money(revised - inv.paid);
    this.expect(attrs, 'data-balance-due', balanceDue, 'Balance due');
    new OverviewMoneyCheck(this.job, overview, this.log).run({
      original: originalForTotals,
      approvedChangeOrders: cos.approved,
      revised,
      invoiced: inv.invoiced,
      paid: inv.paid,
      balanceDue,
      changeOrderRows: new DataAttrs(this.page('change-orders.html')).rows('data-co'),
    });
    new InvoiceSummaryCheck(this.job, this.page('invoices.html'), this.log).run({
      invoiced: inv.invoiced,
      paid: inv.paid,
      unpaid: inv.unpaid,
      revised,
      balanceDue,
      noRate,
      strictTax,
      estimateRateNotGiven,
      unknownCoIds: this.changeOrderIdsWithUnknownTax(),
    });
    if (strictTax && revised !== null) {
      const moneyValues = [
        ['Original contract', originalForTotals], ['Approved change orders', cos.approved], ['Revised contract', revised],
        ['Invoiced to date', inv.invoiced], ['Paid', inv.paid], ['Balance due', balanceDue],
      ];
      moneyValues.forEach(([label, value]) => {
        if (ContractMoneyCheck.close(value, 0)) return; // every nonzero overview amount must appear in a document
        // Same number, same meaning: with no approved change orders original = revised; with nothing paid balance = revised.
        const labels = [label];
        if (label === 'Balance due' && ContractMoneyCheck.close(inv.paid, 0)) labels.push('Revised contract');
        if (label === 'Balance due' && ContractMoneyCheck.close(inv.paid, 0) && ContractMoneyCheck.close(cos.approved, 0)) labels.push('Original contract');
        if (ContractMoneyCheck.close(cos.approved, 0) && label === 'Original contract') labels.push('Revised contract');
        if (ContractMoneyCheck.close(cos.approved, 0) && label === 'Revised contract') labels.push('Original contract');
        this.log.check(labels.some((l) => this.documentHasAmount(l, value)), `${this.job}/index.html: ${label} ${Money.decimal(value)} also appears in a document as a labeled total (${labels.map((l) => ContractMoneyCheck.LABELED[l].map(([p, a]) => `${p} ${a}`).join(' or ')).join(' or ')})`);
      });
      this.stalePages({ original, approved: cos.approved, revised, invoiced: inv.invoiced, paid: inv.paid, balanceDue });
      const totalTax = ContractMoneyCheck.money((estimateData.one('data-tax') || 0) + cos.tax);
      this.log.check(inv.taxBilled <= totalTax + 0.005, `${this.job}/invoices.html: tax billed (${Money.decimal(inv.taxBilled)}) does not exceed tax on the estimate and approved change orders (${Money.decimal(totalTax)})`);
      if (inv.invoiced !== 0 && inv.invoiced >= revised - 0.005) {
        this.log.check(ContractMoneyCheck.close(inv.taxBilled, totalTax), `${this.job}/invoices.html: fully billed job tax ${Money.decimal(inv.taxBilled)} equals source-document tax ${Money.decimal(totalTax)}`);
      }
    }
    return { job: this.job, strictTax, original, changeOrders: cos.count, approvedChangeOrders: cos.approved, revised, invoices: inv.count, invoiced: inv.invoiced, taxBilled: inv.taxBilled, paid: inv.paid, balanceDue };
  }
}

/** The root jobs index is a cached summary; invoice/CO runs may leave it stale by design. */
export class JobsIndexCardMoneyCheck {
  constructor(folder, log, fullRefresh = false) { this.folder = folder; this.log = log; this.fullRefresh = fullRefresh; }

  card(job) {
    if (!this.folder.has('index.html')) return null;
    return new HtmlElements(this.folder.read('index.html')).elements('a')
      .find((anchor) => HtmlSections.attribute(anchor.openingTag, 'data-job') === job) || null;
  }

  value(card, job, name, expected, label) {
    let element = null;
    for (const tag of ['span', 'b', 'strong', 'td']) {
      element = new HtmlElements(card.html).elements(tag).find((item) => HtmlSections.attribute(item.openingTag, name) !== undefined);
      if (element) break;
    }
    if (!element && expected === null) {
      element = new HtmlElements(card.html).elements('span').find((item) => {
        const text = Money.text(item.innerHtml);
        return text.toLowerCase().includes(label.toLowerCase()) && /\bnot given\b/i.test(text);
      });
    }
    const attrs = new DataAttrs(card.html);
    const rawAmount = attrs.rawOne(name);
    const actual = rawAmount === null ? null : DataAttrs.num(rawAmount);
    const visibleText = element ? Money.text(element.innerHtml) : '';
    const visibleRaw = element ? Money.visibleAmount(element.innerHtml) : null;
    const visible = visibleRaw === null ? null : /\bcredit due\b/i.test(visibleText) ? -Math.abs(visibleRaw) : visibleRaw;
    const good = expected === null
      ? (rawAmount === null || rawAmount === '') && /\bnot given\b/i.test(visibleText) && visible === null
      : actual !== null && visible !== null && ContractMoneyCheck.close(actual, expected)
        && ContractMoneyCheck.close(visible, actual) && ContractMoneyCheck.close(visible, expected);
    const message = `index.html: ${job} card ${label} does not match its job overview${expected === null ? ' (expected Not given)' : ` (${expected})`}`;
    if (this.fullRefresh) this.log.check(good, `${message}; --full-refresh requires the root card to be current`);
    else if (!good) this.log.warn(`${message}; root-card totals are warnings because invoice/change-order runs update only the job folder`);
  }

  run(job, totals) {
    const card = this.card(job);
    if (!card) {
      if (this.folder.has('index.html')) {
        const message = `index.html: ${job} card is missing`;
        if (this.fullRefresh) this.log.check(false, `${message}; --full-refresh requires a card for every job`);
        else this.log.warn(`${message}; root-card checks are warnings because invoice/change-order runs update only the job folder`);
      }
      return;
    }
    this.value(card, job, 'data-balance-due', totals.balanceDue, 'balance due');
    this.value(card, job, 'data-revised-contract', totals.revised, 'revised contract');
  }
}

/** Checks the jobs index Updated date against the latest machine-readable source date on any job page. */
export class JobsIndexUpdatedDateCheck {
  constructor(folder, log, fullRefresh = false) { this.folder = folder; this.log = log; this.fullRefresh = fullRefresh; }

  validDate(iso) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ''))) return false;
    const date = new Date(`${iso}T00:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === iso;
  }

  monthNumber(name) {
    const month = String(name || '').slice(0, 3).toLowerCase();
    return ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(month) + 1;
  }

  parseDisplayDate(text) {
    const match = /^\s*(January|Jan|February|Feb|March|Mar|April|Apr|May|June|Jun|July|Jul|August|Aug|September|Sep|October|Oct|November|Nov|December|Dec)\s+(\d{1,2}),\s*(\d{4})\b/i.exec(String(text || ''));
    if (!match) return null;
    const month = this.monthNumber(match[1]);
    const iso = `${match[3]}-${String(month).padStart(2, '0')}-${String(Number(match[2])).padStart(2, '0')}`;
    return this.validDate(iso) ? iso : null;
  }

  updatedDate() {
    if (!this.folder.has('index.html')) return null;
    const meta = new HtmlElements(this.folder.read('index.html')).elements('p').find((element) => {
      const classes = (HtmlSections.attribute(element.openingTag, 'class') || '').split(/\s+/);
      return classes.includes('meta') && /\bUpdated\b/i.test(Money.text(element.innerHtml));
    });
    const match = /\bUpdated\s+(.+)$/i.exec(meta ? Money.text(meta.innerHtml) : '');
    return match ? this.parseDisplayDate(match[1]) : null;
  }

  run() {
    const jobs = this.folder.jobDirs();
    if (jobs.length === 0) return;
    const dates = [];
    for (const job of jobs) {
      for (const page of JobSiteFolder.PAGES) {
        const rel = `${job}/${page}`;
        if (!this.folder.has(rel)) continue;
        const html = this.folder.read(rel);
        const matches = [...html.matchAll(/\bdata-document-date="([^"]*)"/g)];
        if (matches.length === 0) continue;
        if (matches.length > 1) {
          this.log.check(false, `${rel}: has exactly one machine-readable source document date`);
          continue;
        }
        const date = matches[0][1];
        if (!this.validDate(date)) {
          this.log.check(false, `${rel}: data-document-date is a real ISO calendar date`);
          continue;
        }
        dates.push(date);
        const header = new HtmlElements(html).elements('header')[0];
        const headerHtml = header ? header.innerHtml : '';
        const headerDates = ['span', 'li', 'time', 'p'].flatMap((tag) => new HtmlElements(headerHtml).elements(tag))
          .filter((element) => HtmlSections.attribute(element.openingTag, 'data-document-date') !== undefined);
        if (headerDates.length !== 1) {
          this.log.check(false, `${rel}: source document date is in the single visible page-header date element`);
        } else if (this.parseDisplayDate(Money.text(headerDates[0].innerHtml)) !== date) {
          this.log.check(false, `${rel}: visible page date matches data-document-date (${date})`);
        }
      }
    }
    if (dates.length === 0) {
      this.log.info('root index Updated-date check skipped: no job page has a machine-readable source date');
      return;
    }
    const latest = dates.sort().at(-1);
    const actual = this.updatedDate();
    const message = `index.html: Updated date matches the latest dated job document (${latest}; page says ${actual || 'missing'})`;
    if (actual === latest) this.log.check(true, message);
    else if (this.fullRefresh) this.log.check(false, `${message}; --full-refresh requires the root index to be current`);
    else this.log.warn(`${message}; the root index may be a snapshot between full refreshes`);
  }
}

export class JobSiteChecker {
  constructor(root, expectOrder = null, fullRefresh = false) {
    this.folder = new JobSiteFolder(root);
    this.log = new CheckLog();
    this.estimates = [];
    this.contracts = [];
    this.expectOrder = expectOrder;
    this.fullRefresh = fullRefresh;
  }

  static usage() {
    return 'Usage: node scripts/check-job-site.mjs <jobs-folder> [--json] [--full-refresh] [--expect-order=<newest>,<older>,...]\n'
      + '  --full-refresh  Make root-index date/card and non-own sidebar status mismatches hard failures (run after /job-site); default mode warns.';
  }

  run() {
    new SidebarCheck(this.folder, this.log, this.expectOrder).run();
    new OfflineCheck(this.folder, this.log).run();
    new ResponsivePrintCheck(this.folder, this.log).run();
    new LabelCheck(this.folder, this.log).run();
    new JobStatusCheck(this.folder, this.log, this.fullRefresh).run();
    for (const job of this.folder.jobDirs()) {
      new OverviewStructureCheck(this.folder, this.log, job).run();
      const rel = `${job}/estimate.html`;
      if (this.folder.has(rel)) this.estimates.push(new EstimateMath(rel, this.folder.read(rel)).run(this.log));
      const contract = new ContractMoneyCheck(this.folder, this.log, job).run();
      if (contract) {
        this.contracts.push(contract);
        new JobsIndexCardMoneyCheck(this.folder, this.log, this.fullRefresh).run(job, contract);
      }
    }
    new JobsIndexUpdatedDateCheck(this.folder, this.log, this.fullRefresh).run();
    return this;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--help')) {
    console.log(JobSiteChecker.usage());
    process.exit(0);
  }
  const dir = process.argv[2];
  if (!dir || !existsSync(dir)) {
    console.error(JobSiteChecker.usage());
    process.exit(2);
  }
  const orderArg = process.argv.find((a) => a.startsWith('--expect-order='));
  const expectOrder = orderArg ? orderArg.slice('--expect-order='.length).split(',').filter(Boolean) : null;
  const checker = new JobSiteChecker(dir, expectOrder, process.argv.includes('--full-refresh')).run();
  if (process.argv.includes('--json')) console.log(JSON.stringify({ failures: checker.log.failures, estimates: checker.estimates, contracts: checker.contracts }, null, 2));
  else checker.log.print();
  process.exitCode = checker.log.failures === 0 ? 0 : 1; // not process.exit(): it can cut off piped stdout before it is flushed
}
