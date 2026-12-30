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
  /** Regex replace in a page; throws when nothing matched. */
  sub(page, re, to) {
    const p = join(this.root, this.job, page);
    const html = readFileSync(p, 'utf8');
    if (!re.test(html)) throw new Error(`fixture drift: ${page} has no match for ${re}`);
    writeFileSync(p, html.replace(re, to));
    return this;
  }
  /** Converts the taxed fixture's approved CO to an unknown-rate CO and re-adds dependent totals. */
  markChangeOrderTaxNotGiven() {
    return this.set('change-orders.html', 'data-co-tax-rate', '8.25', 'not-given')
      .drop('change-orders.html', ' data-co-taxable-subtotal="285.00"')
      .drop('change-orders.html', ' data-co-tax="23.51"')
      .drop('change-orders.html', ' data-co-taxable="true"')
      .set('change-orders.html', 'data-co-total', '308.51', '285.00')
      .set('change-orders.html', 'data-co-approved-total', '308.51', '285.00')
      .set('change-orders.html', 'data-co-revised-contract', '3215.02', '3191.51')
      .swap('change-orders.html',
        '<tr><th colspan="5">Tax treatment</th><td colspan="2">Tax applies at 8.25% to all three net change-order lines ($285.00)</td></tr>\n<tr><th colspan="5">Tax</th><td class="num">$23.51</td><td></td></tr>',
        '<tr><th colspan="5">Tax: not included (add your rate)</th><td colspan="2">-</td></tr>')
      .swap('change-orders.html', 'This change order, including stated tax', 'This change order before any tax not yet included')
      .swap('change-orders.html', 'Original contract (including stated tax)', 'Original contract including stated tax')
      .swap('change-orders.html', 'Revised contract including this CO\'s stated tax', 'Revised contract amount (CO-1 tax not included yet)')
      .swap('change-orders.html', '$308.51', '$285.00')
      .set('index.html', 'data-approved-change-orders', '308.51', '285.00')
      .set('index.html', 'data-revised-contract', '3215.02', '3191.51')
      .set('index.html', 'data-invoiced', '3215.02', '3191.51')
      .set('index.html', 'data-paid', '964.51', '957.45')
      .set('index.html', 'data-balance-due', '2250.51', '2234.06')
      .sub('index.html', /(<h2 id="calc-title">[^<]*<\/h2>\s*<p>)[^<]*(<\/p>)/,
        '$1CO-1 tax is not included yet (no rate given). Balance due = revised contract amount − payments received; invoice tax billed is already included and is not added again.$2')
      // Visible overview money follows the data attributes above.
      .swap('index.html', '$3,215.02', '$3,191.51')
      .swap('index.html', '$2,250.51', '$2,234.06')
      .swap('index.html', '$964.51', '$957.45')
      .swap('index.html', '+$308.51 incl. tax', '+$285.00, tax not included yet')
      .swap('index.html', '+$308.51', '+$285.00')
      .swap('index.html', ', incl. $23.51 tax', ', tax not included yet')
      .set('invoices.html', 'data-invoiced-to-date', '3215.02', '3191.51')
      .set('invoices.html', 'data-paid-to-date', '964.51', '957.45')
      .set('invoices.html', 'data-unpaid-on-invoices', '2250.51', '2234.06')
      .set('invoices.html', 'data-job-balance-due', '2250.51', '2234.06')
      .swap('invoices.html',
        '<div class="stat"><b data-contract-total-incl-tax="3215.02">$3,215.02</b><span>Contract total including stated tax</span></div>',
        '<div class="stat"><b data-contract-total="3191.51" data-contract-tax-status="source-rate-not-given">$3,191.51</b><span>Contract total (CO-1 tax not included yet)</span></div>')
      .set('invoices.html', 'data-amount', '964.51', '957.45')
      .set('invoices.html', 'data-amount', '2250.51', '2234.06')
      .set('invoices.html', 'data-tax-billed', '73.51', '66.45')
      .set('invoices.html', 'data-tax-billed', '171.51', '155.06')
      .set('invoices.html', 'data-paid', '964.51', '957.45')
      .set('invoices.html', 'data-balance', '2250.51', '2234.06')
      .set('invoices.html', 'data-amount-due', '2250.51', '2234.06')
      .set('invoices.html', 'data-tax', '245.02', '221.51')
      .set('invoices.html', 'data-total', '3215.02', '3191.51')
      .set('invoices.html', 'data-step', '964.51', '957.45')
      .set('invoices.html', 'data-step', '-964.51', '-957.45')
      .swap('invoices.html', '$3,215.02', '$3,191.51')
      .swap('invoices.html', '$964.51', '$957.45')
      .swap('invoices.html', '$2,250.51', '$2,234.06')
      .swap('invoices.html', '$245.02', '$221.51')
      .swap('invoices.html', '$73.51', '$66.45')
      .swap('invoices.html', '$171.51', '$155.06')
      .swap('invoices.html', "Contract total, including each source document's stated tax", 'Contract total')
      .swap('invoices.html', '<h3>Flags</h3>\n<ul>', '<h3>Flags</h3>\n<ul><li>CO-1 tax is not included yet (no rate given).</li>')
      .set('index.html', 'data-co-effect', '308.51', '285.00')
      .swap('invoices.html', 'estimate $221.51 + CO-1 $23.51 (8.25%)', 'estimate $221.51; CO-1 tax is not included yet')
      .swap('invoices.html', 'and approved CO-1\'s own tax ($23.51 at 8.25% on $285.00, rounded once): $2,906.51 + $308.51', 'and approved CO-1\'s tax is not included yet: $2,906.51 + $285.00')
      .swap('invoices.html', 'less unused material allowance (approved Dec 29, 2026; net of', 'less unused material allowance (approved Dec 29, 2026; Tax: not included (add your rate); net of');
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
      .set('invoices.html', 'data-tax-billed', '171.51', '148.00')
      // The overview's visible money, paid bar and lifecycle follow the documents too.
      .swap('index.html', '$3,215.02', '$2,906.51')
      .swap('index.html', '$2,250.51', '$1,942.00')
      .swap('index.html', '30.00', '33.18').swap('index.html', '70.00', '66.82')
      .swap('index.html', '<li data-step="change-orders" data-state="done">', '<li data-step="change-orders" data-state="current">')
      .swap('index.html', '<li data-step="progress" data-state="current">', '<li data-step="progress" data-state="next">')
      .swap('index.html', '<p>5 of 7</p>', '<p>3 of 7</p>')
      .swap('index.html', '<b>Change orders</b><span class="step-status">Done</span>', '<b>Change orders</b><span class="step-status">Current</span>')
      .swap('index.html', '<b>Progress</b><span class="step-status">Current</span>', '<b>Progress</b><span class="step-status">Next</span>')
      .swap('index.html', '+$308.51</td></tr>\n<tr class="ledger-total"><th scope="row"><span>Revised', '+$0.00</td></tr>\n<tr class="ledger-total"><th scope="row"><span>Revised');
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
    s.swap('change-orders.html', 'Tax applies at 8.25% to all three net change-order lines', 'Taxes included');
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
      .swap('change-orders.html', 'Tax applies at 8.25% to all three net change-order lines ($285.00)', 'No tax applies to this change order');
    const f = s.failures(s.check().out);
    assert.doesNotMatch(f, /CO-1 (states|has a tax|reports zero|document|rounds|total effect)/);
  });
});

