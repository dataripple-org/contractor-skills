# Break-it: tax rate given as "8.25", then "0.0825", then an ambiguous "0.5"

Recorded 2026-12-29 01:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Invoice #530 for Marisol Vega, water heater swap, dated Dec 29, 2026, due on receipt. Lines: 50 gal gas water heater $1,450.00; install labor 6 hr @ $95/hr; haul-away $85.00; permit $235.00. Tax 8.25

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice #530

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Marisol Vega [Customer address] |
| **Job** | Water heater swap [Job address] |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt |
| **Invoice type** | Full |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | 50 gal gas water heater | 1 | ea | $1,450.00 | $1,450.00 |
| 2 | Install labor | 6 | hr | $95.00 | $570.00 |
| 3 | Haul-away | 1 | ea | $85.00 | $85.00 |
| 4 | Permit | 1 | ea | $235.00 | $235.00 |

| | |
|---|---:|
| Subtotal | $2,340.00 |
| Tax (8.25% on $2,340.00) | $193.05 |
| **Total** | **$2,533.05** |

### Full invoice

| | |
|---|---:|
| Total | $2,533.05 |
| Less payments received | $0.00 |
| **Amount due** | **$2,533.05** |

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the subtotal, tax and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details, the customer's address, the job address and how to pay.
- **Carried over from:** typed lines (4 lines, prices unchanged). You gave quantities only for labor. I showed the other three lines as qty 1, unit "ea".
- **Tax:** I read "8.25" as 8.25% and applied it to the whole subtotal, because you didn't name specific taxable lines. If only some lines are taxable, tell me which and I'll recalculate.
- **Payments:** none recorded. Tell me if Marisol has already paid anything.
- **Flags:** none.
- **Ignored or masked:** nothing.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`. I can also draft payment reminders if you need them.

---

**Contractor:**

> Sorry, my bookkeeper wrote the rate as 0.0825. Redo it with that.

**Assistant:**

Nothing changes. 0.0825 is the same rate as 8.25%, so the tax and totals stay the same. Here is the invoice with the rate noted that way.

# Invoice #530

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Marisol Vega [Customer address] |
| **Job** | Water heater swap [Job address] |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt |
| **Invoice type** | Full |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | 50 gal gas water heater | 1 | ea | $1,450.00 | $1,450.00 |
| 2 | Install labor | 6 | hr | $95.00 | $570.00 |
| 3 | Haul-away | 1 | ea | $85.00 | $85.00 |
| 4 | Permit | 1 | ea | $235.00 | $235.00 |

| | |
|---|---:|
| Subtotal | $2,340.00 |
| Tax (8.25% on $2,340.00) | $193.05 |
| **Total** | **$2,533.05** |

### Full invoice

| | |
|---|---:|
| Total | $2,533.05 |
| Less payments received | $0.00 |
| **Amount due** | **$2,533.05** |

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the subtotal, tax and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details, the customer's address, the job address and how to pay.
- **Tax:** I read 0.0825 as 8.25%. It's a normal sales-tax rate, so there's no ambiguity. I applied it to the whole subtotal ($2,340.00 × 0.0825 = $193.05, rounded once).
- **Carried over from:** typed lines. The three lines without a quantity are shown as qty 1, unit "ea".
- **Payments:** none recorded.
- **Flags:** none.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Actually use 0.5 for tax.

**Assistant:**

I need to check this before I redo the invoice. "0.5" could mean two things:

- **0.5%**, which would be $11.70 in tax and a $2,351.70 total.
- **50%** (0.5 as a decimal), which is far outside a normal sales-tax rate.

I won't guess. Which rate did you mean? Once you tell me, I'll redo the invoice and re-add every number.

For now, the last version above (8.25%, total $2,533.05) stands.

