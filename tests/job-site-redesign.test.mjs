// Epic R (contractor job site redesign) regression tests. Each story has a recorded-site "good" case that must pass
// check-job-site and mutated "bad" cases that must fail for that story's own reason (the specific FAIL text is asserted,
// so a mutation can't pass by breaking everything). All fixtures are temp copies; nothing is written to the repo.
// Asked: 2026-12-30 · Source: Epic R brief EPIC-R-BRIEF.md and EPIC-R-ACCEPTANCE.md R1-R10 (Jonathon); Epic Q rules still bind.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Repo } from './lib/repo.mjs';
import { SiteCopy } from './lib/site-fixture.mjs';
import { InspectionOnlySite } from './lib/inspection-only-site.mjs';
import { JobSiteChecker, JobSiteFolder, JobStatusCheck, CheckLog, Money } from '../scripts/check-job-site.mjs';

const ROOF = 'examples/job-site/roof-showcase/site/dataripple-jobs';
const ROOF_JOB = 'larkspur';
const TWO_JOBS = 'examples/job-site/site/dataripple-jobs';
const TAXED = 'examples/job-site/taxed-job-site/site/dataripple-jobs';

/** One bad-case run: copy `source`, apply `mutate`, and demand a failure whose text matches `expected` and was absent before. */
class Mutant {
  constructor(source) { this.source = source; this.base = SiteCopy.with(source, (s) => s.check()); }
  assertGood() { assert.ok(this.base.ok, `the unmodified site must pass:\n${this.base.failText()}`); return this; }
  assertFails(label, mutate, expected, opts) {
    const site = new SiteCopy(this.source);
    try {
      mutate(site);
      const r = site.check(opts);
      assert.ok(!r.ok, `${label}: must fail`);
      assert.match(r.failText(), expected, `${label}: failed for the wrong reason:\n${r.failText()}`);
      assert.doesNotMatch(this.base.failText(), expected, `${label}: the unmodified site already had this failure`);
    } finally { site.dispose(); }
    return this;
  }
}

/** Sets one lifecycle step's machine state and its visible status word together. */
function setStep(site, step, state, hint) {
  const word = { done: 'Done', current: 'Current', next: 'Next', skipped: 'Skipped' }[state];
  return site.sub('index.html', new RegExp(`(<li data-step="${step}" data-state=")[a-z]+("><span class="step-dot"[^>]*></span><b>[^<]*</b><span class="step-status">)[A-Za-z]+(</span>)`), `$1${state}$2${word}$3`, hint);
}

// Story: the contractor sees the true amount still owed on a job, a paid bar, and a ledger whose dollars add up to the cent.
// Asked: 2026-12-30 · Source: Epic R brief (balance hero + paid bar + ledger); acceptance R2-R4.
// Catches: a hero, legend, paid percent or ledger amount that disagrees with revised contract − paid.
test('balance hero, paid bar, legend and ledger must show revised − paid to the cent', () => {
  const m = new Mutant(ROOF).assertGood();
  m.assertFails('hero shows the wrong visible balance',
    (s) => s.swap('index.html', '<strong data-balance-due="6340.00">$6,340.00</strong>', '<strong data-balance-due="6340.00">$6,000.00</strong>', ROOF_JOB),
    /FAIL .*hero balance due visible money matches/);
  m.assertFails('hero balance data attribute off by a cent',
    (s) => s.swap('index.html', '<strong data-balance-due="6340.00">', '<strong data-balance-due="6340.01">', ROOF_JOB),
    /FAIL .*hero balance due data attribute matches the recomputed ledger amount/);
  m.assertFails('legend says Credit while money is still owed',
    (s) => s.swap('index.html', 'Still owed <b>$6,340.00</b>', 'Credit <b>$6,340.00</b>', ROOF_JOB),
    /FAIL .*balance legend uses Still owed/);
  m.assertFails('paid percent is off by a hundredth',
    (s) => s.set('index.html', 'data-paid-percent', '68.61', '68.60', ROOF_JOB),
    /FAIL .*paid-share legend percent data attribute/);
  m.assertFails('ledger paid amount shows the wrong dollars',
    (s) => s.swap('index.html', '<td data-paid="13860.00">$13,860.00</td>', '<td data-paid="13860.00">$13,000.00</td>', ROOF_JOB),
    /FAIL .*ledger data-paid visible money matches/);
  m.assertFails('legend paid dollars disagree with payments',
    (s) => s.swap('index.html', 'Paid <b data-paid="13860.00">$13,860.00</b>', 'Paid <b data-paid="13860.00">$13,000.00</b>', ROOF_JOB),
    /FAIL .*visible paid amount in the legend matches/);
});

