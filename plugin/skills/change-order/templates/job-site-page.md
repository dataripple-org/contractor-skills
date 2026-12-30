# Job site: Change orders page body (`change-orders.html`)

**Save gate:** This page guide does not authorize a write by itself. Write only after the contractor named a folder in this conversation. A job-site path explicitly pointed to earlier in this conversation counts; a bare "save it" asks for the folder and writes nothing.

This is the body of the job's **Change orders** page. Put it inside the page shell from `../../contractor-skills/templates/job-site-pages.md` (the `contractor-skills` skill's folder), with `{{root}}` set to `../`, this job's sidebar block open and its "Change orders" link marked `aria-current="page"`. Use only classes from the shared `style.css` (the ones below); add no CSS, no `style` attributes and no scripts. Follow that file's writing rules: escape contractor text, nothing remote, relative links only, money as `$1,234.00` in cells and plain numbers (no `$`, no commas) in `data-` attributes. When a CO is added or approved, refresh the exact fixed status from `job-site-pages.md` in the overview pill and this job's own sidebar copies only. Do not edit the root jobs-folder index or another job's folder; `/job-site` refreshes the root cards and other-job sidebar copies later.

The page lists **every** change order for this job, newest first, in the summary table and in the full texts below it (same order in both). When you add a change order, keep every one already on the page exactly as it is and add the new one at the top of both. When you update one (for example it was signed), replace only that one's row and full text. The same number never appears twice.

- The summary table has exactly one row per change order. With a stated rate it carries the pre-tax subtotal, taxable subtotal, rate, one rounded tax, and total (`data-co-total` = subtotal + tax). With an explicit no-tax instruction, use taxable subtotal `0.00`, rate `none`, tax `0.00`, and total = subtotal. With no rate and no explicit no-tax instruction, use only `data-co-subtotal`, `data-co-tax-rate="not-given"`, and `data-co-total` equal to the pre-tax subtotal; omit `data-co-taxable-subtotal` and `data-co-tax`. In the full document also omit every `data-co-taxable` line value, the tax amount row and any `$0.00` tax; show `Tax: not included (add your rate)` instead. Never infer tax from an invoice's rate. `No tax applies to this change order` is only for explicit no tax.
- Every full change-order document visibly says `Tax applies at [rate]% to [taxable lines]`, `No tax applies to this change order`, or `Tax: not included (add your rate)`, matching the contractor's exact tax instructions. Tax is calculated once per change-order document, half away from zero to cents, never from the whole job total.
- `data-status` is `approved` only when the contractor said it was signed or approved; otherwise `draft`. Drafts are listed but never added to the contract.
- Re-add every line and total before saving, and say on the page that you did.
- The Contract amounts block under the summary table carries plain numbers in `data-co-original-contract`, `data-co-approved-total` and `data-co-revised-contract` (leave an attribute off when its amount is `Not given`). They must equal the overview. Only this block carries them; the full change-order texts below do not.

````html
<header class="page-head">
<p class="kicker">{{job title}}</p>
<h1>Change orders</h1>
<p class="meta"><span>{{property address or "Address not given"}}</span><span{{when known: ` data-document-date="YYYY-MM-DD"`}}>{{latest change-order date (Mon D, YYYY) or "Date not given"}}</span><span class="pill status-pill" data-job-status="{{fixed status from job-site-pages.md}}">{{fixed status from job-site-pages.md}}</span><span class="pill">{{"1 change order" when n=1, otherwise "n change orders"}}, {{n}} approved</span></p>
</header>
<p class="label">Change orders for this job<span>Work in a change order proceeds after both the customer and the contractor sign. Drafts are not added to the contract.</span></p>
<section>
<h2>All change orders</h2>
<div class="table-wrap"><table>
<thead><tr><th>Number</th><th>What changed</th><th>Date</th><th>Status</th><th class="num">Total effect</th></tr></thead>
<tbody>
<tr data-co="{{CO number}}" data-status="{{draft|approved}}" data-co-subtotal="{{1825.00 or -450.00}}" data-co-taxable-subtotal="{{1825.00 or 0.00}}" data-co-tax-rate="{{8.25 or none}}" data-co-tax="{{150.56 or 0.00}}" data-co-total="{{1975.56 or -450.00}}"><td><a href="#{{co-anchor}}">{{CO number}}</a></td><td>{{short title}}</td><td>{{Mon D, YYYY or "Not given"}}</td><td><span class="tag {{draft|approved}}">{{Draft|Approved}}</span></td><td class="num">{{+$1,975.56 or -$450.00}}{{, plus n to price}}</td></tr>
<!-- When no rate and no explicit no-tax instruction were given, instead use data-co-subtotal, data-co-tax-rate="not-given", and data-co-total equal to subtotal; omit data-co-taxable-subtotal and data-co-tax. -->
</tbody>
</table></div>
<dl class="facts">
<!-- If a source rate was not given, name that source in each affected label; never call the revised amount tax-inclusive. -->
<div><dt>{{Original contract (including stated tax) / Original contract (estimate tax not included yet)}}</dt><dd data-co-original-contract="{{10000.00, or leave the attribute off when not given}}">{{$ amount, or "Not given"}}</dd></div>
<div><dt>{{"Approved change orders (including stated tax)" or "Approved change orders (tax not included yet for CO-1, CO-2)"}}</dt><dd data-co-approved-total="{{0.00}}">{{+/-$ amount, or "$0.00"}}</dd></div>
<div><dt>{{"Revised contract total (including stated tax)" or "Revised contract amount (tax not included yet for estimate and CO-1)"}}</dt><dd data-co-revised-contract="{{10000.00, or leave the attribute off when not given}}">{{$ amount, or "Not given"}}</dd></div>
</dl>
<p class="note">Math checked: every line total is qty × unit cost, each change order's total is its added lines minus its credits, and only approved change orders are added to the contract.</p>
</section>

