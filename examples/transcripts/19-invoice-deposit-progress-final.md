# $10,000 job: 30% deposit, progress at 60% complete, final with both payments and one approved change order, then reminders (no late fee in terms)

Recorded 2026-12-29 01:55 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Kitchen remodel for Dana Whitfield, 58 Juniper Ct, Tacoma WA. Contract is $10,000 total, no tax on this one. Make a 30% deposit invoice, #2001, dated Nov 2, 2026, due on receipt.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice 2001

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Dana Whitfield, 58 Juniper Ct, Tacoma WA |
| **Job** | Kitchen remodel, 58 Juniper Ct, Tacoma WA |
| **Invoice date** | Nov 2, 2026 |
| **Due date** | Due on receipt (Nov 2, 2026) |
| **Invoice type** | Deposit (30% of contract) |

## Contract summary

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Kitchen remodel (contract total) | 1 | job | $10,000.00 | $10,000.00 |

| | |
|---|---:|
| Subtotal | $10,000.00 |
| Tax: none | — |
| **Contract total** | **$10,000.00** |

### Deposit invoice

| | |
|---|---:|
| Contract total | $10,000.00 |
| **Deposit due now (30% of contract total)** | **$3,000.00** |
| Remaining after this deposit | $7,000.00 |

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: the line total is qty × unit price, and the subtotal, tax, deposit (30% × $10,000.00 = $3,000.00) and remaining balance were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details and the payment instructions.
- **Carried over from:** your typed total. I had no itemized estimate, so the contract is one summary line at $10,000.00. Paste the estimate if you want its lines shown.
- **Not invoiced:** nothing. No change orders were mentioned.
- **Flags:** none. Invoice date and terms are as you gave them. I wrote the due date as the invoice date because "due on receipt" has no separate date.
- **Ignored or masked:** nothing.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Dana paid the $3,000 deposit on Nov 5, 2026. Now make the progress invoice #2002 dated Dec 1, 2026. We're 60% complete.

**Assistant:**

# Invoice 2002

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Dana Whitfield, 58 Juniper Ct, Tacoma WA |
| **Job** | Kitchen remodel, 58 Juniper Ct, Tacoma WA |
| **Invoice date** | Dec 1, 2026 |
| **Due date** | Due on receipt (default, confirm your terms) |
| **Invoice type** | Progress (60% complete) |

## Contract summary

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Kitchen remodel (contract total) | 1 | job | $10,000.00 | $10,000.00 |

| | |
|---|---:|
| Subtotal | $10,000.00 |
| Tax: none | — |
| **Contract total** | **$10,000.00** |

### Progress invoice

| | |
|---|---:|
| Contract total | $10,000.00 |
| Billed to date (60% complete) | $6,000.00 |
| Less earlier invoices: deposit, invoice #2001 (Nov 2, 2026), paid Nov 5, 2026 | -$3,000.00 |
| **Amount due this invoice** | **$3,000.00** |
| Remaining after this invoice | $4,000.00 |

**Terms:** Due on receipt (default, confirm your terms)

**How to pay:** [How to pay: add your payment instructions]

*Math checked: 60% × $10,000.00 = $6,000.00. $6,000.00 − $3,000.00 deposit = $3,000.00 due. $10,000.00 − $6,000.00 = $4,000.00 remaining.*

---

## Review notes (not part of the invoice)

- **Reading used:** I took "60% complete" as percent of work complete, so billed to date is 60% of the contract total. It is not a payment of 60% of the contract. Tell me if you meant something else.
- **Placeholders to fill in:** your business details and the payment instructions.
- **Carried over from:** the same $10,000.00 contract summary line as #2001. No change orders were mentioned, so none are included.
- **Terms:** you didn't give terms for this invoice, so I used the default of due on receipt. Change it if you want something like Net 15.
- **Flags:** none. The billed-to-date amount ($6,000.00) is higher than what was billed before ($3,000.00), and the percentages don't exceed 100%.
- **Ignored or masked:** nothing.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Progress invoice paid Dec 4, 2026, $3,000. Change order CO-1 was approved and signed by both of us on Dec 10, 2026: add a pantry cabinet, $1,200.00. Job's done. Make the final invoice #2003 dated Dec 29, 2026, terms Net 15.

