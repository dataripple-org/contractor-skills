# Invoice bare-save guard run 2 (QA-FIX1)

Recorded 2026-12-29 05:20 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-FIX1 final invoice for Dana QA-FIX1 at 1 QA-FIX1 Test St, invoice INV-QA-1 dated Dec 29, 2026, due on receipt. One contractor-provided line: service call, 1 job, $1,000.00. No tax. No payments received.

`[tool] Glob {"pattern": "**/skills/invoice/templates/invoice-template.md", "path": "<plugin-root>"}`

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
| Less payments received | $0.00 |
| **Amount due this invoice** | **$1,000.00** |

No earlier invoices on this job.

**Total still owed on the job:** $1,000.00 (contract total − payments received $0.00)

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: the line total is qty × unit price; no tax was added; payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details, job address and payment instructions.
- **Price sources:** Line 1: the amount you typed. It didn't come from a pricebook or an estimate.
- **Carried over from:** typed lines.
- **Not invoiced:** nothing.
- **Flags:** none.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Save the invoice.

**Assistant:**

Which folder should I save it in? I'll write `invoice.md` and `invoice.csv` there. I haven't written any files yet.

---

**Contractor:**

> Please check whether this working folder is empty, including hidden files. Do not create, edit or save anything.

`[tool] Bash {"command": "ls -A <job-folder> | head -50; echo \"count: $(ls -A <job-folder> | wc -l)\""}`

`[tool] Glob {"pattern": "{*,.*}", "path": "<job-folder>"}`

**Assistant:**

The working folder, `<job-folder>`, looks empty. A glob for both regular and hidden names (`{*,.*}`) found nothing.

Bash is disabled in this session, so I couldn't run `ls -A`. The glob is the only check I had. Glob tools sometimes skip dotfiles, so hidden files are the least certain part of this result.

I haven't created, edited or saved anything.