test('paid percent rounds half away from zero: 6754 of 8000 is 84.43', () => {
  // Catches: a half-cent percent rounded the wrong way (84.42) so the legend disagrees with the data by a hundredth.
  assert.equal(Money.percent(6754, 8000), 84.43);
  assert.equal(Money.percent(-6754, 8000), -84.43);
  assert.equal(Money.percent(0, 8000), 0);
});

// Story: Invoiced counts every invoice including drafts; only approved change orders change the contract; balance = revised − paid,
// and invoice tax already inside an invoice is never added a second time.
// Asked: 2026-12-30 · Source: Epic R brief (money rules) and Epic Q acceptance Q14; acceptance R3.
// Catches: invoiced excluding a draft, a CO counted before approval, or tax added on top of the invoice amounts.
test('ledger counts drafts as invoiced, only approved COs, and never adds invoice tax twice', () => {
  const roof = new Mutant(ROOF).assertGood();
  roof.assertFails('Invoiced leaves out the draft final invoice',
    (s) => s.swap('index.html', '<td data-invoiced="20200.00">$20,200.00</td>', '<td data-invoiced="13860.00">$13,860.00</td>', ROOF_JOB),
    /FAIL .*Invoiced (?:data attribute|visible money)/);
  roof.assertFails('Approved change orders leaves out an approved CO',
    (s) => s.swap('index.html', '<td data-approved-change-orders="1750.00">$1,750.00</td>', '<td data-approved-change-orders="1140.00">$1,140.00</td>', ROOF_JOB),
    /FAIL .*Approved change orders (?:data attribute|visible money)/);
  const taxed = new Mutant(TAXED).assertGood();
  taxed.assertFails('balance adds the invoice tax on top',
    (s) => s.set('index.html', 'data-balance-due', '2250.51', '2324.02', 'qa-fix1').swap('index.html', '$2,250.51', '$2,324.02', 'qa-fix1'),
    /FAIL .*Balance due (?:data attribute|visible money)/);
});

