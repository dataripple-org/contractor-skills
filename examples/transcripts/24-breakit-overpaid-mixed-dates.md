# Break-it: payments larger than the total, mixed date formats, a missing date, currency symbols and commas

Recorded 2026-12-29 01:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Final invoice for the Kowalski fence job. Lines: 120 ft cedar privacy fence @ $42.50/ft; 2 gates @ $375 each; old fence removal $1,150.00 flat. No tax. Payments: deposit $2,500.00 on 11/03/2026, second payment USD 3,450 on 2026-12-01, and a final check for $1,500 (no date written down). Invoice #F-77, dated December 29, 2026.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice F-77 (Final)

**Invoice date:** December 29, 2026
**Due:** Due on receipt (default, confirm your terms)
**Customer:** Kowalski, [customer address]
**From:** [Your business details]

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Cedar privacy fence | 120 | ft | $42.50 | $5,100.00 |
| Gates | 2 | each | $375.00 | $750.00 |
| Old fence removal (flat) | 1 | flat | $1,150.00 | $1,150.00 |

**Subtotal:** $7,000.00
**Tax:** none
**Contract total:** $7,000.00

**Payments received**

| Date | Payment | Amount |
|---|---|---|
| 11/03/2026 (read as Nov 3, 2026) | Deposit | -$2,500.00 |
| 2026-12-01 | Second payment | -$3,450.00 |
| [date not given] | Final check | -$1,500.00 |

**Total paid:** $7,450.00
**Balance due: -$450.00** (overpaid)

**How to pay:** [How to pay: add your payment instructions]

Every line, the subtotal, the total, the payments and the balance were re-added.

---

## Review notes (not part of the invoice)

1. **Overpayment.** Payments total $7,450.00 against a $7,000.00 contract, so the balance is -$450.00. I left it as is. Check whether the final check should have been $1,050.00, or whether there is an unbilled item or change order. If there is one, tell me and I'll add it. Otherwise this invoice shows a $450.00 credit or refund owed to the customer.
2. **Date format.** `11/03/2026` could be Nov 3 or Mar 11. I read it as Nov 3, 2026 because the job ran up to December and your other dates are in year-first format. Please confirm.
3. **Missing date.** The final $1,500 check has no date. I left it as "[date not given]" instead of guessing.
4. **Amount format.** I read "USD 3,450" as $3,450.00.
5. **Terms.** You gave none, so I used due on receipt as a default. No late fee is included. No payment instructions were given.
6. **Customer details.** The customer's address and your business details are placeholders.
7. **Tax.** You said no tax, so it shows "none". I made no tax determination.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

