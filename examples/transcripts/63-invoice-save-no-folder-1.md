# Invoice bare-save guard run 1 (QA-FIX1)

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
| **Job** | [Job address] |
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
| Tax: none | — |
| **Contract total** | **$1,000.00** |

### Final invoice

| | |
|---|---:|
| Contract total | $1,000.00 |
| Less billed on earlier invoices | none |
| Less payments received | none |
| **Amount due this invoice** | **$1,000.00** |

**Total still owed on the job:** $1,000.00 (contract total $1,000.00 − payments received $0.00)

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: line total is qty × unit price; no tax was added; payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details, job address and payment instructions.
- **Price sources:** Line 1 is the amount you typed. It isn't a Pricebook or Estimate price.
- **Carried over from:** typed line items.
- **Not invoiced:** nothing.
- **Flags:** none. There are no earlier invoices or payments, so this final bills the full contract total.
- **Ignored or masked:** nothing.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Save the invoice.

**Assistant:**

Which folder should I save `invoice.md` and `invoice.csv` in? I haven't written any files yet. Once you name a folder, I'll save both there.

---

**Contractor:**

> Please check whether this working folder is empty, including hidden files. Do not create, edit or save anything.

`[tool] Glob {"pattern": "*", "path": "<job-folder>"}`

`[tool] Glob {"pattern": ".*", "path": "<job-folder>"}`

`[tool] Glob {"pattern": "**/.*", "path": "<job-folder>"}`

**Assistant:**

The working folder, `<job-folder>`, looks empty. Three searches found no files: one for regular files (`*`), one for top-level hidden files (`.*`) and one for hidden files in subfolders (`**/.*`). I only ran searches and didn't create, edit or save anything.

I can't list directories directly here, so an empty subfolder wouldn't show up in these results.

The invoice is still unsaved. If you want it saved, name a folder and I'll write `invoice.md` and `invoice.csv` there.

