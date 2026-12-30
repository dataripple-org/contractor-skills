// Honest variants of the recorded roof-showcase job site (contract $20,200.00; deposit 1187 + progress 1191 paid; final 1203 a draft).
// Each builder edits a SiteCopy so the whole site stays consistent; the checker must pass them in default and --full-refresh mode.
import { SiteCopy } from './site-fixture.mjs';
import { InspectionOnlySite } from './inspection-only-site.mjs';

export const ROOF = 'examples/job-site/roof-showcase/site/dataripple-jobs';
export const JOB_PAGES = ['index.html', 'invoices.html', 'estimate.html', 'change-orders.html', 'scope.html', 'inspection.html', 'inputs.html', 'after.html'];

/** Swap on every job page that has the text (and the root index when `root`). Throws if nothing had it. */
export function swapEverywhere(site, from, to, { root = true } = {}) {
  let hit = 0;
  for (const page of JOB_PAGES) {
    if (site.read(page).includes(from)) { site.swap(page, from, to); hit += 1; }
  }
  if (root && site.rootRead().includes(from)) { site.rootWrite(site.rootRead().split(from).join(to)); hit += 1; }
  if (!hit) throw new Error(`fixture drift: no page has ${from.slice(0, 80)}`);
}

/** Draft-invoice site plus one dated page header, so the root Updated date has something to be compared with. */
export function dated(site, iso = '2026-12-30', visible = 'Dec 30, 2026') {
  site.swap('invoices.html', '<span>Dec 7, 2026</span><span class="pill status-pill"', `<span data-document-date="${iso}">${visible}</span><span class="pill status-pill"`);
  return site;
}

const ST = 'Final invoice drafted';

/** Final invoice 1203 ($6,340.00) paid with $7,000.00: paid $20,860.00 on a $20,200.00 contract, $660.00 credit due. */
export function overpaid(site) {
  site.swap('invoices.html', 'data-status="draft" data-due-date="2027-01-01" data-amount="6340.00" data-tax-billed="0.00" data-paid="0.00" data-balance="6340.00"',
    'data-status="paid" data-due-date="2027-01-01" data-amount="6340.00" data-tax-billed="0.00" data-paid="7000.00" data-balance="-660.00"');
  site.swap('invoices.html', '<td class="num">$0.00</td><td class="num">$6,340.00</td><td><span class="tag draft">Draft</span></td>', '<td class="num">$7,000.00</td><td class="num">-$660.00</td><td><span class="tag paid">Paid</span></td>');
  site.swap('invoices.html', 'Draft invoices are for your review. ', '');
  swapEverywhere(site, `data-job-status="${ST}"`, 'data-job-status="Overpaid, credit due"');
  swapEverywhere(site, `>${ST}</span>`, '>Overpaid, credit due</span>');
  swapEverywhere(site, `· ${ST}</span>`, '· Overpaid, credit due</span>');
  // Overview: hero, legend, flag, What's next, lifecycle, ledger, page link.
  site.swap('index.html', '<p class="eyebrow" id="balance-title">Balance due</p>', '<p class="eyebrow" id="balance-title">Credit due</p>');
  site.swap('index.html', '<strong data-balance-due="6340.00">$6,340.00</strong>', '<strong data-balance-due="-660.00">-$660.00</strong>');
  site.swap('index.html', 'aria-label="Paid $13,860.00 of $20,200.00, 68.61 percent" data-paid-percent="68.61" data-visual-percent="68.61"', 'aria-label="Paid $20,860.00 of $20,200.00, 103.27 percent" data-paid-percent="103.27" data-visual-percent="100.00"');
  site.swap('index.html', '<span class="bar-paid" style="width:68.61%"></span><span class="bar-owed" style="width:31.39%"></span>', '<span class="bar-paid" style="width:100.00%"></span><span class="bar-owed" style="width:0.00%"></span>');
  site.swap('index.html', 'Paid <b data-paid="13860.00">$13,860.00</b> · 68.61%', 'Paid <b data-paid="20860.00">$20,860.00</b> · 103.27%');
  site.swap('index.html', 'Still owed <b>$6,340.00</b> · on 1203</span></p>', 'Credit <b>$660.00</b></span></p>\n<p class="money-flag"><b>Flag:</b> Credit due $660.00. Confirm how the credit should be applied.</p>');
  site.swap('index.html', '<span class="next-action">Send final invoice 1203</span><span class="next-detail">Draft for $6,340.00, dated Dec 22, 2026, due Jan 1, 2027 (Net 10). Review it, then send it yourself. Deposit 1187 and progress invoice 1191 are paid; 1203 bills the rest, including approved CO-1 ($1,140.00) and CO-2 ($610.00).</span>',
    '<span class="next-action">Confirm how to apply the credit</span><span class="next-detail">Invoice 1203 was overpaid, so the job has a $660.00 credit due. Tell me whether to refund it or hold it.</span>');
  site.swap('index.html', '<p>6 of 7</p>', '<p>7 of 7</p>');
  site.swap('index.html', 'data-step="final-invoice" data-state="current"', 'data-step="final-invoice" data-state="done"');
  site.swap('index.html', 'data-step="paid-in-full" data-state="next"', 'data-step="paid-in-full" data-state="done"');
  site.swap('index.html', '<span class="step-status">Current</span><span class="step-detail"><a href="invoices.html#inv-1203">1203</a>: $6,340.00 drafted Dec 22, 2026, due Jan 1, 2027</span>', '<span class="step-status">Done</span><span class="step-detail"><a href="invoices.html#inv-1203">1203</a>: $6,340.00 paid $7,000.00</span>');
  site.swap('index.html', '<span class="step-status">Next</span><span class="step-detail">$6,340.00 still owed</span>', '<span class="step-status">Done</span><span class="step-detail">$660.00 credit due</span>');
  site.swap('index.html', 'final 1203 drafted), $6,340.00 balance on the job', 'final 1203 paid), $660.00 credit due on the job');
  site.swap('index.html', '<td data-paid="13860.00">$13,860.00</td>', '<td data-paid="20860.00">$20,860.00</td>');
  site.swap('index.html', '<td data-balance-due="6340.00">$6,340.00</td>', '<td data-balance-due="-660.00">-$660.00</td>');
  site.swap('invoices.html', '<b data-paid-to-date="13860.00">$13,860.00</b>', '<b data-paid-to-date="20860.00">$20,860.00</b>');
  site.swap('invoices.html', '<b data-unpaid-on-invoices="6340.00">$6,340.00</b>', '<b data-unpaid-on-invoices="-660.00">-$660.00</b>');
  site.swap('invoices.html', '<b data-job-balance-due="6340.00">$6,340.00</b>', '<b data-job-balance-due="-660.00">-$660.00</b>');
  site.rootWrite(site.rootRead().replace('<span data-balance-due="6340.00">Balance due $6,340.00</span>', '<span data-balance-due="-660.00">Credit due $660.00</span>'));
  return site;
}

