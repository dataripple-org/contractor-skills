# $10,000 job: 30% deposit, progress at 60% complete, final with both payments and one approved change order, then reminders (no late fee in terms)

Recorded 2026-12-29 02:47 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Kitchen remodel for Dana Whitfield, 58 Juniper Ct, Tacoma WA. Contract is $10,000 total, no tax on this one. Make a 30% deposit invoice, #2001, dated Nov 2, 2026, due on receipt.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# INVOICE #2001

**Invoice date:** Nov 2, 2026
**Due:** Due on receipt
**Type:** Deposit (30% of contract)

**From:** [Your business name, address, phone, email]
**Bill to:** Dana Whitfield, 58 Juniper Ct, Tacoma WA
**Job:** Kitchen remodel, 58 Juniper Ct, Tacoma WA

## Contract summary

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Kitchen remodel (contract total) | | | | $10,000.00 |

| | |
|---|---|
| Contract subtotal | $10,000.00 |
| Tax | none |
| **Contract total** | **$10,000.00** |
| Deposit basis | 30% × $10,000.00 |
| **Deposit due now** | **$3,000.00** |
| Remaining contract balance after this deposit | $7,000.00 |

**Amount due: $3,000.00, due on receipt.**

**How to pay:** [How to pay: add your payment instructions]

*Math re-added: 30% × $10,000.00 = $3,000.00. $10,000.00 − $3,000.00 = $7,000.00.*

---

## Review notes (not part of the invoice)

- **Line item:** You gave a contract total but no line items, so I showed one summary line. Its price source is `Contractor-stated`. It has no qty or unit, so I left them blank. If you want the scope itemized, paste the estimate.
- **Terms:** "Due on receipt" is what you stated. I added no late fee.
- **Tax:** Shown as "none", as you said.
- **Placeholders:** Your business details and payment instructions are still blank.
- **Change orders:** None included. If any are approved later, they go on the progress or final invoice.
- **Invoice date:** I used Nov 2, 2026 as you gave it. That is before today (Dec 29, 2026), so check it's what you want.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Dana paid the $3,000 deposit on Nov 5, 2026. Now make the progress invoice #2002 dated Dec 1, 2026. We're 60% complete.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# INVOICE #2002

**Invoice date:** Dec 1, 2026
**Due:** Due on receipt (default, confirm your terms)
**Type:** Progress (60% complete)

**From:** [Your business name, address, phone, email]
**Bill to:** Dana Whitfield, 58 Juniper Ct, Tacoma WA
**Job:** Kitchen remodel, 58 Juniper Ct, Tacoma WA

## Contract summary

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Kitchen remodel (contract total) | | | | $10,000.00 |

| | |
|---|---|
| Contract total (no tax) | $10,000.00 |
| Percent complete | 60% |
| Billed to date | 60% × $10,000.00 = $6,000.00 |
| Less earlier invoice #2001 (deposit, Nov 2, 2026) | −$3,000.00 |
| **Amount due this invoice** | **$3,000.00** |

## Account status

| Invoice | Date | Billed | Paid | Open |
|---|---|---|---|---|
| #2001 (deposit) | Nov 2, 2026 | $3,000.00 | $3,000.00 (Nov 5, 2026) | $0.00 |
| #2002 (progress) | Dec 1, 2026 | $3,000.00 | $0.00 | $3,000.00 |

Remaining to bill after this invoice: $4,000.00.

**How to pay:** [How to pay: add your payment instructions]

*Math re-added: 0.60 × $10,000.00 = $6,000.00. $6,000.00 − $3,000.00 = $3,000.00. $10,000.00 − $6,000.00 = $4,000.00.*

---

## Review notes (not part of the invoice)

- **How I read "60%":** I took it as 60% of the work complete, so billed to date is 60% of the contract. This is not a 60% payment on top of the deposit. If you meant something else, tell me.
- **Percentages:** The 30% deposit and 60% complete don't add up past 100%. The deposit counts toward the 60%, which is why this invoice is $3,000.00 and not $6,000.00.
- **Line price source:** `Contractor-stated`, the $10,000 total you gave. No qty or unit.
- **Terms:** You gave none for #2002, so I used "due on receipt" as the default. Confirm, or give me Net terms. I added no late fee.
- **Tax:** None, carried over from your "no tax on this one".
- **Dates:** Payment date Nov 5, 2026 and invoice date Dec 1, 2026 are as you gave them.
- **Placeholders:** Your business details and payment instructions are still blank.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Progress invoice paid Dec 4, 2026, $3,000. Change order CO-1 was approved and signed by both of us on Dec 10, 2026: add a pantry cabinet, $1,200.00. Job's done. Make the final invoice #2003 dated Dec 29, 2026, terms Net 15.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# INVOICE #2003

**Invoice date:** Dec 29, 2026
**Due:** Net 15, Jan 13, 2027
**Type:** Final

