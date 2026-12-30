#!/usr/bin/env node
// Checks a generated Contractor Skills job site folder (the ./dataripple-jobs folder a skill wrote).
// Developer tool only; no skill runs it. Zero dependencies, zero network calls.
//
// Usage (from the repo root): node scripts/check-job-site.mjs <jobs-folder> [--json] [--expect-order=<newest>,<older>,...]
// It re-adds every estimate, the change orders and invoices pages and the overview's contract and
// payment numbers from the data- attributes, greps every page for external references
// and <script src>, checks the labels and footer, and checks that every page lists the same jobs,
// newest first. Exit code 1 on any failure.
import { readFileSync, readdirSync, existsSync, lstatSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

/** Collects pass/fail lines for one run. */
export class CheckLog {
  constructor() { this.lines = []; this.failures = 0; }
  check(ok, msg) { this.lines.push(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) this.failures += 1; return ok; }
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

  value(name) {
    const m = new RegExp(`<[^>]*\\b${name}="([^"]*)"[^>]*>`).exec(this.html);
    return m ? { tag: m[0], value: EstimateMath.num(m[1]) } : null;
  }

  run(log) {
    const lines = this.lines();
    const toPrice = (this.html.match(/<tr\b[^>]*class="[^"]*\bto-price\b/g) || []).length;
    log.check(this.html.includes('Internal estimate - not a customer quote'), `${this.rel}: "Internal estimate - not a customer quote" label present`);
    if (lines.length === 0) {
      log.info(`${this.rel}: no priced lines (empty state or nothing to price yet); ${toPrice} To price lines`);
      return { rel: this.rel, lines: 0, toPrice, ok: true, total: null, tax: 0, totalInclTax: null };
    }
    let ok = true;
    let sum = 0;
    lines.forEach((l, i) => {
      const expect = EstimateMath.money(l.qty * l.unit);
      const good = Number.isFinite(l.total) && Math.abs(expect - l.total) < 0.005;
      ok = log.check(good, `${this.rel}: line ${i + 1} ${l.qty} x ${l.unit} = ${expect.toFixed(2)} (page says ${l.total})`) && ok;
      sum += Number.isFinite(l.total) ? l.total : 0;
    });
    sum = EstimateMath.money(sum);
    const sub = this.value('data-subtotal');
    const cont = this.value('data-contingency');
    const tot = this.value('data-total');
    ok = log.check(Boolean(sub) && Math.abs(sub.value - sum) < 0.005, `${this.rel}: subtotal re-added = ${sum.toFixed(2)} (page says ${sub ? sub.value : 'missing'})`) && ok;
    let contValue = 0;
    if (cont) {
      const pct = EstimateMath.num(this.attr(cont.tag, 'data-contingency-pct'));
      const expect = EstimateMath.money(sum * pct / 100);
      contValue = cont.value;
      ok = log.check(Math.abs(expect - cont.value) < 0.005, `${this.rel}: contingency ${pct}% of ${sum.toFixed(2)} = ${expect.toFixed(2)} (page says ${cont.value})`) && ok;
    }
    const expectTotal = EstimateMath.money(sum + contValue);
    ok = log.check(Boolean(tot) && Math.abs(tot.value - expectTotal) < 0.005, `${this.rel}: total re-added = ${expectTotal.toFixed(2)} (page says ${tot ? tot.value : 'missing'})`) && ok;
    const taxTag = this.value('data-tax');
    const taxRow = taxTag ? taxTag.tag : '';
    const tax = taxTag ? taxTag.value : 0;
    const taxRate = taxRow ? this.attr(taxRow, 'data-tax-rate') : undefined;
    const taxable = this.value('data-taxable-subtotal');
    const inclusive = this.value('data-total-incl-tax');
    let totalInclTax = expectTotal;
    if (taxTag || inclusive) {
      const expectedTax = taxRate === 'none' ? 0 : EstimateMath.money((taxable ? taxable.value : NaN) * Number(taxRate) / 100);
      ok = log.check(Boolean(taxable) && Number.isFinite(expectedTax) && EstimateMath.money(expectedTax) === EstimateMath.money(tax), `${this.rel}: tax is rounded once for this source document (${taxRate === 'none' ? 'none' : `${taxRate}% of ${taxable ? taxable.value.toFixed(2) : 'missing'}`} = ${expectedTax.toFixed(2)}, page says ${tax.toFixed(2)})`) && ok;
      totalInclTax = EstimateMath.money(expectTotal + tax);
      ok = log.check(Boolean(inclusive) && ContractMoneyCheck.close(inclusive.value, totalInclTax), `${this.rel}: tax-inclusive contract total = ${totalInclTax.toFixed(2)} (page says ${inclusive ? inclusive.value.toFixed(2) : 'missing'})`) && ok;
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

  /** The value of one attribute, or null when no tag carries it. */
  one(name) {
    const m = new RegExp(`\\b${name}="([^"]*)"`).exec(this.html);
    return m ? DataAttrs.num(m[1]) : null;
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
    new LifecycleStateCheck(this.folder, this.log, this.job).run(rows, this.page('index.html'));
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

    const inspectionHasPhotos = /<img\b[^>]*\bsrc=["']media\//i.test(this.page('inspection.html'));
    if (inspectionHasPhotos) this.log.check(Boolean(photos), `${rel}: inspection photos appear on the overview when job photos exist`);
    else this.log.check(!photos, `${rel}: omits the inspection-photo section when the job has no photos`);
    if (photos) {
      this.log.check(/<figure\b[^>]*class="[^"]*\binspection-photo\b/.test(photos.html), `${rel}: photo section has a real inspection photo card`);
      this.log.check(/class="finding-flag\s+(?:urgent|soon|monitor)"/.test(photos.html), `${rel}: photo card carries an inspection finding flag`);
      this.log.check(/<figcaption\b/i.test(photos.html), `${rel}: photo card has a caption`);
    }
    const ordered = [head, balance.start, paidBar, next.start, lifecycle.start, ...(photos ? [photos.start] : []), ledger.start, note, footer];
    this.log.check(ordered.every((position) => position >= 0) && ordered.every((position, index) => index === 0 || ordered[index - 1] < position), `${rel}: overview order matches the approved layout: header → balance hero/paid bar and What's next → lifecycle → photos when present → ledger → calculation note → footer`);
    this.log.check(/<div\b[^>]*class="paid-bar\b/.test(balance.html) && /class="bar-paid"/.test(balance.html) && /class="bar-owed"/.test(balance.html), `${rel}: balance hero includes the paid-share bar and remaining segment`);
    const heroMoney = new DataAttrs(balance.html);
    const revisedAmount = heroMoney.one('data-revised-contract');
    const balanceAmount = heroMoney.one('data-balance-due');
    const paidAmount = heroMoney.one('data-paid');
    const knownContract = revisedAmount !== null && balanceAmount !== null;
    const unknownContract = revisedAmount === null && balanceAmount === null && /(?:contract amount|contract total)[^<]{0,60}\bnot given\b/i.test(balance.html);
    this.log.check(paidAmount !== null && (knownContract || unknownContract), `${rel}: hero shows paid totals and either a numeric known contract/balance or an honest not-given contract state`);
    const nextList = /<ol\b[^>]*>([\s\S]*?)<\/ol>/i.exec(next.html)?.[1] || '';
    const nextCount = (nextList.match(/<li\b/gi) || []).length;
    this.log.check(nextCount >= 1 && nextCount <= 3, `${rel}: What's next has one to three document-grounded actions`);
    this.log.check(/<table\b[^>]*class="[^"]*\bcontract-ledger\b/.test(ledger.html), `${rel}: contract and payments uses the ledger table`);
    this.lifecycle(lifecycle.html);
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
    const estimate = new DataAttrs(this.page('estimate.html')).one('data-total');
    const coRows = new DataAttrs(this.page('change-orders.html')).rows('data-co');
    const invoiceRows = new DataAttrs(this.page('invoices.html')).rows('data-invoice');
    const revised = new DataAttrs(overview).one('data-revised-contract');
    const paid = this.paidRows(invoiceRows);
    const hasInspection = /Draft report from photos|<h[1-6]\b[^>]*>\s*(?:Summary|Findings)\s*<\/h[1-6]>/i.test(inspection)
      && !/No site inspection for this job yet/i.test(inspection);
    const hasEstimate = estimate !== null;
    const deposits = invoiceRows.filter((row) => row['data-type'] === 'deposit');
    const progress = invoiceRows.filter((row) => row['data-type'] === 'progress');
    const finals = invoiceRows.filter((row) => ['full', 'final'].includes(row['data-type']));
    const expected = {
      inspection: hasInspection ? 'done' : 'skipped',
      estimate: hasEstimate ? 'done' : 'skipped',
      'change-orders': coRows.length === 0 ? 'skipped' : coRows.every((row) => row['data-status'] === 'approved') ? 'done' : 'pending',
      deposit: deposits.length === 0 ? 'skipped' : this.fullyPaid(deposits) ? 'done' : 'pending',
      progress: progress.length === 0 ? 'skipped' : this.fullyPaid(progress) ? 'done' : 'pending',
      'final-invoice': finals.length > 0 ? this.fullyPaid(finals) ? 'done' : 'pending' : (hasEstimate || revised !== null) ? 'pending' : 'skipped',
      'paid-in-full': revised === null ? 'skipped' : paid >= revised - 0.005 ? 'done' : 'pending',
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
    const number = /\b(?:Step\s*)?(\d+)\s+of\s+7\b/i.exec(overview);
    const expectedNumber = pending.length > 0 ? OverviewStructureCheck.STEPS.indexOf(pending[0]) + 1 : 7;
    this.log.check(Boolean(number) && Number(number[1]) === expectedNumber, `${this.job}/index.html: lifecycle position is ${expectedNumber} of 7 from the first remaining applicable step`);
  }
}

/** Checks every generated job-status pill against the template's fixed status vocabulary. */
export class JobStatusCheck {
  static VALUES = [
    'Overpaid, credit due', 'Paid in full', 'Final invoice sent', 'Final invoice drafted', 'In progress',
    'Deposit paid', 'Deposit invoiced', 'Deposit invoice drafted', 'Change order pending',
    'Change order approved', 'Estimated', 'Inspected', 'Job file started',
  ];

  constructor(folder, log) { this.folder = folder; this.log = log; }

  attribute(tag, name) { return HtmlSections.attribute(tag, name); }

  text(markup) { return String(markup).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim(); }

  run() {
    for (const rel of this.folder.htmlFiles()) {
      const html = this.folder.read(rel);
      const spans = new HtmlElements(html).elements('span');
      const pills = spans.filter((span) => (this.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('status-pill'));
      const sidebar = spans.filter((span) => (this.attribute(span.openingTag, 'class') || '').split(/\s+/).includes('job-meta'));
      for (const span of [...pills, ...sidebar]) {
        const tag = span.openingTag;
        const dataStatus = this.attribute(tag, 'data-job-status');
        const visible = this.text(span.innerHtml);
        const status = (this.attribute(tag, 'class') || '').split(/\s+/).includes('job-meta')
          ? visible.split('·').at(-1).trim() : visible;
        this.log.check(JobStatusCheck.VALUES.includes(dataStatus), `${rel}: job status metadata is a real generator value (${dataStatus || 'missing'})`);
        this.log.check(status === dataStatus && JobStatusCheck.VALUES.includes(status), `${rel}: visible status text matches its real data-job-status value (${status || 'missing'})`);
      }
      const expectedPills = rel === 'index.html' ? this.folder.jobDirs().length : rel.includes('/') ? 1 : null;
      if (expectedPills !== null) this.log.check(pills.length === expectedPills, `${rel}: has ${expectedPills} status pill(s) in the page header or matching job cards (found ${pills.length})`);
      if (rel === 'index.html' || rel.includes('/')) {
        this.log.check(sidebar.length === this.folder.jobDirs().length, `${rel}: every sidebar job has one fixed status entry`);
      }
    }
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
    this.log.check(actual !== null && ContractMoneyCheck.close(actual, expected), `${this.job}/invoices.html: Summary ${label} matches the job ledger (${expected.toFixed(2)}${actual === null ? ', missing' : `; page says ${actual.toFixed(2)}`})`);
  }

  run({ invoiced, paid, unpaid, revised, balanceDue, noRate, strictTax, estimateRateNotGiven, unknownCoIds }) {
    const rel = `${this.job}/invoices.html`;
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
      const list = new RegExp(String.raw`(${source}(?:(?:\s*,\s*(?:and\s+)?|\s+and\s+)${source})*)\s+(?:is|are)\s+not included yet`, 'gi');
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
    if (revised !== null) this.log.check(/\bContract total\b/i.test(body), `${rel}: Summary labels the contract total`);
  }
}

/** Verifies the hero's displayed money and paid-bar fractions against reconciled invoices. */
export class OverviewMoneyCheck {
  constructor(job, overview, log) { this.job = job; this.overview = overview || ''; this.log = log; }

  value(attrs, name, expected, label) {
    const actual = attrs.one(name);
    if (expected === null) {
      this.log.check(actual === null, `${this.job}/index.html: hero keeps ${label} not given`);
      return;
    }
    this.log.check(actual !== null && ContractMoneyCheck.close(actual, expected), `${this.job}/index.html: hero ${label} matches the ledger (${expected.toFixed(2)}${actual === null ? ', missing' : `; page says ${actual.toFixed(2)}`})`);
  }

  run({ revised, invoiced, paid, balanceDue }) {
    const hero = new HtmlSections(this.overview).byId('balance-due');
    this.log.check(Boolean(hero), `${this.job}/index.html: hero money block exists`);
    if (!hero) return;
    const attrs = new DataAttrs(hero.html);
    this.value(attrs, 'data-revised-contract', revised, 'revised contract');
    this.value(attrs, 'data-balance-due', balanceDue, 'balance due');
    this.value(attrs, 'data-paid', paid, 'paid amount');
    const body = hero.html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ');
    this.log.check(/\b(?:Balance due|Credit due)\b/.test(body), `${this.job}/index.html: hero labels balance due or credit due`);
    if (balanceDue !== null && balanceDue < -0.005) {
      this.log.check(/\bCredit due\b/i.test(body), `${this.job}/index.html: negative balance is labeled credit due`);
      const flags = [...hero.html.matchAll(/<[^>]+class="[^"]*\bmoney-flag\b[^"]*"[^>]*>([\s\S]*?)<\/[a-z]+>/gi)].map((match) => match[1].replace(/<[^>]*>/g, ' '));
      this.log.check(flags.some((flag) => /credit|overpaid/i.test(flag)), `${this.job}/index.html: overpayment has a visible credit flag`);
    }
    if (revised !== null && invoiced > revised + 0.005) {
      const flags = [...hero.html.matchAll(/<[^>]+class="[^"]*\bmoney-flag\b[^"]*"[^>]*>([\s\S]*?)<\/[a-z]+>/gi)].map((match) => match[1].replace(/<[^>]*>/g, ' '));
      this.log.check(flags.some((flag) => /(?:invoice|invoiced).*(?:above|exceed|over)|(?:above|exceed|over).*(?:invoice|invoiced)/i.test(flag) && /revised contract/i.test(flag)), `${this.job}/index.html: invoiced amount above contract has a separate visible flag`);
    }
    this.log.check(/\bof\b.{0,100}\brevised contract\b/i.test(body), `${this.job}/index.html: hero states the revised contract denominator`);
    const percent = attrs.one('data-paid-percent');
    const visual = attrs.one('data-visual-percent');
    const actualPercent = revised === null || Math.abs(revised) < 0.005 ? 0 : Number((paid / revised * 100).toFixed(2));
    const visualPercent = Math.min(100, Math.max(0, actualPercent));
    this.log.check(ContractMoneyCheck.close(percent, actualPercent), `${this.job}/index.html: paid-share legend percent is the actual paid/revised fraction (${actualPercent.toFixed(2)}%, page says ${Number.isFinite(percent) ? `${percent.toFixed(2)}%` : 'missing'})`);
    this.log.check(ContractMoneyCheck.close(visual, visualPercent), `${this.job}/index.html: paid-bar visual fraction is clamped without changing its money values (${visualPercent.toFixed(2)}%, page says ${Number.isFinite(visual) ? `${visual.toFixed(2)}%` : 'missing'})`);
    const paidWidth = /<span\b[^>]*class="[^"]*\bbar-paid\b[^"]*"[^>]*style="width:([\d.]+)%"/i.exec(hero.html);
    const owedWidth = /<span\b[^>]*class="[^"]*\bbar-owed\b[^"]*"[^>]*style="width:([\d.]+)%"/i.exec(hero.html);
    this.log.check(Boolean(paidWidth) && ContractMoneyCheck.close(Number(paidWidth?.[1]), visualPercent), `${this.job}/index.html: paid-bar fill width matches the clamped fraction`);
    this.log.check(Boolean(owedWidth) && ContractMoneyCheck.close(Number(owedWidth?.[1]), 100 - visualPercent), `${this.job}/index.html: unpaid bar width is the remainder of the clamped fraction`);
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

  // Sources named in "X tax is not included yet", including lists such as "Estimate tax and CO-1 tax are not included yet".
  sourcesNamedTaxNotIncluded(text) {
    const source = String.raw`(?:estimate|CO-\d+)(?:\s+tax)?`;
    const list = new RegExp(String.raw`(${source}(?:(?:\s*,\s*(?:and\s+)?|\s+and\s+)${source})*)\s+(?:is|are)\s+not included yet`, 'gi');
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

  text(markup) { return String(markup).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim(); }

  validateNotGivenTaxFlags(documents) {
    const sources = this.estimateRateNotGiven() ? ['estimate', ...this.changeOrderIdsWithUnknownTax()] : this.changeOrderIdsWithUnknownTax();
    for (const doc of documents) {
      const flags = /<h3\b[^>]*>\s*Flags\s*<\/h3>\s*<ul\b[^>]*>([\s\S]*?)<\/ul>/i.exec(doc)?.[1] || '';
      const flagText = this.text(flags);
      const taxNotIncluded = /\btax\b[\s\S]{0,100}\bnot included\b|\bnot included\b[\s\S]{0,100}\btax\b/i.test(flagText);
      for (const source of sources) {
        const named = source === 'estimate' ? /\bestimate\b/i.test(flagText) : this.changeOrderIdPattern(source).test(flagText);
        this.log.check(taxNotIncluded && named, `${this.job}/invoices.html: Flags warn that ${source} tax is not included yet`);
      }
    }
  }

  validateNotGivenChangeOrderInvoiceCarry() {
    const html = this.page('invoices.html');
    const documents = new HtmlSections(html).withClass('doc').map((section) => section.html);
    const hasFullOrFinalInvoice = new DataAttrs(html).rows('data-invoice')
      .some((row) => ['full', 'final'].includes(String(row['data-type'] || '').trim().toLowerCase()));
    for (const id of this.changeOrderIdsWithUnknownTax()) {
      const mentions = documents.filter((doc) => this.documentReferencesChangeOrder(doc, id));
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
          this.log.check(lineRows.length > 0 && ContractMoneyCheck.close(lineSum, subtotal), `${rel}: ${r['data-co']} pre-tax total re-added from its priced lines = ${lineSum.toFixed(2)} (summary says ${Number.isFinite(subtotal) ? subtotal.toFixed(2) : r['data-co-subtotal']})`);
        } else if (validRate) {
          if (noTax) this.log.check(doc.html.includes('No tax applies to this change order'), `${rel}: ${r['data-co']} document states no tax applies`);
          else this.log.check(doc.html.includes(`Tax applies at ${rate.trim()}%`), `${rel}: ${r['data-co']} document states tax applies at ${rate.trim()}%`);
        } else {
          this.log.check(false, `${rel}: ${r['data-co']} document tax treatment cannot be validated until the row states a numeric rate or "none"`);
        }
      }
      if (notGiven) {
        this.log.check(Number.isFinite(subtotal) && ContractMoneyCheck.close(total, subtotal), `${rel}: ${r['data-co']} total effect is its pre-tax amount while tax is not included (${subtotal.toFixed(2)}, page says ${Number.isFinite(total) ? total.toFixed(2) : r['data-co-total']})`);
      }
      if (hasTaxData) {
        const expectedTax = noTax ? 0 : ContractMoneyCheck.money(taxable * Number(rate) / 100);
        const expectedTotal = ContractMoneyCheck.money(subtotal + expectedTax);
        this.log.check(ContractMoneyCheck.close(tax, expectedTax), `${rel}: ${r['data-co']} rounds tax once per change order (${noTax ? 'none' : `${rate.trim()}% of ${taxable.toFixed(2)}`} = ${expectedTax.toFixed(2)}, page says ${tax.toFixed(2)})`);
        this.log.check(ContractMoneyCheck.close(total, expectedTotal), `${rel}: ${r['data-co']} total effect includes its one rounded tax (${expectedTotal.toFixed(2)}, page says ${total.toFixed(2)})`);
        if (strictTax && doc) {
          const lineRows = new DataAttrs(doc.html).rows('data-co-line-total');
          const lineSum = ContractMoneyCheck.money(lineRows.reduce((sum, line) => sum + DataAttrs.num(line['data-co-line-total']), 0));
          const taxableSum = ContractMoneyCheck.money(lineRows.filter((line) => line['data-co-taxable'] === 'true').reduce((sum, line) => sum + DataAttrs.num(line['data-co-line-total']), 0));
          this.log.check(lineRows.length > 0 && ContractMoneyCheck.close(lineSum, subtotal), `${rel}: ${r['data-co']} pre-tax total re-added from its priced lines = ${lineSum.toFixed(2)} (summary says ${subtotal.toFixed(2)})`);
          this.log.check(ContractMoneyCheck.close(taxableSum, taxable), `${rel}: ${r['data-co']} taxable line subtotal re-added = ${taxableSum.toFixed(2)} (summary says ${taxable.toFixed(2)})`);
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
      this.log.check(ContractMoneyCheck.close(ContractMoneyCheck.money(amount - got), balance), `${rel}: ${r['data-invoice']} balance ${amount} - ${got} = ${ContractMoneyCheck.money(amount - got).toFixed(2)} (page says ${r['data-balance']})`);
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
    if (value === null) {
      this.log.check(page === null, `${this.job}/index.html: ${label} is "Not given" (no ${name})${page === null ? '' : ` but page says ${page}`}`);
      return;
    }
    this.log.check(ContractMoneyCheck.close(page, value), `${this.job}/index.html: ${label} re-added = ${value.toFixed(2)} (page says ${page === null ? 'missing' : page})`);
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
      this.log.check(ContractMoneyCheck.close(found, value), `${this.job}/${page}: ${label} (${attr}) matches the overview ${value.toFixed(2)} (page says ${found.toFixed(2)})`);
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
    const sourceOriginal = estimateInclusive === null ? estimateTotal : estimateInclusive;
    if (sourceOriginal !== null) {
      this.log.check(original !== null, `${this.job}/index.html: Original contract has a data-original-contract amount because the estimate provides a source total (${sourceOriginal.toFixed(2)})`);
    }
    if (original !== null) {
      this.log.check(attrs.one('data-revised-contract') !== null, `${this.job}/index.html: Revised contract is required when Original contract is known`);
      this.log.check(attrs.one('data-balance-due') !== null, `${this.job}/index.html: Balance due is required when Original contract is known`);
    }
    const signed = /\bdata-original-source="signed"/.test(block);
    if (original !== null && sourceOriginal !== null && !ContractMoneyCheck.close(original, sourceOriginal)) {
      const msg = `${this.job}/index.html: original contract ${original} differs from the estimate's tax-inclusive total ${sourceOriginal}`;
      if (strictTax && !signed) this.log.check(false, `${msg} and the overview has no data-original-source="signed" marker`);
      else this.log.info(`${msg} (${signed ? 'marked as the signed contract amount' : 'fine only if the contractor gave a signed contract amount; the note should say so'})`);
    }
    const originalForTotals = original === null ? sourceOriginal : original;
    const revised = originalForTotals === null ? null : ContractMoneyCheck.money(originalForTotals + cos.approved);
    this.expect(attrs, 'data-approved-change-orders', cos.approved, 'Approved change orders');
    this.expect(attrs, 'data-revised-contract', revised, 'Revised contract');
    this.expect(attrs, 'data-invoiced', inv.invoiced, 'Invoiced');
    this.expect(attrs, 'data-paid', inv.paid, 'Paid');
    if (strictTax) {
      if (revised === null) this.log.check(/(?:contract total|balance due)[^.]{0,100}\bnot given\b/i.test(taxExplanation), `${this.job}/index.html: note keeps the contract and balance not given when no source amount exists`);
      else if (noRate) this.log.check(/Balance due\s*=\s*revised contract amount\s*[−-]\s*payments received/i.test(taxExplanation), `${this.job}/index.html: note says Balance due is the revised contract amount less payments received`);
      else this.log.check(/Balance due\s*=\s*revised contract total including stated tax\s*[−-]\s*payments received/i.test(taxExplanation), `${this.job}/index.html: note says Balance due is tax-inclusive revised contract less payments received`);
      this.log.check(/tax billed is already included|not added again/i.test(taxExplanation), `${this.job}/index.html: note prevents invoice tax from being counted twice`);
    } else {
      this.log.check(/includes tax billed/i.test(taxExplanation), `${this.job}/index.html: note says Balance due includes tax billed`);
    }
    const balanceDue = revised === null ? null : ContractMoneyCheck.money(strictTax ? revised - inv.paid : revised + inv.taxBilled - inv.paid);
    this.expect(attrs, 'data-balance-due', balanceDue, 'Balance due');
    new OverviewMoneyCheck(this.job, overview, this.log).run({ revised, invoiced: inv.invoiced, paid: inv.paid, balanceDue });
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
        this.log.check(labels.some((l) => this.documentHasAmount(l, value)), `${this.job}/index.html: ${label} ${value.toFixed(2)} also appears in a document as a labeled total (${labels.map((l) => ContractMoneyCheck.LABELED[l].map(([p, a]) => `${p} ${a}`).join(' or ')).join(' or ')})`);
      });
      this.stalePages({ original, approved: cos.approved, revised, invoiced: inv.invoiced, paid: inv.paid, balanceDue });
      const totalTax = ContractMoneyCheck.money((estimateData.one('data-tax') || 0) + cos.tax);
      this.log.check(inv.taxBilled <= totalTax + 0.005, `${this.job}/invoices.html: tax billed (${inv.taxBilled.toFixed(2)}) does not exceed tax on the estimate and approved change orders (${totalTax.toFixed(2)})`);
      if (inv.invoiced !== 0 && inv.invoiced >= revised - 0.005) {
        this.log.check(ContractMoneyCheck.close(inv.taxBilled, totalTax), `${this.job}/invoices.html: fully billed job tax ${inv.taxBilled.toFixed(2)} equals source-document tax ${totalTax.toFixed(2)}`);
      }
    }
    return { job: this.job, strictTax, original, changeOrders: cos.count, approvedChangeOrders: cos.approved, revised, invoices: inv.count, invoiced: inv.invoiced, taxBilled: inv.taxBilled, paid: inv.paid, balanceDue };
  }
}

export class JobSiteChecker {
  constructor(root, expectOrder = null) {
    this.folder = new JobSiteFolder(root);
    this.log = new CheckLog();
    this.estimates = [];
    this.contracts = [];
    this.expectOrder = expectOrder;
  }

  run() {
    new SidebarCheck(this.folder, this.log, this.expectOrder).run();
    new OfflineCheck(this.folder, this.log).run();
    new ResponsivePrintCheck(this.folder, this.log).run();
    new LabelCheck(this.folder, this.log).run();
    new JobStatusCheck(this.folder, this.log).run();
    for (const job of this.folder.jobDirs()) {
      new OverviewStructureCheck(this.folder, this.log, job).run();
      const rel = `${job}/estimate.html`;
      if (this.folder.has(rel)) this.estimates.push(new EstimateMath(rel, this.folder.read(rel)).run(this.log));
      const contract = new ContractMoneyCheck(this.folder, this.log, job).run();
      if (contract) this.contracts.push(contract);
    }
    return this;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2];
  if (!dir || !existsSync(dir)) {
    console.error('Usage: node scripts/check-job-site.mjs <jobs-folder> [--json] [--expect-order=<newest>,<older>,...]');
    process.exit(2);
  }
  const orderArg = process.argv.find((a) => a.startsWith('--expect-order='));
  const expectOrder = orderArg ? orderArg.slice('--expect-order='.length).split(',').filter(Boolean) : null;
  const checker = new JobSiteChecker(dir, expectOrder).run();
  if (process.argv.includes('--json')) console.log(JSON.stringify({ failures: checker.log.failures, estimates: checker.estimates, contracts: checker.contracts }, null, 2));
  else checker.log.print();
  process.exitCode = checker.log.failures === 0 ? 0 : 1; // not process.exit(): it can cut off piped stdout before it is flushed
}
