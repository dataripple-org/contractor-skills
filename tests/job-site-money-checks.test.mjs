// Epic R fix round 1: the job-site checker accepts every honest page and fails wrong money.
// Honest sites (all-To-price, overpaid, over-billed, draft invoices) are derived from recorded example sites in a temp dir;
// each mutation changes ONE thing a homeowner would notice and must fail for its own reason. Nothing is written to the repo.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SiteCopy } from './lib/site-fixture.mjs';
import { AllToPriceSite, ROOF, dated, overBilled, overpaid } from './lib/money-variants.mjs';

const MODES = [{ fullRefresh: false, name: 'default' }, { fullRefresh: true, name: '--full-refresh' }];

function build(make) { return make(); }

function assertHonest(make, label) {
  for (const mode of MODES) {
    const site = build(make);
    try {
      const r = site.check({ fullRefresh: mode.fullRefresh });
      assert.ok(r.ok, `${label} (${mode.name}) must pass with 0 FAIL:\n${r.failText()}`);
      assert.equal(r.fails.length, 0, `${label} (${mode.name}) has FAIL lines`);
    } finally { site.dispose(); }
  }
}

function assertWrong(make, label, mutate, expected) {
  for (const mode of MODES) {
    const site = build(make);
    try {
      mutate(site);
      const r = site.check({ fullRefresh: mode.fullRefresh });
      assert.ok(!r.ok, `${label} (${mode.name}): must fail`);
      assert.match(r.failText(), expected, `${label} (${mode.name}): failed for the wrong reason:\n${r.failText()}`);
    } finally { site.dispose(); }
  }
}

const draft = () => dated(new SiteCopy(ROOF));
const credit = () => dated(overpaid(new SiteCopy(ROOF)));
const over = () => dated(overBilled(new SiteCopy(ROOF)));
const toPrice = () => new AllToPriceSite();

// Story: the checker ships accepting every honest page, whatever the money situation (draft invoice, overpaid, over-billed, nothing priced yet).
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7 (via the Product Owner, tester job agent-job-1798616112585-300).
// Catches: the checker failing a correct page so the contractor can never get a clean job site.
test('honest all-To-price, draft-invoice, overpaid and over-billed sites pass with 0 FAIL in default and --full-refresh', () => {
  assertHonest(toPrice, 'all-To-price job with an unknown contract');
  assertHonest(draft, 'draft final invoice');
  assertHonest(credit, 'overpaid job (credit due)');
  assertHonest(over, 'over-billed job (invoiced above contract)');
  // The legacy flag markup is still honest.
  assertHonest(() => credit().swap('index.html', '<p class="money-flag"><b>Flag:</b>', '<p class="note"><b>Flag:</b>'), 'overpaid with a legacy note flag');
  // The overpaid site carries the credit as the signed data-balance-due="-660.00" on the overview, the root card and the invoice summary.
});

