// A synthetic "inspection only" job: the recorded two-jobs site's roof job with its estimate removed,
// so the contract amount is unknown (hero says "Not given") and the lifecycle sits at step 2 of 7.
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SiteCopy } from './site-fixture.mjs';

export class InspectionOnlySite extends SiteCopy {
  static SOURCE = 'examples/job-site/site/dataripple-jobs';
  static HINT = 'palm-key';

  constructor() {
    super(InspectionOnlySite.SOURCE, 'cs-insp-');
    this.removeEstimate().setStatus('Estimated', 'Inspected').rewriteOverview().rewriteInvoiceSummary();
  }

  /** Every html file in the jobs folder. */
  pages() {
    const out = [];
    for (const job of this.jobs()) for (const f of ['index.html', 'inputs.html', 'scope.html', 'inspection.html', 'estimate.html', 'change-orders.html', 'invoices.html', 'after.html']) out.push([f, job]);
    return out;
  }

  removeEstimate() {
    const html = this.read('estimate.html', InspectionOnlySite.HINT);
    const footer = /<footer class="foot">[\s\S]*?<\/footer>/.exec(html)[0];
    const next = html.replace(/(<p class="label">[\s\S]*?<\/p>)[\s\S]*<\/main>/,
      `$1\n<p class="empty">No estimate yet. Ask for one and this page will be filled in from the scope and inspection.</p>\n${footer}\n</main>`);
    return this.write('estimate.html', next, InspectionOnlySite.HINT);
  }

  /** Moves the roof job's status everywhere it is shown: its own pages, every sidebar entry and the root card. */
  setStatus(from, to) {
    const job = this.job(InspectionOnlySite.HINT);
    const marker = new RegExp(`(data-job="${job}"[\\s\\S]*?data-job-status=")${from}(">[^<]*?)${from}(</span>)`, 'g');
    const own = new RegExp(`(<span class="(?:pill )?status-pill" data-job-status=")${from}(">)${from}(</span>)`, 'g');
    for (const [page, j] of this.pages()) {
      let html = this.read(page, j).replace(marker, `$1${to}$2${to}$3`);
      if (j === job) html = html.replace(own, `$1${to}$2${to}$3`);
      this.write(page, html, j);
    }
    const root = join(this.root, 'index.html');
    const card = new RegExp(`(<a class="job-index-card"[^>]*data-job="${job}"[\\s\\S]*?data-job-status=")${from}(">)${from}(</span>)([\\s\\S]*?</a>)`);
    writeFileSync(root, readFileSync(root, 'utf8').replace(card, (m, a, b, c, rest) => `${a}${to}${b}${to}${c}${rest.replace(/<span class="job-index-money">[\s\S]*?<\/span><\/span>/, '<span class="job-index-money"><span>Balance due Not given</span><span>Revised contract Not given</span></span>')}`).replace(marker, `$1${to}$2${to}$3`));
    return this;
  }

