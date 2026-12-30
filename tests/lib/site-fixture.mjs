// Scratch copies of a recorded job site that a test edits and runs the real checker on.
// Nothing is written to the repo; every copy lives in the OS temp dir and is disposed by the caller.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Repo } from './repo.mjs';

/** The result of one checker run: exit code plus the FAIL / WARN lines. */
export class CheckResult {
  constructor(code, out) {
    this.code = code;
    this.out = out;
    this.fails = out.split('\n').filter((l) => l.startsWith('FAIL'));
    this.warns = out.split('\n').filter((l) => l.startsWith('WARN'));
  }
  get ok() { return this.code === 0; }
  /** FAIL lines that the untouched site did not already have. */
  newFailsVs(baseline) {
    const had = new Set(baseline.fails);
    return this.fails.filter((l) => !had.has(l));
  }
  failText() { return this.fails.join('\n'); }
  warnText() { return this.warns.join('\n'); }
}

/** A throwaway copy of an example jobs folder with string-level edit helpers that refuse to no-op. */
export class SiteCopy {
  static repo = new Repo();

  /** @param {string} source repo-relative or absolute path to a `dataripple-jobs` folder */
  constructor(source, prefix = 'cs-site-') {
    const abs = source.startsWith('/') ? source : SiteCopy.repo.abs(source);
    this.dir = mkdtempSync(join(tmpdir(), prefix));
    this.root = join(this.dir, 'dataripple-jobs');
    cpSync(abs, this.root, { recursive: true });
  }

  /** Job folder names, derived from what is on disk (never hardcoded). */
  jobs() { return readdirSync(this.root).filter((d) => /^\d{4}-\d{2}-\d{2}-/.test(d)).sort(); }

  /** The only job, or the one whose folder name contains `hint`. */
  job(hint) {
    const all = this.jobs();
    const found = hint ? all.find((j) => j.includes(hint)) : all[0];
    if (!found) throw new Error(`fixture drift: no job folder${hint ? ` matching ${hint}` : ''} in ${all.join(', ')}`);
    return found;
  }

  /** Absolute path of a page inside a job; `page` may be 'index.html', 'media/x.jpg', etc. */
  pagePath(page, hint) { return join(this.root, this.job(hint), page); }
  read(page, hint) { return readFileSync(this.pagePath(page, hint), 'utf8'); }
  write(page, text, hint) { writeFileSync(this.pagePath(page, hint), text); return this; }

  /** Replaces every literal `from` with `to`; throws when `from` is absent so a stale fixture is loud. */
  swap(page, from, to, hint) {
    const html = this.read(page, hint);
    if (!html.includes(from)) throw new Error(`fixture drift: ${page} lacks ${from.slice(0, 120)}`);
    return this.write(page, html.split(from).join(to), hint);
  }

  /** Replaces every `attr="from"` with `attr="to"` in one page; throws when absent. */
  set(page, attr, from, to, hint) { return this.swap(page, `${attr}="${from}"`, `${attr}="${to}"`, hint); }

  /** Regex replace (first match unless the regex is global); throws when nothing matched. */
  sub(page, re, to, hint) {
    const html = this.read(page, hint);
    if (!re.test(html)) throw new Error(`fixture drift: ${page} has no match for ${re}`);
    re.lastIndex = 0;
    return this.write(page, html.replace(re, to), hint);
  }

  /** The jobs folder's own index.html (root card and sidebar). */
  rootRead() { return readFileSync(join(this.root, 'index.html'), 'utf8'); }
  rootWrite(text) { writeFileSync(join(this.root, 'index.html'), text); return this; }

  drop(page, text, hint) { return this.swap(page, text, '', hint); }
  has(rel) { return existsSync(join(this.root, rel)); }
  remove(rel) { rmSync(join(this.root, rel), { force: true, recursive: true }); return this; }

  check({ fullRefresh = false } = {}) {
    const args = [SiteCopy.repo.abs('scripts/check-job-site.mjs'), this.root];
    if (fullRefresh) args.push('--full-refresh');
    const r = spawnSync(process.execPath, args, { cwd: SiteCopy.repo.root, encoding: 'utf8' });
    return new CheckResult(r.status, `${r.stdout}${r.stderr}`);
  }

  dispose() { rmSync(this.dir, { recursive: true, force: true }); }

  /** Runs fn with a fresh copy and always disposes it. */
  static with(source, fn) {
    const site = new SiteCopy(source);
    try { return fn(site); } finally { site.dispose(); }
  }
}