// Story: an all-To-price job never claims a contract amount, so $0.00, Paid in full, Estimated or a current deposit are wrong money.
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7.
// Catches: an unknown contract shown as $0.00 / paid in full / estimated, or the deposit offered before anything is priced.
test('an all-To-price job fails on a $0.00 contract, Paid in full, status Estimated or a current deposit', () => {
  assertWrong(toPrice, '$0.00 contract invented',
    (s) => s.sub('index.html', /<p class="balance-amount">[\s\S]*?<\/p>/, '<p class="balance-amount"><strong data-balance-due="0.00">$0.00</strong><span>of <b data-revised-contract="0.00">$0.00</b> revised contract</span></p>', 'palm-key'),
    /FAIL\s+.*index\.html/);
  assertWrong(toPrice, 'status Estimated',
    (s) => { s.swap('index.html', 'data-job-status="Inspected">Inspected', 'data-job-status="Estimated">Estimated', 'palm-key'); },
    /FAIL .*status/);
  assertWrong(toPrice, 'status Paid in full',
    (s) => { s.swap('index.html', 'data-job-status="Inspected">Inspected', 'data-job-status="Paid in full">Paid in full', 'palm-key'); },
    /FAIL .*status/);
  assertWrong(toPrice, 'deposit marked current',
    (s) => s.swap('index.html', 'data-step="deposit" data-state="next"', 'data-step="deposit" data-state="current"', 'palm-key'),
    /FAIL .*lifecycle (?:deposit|estimate) state/);
  assertWrong(toPrice, 'What\'s next asks for the deposit instead of pricing',
    (s) => s.sub('index.html', /<span class="next-action">Price the[^<]*<\/span>/, '<span class="next-action">Invoice the deposit</span>', 'palm-key'),
    /FAIL .*What's next names pricing all 3 To price lines/);
});

// Story: the contractor's money numbers are exactly right: wrong balance, Still owed, next-step amount, or paid percent never pass.
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7.
// Catches: a page showing a number that disagrees with the invoice ledger.
test('wrong balance, Still owed, What\'s next amount and paid-bar percent each fail', () => {
  assertWrong(draft, 'wrong balance due',
    (s) => s.swap('index.html', '<strong data-balance-due="6340.00">$6,340.00</strong>', '<strong data-balance-due="6430.00">$6,430.00</strong>'),
    /FAIL .*hero balance due/);
  assertWrong(draft, 'wrong Still owed',
    (s) => s.swap('index.html', 'Still owed <b>$6,340.00</b>', 'Still owed <b>$6,430.00</b>'),
    /FAIL .*visible balance legend amount equals the absolute recomputed balance \(6340\.00\)/);
  assertWrong(draft, 'wrong What\'s next draft amount',
    (s) => s.swap('index.html', 'Draft for $6,340.00', 'Draft for $6,430.00'),
    /FAIL .*What's next amount for invoice 1203 matches its draft amount \(6340\.00\)/);
  assertWrong(draft, 'wrong paid-bar aria percent',
    (s) => s.swap('index.html', '68.61 percent', '86.61 percent'),
    /FAIL .*paid-bar aria-label percent matches the reconciled invoice ledger \(68\.61%, page says 86\.61\)/);
});

// Story: an overpayment or over-invoice is never hidden: the page must show a visible flag.
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7.
// Catches: a credit due or an invoiced total above the contract with no flag for the homeowner/contractor to see.
test('a missing credit flag, a missing over-invoice flag, or a wrong credit sign fails', () => {
  const flag = /<p class="money-flag">[\s\S]*?<\/p>/;
  assertWrong(credit, 'overpaid without its credit flag', (s) => s.sub('index.html', flag, ''), /FAIL .*overpayment has a visible credit flag/);
  assertWrong(over, 'over-invoiced without its flag', (s) => s.sub('index.html', flag, ''), /FAIL .*invoiced amount above contract has a separate visible flag/);
  assertWrong(credit, 'credit flag that is not the money-flag / Flag: markup',
    (s) => s.sub('index.html', flag, '<p>Credit due $660.00. Confirm how the credit should be applied.</p>'), /FAIL .*overpayment has a visible credit flag/);
  assertWrong(credit, 'signed credit attribute turned positive on the overview',
    (s) => s.swap('index.html', '<td data-balance-due="-660.00">-$660.00</td>', '<td data-balance-due="660.00">$660.00</td>'),
    /FAIL .*(?:ledger data-balance-due|Balance due)/);
});

// Story: draft invoices always say they are for the customer's review; the root page says when the job was last updated.
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7.
// Catches: a draft invoice page with no review banner, or a root Updated date older than the latest dated page.
test('a missing draft banner or a stale root Updated date fails', () => {
  assertWrong(draft, 'draft invoice without the review banner',
    (s) => s.swap('invoices.html', 'Draft invoices are for your review. ', 'Sent and paid rows reflect what you told me. '),
    /FAIL .*draft invoices have the exact review banner/);
  // Stale root date: a WARN by default (the root page is refreshed by a full refresh), a hard FAIL with --full-refresh.
  const stale = /index\.html: Updated date matches the latest dated job document \(2026-12-30; page says 2026-12-07\)/;
  const site = draft();
  try {
    site.rootWrite(site.rootRead().replace('Updated Dec 30, 2026', 'Updated Dec 7, 2026'));
    const normal = site.check();
    assert.ok(normal.ok, `default mode only warns about a stale root date:\n${normal.failText()}`);
    assert.match(normal.warnText(), stale, 'default mode must warn about the stale root date');
    const full = site.check({ fullRefresh: true });
    assert.ok(!full.ok, '--full-refresh must fail a stale root date');
    assert.match(full.failText(), stale);
  } finally { site.dispose(); }
});

// Story: What's next never silently drops an open invoice; its amount is tied to that invoice by id/anchor.
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7; Opus review of PR #66 (manager message, same day).
// Catches: a draft or sent invoice with a balance that no What's next item points at, so the amount check is skipped.
test('an open draft invoice with no What\'s next item referencing it fails', () => {
  assertWrong(draft, 'What\'s next no longer mentions invoice 1203',
    (s) => s.sub('index.html', /<li><a href="invoices\.html#inv-1203">[\s\S]*?<\/li>/, '<li><a href="estimate.html"><span class="next-action">Review the estimate</span><span class="next-detail">Check the numbers.</span></a></li>'),
    /FAIL .*1203/);
});

// Story: a credit and an invoice over the contract are two separate problems and each needs its own visible flag.
// Asked: 2026-12-30 · Source: Epic R brief + EPIC-R-ACCEPTANCE.md R7; Opus review of PR #66 (manager message, same day).
// Catches: one flag that tries to cover both, hiding one of the problems.
test('an overpaid, over-invoiced job needs two distinct money flags', () => {
  const both = () => {
    const s = credit();
    // Final invoice 1203 is $8,360.00 (not the $6,340.00 left) and paid in full: invoiced and paid $22,220.00 on a $20,200.00 contract.
    const edit = (page, pairs) => { for (const [from, to] of pairs) s.swap(page, from, to); };
    edit('invoices.html', [
      ['data-amount="6340.00" data-tax-billed="0.00" data-paid="7000.00" data-balance="-660.00"', 'data-amount="8360.00" data-tax-billed="0.00" data-paid="8360.00" data-balance="0.00"'],
      ['<td class="num">$6,340.00</td><td class="num">$7,000.00</td><td class="num">-$660.00</td>', '<td class="num">$8,360.00</td><td class="num">$8,360.00</td><td class="num">$0.00</td>'],
      ['<td class="num" data-amount-due="6340.00">$6,340.00</td>', '<td class="num" data-amount-due="8360.00">$8,360.00</td>'],
      ['<b data-invoiced-to-date="20200.00">$20,200.00</b>', '<b data-invoiced-to-date="22220.00">$22,220.00</b>'],
      ['<b data-paid-to-date="20860.00">$20,860.00</b>', '<b data-paid-to-date="22220.00">$22,220.00</b>'],
      ['<b data-unpaid-on-invoices="-660.00">-$660.00</b>', '<b data-unpaid-on-invoices="0.00">$0.00</b>'],
      ['<b data-job-balance-due="-660.00">-$660.00</b>', '<b data-job-balance-due="-2020.00">-$2,020.00</b>'],
    ]);
    edit('index.html', [
      ['<td data-invoiced="20200.00">$20,200.00</td>', '<td data-invoiced="22220.00">$22,220.00</td>'],
      ['data-paid="20860.00">$20,860.00</b> · 103.27%', 'data-paid="22220.00">$22,220.00</b> · 110.00%'],
      ['<td data-paid="20860.00">$20,860.00</td>', '<td data-paid="22220.00">$22,220.00</td>'],
      ['$20,860.00 of $20,200.00, 103.27 percent" data-paid-percent="103.27"', '$22,220.00 of $20,200.00, 110.00 percent" data-paid-percent="110.00"'],
      ['data-balance-due="-660.00">-$660.00</strong>', 'data-balance-due="-2020.00">-$2,020.00</strong>'],
      ['<td data-balance-due="-660.00">-$660.00</td>', '<td data-balance-due="-2020.00">-$2,020.00</td>'],
      ['Credit <b>$660.00</b>', 'Credit <b>$2,020.00</b>'],
      ['Credit due $660.00. Confirm', 'Credit due $2,020.00. Confirm'],
      ['has a $660.00 credit due', 'has a $2,020.00 credit due'],
      ['$660.00 credit due', '$2,020.00 credit due'],
    ]);
    s.rootWrite(s.rootRead().replace('<span data-balance-due="-660.00">Credit due $660.00</span>', '<span data-balance-due="-2020.00">Credit due $2,020.00</span>'));
    s.swap('index.html', '</p>\n<p class="money-flag"><b>Flag:</b> Credit due', '</p>\n<p class="money-flag"><b>Flag:</b> Invoiced $22,220.00 exceeds the revised contract of $20,200.00 by $2,020.00.</p>\n<p class="money-flag"><b>Flag:</b> Credit due');
    return s;
  };
  assertHonest(both, 'overpaid and over-invoiced with two flags');
  assertWrong(both, 'one flag tries to cover both',
    (s) => s.sub('index.html', /<p class="money-flag"><b>Flag:<\/b> Invoiced[\s\S]*?<\/p>\n<p class="money-flag"><b>Flag:<\/b> Credit due[\s\S]*?<\/p>/,
      '<p class="money-flag"><b>Flag:</b> Credit due $2,020.00 and invoiced $22,220.00 exceeds the revised contract by $2,020.00.</p>'),
    /FAIL .*invoiced amount above contract has a separate visible flag/);
  assertWrong(both, 'over-invoice flag missing, only the credit flag remains',
    (s) => s.sub('index.html', /<p class="money-flag"><b>Flag:<\/b> Invoiced[\s\S]*?<\/p>\n/, ''),
    /FAIL .*invoiced amount above contract has a separate visible flag/);
});

// Story: the checker must not be fooled by wording that only looks like money: a $0.00 contract total on an all-To-price job, a negated flag, or a hero that says the wrong thing.
// Asked: 2026-12-30 · Source: Jonathon's Epic R fix round 1 (via the Product Owner and the Coding Manager brief, same day).
// Catches: the four false-accepts closed in PR #70: each page below used to pass and shows wrong money to the homeowner.
test('fix round 1: false-accept pages fail for their own reason, honest credit and over-invoice flags still pass', () => {
  const flag = /<p class="money-flag">[\s\S]*?<\/p>/;
  // 1. All-To-price job that shows a Contract total row of $0.00 (data-total="0.00" and visible $0.00).
  assertWrong(toPrice, 'all-To-price estimate with a $0.00 Contract total row',
    (s) => s.sub('estimate.html', /<p class="note">Every line still needs a price[^<]*<\/p>/,
      '<table class="totals"><tr><th>Contract total</th><td data-total="0.00">$0.00</td></tr></table>', 'palm-key'),
    /FAIL .*all-To-price estimate has no numeric contract total/);
  // 2. Credit whose only flag says "No credit due."
  assertWrong(credit, 'credit with a negated credit flag',
    (s) => s.sub('index.html', flag, '<p class="money-flag"><b>Flag:</b> No credit due.</p>'),
    /FAIL .*overpayment has a visible credit flag/);
  // 3. Invoiced above contract whose only flag says "No invoice exceeds the revised contract."
  assertWrong(over, 'over-invoice with a negated flag',
    (s) => s.sub('index.html', flag, '<p class="money-flag"><b>Flag:</b> No invoice exceeds the revised contract.</p>'),
    /FAIL .*invoiced amount above contract has a separate visible flag/);
  // 4. Credit whose hero title says Balance due (Credit due appears only inside the flag).
  assertWrong(credit, 'credit with a hero titled Balance due',
    (s) => s.swap('index.html', '<p class="eyebrow" id="balance-title">Credit due</p>', '<p class="eyebrow" id="balance-title">Balance due</p>'),
    /FAIL .*hero's own balance title says Credit due/);
  // Honest wording still passes (these are the recorded fixtures' own flags).
  for (const [make, re] of [[credit, /Credit due \$660\.00\. Confirm how the credit should be applied\./], [over, /Invoiced \$22,220\.00 exceeds the revised contract of \$20,200\.00 by \$2,020\.00\./]]) {
    const s = make();
    try { assert.match(s.read('index.html'), re); } finally { s.dispose(); }
  }
  assertHonest(credit, 'honest credit flag');
  assertHonest(over, 'honest over-invoice flag');
  assertHonest(toPrice, 'honest all-To-price page');
});