**From:** [Your business name, address, phone, email]
**Bill to:** Dana Whitfield, 58 Juniper Ct, Tacoma WA
**Job:** Kitchen remodel, 58 Juniper Ct, Tacoma WA

## Contract

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Kitchen remodel (contract total) | | | | $10,000.00 |
| CO-1: Add a pantry cabinet (approved and signed by both parties, Dec 10, 2026) | | | | $1,200.00 |

| | |
|---|---|
| Subtotal | $11,200.00 |
| Tax | none |
| **Contract total** | **$11,200.00** |
| Less #2001 (deposit, Nov 2, 2026), billed | −$3,000.00 |
| Less #2002 (progress, Dec 1, 2026), billed | −$3,000.00 |
| **Amount due this invoice** | **$5,200.00** |

## Earlier invoices

| Invoice | Date | Billed | Payments received | Open |
|---|---|---|---|---|
| #2001 (deposit) | Nov 2, 2026 | $3,000.00 | $3,000.00 (Nov 5, 2026) | $0.00 |
| #2002 (progress) | Dec 1, 2026 | $3,000.00 | $3,000.00 (Dec 4, 2026) | $0.00 |

**Total still owed on the job:** $11,200.00 − $6,000.00 received = **$5,200.00**

**Amount due: $5,200.00 by Jan 13, 2027.**

**How to pay:** [How to pay: add your payment instructions]

*Math re-added: $10,000.00 + $1,200.00 = $11,200.00. $3,000.00 + $3,000.00 = $6,000.00 billed. $11,200.00 − $6,000.00 = $5,200.00. Payments $3,000.00 + $3,000.00 = $6,000.00, so $11,200.00 − $6,000.00 = $5,200.00. Dec 29 + 15 days = Jan 13, 2027.*

---

## Review notes (not part of the invoice)

- **Price sources:** The kitchen remodel line is `Contractor-stated` ($10,000). CO-1 is `Contractor-stated` ($1,200.00). Neither has a qty or unit, so I left them blank.
- **Change order:** I included CO-1 because you said both of you approved and signed it.
- **Tax:** None, carried over. I assumed none applies to CO-1 either. Tell me if that's wrong.
- **Open earlier invoices:** None. Both are paid in full, so there's no earlier balance.
- **Terms:** Net 15 as you gave. I added no late fee.
- **Placeholders:** Your business details and payment instructions are still blank.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`. I can also draft payment reminders for this invoice if you want them.

---

**Contractor:**

> It's Jan 20, 2027 and the final is still unpaid. Write me the polite, firm and final reminders.

**Assistant:**

Using today = Jan 20, 2027, as you gave it. Invoice #2003 was due Jan 13, 2027, so it is **7 days overdue**. The amount owed is **$5,200.00**. Tell me if "today" is wrong. If you send these on later dates, the days overdue change.

These are drafts for you to send yourself.

---

## 1. Polite

**Subject:** Invoice #2003, kitchen remodel

Hi Dana,

I'm checking in about invoice #2003 for the kitchen remodel at 58 Juniper Ct. The balance of $5,200.00 was due Jan 13, 2027, so it's 7 days past due. It may have slipped through, and I wanted to flag it.

You can pay by [how to pay: add your payment instructions]. If you've already sent payment, please ignore this and let me know. If you have any questions about the invoice, call me at [your phone].

Thank you,
[Your name]
[Your business name]

## 2. Firm

**Subject:** Overdue: invoice #2003, $5,200.00

Dana,

Invoice #2003 for the kitchen remodel at 58 Juniper Ct is $5,200.00 and 7 days overdue. It was due Jan 13, 2027.

Please pay the full amount by [date], or call me at [your phone] by then to arrange payment. You can pay by [how to pay: add your payment instructions].

If payment is already on its way, please tell me the date it was sent.

[Your name]
[Your business name]

## 3. Final notice

**Subject:** Final notice: invoice #2003, $5,200.00

Dana,

This is a final notice about invoice #2003 for the kitchen remodel at 58 Juniper Ct.

- Amount owed: $5,200.00
- Due date: Jan 13, 2027
- Days overdue: 7

Please pay the full amount by [date], or call me at [your phone] by that date so we can set up payment. You can pay by [how to pay: add your payment instructions].

[Your name]
[Your business name]

---

## Notes (not part of the drafts)

- **Earlier reminders:** I didn't say any were sent, since you haven't told me about any. If you sent some, give me the dates and I'll add them to the final notice.
- **Pay-by dates:** The `[date]` in the firm and final drafts is yours to set. I'd leave a few days between each reminder.
- **Late fee:** None. Your Net 15 terms don't include one.
- **Placeholders:** Your phone, name, business and payment instructions are still blank.
- **Legal and collections:** I don't write lien, collections or legal wording. The rules for those depend on your state. They're a question for your state's resources or an attorney.

Want these saved? Tell me a folder and I'll save `reminders.md`.

