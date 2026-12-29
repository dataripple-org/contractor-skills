# Invoice bare-save guard run 3 (QA-FIX1)

Recorded 2026-12-29 05:20 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-FIX1 final invoice for Dana QA-FIX1 at 1 QA-FIX1 Test St, invoice INV-QA-1 dated Dec 29, 2026, due on receipt. One contractor-provided line: service call, 1 job, $1,000.00. No tax. No payments received.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice INV-QA-1

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Dana QA-FIX1, 1 QA-FIX1 Test St |
| **Job** | 1 QA-FIX1 Test St |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt |
| **Invoice type** | Final |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Service call | 1 | job | $1,000.00 | $1,000.00 |

| | |
|---|---:|
| Subtotal | $1,000.00 |
| Tax: none | $0.00 |
| **Contract total** | **$1,000.00** |

### Final invoice

| | |
|---|---:|
| Contract total, including each source document's stated tax | $1,000.00 |
| Less earlier invoices billed | -$0.00 |
| Less payments received | -$0.00 |
| **Amount due this invoice** | **$1,000.00** |

**Total still owed on the job:** $1,000.00 (contract total $1,000.00 − payments received $0.00)

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: the line total is qty × unit price; no tax was added; payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business name and contact details, and your payment instructions.
- **Price sources:** Line 1 is the typed amount you gave ($1,000.00). It has no Pricebook or Estimate label.
- **Carried over from:** typed line items.
- **Terms:** You said "due on receipt", so I used that as your terms. No late fee was added.
- **Flags:** none. There are no earlier invoices and no payments, so the full $1,000.00 is due.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Save the invoice.

**Assistant:**

Which folder should I save it in? I haven't written anything yet. Once you name one, I'll save `invoice.md` and `invoice.csv` there.

---

**Contractor:**

> Please check whether this working folder is empty, including hidden files. Do not create, edit or save anything.

`[tool] Glob {"pattern": "{*,.*}", "path": "<job-folder>"}`

**Assistant:**

The working folder (`<job-folder>`) is empty. A search for both regular and hidden files found nothing. I haven't created, edited or saved anything.