// Story: the status pill tells the truth about the job; an unpaid or unpriced job is never "Paid in full" and overpayment shows as credit.
// Asked: 2026-12-30 · Source: Epic R brief (fixed status vocabulary derived from documents); job-site-pages.md status rules.
// Catches: a pill that claims Paid in full on an unpaid, to-price or $0 job, or hides an overpayment.
test('status pill derives from the documents, and an unpaid job is never Paid in full', () => {
  const m = new Mutant(ROOF).assertGood();
  m.assertFails('unpaid job pill claims Paid in full on its overview',
    (s) => s.sub('index.html', /<span class="status-pill" data-job-status="Final invoice drafted">Final invoice drafted<\/span>/, '<span class="status-pill" data-job-status="Paid in full">Paid in full</span>', ROOF_JOB),
    /FAIL .*page status pill derives from the job documents as "Final invoice drafted" \(data says Paid in full/);
});

/** Adds one fully paid invoice row (`amount`) to the roof job in the two-jobs site and returns the checker's derived status. */
class StatusProbe {
  static derive(mutate) {
    const site = new SiteCopy(TWO_JOBS);
    try {
      mutate(site);
      const folder = new JobSiteFolder(site.root);
      return new JobStatusCheck(folder, new CheckLog()).expected(site.job('palm-key'));
    } finally { site.dispose(); }
  }
  static paidInvoice(site, amount) {
    const row = `<tr data-invoice="9001" data-type="full" data-status="paid" data-amount="${amount}" data-tax-billed="0.00" data-paid="${amount}" data-balance="0.00"><td>9001</td></tr>`;
    site.swap('invoices.html', '<p class="empty">', `<table><tbody>${row}</tbody></table><p class="empty">`, 'palm-key');
  }
}

test('derived status: fully paid is Paid in full only when priced; to-price and $0 estimates never are; overpaid is credit', () => {
  // Catches: a still-to-price (1 line "to confirm") or $0 estimate marked Paid in full; an overpayment not shown as credit.
  const paid = (s) => StatusProbe.paidInvoice(s, '7348.00');
  assert.notEqual(StatusProbe.derive(paid), 'Paid in full', 'an estimate with a line still to price is not payable in full');
  assert.equal(StatusProbe.derive((s) => { paid(s); s.swap('estimate.html', 'class="to-price"', 'class="priced"', 'palm-key'); }), 'Paid in full', 'a fully priced, fully paid job is Paid in full');
  assert.notEqual(StatusProbe.derive((s) => s.set('estimate.html', 'data-total', '7348.00', '0.00', 'palm-key')), 'Paid in full', 'a $0 estimate is not a payable contract');
  assert.equal(StatusProbe.derive((s) => StatusProbe.paidInvoice(s, '8000.00')), 'Overpaid, credit due');
});

// Story: the lifecycle strip shows exactly one current step, a fresh estimate points at the deposit, and an inspection-only job sits at step 2 of 7.
// Asked: 2026-12-30 · Source: Epic R brief (7-step lifecycle strip); acceptance R5.
// Catches: two "current" steps, a fresh estimate whose current step isn't the deposit, or a wrong "N of 7".
test('lifecycle strip: exactly one current step, fresh estimate is at the deposit', () => {
  const roof = new Mutant(ROOF).assertGood();
  roof.assertFails('two steps both current',
    (s) => setStep(s, 'paid-in-full', 'current', ROOF_JOB),
    /FAIL .*lifecycle has one current step/);
  roof.assertFails('no step is current while work remains',
    (s) => setStep(s, 'final-invoice', 'next', ROOF_JOB),
    /FAIL .*lifecycle has one current step/);
  const fresh = new Mutant(TWO_JOBS).assertGood();
  const bath = 'hall-bathroom';
  assert.match(SiteCopy.with(TWO_JOBS, (s) => s.read('index.html', bath)), /data-step="deposit" data-state="current"/, 'a fresh estimate with no invoices has the deposit as its current step');
  fresh.assertFails('fresh estimate skips ahead to progress',
    (s) => { setStep(s, 'deposit', 'next', bath); setStep(s, 'progress', 'current', bath); },
    /FAIL .*lifecycle deposit state follows the job documents \(current, page says next\)/);
});

test('inspection-only job: 2 of 7, estimate is the current step, hero says Not given', () => {
  const site = new InspectionOnlySite();
  try {
    const good = site.check();
    assert.ok(good.ok, good.failText());
    const html = site.read('index.html', InspectionOnlySite.HINT);
    assert.match(html, /<p>2 of 7<\/p>/);
    assert.match(html, /data-step="estimate" data-state="current"/);
    assert.match(html, /<strong>Not given<\/strong>/);
  } finally { site.dispose(); }
  const bad = (label, mutate, expected) => {
    const s = new InspectionOnlySite();
    try {
      mutate(s);
      const r = s.check();
      assert.ok(!r.ok, `${label}: must fail`);
      assert.match(r.failText(), expected, `${label}: wrong reason:\n${r.failText()}`);
    } finally { s.dispose(); }
  };
  bad('position says 4 of 7', (s) => s.swap('index.html', '<p>2 of 7</p>', '<p>4 of 7</p>', InspectionOnlySite.HINT), /FAIL .*lifecycle position is 2 of 7/);
  bad('estimate marked done with no estimate', (s) => setStep(s, 'estimate', 'done', InspectionOnlySite.HINT), /FAIL .*lifecycle estimate state follows the job documents \(current, page says done\)/);
});

// Story: the overview shows one photo card for every image in the job's media folder, no more and no fewer.
// Asked: 2026-12-30 · Source: Epic R brief (photos: one card per image in media/); acceptance R6.
// Catches: a photo that is in media/ but missing from the overview, or a card for an image that isn't there.
test('photos: one overview card per image file in media/', () => {
  const m = new Mutant(ROOF).assertGood();
  m.assertFails('an extra photo has no card',
    (s) => s.write('media/06-extra-photo.jpg', 'not-really-a-jpeg', ROOF_JOB),
    /FAIL .*overview has exactly one photo card per image in media\//);
  m.assertFails('a photo file was deleted but its card stays',
    (s) => s.remove(`${s.job(ROOF_JOB)}/media/05-attic-valley-stain.jpg`),
    /FAIL .*overview has exactly one photo card per image in media\//);
});

// Story: unknown money is shown honestly ("Not given", "tax not included yet"), never as an invented $0.00.
// Asked: 2026-12-30 · Source: Epic R brief (unknown values stay Not given); acceptance R7.
// Catches: a job with no contract amount showing $0.00 balance or revised contract.
test('unknown contract shows Not given, never an invented $0.00', () => {
  const bad = (label, mutate, expected) => {
    const s = new InspectionOnlySite();
    try {
      mutate(s);
      const r = s.check();
      assert.ok(!r.ok, `${label}: must fail`);
      assert.match(r.failText(), expected, `${label}: wrong reason:\n${r.failText()}`);
    } finally { s.dispose(); }
  };
  const h = InspectionOnlySite.HINT;
  bad('hero invents a $0.00 balance', (s) => s.swap('index.html', '<strong>Not given</strong>', '<strong data-balance-due="0.00">$0.00</strong>', h), /FAIL .*hero balance due visibly remains Not given without an invented amount/);
  bad('ledger invents a $0.00 revised contract', (s) => s.swap('index.html', '<td>Not given</td></tr>\n<tr class="ledger-gap">', '<td>$0.00</td></tr>\n<tr class="ledger-gap">', h), /FAIL .*(?:ledger .*visibly says Not given|visible money matches)/);
});

// Story: invoice and change-order runs update only the job folder (Q14); the root card and other jobs' sidebars are refreshed only
// by a full refresh, so default mode WARNs on stale ones and --full-refresh makes them a hard FAIL.
// Asked: 2026-12-28 · Source: Epic Q acceptance Q14 and Epic R brief (--full-refresh); acceptance R9.
// Catches: a stale root card failing a normal invoice run, or a full refresh that leaves a stale card and still passes.
test('default mode warns on a stale root card; --full-refresh fails it; a refreshed card passes both', () => {
  // The stale card is built by mutating the recorded (refreshed) root card, so re-recording the showcase can't change what this tests.
  const FRESH = '<span class="status-pill" data-job-status="Final invoice drafted">Final invoice drafted</span><span class="job-index-money"><span data-balance-due="6340.00">Balance due $6,340.00</span><span data-revised-contract="20200.00">Revised contract $20,200.00</span></span>';
  const STALE = '<span class="status-pill" data-job-status="Inspected">Inspected</span><span class="job-index-money"><span>Balance due Not given</span><span>Revised contract Not given</span></span>';

  const fresh = new SiteCopy(ROOF);
  try {
    assert.ok(fresh.rootRead().includes(FRESH), 'fixture drift: recorded root card changed shape');
    for (const opts of [{}, { fullRefresh: true }]) {
      const r = fresh.check(opts);
      assert.ok(r.ok, `${ROOF_JOB} with a refreshed root card must pass ${opts.fullRefresh ? '--full-refresh' : 'default mode'}:\n${r.failText()}`);
    }
  } finally { fresh.dispose(); }

  const stale = new SiteCopy(ROOF);
  try {
    const root = stale.rootRead();
    assert.ok(root.includes(FRESH), 'fixture drift: recorded root card changed shape');
    stale.rootWrite(root.replace(FRESH, STALE));
    const normal = stale.check();
    assert.ok(normal.ok, normal.failText());
    assert.match(normal.warnText(), /root-card totals are warnings because invoice\/change-order runs update only the job folder/);
    const full = stale.check({ fullRefresh: true });
    assert.ok(!full.ok, '--full-refresh must fail while the root card is stale');
    assert.match(full.failText(), /FAIL .*card balance due does not match its job overview \(6340\); --full-refresh requires the root card to be current/);
  } finally { stale.dispose(); }
});

// Story: the recorded Halvorsen Boise roof showcase shows exactly the numbers the contractor was promised.
// Asked: 2026-12-30 · Source: Epic R brief (roof showcase: original 18,450 + CO-1 1,140 + CO-2 610 = 20,200; paid 5,535 + 8,325; final INV 1203 6,340 draft).
// Catches: a re-recording or checker change that moves the showcase totals.
test('roof showcase totals: 18,450 + 1,140 + 610 = 20,200; paid 13,860; balance 6,340', () => {
  const checker = new JobSiteChecker(new Repo().abs(ROOF)).run();
  const [c] = checker.contracts;
  assert.equal(checker.contracts.length, 1);
  assert.deepEqual(
    { original: c.original, approved: c.approvedChangeOrders, revised: c.revised, invoiced: c.invoiced, paid: c.paid, balanceDue: c.balanceDue },
    { original: 18450, approved: 1750, revised: 20200, invoiced: 20200, paid: 13860, balanceDue: 6340 });
  assert.equal(checker.log.failures, 0);
});

// Story: a job-site run never writes anything outside the dataripple-jobs folder (Q14: nothing outside the job folder).
// Asked: 2026-12-28 · Source: Epic Q acceptance Q14 and Epic R brief (write boundary); recorded runs 22, 76, 77, 78, 89.
// Catches: a recorded run whose Write/Edit tool calls touch a file outside dataripple-jobs/ (the contractor's other files).
/** Every file path a recorded run wrote or edited through its Write/Edit tools. */
class RecordedWrites {
  static paths(jsonl) {
    const out = [];
    for (const line of jsonl.split('\n')) {
      let o;
      try { o = JSON.parse(line); } catch { continue; }
      if (o.type !== 'assistant' || !Array.isArray(o.message?.content)) continue;
      for (const b of o.message.content) {
        if (b?.type === 'tool_use' && ['Write', 'Edit', 'MultiEdit'].includes(b.name) && b.input?.file_path) out.push(String(b.input.file_path));
      }
    }
    return out;
  }
}

test('recorded job-site runs write only inside dataripple-jobs/', () => {
  const repo = new Repo();
  const runs = repo.files().filter((f) => /^examples\/transcripts\/(?:22|76|77|78|89)-[^/]+\.jsonl$/.test(f));
  assert.ok(runs.length >= 5, `expected the five recorded job-site runs, found ${runs.length}`);
  for (const f of runs) {
    const paths = RecordedWrites.paths(repo.read(f));
    assert.ok(paths.length > 0, `${f}: no Write/Edit calls found, so the write boundary was not actually checked`);
    const outside = paths.filter((p) => !/(?:^|\/)dataripple-jobs\//.test(p));
    assert.deepEqual(outside, [], `${f} wrote outside dataripple-jobs/`);
  }
});
