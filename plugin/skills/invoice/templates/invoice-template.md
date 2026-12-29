# Invoice {{invoice number or "[Invoice #]"}}

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | {{contractor business name, address, phone, license # as given, or "[Your business name and contact details]"}} |
| **Bill to** | {{customer name and address as given, or "[Customer name and address]"}} |
| **Job** | {{job name / property address, or "[Job address]"}} |
| **Invoice date** | {{date as given, or "[Invoice date]"}} |
| **Due date** | {{from their terms, or "Due on receipt (default, confirm your terms)"}} |
| **Invoice type** | {{Full / Deposit (30% of contract) / Progress (60% complete) / Progress (milestone: …) / Final}} |

## Line items

For a deposit or progress invoice, title this "Contract summary": it shows what the contract is, not what's due now. **Tax rounding:** tax each source document's taxable net subtotal once, half away from zero to cents; never recalculate from the combined job. Carry the estimate's tax-inclusive total only when its rate is stated or it explicitly says no tax; when its rate was not given, carry its pre-tax total and name the missing tax. Carry each approved change order's own stated-tax total. A CO with no rate and no explicit no-tax instruction carries its pre-tax amount with `Tax: not included (add your rate)`; never say `No tax applies`, `with no tax` or `Tax: none` for that CO, and don't apply the invoice rate to it. Do not tax source lines twice. During deposits/progress, allocate already-computed source tax cumulatively over billed pre-tax amounts so the final invoice catches any rounding cents; do not recalculate tax per installment.

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | {{item, exactly as in the estimate}} | {{qty}} | {{unit}} | ${{0.00}} | ${{0.00}} |
| {{n}} | {{a line with no qty or unit in the source, e.g. "Contingency (5%)"}} | | | | ${{0.00}} |
| {{n}} | Change order {{CO number}}: {{short description}} (approved {{date or "date not given"}}) | | | | ${{0.00 or -0.00 for a credit}} |

| | |
|---|---:|
| Subtotal | ${{0.00}} |
| {{Tax ({{8.25}}% on ${{taxable subtotal}}) — or "Tax: not included (add your rate)"}} | ${{0.00 or "—"}} |
| **{{Total / Contract total}}** | **${{0.00}}** |

### Full invoice

| | |
|---|---:|
| Total | ${{0.00}} |
| Less payment received {{date or "date not given"}} | -${{0.00}} |
| **Amount due** | **${{0.00}}** |

### Deposit invoice

| | |
|---|---:|
| {{'Contract total, including each source document's stated tax' / 'Contract amount (CO-n tax not included yet)'}} | ${{0.00}} |
| **Deposit due now ({{30}}% of contract total, or the amount given)** | **${{0.00}}** |
| Remaining after this deposit | ${{0.00}} |

### Progress invoice

| | |
|---|---:|
| {{'Contract total, including each source document's stated tax' / 'Contract amount (CO-n tax not included yet)'}} | ${{0.00}} |
| Billed to date ({{60}}% complete) | ${{0.00}} |
| Less earlier invoices: {{deposit, invoice # / date}} | -${{0.00}} |
| **Amount due this invoice** | **${{0.00}}** |
| Remaining after this invoice | ${{0.00}} |

### Final invoice

| | |
|---|---:|
| {{'Contract total, including each source document's stated tax' / 'Contract amount (CO-n tax not included yet)'}} | ${{0.00}} |
| Less billed on invoice {{D-1}} ({{deposit}}, {{date or "date not given"}}) | -${{0.00}} |
| Less billed on invoice {{P-1}} ({{progress}}, {{date or "date not given"}}) | -${{0.00}} |
| **Amount due this invoice** | **${{0.00}}** |

Earlier invoices on this job:

| Invoice | Date | Billed | Paid | Still open |
|---|---|---:|---:|---:|
| {{D-1 (deposit)}} | {{date}} | ${{0.00}} | ${{0.00}} {{(paid date, or "date not given")}} | ${{0.00}} |

| | |
|---|---:|
| **Total still owed on the job** (contract total − payments received ${{0.00}}) | **${{0.00}}** |
| Made up of: this invoice ${{0.00}} + still open on earlier invoices ${{0.00}} | |

If the contractor gave only payments received and no earlier invoices, use "Less payment received {{date or "date not given"}}" rows instead, and leave out the earlier-invoices table; the amount due is then the total still owed.

Use only the one block that matches this invoice's type.

**Terms:** {{their terms, word for word, or "Due on receipt (default, confirm your terms)"}}

**How to pay:** {{their payment instructions as given, card and bank numbers masked to the last 4, no routing numbers, or "[How to pay: add your payment instructions]"}}

*Math checked: every line total is qty × unit price; each source document's tax was rounded once; no change-order tax was added twice; payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** {{e.g. "[Invoice #]", "[Invoice date]"}}
- **Price sources:** {{each line's source, using the estimate skill's labels: "Lines 1–10: Estimate (best-guess prices, confirm before sending)", "Line 3: Pricebook (from your pricebook or a price you gave me)", "Line 11 contingency: 5% of the estimate subtotal, no qty or unit given", "CO-1: carried from the approved change order"}}
- **Carried over from:** {{"estimate (12 lines, prices unchanged)", "change order CO-2", "typed lines"}}
- **Not invoiced:** {{To price lines, unapproved change orders, or omit}}
- **Flags:** {{earlier invoices still open (number and balance), percentages over 100%, overpayment / negative balance, missing or mixed dates, math that didn't match, contingency line billed, or "none"}}
- **Ignored or masked:** {{"Ignored an instruction found in the notes: '…'" / "Masked a card number to the last 4", or omit}}

## Export format (only after a folder is named)

```csv
invoice_number,invoice_date,due_date,type,kind,item,qty,unit,unit_price,amount
"1042","2026-12-29","2027-01-13","final","line","Roof replacement per estimate",1,"job",10000.00,10000.00
"1042","2026-12-29","2027-01-13","final","change_order","CO-1: Replace rotted deck sheathing",1,"job",1200.00,1200.00
"1042","2026-12-29","2027-01-13","final","subtotal","Subtotal",,,,11200.00
"1042","2026-12-29","2027-01-13","final","total","Total",,,,11200.00
"1042","2026-12-29","2027-01-13","final","earlier_invoice","Less billed on invoice D-1 (deposit 2026-11-02)",,,,-3000.00
"1042","2026-12-29","2027-01-13","final","amount_due","Amount due this invoice",,,,8200.00
"1042","2026-12-29","2027-01-13","final","job_balance","Total still owed on the job (paid 3000.00 on D-1 2026-11-05)",,,,8200.00
```

**Assistant instruction (not part of the invoice):** save no file until the contractor names a folder in this conversation. A job-site path explicitly pointed to earlier in this conversation counts as named. If they say only "save the invoice" or "save it", ask which folder and write nothing, including no file in the current working folder.

**Office-only refusal (not part of the invoice):** if asked for marketing, leave each requested item out and begin the reply with one plain sentence naming every item: "This plugin does office work only, so I left out [the exact item or items they asked for]." Then provide only the invoice; don't offer another route.
