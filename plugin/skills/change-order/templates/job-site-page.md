# Job site: Change orders page body (`change-orders.html`)

This is the body of the job's **Change orders** page. Put it inside the page shell from `../contractor-skills/templates/job-site-pages.md` (the `contractor-skills` skill's folder), with `{{root}}` set to `../`, this job's sidebar block open and the "Change orders" link marked `aria-current="page"`. Use only the classes below (all from the shared `style.css`); add no CSS, no `style` attributes and no scripts. Follow that file's writing rules: escape contractor text, nothing remote, relative links only, money as `$1,234.00` in cells and plain numbers in `data-` attributes.

The page lists **every** change order for this job, newest first. When you add a change order, keep every change order already on the page exactly as it is and add the new one at the top of the list and of the full-text sections. When you update one (for example it was signed), replace only that change order's row and section. The same number never appears twice.

- The summary table has exactly one row per change order: `<tr data-co="CO-2" data-status="draft|approved" data-co-total="1250.00">`, plain numbers with no `$` or commas, credits negative (for example `-300.00`). `data-co-total` is the change order's total effect: added lines minus credits, priced lines only. Put `data-co-total` and `data-status` nowhere else on the page.
- A change order counts toward the job's contract only when its status is `Approved`. Drafts are listed but never added in.
- Re-add every line and total before saving, and say on the page that you did.

````html
<header class="page-head">
<p class="kicker">{{job title}}</p>
<h1>Change orders</h1>
<p class="meta"><span>{{property address or "Address not given"}}</span><span>{{Mon D, YYYY}}</span><span class="pill">{{n}} change orders, {{n}} approved</span></p>
</header>
<p class="label">Change orders for this job<span>Work in a change order proceeds after both the customer and the contractor sign. Drafts are not added to the contract.</span></p>
<section>
<h2>All change orders</h2>
<div class="table-wrap"><table>
<thead><tr><th>Number</th><th>Date</th><th>What changed</th><th>Status</th><th class="num">Total effect</th></tr></thead>
<tbody>
<tr data-co="{{CO number}}" data-status="{{draft|approved}}" data-co-total="{{-450.00 or 1825.00}}"><td><a href="#{{co-anchor}}">{{CO number}}</a></td><td>{{Mon D, YYYY or "Not given"}}</td><td>{{one short line}}</td><td><span class="pill">{{Draft|Approved}}</span></td><td class="num">{{+$1,825.00 or -$450.00}}{{, plus n to price}}</td></tr>
</tbody>
<tfoot>
<tr class="grand"><th colspan="4">Approved change orders ({{n}})</th><td class="num" data-approved-total="{{0.00}}">{{+$0.00}}</td></tr>
</tfoot>
</table></div>
<dl class="facts">
<div><dt>Original contract</dt><dd>{{$ amount, or "Not given"}}</dd></div>
<div><dt>Approved change orders</dt><dd>{{+/-$ amount}}</dd></div>
<div><dt>Revised contract</dt><dd>{{$ amount, or "Not shown: original contract not given"}}</dd></div>
</dl>
<p class="note">Math checked: every line total is qty × unit cost, each change order's total is its added lines minus its credits, and only approved change orders are added to the contract.</p>
</section>

<section id="{{co-anchor}}">
<h2>{{CO number}}: {{short title}}</h2>
<p class="meta"><span>{{Mon D, YYYY or "Date not given"}}</span><span>Customer: {{name or "Not given"}}</span><span class="pill">{{Draft|Approved}}</span></p>
<h3>What changed and why</h3>
<p>{{2 to 4 plain sentences}}</p>
<h3>What we saw and what it likely means</h3>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th><span class="tag obs">Observation</span> What we saw</th><th><span class="tag inf">Inference</span> What it likely means</th><th>Source</th></tr></thead>
<tbody>
<tr><td>1</td><td>{{observation only}}</td><td>{{inference}}</td><td>{{photo file name, "Voice note", "Notes" or "Inspection report"}}</td></tr>
</tbody>
</table></div>
<h3>Cost of this change</h3>
<div class="table-wrap"><table class="lines">
<thead><tr><th>#</th><th>Item</th><th class="num">Qty</th><th>Unit</th><th class="num">Unit cost</th><th class="num">Line total</th><th>Source</th></tr></thead>
<tbody>
<tr data-qty="{{qty}}" data-unit-cost="{{1825.00}}" data-line-total="{{1825.00}}"><td>1</td><td>{{added work}}</td><td class="num">{{qty}}</td><td>{{unit}}</td><td class="num">{{$1,825.00}}</td><td class="num">{{$1,825.00}}</td><td><span class="tag {{estimate|pricebook}}">{{Estimate|Pricebook}}</span></td></tr>
<tr data-qty="{{qty}}" data-unit-cost="{{-450.00}}" data-line-total="{{-450.00}}"><td>2</td><td>Credit: {{work removed}}</td><td class="num">{{qty}}</td><td>{{unit}}</td><td class="num">{{-$450.00}}</td><td class="num">{{-$450.00}}</td><td><span class="tag {{estimate|pricebook}}">{{Estimate|Pricebook}}</span></td></tr>
<tr class="to-price"><td>3</td><td>{{item}}</td><td class="num">{{qty}}</td><td>{{unit}}</td><td class="num">-</td><td class="num">-</td><td><span class="tag to-price">To price</span></td></tr>
</tbody>
<tfoot>
<tr><th colspan="5">Added work</th><td class="num">{{$0.00}}</td><td></td></tr>
<tr><th colspan="5">Credits</th><td class="num">{{-$0.00}}</td><td></td></tr>
<tr class="grand"><th colspan="5">This change order{{, plus n lines to price}}</th><td class="num">{{+$0.00}}</td><td></td></tr>
</tfoot>
</table></div>
<dl class="facts">
<div><dt>Schedule impact</dt><dd>{{"Adds n working days", or "None given"}}</dd></div>
<div><dt>Original contract</dt><dd>{{$ amount, or "Not given"}}</dd></div>
<div><dt>Revised contract with this change</dt><dd>{{$ amount, or "Not shown: original contract not given"}}</dd></div>
</dl>
<h3>Approval</h3>
<p><b>Work proceeds after both sign.</b></p>
<dl class="facts">
<div><dt>Customer signature</dt><dd>______________________ Date: __________</dd></div>
<div><dt>Contractor signature</dt><dd>______________________ Date: __________</dd></div>
</dl>
<p class="note">Not legal advice. Check your state's requirements for written change orders.</p>
</section>
````

Repeat the full-text `<section>` once per change order, newest first, each with its own `id` (for example `co-1042`: lowercase letters, digits and hyphens from the number). For an approved change order, put the signing date in the signature lines if the contractor gave it, and write "Signed" instead of the blank lines.

If the job has no change orders yet (for example another page links here before any exist), write the page header, then `<p class="empty">No change orders for this job yet. Describe the extra work (a photo, a voice note or a typed note) and one will be drafted here.</p>`.
