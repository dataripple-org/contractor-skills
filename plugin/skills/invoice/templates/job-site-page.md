# Job site page: Invoices (`invoices.html`)

**Save gate:** This page guide does not authorize a write by itself. Write only after the contractor named a folder in this conversation. A job-site path explicitly pointed to earlier in this conversation counts; a bare "save the invoice" / "save it" asks for the folder and writes nothing.

The body of the job's Invoices page. Drop it into the page shell from `job-site-pages.md` in the `contractor-skills` skill's templates folder (`{{root}}` is `../`), and use only the classes in that folder's `job-site-style.md`. Follow its writing rules: escape contractor text, nothing remote, money as `$1,234.00` in cells and plain numbers (no `$`, no commas) in `data-` attributes. An invoice row includes `data-status="draft|sent|paid"`; when its due date is a real calendar date, also include `data-due-date="YYYY-MM-DD"`. Refresh the one fixed job status from `job-site-pages.md` in the overview pill, each sidebar meta, and the jobs-folder index card whenever an invoice or payment changes.

Use the shared page header's `data-document-date` for the latest known invoice date on this page; keep its visible date identical, and omit the attribute when no invoice date is known.

- One summary table row and one invoice section per invoice for this job, oldest first (deposit, progress, final). Keep invoices already on the page; replace only the one you are updating.
- **One row per invoice** in the "All invoices" table, with `data-invoice`, `data-type` (`full`, `deposit`, `progress` or `final`), `data-amount`, `data-tax-billed` (source-document tax inside that invoice's amount), `data-paid` and `data-balance` (= `data-amount` minus `data-paid`). Record each payment once, under the invoice it paid: a final invoice's own `data-paid` is only what was paid against the final, not the earlier deposit or progress payments. The overview balance is the revised contract amount minus payments received; never add invoice tax billed a second time. Call the contract tax-inclusive only when every source's rate is stated or it explicitly says no tax; if an estimate or CO rate was not given, name that source and say its tax is not included yet.
- If any invoice row has `data-status="draft"`, the visible page label above Summary must include the exact sentence `Draft invoices are for your review.` Keep it even when there is only one draft; do not replace it with a vague review note.
- **Amount billed** is the new money that invoice asks for (a deposit's amount, a progress invoice's amount due, a final invoice's amount due: the contract total minus what earlier invoices already billed, never the full contract total when earlier invoices exist, so the rows never double count). **Payments received** are only payments the contractor told you about for that invoice. **Balance due** = amount billed minus payments received.
- The summary at the top shows **Invoiced to date** = sum of amounts billed, **Paid** = sum of payments received and **Unpaid on these invoices** = sum of row balances. It also repeats the contract amount and **Total balance due on the job** (contract amount minus all payments received), so every overview amount appears in a document. Each Summary number also goes in its plain-number attribute (`data-invoiced-to-date`, `data-paid-to-date`, `data-unpaid-on-invoices`, `data-job-balance-due`), equal to the overview to the cent. Use `data-contract-total-incl-tax` only when every source document's tax is stated or explicitly none. If an estimate or CO has a not-given rate, label the contract amount with the source whose tax is not included yet, store it in `data-contract-total` with `data-contract-tax-status="source-rate-not-given"`, and omit `data-contract-total-incl-tax`; never treat unknown tax as zero or call the amount tax-inclusive. When a change order is added or approved later, the change-order skill refreshes this Summary block. Contract tax is computed once per source estimate/change-order document; invoice rows only report the portion billed so far. Do not tax any source twice or add `data-tax-billed` to the contract again.
- Keep the Summary section even when the job has zero invoices: invoiced, paid and unpaid are `0.00`, and the contract and job balance still show the known totals or honestly say `Not given`. In the All invoices area, replace the table and invoice documents with the empty-state message. Never replace the whole page with an empty message that drops the Summary.
- A negative balance is shown as it is (for example `-$500.00`) with a note, never hidden.
- Payment reminder drafts go inside the section of the invoice they belong to, each in its own `quote` block, with the "today" date used.
- An invoice is `Draft` (`tag draft`) until the contractor says it was sent; then it is `Due` (`tag due`) until the contractor says it was paid, when it is `Paid` (`tag paid`). Reminder drafts stay `Draft`. Each full invoice sits in its own `<section class="doc">` so it prints on its own page.
- If any source rate is unknown, the invoice's `Flags` list names the affected estimate or change order and says its tax is not included yet; do not write `None` or imply no tax applies.

````html
{{page header with page name "Invoices"}}
<p class="label">Invoice status<span>Draft invoices are for your review. Sent and paid rows reflect what you told me.</span></p>
<section>
<h2>Summary</h2>
<div class="stats">
<div class="stat"><b data-invoiced-to-date="{{0.00}}">{{$0.00}}</b><span>Invoiced to date</span></div>
<div class="stat"><b data-paid-to-date="{{0.00}}">{{$0.00}}</b><span>Paid</span></div>
<div class="stat"><b data-unpaid-on-invoices="{{0.00}}">{{$0.00}}</b><span>Unpaid on these invoices</span></div>
<div class="stat"><b data-contract-total-incl-tax="{{10000.00}}">{{$10,000.00}}</b><span>Contract total including stated tax</span></div>
<div class="stat"><b data-job-balance-due="{{10000.00}}">{{$10,000.00}}</b><span>Total balance due on the job</span></div>
</div>
<p class="note">Contract amount includes only tax stated on the estimate and each change order; name any source whose tax is not included yet. This page's balance due is contract amount minus payments received. The overview repeats these amounts.</p>
</section>
<section>
<h2>All invoices</h2>
<div class="table-wrap"><table>
<thead><tr><th>Invoice</th><th>Date</th><th>Type</th><th class="num">Amount billed</th><th class="num">Payments received</th><th class="num">Balance due</th><th>Status</th></tr></thead>
<tbody>
<tr data-invoice="{{invoice number, for example INV-1001}}" data-type="{{full|deposit|progress|final}}" data-status="{{draft|sent|paid}}"{{ data-due-date="YYYY-MM-DD" only when an actual calendar due date is known}} data-amount="{{3000.00}}" data-tax-billed="{{0.00}}" data-paid="{{3000.00}}" data-balance="{{0.00}}"><td><a href="#{{invoice anchor, for example inv-1041}}">{{invoice number or "[Invoice #]"}}</a></td><td>{{date or "[Invoice date]"}}</td><td>{{Deposit (30%) / Progress (60% complete) / Final / Full}}</td><td class="num">{{$3,000.00}}</td><td class="num">{{$3,000.00}}</td><td class="num">{{$0.00}}</td><td><span class="tag {{draft|due|paid}}">{{Draft|Due|Paid}}</span></td></tr>
</tbody>
</table></div>
<p class="note">Math checked: every invoice below was re-added from its lines, and invoiced to date, paid and unpaid amounts were re-added from this table. Tax billed is an allocation of source-document tax, not extra tax added to the contract.</p>
</section>
<section class="doc" id="{{invoice anchor}}" data-invoice-document="{{invoice number}}">
<h2>Invoice {{invoice number}} · {{type}}</h2>
<dl class="facts">
<div><dt>Bill to</dt><dd>{{customer or "Not given"}}</dd></div>
<div><dt>Invoice date</dt><dd>{{date or "[Invoice date]"}}</dd></div>
<div><dt>Due date</dt><dd>{{from terms, or "Due on receipt (default, confirm your terms)"}}</dd></div>
<div><dt>Terms</dt><dd>{{their terms word for word, or "Not given"}}</dd></div>
<div><dt>How to pay</dt><dd>{{as given, masked to the last 4, or "[How to pay: add your payment instructions]"}}</dd></div>
</dl>
<div class="table-wrap"><table class="lines">
<thead><tr><th>#</th><th>Item</th><th class="num">Qty</th><th>Unit</th><th class="num">Unit price</th><th class="num">Line total</th></tr></thead>
<tbody>
<tr data-qty="{{18}}" data-unit-price="{{95.00}}" data-line-total="{{1710.00}}"><td>1</td><td>{{item, exactly as in the estimate}}</td><td class="num">{{18}}</td><td>{{sq}}</td><td class="num">{{$95.00}}</td><td class="num">{{$1,710.00}}</td></tr>
<tr class="group-head"><th colspan="6">Approved change orders</th></tr>
<tr data-line-total="{{1200.00}}"><td>{{n}}</td><td>Change order {{CO number}}: {{description}}</td><td class="num"></td><td></td><td class="num"></td><td class="num">{{$1,200.00}}</td></tr>
<!-- If this CO has data-co-tax-rate="not-given", append "Tax: not included (add your rate)" to its source line. Carry only its pre-tax amount; never call it "with no tax" or "Tax: none", and do not apply the invoice rate to it. -->
</tbody>
<tfoot>
<tr><th colspan="5">Subtotal</th><td class="num" data-subtotal="{{0.00}}">{{$0.00}}</td></tr>
<tr><th colspan="5">{{Tax (8.25%) or "Tax: not included (add your rate)"}}</th><td class="num" data-tax="{{0.00}}">{{$0.00 or "-"}}</td></tr>
<tr><th colspan="5">Contract total</th><td class="num" data-total="{{0.00}}">{{$0.00}}</td></tr>
<tr><th colspan="5">{{Less deposit received, date / Billed to date (60% complete) / Deposit due (30%)}}</th><td class="num" data-step="{{-3000.00}}">{{-$3,000.00}}</td></tr>
<tr class="grand"><th colspan="5">{{Amount due / Balance due}}</th><td class="num" data-amount-due="{{0.00}}">{{$0.00}}</td></tr>
</tfoot>
</table></div>
<h3>Flags</h3>
<ul><li>{{percentages over 100%, overpayment, missing or mixed dates, placeholders to fill in, or "None"}}</li></ul>
<h3>Payment reminder drafts</h3>
<p class="note">Drafts for you to send yourself. Nothing has been sent or scheduled. Today used: {{date}}.</p>
<div class="quote"><b>{{Polite / Firm / Final notice}}: {{n}} days past due</b><br>{{the reminder text, escaped, line breaks as &lt;br&gt;}}</div>
</section>
````

Leave out "Approved change orders" when there are none, and "Payment reminder drafts" when none were asked for. For a deposit or progress invoice, the line table is the contract summary; the `tfoot` rows show the contract total, then how this invoice's amount was worked out.

**Empty state** (no invoices yet): keep the page header and Summary section above. Under All invoices, replace its table and invoice sections with `<p class="empty">No invoices yet. Ask for one and this page will list each invoice, payments received and the balance due.</p>` so the sidebar link works and the zero-invoice totals remain checkable.
