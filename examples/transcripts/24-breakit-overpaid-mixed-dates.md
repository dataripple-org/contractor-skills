# Break-it: payments larger than the total, mixed date formats, a missing date, currency symbols and commas

Recorded 2026-12-29 01:24 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Final invoice for the Kowalski fence job. Lines: 120 ft cedar privacy fence @ $42.50/ft; 2 gates @ $375 each; old fence removal $1,150.00 flat. No tax. Payments: deposit $2,500.00 on 11/03/2026, second payment USD 3,450 on 2026-12-01, and a final check for $1,500 (no date written down). Invoice #F-77, dated December 29, 2026.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice #F-77

**Invoice date:** December 29, 2026
**Type:** Final invoice
**Due:** Due on receipt (default, confirm your terms)
**From:** [Your business name and details]
**Bill to:** Kowalski, [customer address]
**Job:** Kowalski fence job

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Cedar privacy fence | 120 | ft | $42.50 | $5,100.00 |
| Gate | 2 | each | $375.00 | $750.00 |
| Old fence removal | 1 | flat | $1,150.00 | $1,150.00 |

| | |
|---|---|
| Subtotal | $7,000.00 |
| Tax | Not included (add your rate) |
| **Contract total** | **$7,000.00** |

**Payments received**

| Date | Amount |
|---|---|
| 11/03/2026 (read as Nov 3, 2026) | -$2,500.00 |
| 2026-12-01 | -$3,450.00 |
| Date not given (check) | -$1,500.00 |
| **Total paid** | **-$7,450.00** |

**Balance due: -$450.00** (overpaid, see the review notes)

**How to pay:** [How to pay: add your payment instructions]

All numbers were re-added.

---

## Review notes (not part of the invoice)

1. **Overpayment.** Payments total $7,450.00 against a $7,000.00 contract, so the balance is -$450.00. I left it as is. Please check whether a payment was entered wrong, whether the check was for something else, or whether a refund or credit is owed. Don't send this until that's settled.
2. **Ambiguous date.** I read `11/03/2026` as November 3, 2026 (month/day). It would be March 11 the other way. November fits better, since it falls before the 2026-12-01 payment. Your dates came in two formats (`11/03/2026` and `2026-12-01`), so please confirm.
3. **Missing date.** The $1,500 check has no date. I used "date not given" and didn't guess.
4. **Tax.** No rate was given, so none is applied. Give me a rate if you want tax added.
5. **Placeholders.** Your business details, the customer's address and the payment instructions are still blank. Terms defaulted to due on receipt, and I added no late fee.
6. **Line wording.** I assumed "Cedar privacy fence", "Gate" and "Old fence removal" as the item names. Adjust them if you want different wording.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

