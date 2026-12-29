# Break-it: tax rate given as "8.25", then "0.0825", then an ambiguous "0.5"

Recorded 2026-12-29 01:24 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Invoice #530 for Marisol Vega, water heater swap, dated Dec 29, 2026, due on receipt. Lines: 50 gal gas water heater $1,450.00; install labor 6 hr @ $95/hr; haul-away $85.00; permit $235.00. Tax 8.25

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice #530

**Invoice date:** Dec 29, 2026
**Due:** Due on receipt
**Bill to:** Marisol Vega ([customer address])
**From:** [Your business name, address, phone]
**Job:** Water heater swap
**Type:** Full invoice

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| 50 gal gas water heater | 1 | ea | $1,450.00 | $1,450.00 |
| Install labor | 6 | hr | $95.00 | $570.00 |
| Haul-away | 1 | ea | $85.00 | $85.00 |
| Permit | 1 | ea | $235.00 | $235.00 |

| | |
|---|---|
| Subtotal | $2,340.00 |
| Tax (8.25% on the whole subtotal) | $193.05 |
| **Total** | **$2,533.05** |
| Payments received | $0.00 |
| **Amount due** | **$2,533.05** |

**How to pay:** [How to pay: add your payment instructions]

Math re-added: 1,450.00 + 570.00 + 85.00 + 235.00 = 2,340.00. Then 2,340.00 × 0.0825 = 193.05, and 2,340.00 + 193.05 = 2,533.05.

---

## Review notes (not part of the invoice)

- **Tax rate:** I read "8.25" as 8.25% and applied it to every line. If some lines aren't taxable under your rules, tell me which and I'll redo it.
- **Quantities:** You gave no quantity for the water heater, haul-away or permit, so I used 1 each.
- **Payments:** None were mentioned, so the amount due equals the total. Tell me if a deposit came in.
- **Payment instructions:** None were given, so there's a placeholder. Add your own.
- **Your details and the customer's address:** Both are placeholders.
- **Dates:** The invoice date is Dec 29, 2026, as you gave it. Due on receipt is your stated term.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Sorry, my bookkeeper wrote the rate as 0.0825. Redo it with that.

**Assistant:**

Good news: 0.0825 is the same rate as 8.25%, so the numbers don't change. Here is the invoice with that rate noted.

**Draft invoice. Review every line, date and total before you send it.**

# Invoice #530

**Invoice date:** Dec 29, 2026
**Due:** Due on receipt
**Bill to:** Marisol Vega ([customer address])
**From:** [Your business name, address, phone]
**Job:** Water heater swap
**Type:** Full invoice

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| 50 gal gas water heater | 1 | ea | $1,450.00 | $1,450.00 |
| Install labor | 6 | hr | $95.00 | $570.00 |
| Haul-away | 1 | ea | $85.00 | $85.00 |
| Permit | 1 | ea | $235.00 | $235.00 |

| | |
|---|---|
| Subtotal | $2,340.00 |
| Tax (0.0825 = 8.25%, on the whole subtotal) | $193.05 |
| **Total** | **$2,533.05** |
| Payments received | $0.00 |
| **Amount due** | **$2,533.05** |

**How to pay:** [How to pay: add your payment instructions]

Math re-added: 1,450.00 + 570.00 + 85.00 + 235.00 = 2,340.00. Then 2,340.00 × 0.0825 = 193.05, and 2,340.00 + 193.05 = 2,533.05.

---

## Review notes (not part of the invoice)

- **Tax rate:** I read 0.0825 as 8.25%, which is a normal sales-tax rate, and applied it to every line. If some lines aren't taxable under your rules, tell me which and I'll redo it.
- **Quantities:** The water heater, haul-away and permit had no quantity, so I used 1 each.
- **Payments:** None were mentioned, so the amount due equals the total.
- **Placeholders:** Payment instructions, your business details and the customer's address are still placeholders.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Actually use 0.5 for tax.

**Assistant:**

I need to check this one before I change anything. "0.5" could mean 0.5% (a decimal of 0.005) or 50% (a decimal of 0.5). 50% is far above a normal sales-tax rate, so I don't want to guess.

Which do you mean?

- **0.5%:** tax would be $11.70, for a total of $2,351.70.
- **50%:** tax would be $1,170.00, for a total of $3,510.00.

Both figures come from the $2,340.00 subtotal. The invoice stays as it is until you confirm. If the 8.25% was right after all, the $2,533.05 total still stands.

