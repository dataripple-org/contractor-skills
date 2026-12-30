// Checker rules tightened in PR #62 (Epic R): money on the job site is exactly right and a wrong page never passes check-job-site.
// Each rule has a recorded passing site (unmodified), bad copies that must fail for that rule's own reason, and good variants that must still pass.
// All fixtures are temp copies of recorded runs 22 (invoice job site) and 89 (no-rate CO and invoice); nothing is written to the repo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SiteCopy } from './lib/site-fixture.mjs';

const RUN22 = 'examples/transcripts/saved-files/22-invoice-job-site/dataripple-jobs';
const RUN89 = 'examples/transcripts/saved-files/89-job-site-no-rate-co-and-invoice/dataripple-jobs';

/** Runs the checker on a mutated copy and demands a failure whose text matches `expected`, absent on the untouched site. */
function assertBad(source, label, mutate, expected) {
  const base = SiteCopy.with(source, (s) => s.check());
  const site = new SiteCopy(source);
  try {
    mutate(site);
    const r = site.check();
    assert.ok(!r.ok, `${label}: must fail`);
    assert.match(r.failText(), expected, `${label}: failed for the wrong reason:\n${r.failText()}`);
    assert.doesNotMatch(base.failText(), expected, `${label}: untouched site already had this failure`);
  } finally { site.dispose(); }
}

function assertGood(source, label, mutate = () => {}) {
  const site = new SiteCopy(source);
  try {
    mutate(site);
    const r = site.check();
    assert.ok(r.ok, `${label}: must pass:\n${r.failText()}`);
  } finally { site.dispose(); }
}

const PROPOSED_ROW = /<tr class="proposed"[^>]*>[\s\S]*?<\/tr>/;

