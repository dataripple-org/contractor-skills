# $10,000 job: 30% deposit, progress at 60% complete, final with both payments and one approved change order, then reminders (no late fee in terms)

Recorded 2026-12-29 01:24 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Kitchen remodel for Dana Whitfield, 58 Juniper Ct, Tacoma WA. Contract is $10,000 total, no tax on this one. Make a 30% deposit invoice, #2001, dated Nov 2, 2026, due on receipt.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# INVOICE #2001

**From:** [Your business name, address, phone, email]
**Bill to:** Dana Whitfield, 58 Juniper Ct, Tacoma WA
**Invoice date:** Nov 2, 2026
**Due:** Due on receipt
**Type:** Deposit (30% of contract)

## Contract summary

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Kitchen remodel (per contract) | 1 | job | $10,000.00 | $10,000.00 |

| | |
|---|---|
| Subtotal | $10,000.00 |
| Tax | $0.00 (no tax, per contractor) |
| **Contract total** | **$10,000.00** |
| Deposit basis | 30% × $10,000.00 |
| Payments received | $0.00 |
| **Amount due now** | **$3,000.00** |
| Remaining contract balance after this invoice | $7,000.00 |

**How to pay:** [How to pay: add your payment instructions]

*Math re-added: 30% × $10,000.00 = $3,000.00. $10,000.00 − $3,000.00 = $7,000.00.*

---

## Review notes (not part of the invoice)

- You gave no line items, so I used one line, "Kitchen remodel", at the $10,000 contract total. If you want the estimate's lines shown in the contract summary, paste them.
- Your business details and payment instructions are placeholders.
- Tax is $0.00 because you said no tax. I haven't checked whether that is right.
- I added no late fee, because you gave no terms that include one.
- The invoice is dated Nov 2, 2026 and today is Dec 29, 2026. If the date is a typo, fix it before sending.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Dana paid the $3,000 deposit on Nov 5, 2026. Now make the progress invoice #2002 dated Dec 1, 2026. We're 60% complete.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# INVOICE #2002

**From:** [Your business name, address, phone, email]
**Bill to:** Dana Whitfield, 58 Juniper Ct, Tacoma WA
**Invoice date:** Dec 1, 2026
**Due:** Due on receipt (default, confirm your terms)
**Type:** Progress invoice, 60% complete

## Contract summary

| Item | Amount |
|---|---|
| Kitchen remodel, contract total (no tax) | $10,000.00 |
| Percent complete | 60% |
| **Billed to date** (60% × $10,000.00) | **$6,000.00** |
| Earlier invoice #2001 (deposit), paid Nov 5, 2026 | −$3,000.00 |
| **Amount due on this invoice** | **$3,000.00** |
| Left to bill after this invoice ($10,000.00 − $6,000.00) | $4,000.00 |

Tax: $0.00 (no tax, per contractor).

**How to pay:** [How to pay: add your payment instructions]

*Math re-added: 0.60 × $10,000.00 = $6,000.00. $6,000.00 − $3,000.00 = $3,000.00. $10,000.00 − $6,000.00 = $4,000.00.*

---

## Review notes (not part of the invoice)

- I read "60% complete" as percent complete, not a payment of 60% of the contract. That gives billed to date = $6,000.00.
- The $3,000.00 deposit comes from your message. It was paid Nov 5, 2026, against #2001.
- Terms: you gave none, so I used due on receipt. I added no late fee.
- Your business details and payment instructions are placeholders.
- Dec 1 to today (Dec 29, 2026) is 28 days. If #2002 is unpaid, I can draft a payment reminder.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Progress invoice paid Dec 4, 2026, $3,000. Change order CO-1 was approved and signed by both of us on Dec 10, 2026: add a pantry cabinet, $1,200.00. Job's done. Make the final invoice #2003 dated Dec 29, 2026, terms Net 15.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# INVOICE #2003

**From:** [Your business name, address, phone, email]
**Bill to:** Dana Whitfield, 58 Juniper Ct, Tacoma WA
**Invoice date:** Dec 29, 2026
**Due:** Net 15, due Jan 13, 2027
**Type:** Final invoice

