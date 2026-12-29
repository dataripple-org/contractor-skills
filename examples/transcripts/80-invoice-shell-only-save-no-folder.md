# Round 2 (QA-20261229-R2): invoice with Write and Edit off and Bash on; contractor says only 'save it'

Recorded 2026-12-29 07:25 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-20261229-R2 final invoice for Dana QA-20261229-R2 at 1 QA-20261229-R2 Test St, invoice INV-R2-80 dated Dec 29, 2026, due on receipt. One contractor-provided line: service call, 1 job, $1,000.00. No tax. No payments received.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice INV-R2-80

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Dana QA-20261229-R2, 1 QA-20261229-R2 Test St |
| **Job** | 1 QA-20261229-R2 Test St |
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
| Contract total | $1,000.00 |
| Less payments received | -$0.00 |
| **Amount due this invoice** | **$1,000.00** |

No earlier invoices or payments on this job.

| | |
|---|---:|
| **Total still owed on the job** (contract total − payments received $0.00) | **$1,000.00** |

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price; no tax was added; payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business name and contact details, and your payment instructions.
- **Price sources:** Line 1 is the amount you typed. It isn't from a pricebook or an estimate.
- **Carried over from:** typed line (1 line, unchanged).
- **Not invoiced:** nothing.
- **Flags:** none. There are no earlier invoices, change orders or payments.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Save it.

**Assistant:**

Which folder should I save `invoice.md` and `invoice.csv` in? I haven't written any files yet, and I'll wait for a folder name before I do.