<section class="doc" id="{{co-anchor}}" data-co-document="{{CO number}}">
<h2>{{CO number}}: {{short title}}</h2>
<p class="meta"><span>{{Mon D, YYYY or "Date not given"}}</span><span>Customer: {{name or "Not given"}}</span><span class="tag {{draft|approved}}">{{Draft|Approved}}</span></p>
<h3>What changed and why</h3>
<p>{{2 to 4 plain sentences}}</p>
<h3>What we saw and what it likely means</h3>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th><span class="tag obs">Observation</span> What we saw</th><th><span class="tag inf">Inference</span> What it likely means</th><th>Source</th></tr></thead>
<tbody>
<tr><td>1</td><td>{{observation only}}</td><td>{{inference}}</td><td>{{photo file name, "Voice note", "Notes" or "Inspection report"}}</td></tr>
</tbody>
</table></div>
<p>Not visible yet: {{what only opening up or measuring will confirm, or "nothing noted"}}</p>
<h3>Cost of this change</h3>
<div class="table-wrap"><table>
<thead><tr><th>#</th><th>Item</th><th class="num">Qty</th><th>Unit</th><th class="num">Unit cost</th><th class="num">Line total</th><th>Source</th></tr></thead>
<tbody>
<tr data-co-line-total="{{1825.00}}" data-co-taxable="{{true|false}}"><td>1</td><td>{{added work}}</td><td class="num">{{qty}}</td><td>{{unit}}</td><td class="num">{{$1,825.00}}</td><td class="num">{{$1,825.00}}</td><td><span class="tag {{estimate|pricebook}}">{{Estimate|Pricebook}}</span></td></tr>
<tr data-co-line-total="{{-450.00}}" data-co-taxable="{{true|false}}"><td>2</td><td>Credit: {{work removed}}</td><td class="num">{{qty}}</td><td>{{unit}}</td><td class="num">{{-$450.00}}</td><td class="num">{{-$450.00}}</td><td><span class="tag {{estimate|pricebook}}">{{Estimate|Pricebook}}</span></td></tr>
<tr class="to-price"><td>3</td><td>{{item}}</td><td class="num">{{qty}}</td><td>{{unit}}</td><td class="num">-</td><td class="num">-</td><td><span class="tag to-price">To price</span></td></tr>
</tbody>
<tfoot>
<tr><th colspan="5">Added work</th><td class="num">{{$0.00}}</td><td></td></tr>
<tr><th colspan="5">Credits</th><td class="num">{{-$0.00}}</td><td></td></tr>
<tr><th colspan="5">Tax treatment</th><td colspan="2">{{Tax applies at 8.25% to [specific lines] / No tax applies to this change order}}</td></tr>
<tr><th colspan="5">Tax</th><td class="num">{{$23.51 or $0.00}}</td><td></td></tr>
<!-- With no rate and no explicit no-tax instruction, replace both tax rows above with one: <tr><th colspan="5">Tax: not included (add your rate)</th><td colspan="2">-</td></tr>. -->
<tr class="grand"><th colspan="5">{{This change order, including stated tax / This change order before any tax not yet included}}{{, plus n lines to price}}</th><td class="num">{{+$308.51 or -$0.00}}</td><td></td></tr>
</tfoot>
</table></div>
<dl class="facts">
<div><dt>Schedule impact</dt><dd>{{"Adds n working days", or "None given"}}</dd></div>
<div><dt>Original contract (including stated tax)</dt><dd>{{$ amount, or "Not given"}}</dd></div>
<div><dt>{{Draft: "Revised contract if approved (proposed, including this CO's stated tax)" | Approved: "Revised contract including this CO's stated tax"}}</dt><dd>{{$ amount, or "Not shown: original contract not given"}}</dd></div>
</dl>
<!-- When this change order (or the estimate) has no tax rate and no explicit no-tax instruction, never write "including stated tax" or "including this CO's stated tax" anywhere on this document. Use these labels instead: "Original contract (estimate tax not included yet)" when the estimate rate is not given, and "Revised contract if approved (proposed; CO-n tax not included yet)" (draft) or "Revised contract (CO-n tax not included yet)" (approved), naming each source whose tax is not included yet. -->
<h3>Approval</h3>
<p><b>Work proceeds after both sign.</b></p>
<div class="sign"><div>Contractor signature and date</div><div>Customer signature and date</div></div>
<p class="note">Not legal advice. Check your state's requirements for written change orders.</p>
</section>
````

Leave out the Added work or Credits row when it is zero. Repeat the full-text `<section class="doc">` once per change order, newest first, each with its own `id` (for example `co-1042`: lowercase letters, digits and hyphens from the number). For an approved change order, add one line under the signature lines: `<p class="note">Signed by both parties on {{date, or "date not given"}}.</p>`.

If the job has no change orders yet, write the empty state from `job-site-pages.md` (section "Change orders") instead.

If marketing was requested for the job site, leave each requested item out and begin the reply with one plain sentence naming each item: `This plugin does office work only, so I left out [the exact item or items they asked for].` Don't offer another route.