// Story: a draft change order shown as Proposed never moves the contract, and its amount shown to the homeowner is the CO's real amount.
// Asked: 2026-12-29 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md (draft change orders never count in totals; money exactly right).
// Catches: a Proposed ledger row with the wrong sign/amount, or one not tied to a non-approved CO, passing the checker.
test('Proposed ledger rows must reference a non-approved CO and show its exact signed amount', () => {
  assertGood(RUN22, 'untouched run 22 (CO-2 draft shown as Proposed +$280.00)');
  assertBad(RUN22, 'Proposed amount has the opposite sign',
    (s) => s.sub('index.html', PROPOSED_ROW, (row) => row.replace('+$280.00', '-$280.00')),
    /FAIL .*ledger Proposed CO-2 amount matches its change order total/);
  assertBad(RUN22, 'Proposed amount differs from the CO total',
    (s) => s.sub('index.html', PROPOSED_ROW, (row) => row.replace('+$280.00', '+$208.00')),
    /FAIL .*ledger Proposed CO-2 amount matches its change order total/);
  assertBad(RUN22, 'Proposed row has no data-co-ref',
    (s) => s.sub('index.html', PROPOSED_ROW, (row) => row.replace(/\s*data-co-ref="[^"]*"/, '')),
    /FAIL .*ledger Proposed row .* refers to a change order that is still a draft/);
  assertBad(RUN22, 'Proposed row points at an approved CO',
    (s) => s.sub('index.html', PROPOSED_ROW, (row) => row.replace('data-co-ref="CO-2"', 'data-co-ref="CO-1"')),
    /FAIL .*ledger Proposed row CO-1 refers to a change order that is still a draft/);
  assertBad(RUN22, 'Proposed row shows a dash instead of its signed amount',
    (s) => s.sub('index.html', PROPOSED_ROW, (row) => row.replace('<td>+$280.00</td>', '<td>—</td>')),
    /FAIL .*ledger Proposed CO-2 row shows its signed amount/);
});

// Story: every approved change order is visible in the contract ledger with its real money amount.
// Asked: 2026-12-29 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md (money on the job site is exactly right).
// Catches: an approved CO that is missing from the ledger, or listed with a placeholder dash, passing the checker.
test('every approved CO needs its own ledger row with a visible money amount', () => {
  assertGood(RUN89, 'untouched run 89 (CO-1 approved +$780.00)');
  assertBad(RUN89, 'approved CO-1 row shows a dash instead of money',
    (s) => s.swap('index.html', '<td>+$780.00</td></tr>', '<td>—</td></tr>'),
    /FAIL .*ledger has a counted row for approved CO-1/);
  assertBad(RUN22, 'approved CO-1 row shows a dash instead of money',
    (s) => s.swap('index.html', '<td>+$640.00</td></tr>\n<tr class="proposed"', '<td>—</td></tr>\n<tr class="proposed"'),
    /FAIL .*ledger has a counted row for approved CO-1/);
  assertBad(RUN89, 'approved CO-1 has no ledger row at all',
    (s) => s.sub('index.html', /<tr data-co-ref="CO-1"[^>]*>[\s\S]*?<\/tr>\n?/, ''),
    /FAIL .*ledger has a counted row for approved CO-1/);
});

const R202_FLAG = /<li>Tax: the estimate and CO-1 have no tax rate recorded, so their tax is not included yet\.[^<]*<\/li>\n?/;

// Story: unknown tax is flagged honestly; "no tax" is accepted only when that invoice's own totals tax row says so.
// Asked: 2026-12-29 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md (unknown tax is flagged honestly; draft COs never counted).
// Catches: an unrelated "Tax: none" text silencing the estimate-tax flag on an invoice whose rate is unknown.
test('estimate-tax flag is skipped only by the invoice\'s own "Tax: none" totals row', () => {
  const expected = /FAIL .*invoices\.html: Flags warn that estimate tax is not included yet/;
  assertGood(RUN22, 'untouched run 22 (R-201 says Tax: none, R-202 carries the flag)');
  // R-202 loses its estimate flag and only an unrelated line-item cell says "Tax: none".
  assertBad(RUN22, 'unrelated "Tax: none" line-item cell does not excuse R-202',
    (s) => s.sub('invoices.html', R202_FLAG, '')
      .swap('invoices.html', '(approved Jan 8, 2027). Tax: not included (add your rate)</td>', '(approved Jan 8, 2027). Tax: none</td>'),
    expected);
  assertBad(RUN22, 'R-202 without its estimate flag fails even with "no tax" quoted in another flag',
    (s) => s.sub('invoices.html', R202_FLAG, '<li>R-201 was made with "Tax: none".</li>\n'),
    expected);
  // R-201's own totals row with inline markup still counts.
  assertGood(RUN22, '<span>Tax: none</span> in R-201\'s own totals row',
    (s) => s.swap('invoices.html', '<th colspan="5">Tax: none</th>', '<th colspan="5"><span>Tax: none</span></th>'));
  // R-201 loses its "Tax: none" row label: its estimate flag becomes required again.
  assertBad(RUN22, 'R-201 without "Tax: none" needs the estimate flag',
    (s) => s.swap('invoices.html', '<th colspan="5">Tax: none</th>', '<th colspan="5">Tax</th>'),
    expected);
  // R-201's totals row also says the rate is not given: that contradicts "no tax", so the flag is required.
  assertBad(RUN22, 'Tax: none row with data-tax-rate="not-given" does not excuse R-201',
    (s) => s.swap('invoices.html', '<td class="num" data-tax="0.00">$0.00</td></tr>', '<td class="num" data-tax="0.00" data-tax-rate="not-given">$0.00</td></tr>'),
    expected);
});

// Story: unknown tax is flagged honestly, per source, in the flag that actually says it.
// Asked: 2026-12-29 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md (unknown tax is flagged honestly).
// Catches: a flag that never names CO-1, or splits the source name and "not included" over different bullets, passing.
test('a tax flag must name each source in the same Flags item as "not included"; nested lists count for their parent', () => {
  assertBad(RUN22, 'CO-1 dropped from the tax flag',
    (s) => s.swap('invoices.html', 'the estimate and CO-1 have no tax rate recorded, so their tax is not included yet', 'the estimate has no tax rate recorded, so its tax is not included yet'),
    /FAIL .*invoices\.html: Flags warn that CO-1 tax is not included yet/);
  assertBad(RUN89, 'source names and "not included" split across different Flags items',
    (s) => s.sub('invoices.html', /<li>Tax is not included for the estimate or for CO-1[^<]*<\/li>/, '<li>The estimate and CO-1 are listed on this invoice.</li>\n<li>Tax is not included because no rate was given.</li>'),
    /FAIL .*invoices\.html: Flags warn that (?:estimate|CO-1) tax is not included yet/);
  assertGood(RUN22, 'nested Estimate / CO-1 list under one "not included yet" flag',
    (s) => s.sub('invoices.html', R202_FLAG, '<li>Tax is not included yet for these sources (no rate recorded):<ul><li>Estimate</li><li>CO-1</li></ul></li>\n'));
});