// risk: money — an unknown-rate CO must not be silently recorded or billed as untaxed.
test('not-given CO keeps its pre-tax amount and rejects zero/no-tax invoice treatment', () => {
  withSite((s) => {
    s.markChangeOrderTaxNotGiven();
    const accepted = s.check();
    assert.equal(accepted.code, 0, accepted.out);

    s.swap('change-orders.html', 'Tax: not included (add your rate)', 'Tax: not included (add your rate) — No tax applies to this change order');
    const falseNoTax = s.check();
    assert.equal(falseNoTax.code, 1, falseNoTax.out);
    assert.match(s.failures(falseNoTax.out), /with an unspecified rate is not labeled no tax/);

    s.swap('change-orders.html', 'Tax: not included (add your rate) — No tax applies to this change order', 'Tax: not included (add your rate)');
    s.swap('change-orders.html', 'data-co-tax-rate="not-given" data-co-total="285.00"', 'data-co-tax-rate="not-given" data-co-tax="0.00" data-co-total="285.00"');
    const zeroTax = s.check();
    assert.equal(zeroTax.code, 1, zeroTax.out);
    assert.match(s.failures(zeroTax.out), /CO-1 with a not-given rate has no taxable subtotal or tax amount/);

    s.drop('change-orders.html', ' data-co-tax="0.00"')
      .swap('invoices.html', 'Tax: not included (add your rate)', 'Tax: none');
    const invoice = s.check();
    assert.equal(invoice.code, 1, invoice.out);
    assert.match(s.failures(invoice.out), /invoice does not falsely state that CO-1 has no tax/);
  });
});

