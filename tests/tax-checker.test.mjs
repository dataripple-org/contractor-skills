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
  /** Replaces a literal string in a page; throws when absent. */
  swap(page, from, to) {
    const p = join(this.root, this.job, page);
    const html = readFileSync(p, 'utf8');
    if (!html.includes(from)) throw new Error(`fixture drift: ${page} lacks ${from}`);
    writeFileSync(p, html.split(from).join(to));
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

// Story: a homeowner never sees a job-site overview that silently omits the contract, revised contract or balance due.
// Asked: 2026-12-28 · Source: Epic Q acceptance Q14 (taxed overview numbers equal document numbers to the cent).
// Catches: a missing overview total on a job whose estimate states a tax-inclusive total passing the checker.
for (const [attr, value, msg] of [
  ['data-original-contract', '2906.51', /Original contract has a data-original-contract amount/],
  ['data-revised-contract', '3215.02', /Revised contract is required/],
  ['data-balance-due', '2250.51', /Balance due is required/],
]) {
  test(`overview missing ${attr} fails`, () => {
    withSite((s) => {
      s.drop('index.html', ` ${attr}="${value}"`);
      const r = s.check();
      assert.equal(r.code, 1, r.out);
      assert.match(s.failures(r.out), msg);
    });
  });
}

// Story: every change order tells the homeowner whether tax applies, on taxed and untaxed jobs.
// Asked: 2026-12-28 · Source: Epic Q acceptance Q14 (change orders show whether tax applies).
// Catches: a CO with a missing/contradictory tax rate, or a document without the matching tax sentence, passing.
test('CO with a tax amount but no tax rate fails as incomplete', () => {
  withSite((s) => {
    s.drop('change-orders.html', ' data-co-tax-rate="8.25"');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /CO-1 has a tax amount but no valid tax-rate metadata/);
  });
});

test('CO rate none with nonzero tax fails', () => {
  withSite((s) => {
    s.set('change-orders.html', 'data-co-tax-rate', '8.25', 'none');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /CO-1 reports zero tax when its tax rate is none \(page says 23\.51\)/);
  });
});

test('CO document missing its tax sentence fails', () => {
  withSite((s) => {
    s.swap('change-orders.html', 'Tax applies at 8.25% to all three lines', 'Taxes included');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /CO-1 document states tax applies at 8\.25%/);
  });
});

test('correct untaxed CO (rate none, tax 0.00, "No tax applies") raises no change-order tax failure', () => {
  withSite((s) => {
    s.set('change-orders.html', 'data-co-tax-rate', '8.25', 'none')
      .set('change-orders.html', 'data-co-tax', '23.51', '0.00')
      .set('change-orders.html', 'data-co-total', '308.51', '285.00')
      .swap('change-orders.html', 'Tax applies at 8.25% to all three lines (net $285.00)', 'No tax applies to this change order');
    const f = s.failures(s.check().out);
    assert.doesNotMatch(f, /CO-1 (states|has a tax|reports zero|document|rounds|total effect)/);
  });
});

// Story: a homeowner's line amounts are right to the cent (2.5 x 18.99 = 47.48).
// Asked: 2026-12-28 · Source: Epic Q fix round 1 brief (half-cent rounding).
// Catches: float rounding making a correct estimate line fail, or a one-cent-off line pass.
for (const [total, shouldFail] of [['47.48', false], ['47.47', true]]) {
  test(`estimate line 2.5 x 18.99 = ${total} ${shouldFail ? 'fails' : 'passes the line check'}`, () => {
    withSite((s) => {
      s.swap('estimate.html', 'data-qty="1" data-unit-cost="2000.00" data-line-total="2000.00"', `data-qty="2.5" data-unit-cost="18.99" data-line-total="${total}"`);
      const f = s.failures(s.check().out);
      if (shouldFail) assert.match(f, /line 1 2\.5 x 18\.99 = 47\.48 \(page says 47\.47\)/);
      else assert.doesNotMatch(f, /line 1 /);
    });
  });
}

test('Money.round handles float half-cent edges', () => {
  // Story: tax and totals are right to the cent. Asked: 2026-12-28 · Source: Epic Q fix round 1 brief.
  // Catches: binary-float rounding off by a cent.
  assert.equal(Money.round(2.5 * 18.99), 47.48);
  assert.equal(Money.round(1090.60 * 7.5 / 100), 81.80);
  assert.equal(Money.round(1.004999999999), 1.00);
  assert.equal(Money.round(-1.004999999999), -1.00);
  assert.equal(Money.round(-0.125), -0.13);
});

test('money rounds half away from zero to cents: 1.005 -> 1.01, 3215.025 -> 3215.03, -37.125 -> -37.13', () => {
  // Catches: tax or credits rounded the wrong way at a half-cent, changing a customer's total by a cent.
  assert.equal(Money.round(1.005), 1.01);
  assert.equal(Money.round(3215.025), 3215.03);
  assert.equal(Money.round(-37.125), -37.13);
});