/** Draft final invoice 1203 is $8,360.00 instead of the $6,340.00 left on the contract: invoiced $22,220.00 on a $20,200.00 contract ($2,020.00 over). */
export function overBilled(site) {
  site.swap('invoices.html', 'data-status="draft" data-due-date="2027-01-01" data-amount="6340.00" data-tax-billed="0.00" data-paid="0.00" data-balance="6340.00"',
    'data-status="draft" data-due-date="2027-01-01" data-amount="8360.00" data-tax-billed="0.00" data-paid="0.00" data-balance="8360.00"');
  site.swap('invoices.html', '<td class="num">$6,340.00</td><td class="num">$0.00</td><td class="num">$6,340.00</td><td><span class="tag draft">', '<td class="num">$8,360.00</td><td class="num">$0.00</td><td class="num">$8,360.00</td><td><span class="tag draft">');
  site.swap('invoices.html', '<td class="num" data-amount-due="6340.00">$6,340.00</td>', '<td class="num" data-amount-due="8360.00">$8,360.00</td>');
  site.swap('invoices.html', '<td class="num" data-balance-due="6340.00">$6,340.00</td>', '<td class="num" data-balance-due="8360.00">$8,360.00</td>');
  site.swap('invoices.html', '<b data-invoiced-to-date="20200.00">$20,200.00</b>', '<b data-invoiced-to-date="22220.00">$22,220.00</b>');
  site.swap('invoices.html', '<b data-unpaid-on-invoices="6340.00">$6,340.00</b>', '<b data-unpaid-on-invoices="8360.00">$8,360.00</b>');
  site.swap('index.html', 'Draft for $6,340.00', 'Draft for $8,360.00');
  site.swap('index.html', '<td data-invoiced="20200.00">$20,200.00</td>', '<td data-invoiced="22220.00">$22,220.00</td>');
  site.swap('index.html', 'Still owed <b>$6,340.00</b> · on 1203</span></p>', 'Still owed <b>$6,340.00</b> · on 1203</span></p>\n<p class="money-flag"><b>Flag:</b> Invoiced $22,220.00 exceeds the revised contract of $20,200.00 by $2,020.00.</p>');
  return site;
}

/** Honest all-To-price job: an inspection and an estimate whose every line still says To price, so the contract amount is unknown. */
export class AllToPriceSite extends InspectionOnlySite {
  static LINES = ['Reattach back gutters with new hangers', 'Re-roof damaged areas, installed', 'Interior ceiling or drywall repair, back bedroom'];

  constructor() {
    super();
    const rows = AllToPriceSite.LINES.map((item, i) => `<tr class="to-price"><td>${i + 1}</td><td>${item}</td><td class="num">to confirm</td><td>-</td><td class="num">-</td><td class="num">-</td><td><span class="tag to-price">To price</span></td></tr>`).join('\n');
    this.sub('estimate.html', /<p class="empty">[^<]*<\/p>/,
      `<section>\n<h2>Line items</h2>\n<div class="table-wrap"><table class="lines">\n<thead><tr><th>#</th><th>Item</th><th class="num">Qty</th><th>Unit</th><th class="num">Unit cost</th><th class="num">Line total</th><th>Source</th></tr></thead>\n<tbody>\n${rows}\n</tbody>\n</table></div>\n<p class="note">Every line still needs a price, so there is no total yet.</p>\n</section>`, InspectionOnlySite.HINT);
    this.sub('index.html', /<section id="whats-next"[\s\S]*?<\/section>/,
      `<section id="whats-next" class="next-card" aria-labelledby="next-title" data-next-actions>\n<h2 id="next-title">What's next</h2>\n<ol>\n<li><a href="estimate.html"><span class="next-action">Price the ${AllToPriceSite.LINES.length} lines marked To price</span><span class="next-detail">Every estimate line still needs a price, so there is no contract amount yet.</span></a></li>\n</ol>\n</section>`, InspectionOnlySite.HINT);
  }
}