// risk: money — a no-rate change order must not be carried as zero tax or omitted from the final invoice.
test('not-given CO rejects a zero tax row, contradictory wording, and missing invoice carry', () => {
  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('change-orders.html',
        '<tr><th colspan="5">Tax: not included (add your rate)</th><td colspan="2">-</td></tr>',
        '<tr><th colspan="5">Tax</th><td class="num">$0.00</td><td></td></tr>');
    const zeroRow = s.check();
    assert.equal(zeroRow.code, 1, zeroRow.out);
    assert.match(s.failures(zeroRow.out), /CO-1 with an unspecified rate has no tax amount row/);
  });

  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('change-orders.html', 'This change order before any tax not yet included', 'This change order including stated tax');
    const inclusiveLabel = s.check();
    assert.equal(inclusiveLabel.code, 1, inclusiveLabel.out);
    assert.match(s.failures(inclusiveLabel.out), /CO-1 with an unspecified rate does not label a total as including stated tax/);

    s.swap('change-orders.html', 'This change order including stated tax', 'This change order before any tax not yet included')
      .swap('change-orders.html', 'Tax: not included (add your rate)', 'Tax applies at 8.25% to these lines');
    const statedRate = s.check();
    assert.equal(statedRate.code, 1, statedRate.out);
    assert.match(s.failures(statedRate.out), /CO-1 with an unspecified rate does not claim tax applies at a numeric rate/);
  });

  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('invoices.html', 'Change order CO-1:', 'CO-1:')
      .swap('invoices.html', '; Tax: not included (add your rate)', '')
      .swap('invoices.html', 'CO-1: Flashing and underlayment replacement, less unused material allowance (approved Dec 29, 2026; net of', 'CO-1 Tax: none (approved Dec 29, 2026; net of');
    const noTaxClaim = s.check();
    assert.equal(noTaxClaim.code, 1, noTaxClaim.out);
    assert.match(s.failures(noTaxClaim.out), /invoice does not falsely state that CO-1 has no tax/);
  });

  withSite((s) => {
    s.markChangeOrderTaxNotGiven().swap('invoices.html', 'CO-1', 'CO-10');
    const missingCarry = s.check();
    assert.equal(missingCarry.code, 1, missingCarry.out);
    assert.match(s.failures(missingCarry.out), /a full\/final invoice references CO-1/);
  });
});

// risk: money — the invoice template's own tax-inclusive label must not pass on an invoice carrying a no-rate CO.
for (const label of ['Contract total, including each source document&#39;s stated tax', "Contract total, including each source document's stated tax", 'Contract total including tax']) {
  test(`not-given CO invoice rejects the tax-inclusive label "${label}"`, () => {
    withSite((s) => {
      s.markChangeOrderTaxNotGiven()
        .swap('invoices.html', '<th colspan="5">Contract total</th>', `<th colspan="5">${label}</th>`);
      const r = s.check();
      assert.equal(r.code, 1, r.out);
      assert.match(s.failures(r.out), /invoice carrying CO-1 does not label its total as including stated tax/);
    });
  });
}

// risk: money — negated wording describes a pre-tax total and must not be read as tax-inclusive.
test('not-given CO invoice accepts the negated label "Contract total (not including tax)"', () => {
  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('invoices.html', '<th colspan="5">Contract total</th>', '<th colspan="5">Contract total (not including tax)</th>');
    const r = s.check();
    assert.equal(r.code, 0, r.out);
  });
});

// risk: money — the overview may name several sources whose tax is not included yet in one sentence (real run 89).
test('not-given CO overview accepts a combined source list and still requires the CO to be named', () => {
  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('index.html', 'CO-1 tax is not included yet (no rate given).', 'CO-1 and CO-2 tax are not included yet (no rate given).');
    const r = s.check();
    assert.equal(r.code, 0, r.out);
  });
  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('index.html', 'CO-1 tax is not included yet (no rate given).', 'Some tax is not included yet (no rate given).');
    const r = s.check();
    assert.equal(r.code, 1, r.out);
    assert.match(s.failures(r.out), /CO-1 tax is not included yet/);
  });
});

test('not-given CO invoice carry accepts alternate wording and data-co-ref, but still requires the marker', () => {
  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('invoices.html', 'Change order CO-1:', 'CO-1:');
    const alternateWording = s.check();
    assert.equal(alternateWording.code, 0, s.failures(alternateWording.out));

    s.drop('invoices.html', 'Tax: not included (add your rate)');
    const missingMarker = s.check();
    assert.equal(missingMarker.code, 1, missingMarker.out);
    assert.match(s.failures(missingMarker.out), /invoice carrying CO-1 marks its tax as not included/);
  });

  withSite((s) => {
    s.markChangeOrderTaxNotGiven()
      .swap('invoices.html', 'CO-1', 'source CO')
      // Flags and the Summary still name CO-1 (they are not the carried document line being tested).
      .swap('invoices.html', 'source CO tax is not included yet', 'CO-1 tax is not included yet')
      .swap('invoices.html', '(source CO tax not included yet)', '(CO-1 tax not included yet)')
      .swap('invoices.html', '<section class="doc" id="inv-qa-inv-f1" data-invoice-document="QA-INV-F1">', '<section class="doc" id="inv-qa-inv-f1" data-invoice-document="QA-INV-F1" data-co-ref="CO-1">');
    const dataReference = s.check();
    assert.equal(dataReference.code, 0, s.failures(dataReference.out));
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