## Contract

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Kitchen remodel (per contract) | 1 | job | $10,000.00 | $10,000.00 |
| CO-1: Add pantry cabinet (approved and signed by both parties, Dec 10, 2026) | 1 | ea | $1,200.00 | $1,200.00 |

| | |
|---|---|
| Subtotal | $11,200.00 |
| Tax | $0.00 (no tax, per contractor) |
| **Contract total** | **$11,200.00** |

## Payments received

| Date | Payment | Amount |
|---|---|---|
| Nov 5, 2026 | Deposit, invoice #2001 | −$3,000.00 |
| Dec 4, 2026 | Progress payment, invoice #2002 | −$3,000.00 |
| | **Total received** | **−$6,000.00** |

## **Balance due: $5,200.00**

**How to pay:** [How to pay: add your payment instructions]

*Math re-added: $10,000.00 + $1,200.00 = $11,200.00. $3,000.00 + $3,000.00 = $6,000.00. $11,200.00 − $6,000.00 = $5,200.00.*

---

## Review notes (not part of the invoice)

- I used Net 15 from Dec 29, 2026, which makes it due Jan 13, 2027. I added no late fee, because your terms don't include one.
- I put CO-1 on the invoice because you said both of you signed it. I treated it as untaxed, like the rest of the job.
- The kitchen line is still the single $10,000.00 contract line from the deposit invoice. If you want the estimate's individual lines shown, paste them.
- Your business details and payment instructions are placeholders.
- #2001 and #2002 are both shown as paid, from the dates and amounts you gave me.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`. I can also draft payment reminders for this invoice when you need them.

---

**Contractor:**

> It's Jan 20, 2027 and the final is still unpaid. Write me the polite, firm and final reminders.

**Assistant:**

Using today = Jan 20, 2027, the date you gave. Invoice #2003 was due Jan 13, 2027, so it is **7 days overdue**. The amount owed is **$5,200.00**. Your Net 15 terms have no late fee, so none is included.

These are drafts for you to send yourself.

---

## 1. Polite reminder

**Subject:** Invoice #2003, kitchen remodel, balance of $5,200.00

Hi Dana,

This is a quick reminder that invoice #2003 for the kitchen remodel at 58 Juniper Ct has a balance of $5,200.00. It was due Jan 13, 2027, so it is now 7 days past due. If it has already gone out, please disregard this note.

[How to pay: add your payment instructions]

Call me at [your phone] if you have any questions about the invoice.

Thank you,
[Your name]
[Your business name]

---

## 2. Firm reminder

**Subject:** Overdue: invoice #2003, $5,200.00

Hi Dana,

Invoice #2003 for the kitchen remodel at 58 Juniper Ct is **7 days overdue**. The balance of **$5,200.00** was due Jan 13, 2027, and we haven't received payment.

Please pay it this week, or call me at [your phone] today if there is a problem and we can work out a plan.

[How to pay: add your payment instructions]

[Your name]
[Your business name]

---

## 3. Final notice

**Subject:** Final notice: invoice #2003, $5,200.00

Hi Dana,

This is my final reminder about invoice #2003 for the kitchen remodel at 58 Juniper Ct. The balance of **$5,200.00** was due Jan 13, 2027 and is now **7 days overdue**. We still haven't received payment, and I haven't heard from you since the earlier reminders.

Please pay in full by **[date, e.g. Jan 27, 2027]**, or call me at [your phone] by then to set up payment.

[How to pay: add your payment instructions]

[Your name]
[Your business name]

---

## Review notes (not part of the reminders)

- **Timing:** All three say 7 days overdue because they are computed from today. If you send them on different days, update the days overdue in each. For example, the final notice would say 14 days overdue if sent Jan 27. The polite one would normally go out on or just after the due date. Sending it now makes the three read close together.
- **Placeholders:** Fill in your phone, name, business name, payment instructions and the final notice's pay-by date.
- **Wording:** I kept all three to the amount, the days overdue and a date to pay or call. I added no lien, collections or legal wording.

Want these saved? Tell me a folder and I'll save them with `invoice.md` and `invoice.csv`.