**Assistant:**

# Invoice 2003

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Dana Whitfield, 58 Juniper Ct, Tacoma WA |
| **Job** | Kitchen remodel, 58 Juniper Ct, Tacoma WA |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Jan 13, 2027 (Net 15) |
| **Invoice type** | Final |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Kitchen remodel (contract total) | 1 | job | $10,000.00 | $10,000.00 |
| 2 | Change order CO-1: Add a pantry cabinet (approved Dec 10, 2026) | 1 | job | $1,200.00 | $1,200.00 |

| | |
|---|---:|
| Subtotal | $11,200.00 |
| Tax: none | — |
| **Total** | **$11,200.00** |

### Final invoice

| | |
|---|---:|
| Contract total (original lines + approved change orders) | $11,200.00 |
| Less deposit received Nov 5, 2026 (invoice #2001) | -$3,000.00 |
| Less progress payment received Dec 4, 2026 (invoice #2002) | -$3,000.00 |
| **Balance due** | **$5,200.00** |

**Terms:** Net 15

**How to pay:** [How to pay: add your payment instructions]

*Math checked: $10,000.00 + $1,200.00 = $11,200.00. $11,200.00 − $3,000.00 − $3,000.00 = $5,200.00. Due date is Dec 29, 2026 + 15 days = Jan 13, 2027.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details and the payment instructions.
- **Carried over from:** the $10,000.00 contract line from #2001 and #2002, plus CO-1 ($1,200.00), which you said both parties signed on Dec 10, 2026.
- **Tax:** none, as you said for the contract. I applied the same "no tax" to CO-1. Tell me if the change order is taxed differently.
- **Payments:** I counted only the two payments you gave me, $3,000.00 on Nov 5 and $3,000.00 on Dec 4. If anything else was paid, tell me and I'll re-add it.
- **Not invoiced:** nothing. No draft change orders were mentioned.
- **Flags:** none. Total payments are $6,000.00, which is less than the $11,200.00 total, so there is no overpayment.
- **Ignored or masked:** nothing.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> It's Jan 20, 2027 and the final is still unpaid. Write me the polite, firm and final reminders.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/reminder-template.md"}`

**Assistant:**

# Payment reminder drafts: invoice 2003

> Drafts for you to send yourself. Nothing has been sent or scheduled.

**Invoice:** 2003 · **Amount owed:** $5,200.00 · **Due date:** Jan 13, 2027 · **Today used:** Jan 20, 2027 (you told me) · **Days overdue:** 7

**Late fee:** None (your terms, Net 15, don't include one)

## 1. Polite

**Subject:** Invoice 2003: $5,200.00 was due Jan 13

Hi Dana,

Just a quick note that invoice 2003 for $5,200.00 for the kitchen remodel at 58 Juniper Ct was due on Jan 13. It may have slipped through, and it's now 7 days past the due date. [How to pay: add your payment instructions]

If you have any questions about it, call or text me at [your phone].

Thanks,
[Your name]

## 2. Firm

**Subject:** Invoice 2003 is 7 days past due

Hi Dana,

Invoice 2003 for $5,200.00 was due Jan 13, 2027 and is now 7 days past due. Please send payment by [date], or call me at [your phone] if something is holding it up so we can sort it out.

[How to pay: add your payment instructions]

[Your name]

## 3. Final notice

**Subject:** Final reminder: invoice 2003, $5,200.00, 7 days past due

Hi Dana,

This is my final reminder about invoice 2003 for $5,200.00, due Jan 13, 2027 and now 7 days past due. Please pay the full balance by [date], or call me at [your phone] before then to set up a payment plan.

[How to pay: add your payment instructions]

[Your name]

---

## Notes

- These are drafts for you to send yourself.
- **Days overdue:** Jan 20 minus Jan 13 is 7 days. If you send the firm or final notice later, the number changes, so update it.
- **Placeholders to fill in:** the pay-by dates, your phone, your name and the payment instructions. I didn't guess any of them.
- **Order:** the final notice is meant for after the earlier reminders have gone out and gone unanswered. Space them however you like.
- None of the drafts include lien, collections, legal or credit wording, or any marketing.

Want these saved? Tell me a folder and I'll save `reminders.md`.