  rewriteOverview() {
    const h = InspectionOnlySite.HINT;
    return this
      .sub('index.html', /<p class="balance-amount">[\s\S]*?<\/p>/, '<p class="balance-amount"><strong>Not given</strong><span>Contract amount is not given yet</span></p>', h)
      .sub('index.html', /<div class="paid-bar"[\s\S]*?<\/div>/, '<div class="paid-bar" role="img" aria-label="Paid $0.00; contract amount is not given yet; 0.00 percent" data-paid-percent="0.00" data-visual-percent="0.00">\n<span class="bar-paid" style="width:0%"></span><span class="bar-owed" style="width:100%"></span>\n</div>', h)
      .sub('index.html', /<p class="balance-legend">[\s\S]*?<\/p>/, '<p class="balance-legend"><span><i class="key-paid"></i>Paid <b data-paid="0.00">$0.00</b> · 0.00%</span><span class="legend-due not-given"><i class="key-owed"></i>Balance not given <b>Not given</b></span></p>', h)
      .sub('index.html', /<section id="whats-next"[\s\S]*?<\/section>/, '<section id="whats-next" class="next-card" aria-labelledby="next-title" data-next-actions>\n<h2 id="next-title">What\'s next</h2>\n<ol>\n<li><span><span class="next-action">Make the estimate</span><span class="next-detail">The inspection is done and no estimate exists yet.</span></span></li>\n</ol>\n</section>', h)
      .lifecycle([['done', 'Draft report from 2 photos and notes, Dec 30, 2026'], ['current', 'No estimate yet'], ['next', 'No change orders yet'], ['next', 'No deposit invoice yet'], ['next', 'No progress invoice yet'], ['next', 'Not invoiced yet'], ['next', 'Contract amount not given yet']], '2 of 7')
      .sub('index.html', /<table class="contract-ledger"[\s\S]*?<\/table>/, `<table class="contract-ledger" data-tax-rounding="per-source-document-once">
<tbody>
<tr class="ledger-total"><th scope="row"><span>Original contract</span></th><td>Not given</td></tr>
<tr><th scope="row"><span>Approved change orders</span> (none)</th><td data-approved-change-orders="0.00">$0.00</td></tr>
<tr class="ledger-total"><th scope="row"><span>Revised contract</span></th><td>Not given</td></tr>
<tr class="ledger-gap"><th scope="row"><span>Invoiced</span> to date</th><td data-invoiced="0.00">$0.00</td></tr>
<tr><th scope="row"><span>Paid</span></th><td data-paid="0.00">$0.00</td></tr>
<tr class="ledger-balance"><th scope="row"><span>Balance due</span></th><td>Not given</td></tr>
</tbody>
</table>`, h)
      .sub('index.html', /(<h2 id="calc-title">[^<]*<\/h2>\s*<p>)[^<]*(<\/p>)/, '$1The contract amount is not given yet because there is no estimate. Balance due = revised contract amount − payments received. Tax billed is already included in invoice source amounts and is not added again.$2', h);
  }

  lifecycle(steps, position) {
    const names = ['inspection', 'estimate', 'change-orders', 'deposit', 'progress', 'final-invoice', 'paid-in-full'];
    const label = { inspection: 'Inspection', estimate: 'Estimate', 'change-orders': 'Change orders', deposit: 'Deposit', progress: 'Progress', 'final-invoice': 'Final invoice', 'paid-in-full': 'Paid in full' };
    const text = { done: 'Done', current: 'Current', next: 'Next', skipped: 'Skipped' };
    const items = names.map((n, i) => `<li data-step="${n}" data-state="${steps[i][0]}"><span class="step-dot" aria-hidden="true"></span><b>${label[n]}</b><span class="step-status">${text[steps[i][0]]}</span><span class="step-detail">${steps[i][1]}</span></li>`).join('\n');
    return this.sub('index.html', /<ol class="lifecycle"[^>]*>[\s\S]*?<\/ol>/, `<ol class="lifecycle" aria-label="Job lifecycle">\n${items}\n</ol>`, InspectionOnlySite.HINT)
      .sub('index.html', /(<h2 id="lifecycle-title">[^<]*<\/h2><p>)[^<]*(<\/p>)/, `$1${position}$2`, InspectionOnlySite.HINT);
  }

  rewriteInvoiceSummary() {
    return this
      .sub('invoices.html', /<div class="stat"><b data-contract-total=[\s\S]*?<\/div>\s*<div class="stat"><b data-job-balance-due=[\s\S]*?<\/div>/,
        '<div class="stat"><b>Not given</b><span>Contract total</span></div>\n<div class="stat"><b>Not given</b><span>Total balance due on the job</span></div>', InspectionOnlySite.HINT)
      .sub('invoices.html', /<p class="note">The job balance[\s\S]*?<\/p>/, '<p class="note">The contract amount is not given yet, so the job balance is not given either.</p>', InspectionOnlySite.HINT);
  }
}
