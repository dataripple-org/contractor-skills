// Epic Q fix 1 stories: a homeowner is never shown contract, change-order or balance money that
// ignores the tax already stated, and a draft change order never changes the contract.
// Asked: 2026-12-29 · Source: Epic Q fix round 1 brief (tax-inclusive job-site overview, strict tax checker).
// Catches: scripts/check-job-site.mjs passing a taxed job whose overview drops tax, or failing a correct one.
// Fixtures are scratch copies of the shipped taxed example site, edited per case; nothing is written to the repo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Repo } from './lib/repo.mjs';
import { Money } from '../scripts/check-job-site.mjs';

const repo = new Repo();
const TAXED = 'examples/job-site/taxed-job-site/site/dataripple-jobs';

/** A scratch copy of the taxed example site that a test edits attribute by attribute. */
class TaxedSite {
  constructor() {
    this.dir = mkdtempSync(join(tmpdir(), 'cs-tax-'));
    this.root = join(this.dir, 'dataripple-jobs');
    cpSync(repo.abs(TAXED), this.root, { recursive: true });
    this.job = readdirSync(this.root).find((d) => /^\d{4}-\d{2}-\d{2}-/.test(d));
  }
  /** Replaces every `attr="from"` with `attr="to"` in one page; throws when nothing matched (a stale fixture). */
  set(page, attr, from, to) {
    const p = join(this.root, this.job, page);
    const html = readFileSync(p, 'utf8');
    const needle = `${attr}="${from}"`;
    if (!html.includes(needle)) throw new Error(`fixture drift: ${page} has no ${needle}`);
    writeFileSync(p, html.split(needle).join(`${attr}="${to}"`));
    return this;
  }
  /** Removes a literal string from a page; throws when absent. */
  drop(page, text) {
    const p = join(this.root, this.job, page);
    const html = readFileSync(p, 'utf8');
    if (!html.includes(text)) throw new Error(`fixture drift: ${page} lacks ${text}`);
    writeFileSync(p, html.split(text).join(''));
    return this;
  }
  check() {
    const r = spawnSync(process.execPath, [repo.abs('scripts/check-job-site.mjs'), this.root], { cwd: repo.root, encoding: 'utf8' });
    return { code: r.status, out: `${r.stdout}${r.stderr}` };
  }
  failures(out) { return out.split('\n').filter((l) => l.startsWith('FAIL')).join('\n'); }
  dispose() { rmSync(this.dir, { recursive: true, force: true }); }
}

/** Runs fn with a fresh scratch site and always cleans it up. */
function withSite(fn) {
  const site = new TaxedSite();
  try { return fn(site); } finally { site.dispose(); }
}

test('correct taxed job (2906.51 + CO 308.51 = 3215.02, paid 964.51, balance 2250.51) passes', () => {
  // Catches: a strict-tax checker that rejects a job whose tax is stated and added once.
  const real = spawnSync(process.execPath, [repo.abs('scripts/check-job-site.mjs'), repo.abs(TAXED)], { encoding: 'utf8' });
  assert.equal(real.status, 0, real.stdout);
  withSite((s) => { const r = s.check(); assert.equal(r.code, 0, s.failures(r.out)); });
});

test('the acceptance failure fails: tax dropped (original 2685 -> revised 2970, balance 3043.51, no tax marker)', () => {
  // Catches: an overview that shows pre-tax money on an 8.25% taxed job and still passes.
  withSite((s) => {
    s.drop('index.html', ' data-tax-rounding="per-source-document-once"')
      .set('index.html', 'data-original-contract', '2906.51', '2685.00')
      .set('index.html', 'data-revised-contract', '3215.02', '2970.00')
      .set('index.html', 'data-balance-due', '2250.51', '3043.51');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /taxed job is marked data-tax-rounding/);
    assert.match(s.failures(r.out), /original contract 2685 differs from the estimate's tax-inclusive total 2906\.51/);
  });
});

test('pre-tax Original contract without data-original-source="signed" fails', () => {
  // Catches: a pre-tax original accepted as the contract without the contractor saying it is the signed amount.
  withSite((s) => {
    s.set('index.html', 'data-original-contract', '2906.51', '2685.00')
      .set('index.html', 'data-revised-contract', '3215.02', '2993.51')
      .set('index.html', 'data-balance-due', '2250.51', '2029.00');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /has no data-original-source="signed" marker/);
  });
});

test('a draft-only change order ($0.00 approved) on a correct taxed job passes', () => {
  // Catches: a draft CO counted into the contract, or a $0.00 approved total rejected on a taxed job.
  withSite((s) => {
    s.set('change-orders.html', 'data-status', 'approved', 'draft')
      .set('change-orders.html', 'data-co-approved-total', '308.51', '0.00')
      .set('change-orders.html', 'data-co-revised-contract', '3215.02', '2906.51')
      .set('index.html', 'data-approved-change-orders', '308.51', '0.00')
      .set('index.html', 'data-revised-contract', '3215.02', '2906.51')
      .set('index.html', 'data-invoiced', '3215.02', '2906.51')
      .set('index.html', 'data-balance-due', '2250.51', '1942.00')
      .set('invoices.html', 'data-contract-total-incl-tax', '3215.02', '2906.51')
      .set('invoices.html', 'data-invoiced-to-date', '3215.02', '2906.51')
      .set('invoices.html', 'data-job-balance-due', '2250.51', '1942.00')
      .set('invoices.html', 'data-unpaid-on-invoices', '2250.51', '1942.00')
      .set('invoices.html', 'data-amount', '2250.51', '1942.00')
      .set('invoices.html', 'data-balance', '2250.51', '1942.00')
      .set('invoices.html', 'data-tax-billed', '171.51', '148.00');
    const r = s.check();
    assert.equal(r.code, 0, s.failures(r.out));
  });
});

test('stale invoices page after a CO (Summary still shows the pre-CO contract total) fails', () => {
  // Catches: invoices page totals that differ from the overview after a change order is approved.
  withSite((s) => {
    s.set('invoices.html', 'data-contract-total-incl-tax', '3215.02', '2906.51');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /invoices\.html: Contract total including stated tax \(data-contract-total-incl-tax\) matches the overview 3215\.02 \(page says 2906\.51\)/);
  });
});

test('money rounds half away from zero to cents: 1.005 -> 1.01, 3215.025 -> 3215.03, -37.125 -> -37.13', () => {
  // Catches: tax or credits rounded the wrong way at a half-cent, changing a customer's total by a cent.
  assert.equal(Money.round(1.005), 1.01);
  assert.equal(Money.round(3215.025), 3215.03);
  assert.equal(Money.round(-37.125), -37.13);
});
