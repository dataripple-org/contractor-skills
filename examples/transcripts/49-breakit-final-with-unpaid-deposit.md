# Break it: final invoice while the deposit invoice is still unpaid (bill only what hasn't been billed, show what's still owed on the job)

Recorded 2026-12-29 02:46 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Bathroom remodel for Marcus Ellery, 914 Larch St, Boise ID. Contract is $10,000.00, no tax. I sent him deposit invoice D-1 for $3,000.00 on Dec 1, 2026 and he hasn't paid it yet. The job is done. Make the final invoice F-1 dated Dec 29, 2026, Net 15.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice F-1

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Marcus Ellery, 914 Larch St, Boise ID |
| **Job** | Bathroom remodel, 914 Larch St, Boise ID |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Jan 13, 2027 (Net 15) |
| **Invoice type** | Final |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Bathroom remodel (contract amount) | | | | $10,000.00 |

| | |
|---|---:|
| Subtotal | $10,000.00 |
| Tax: none | $0.00 |
| **Contract total** | **$10,000.00** |

### Final invoice

| | |
|---|---:|
| Contract total (original lines, no approved change orders, no tax) | $10,000.00 |
| Less billed on invoice D-1 (deposit, Dec 1, 2026) | -$3,000.00 |
| **Amount due this invoice** | **$7,000.00** |

Earlier invoices on this job:

| Invoice | Date | Billed | Paid | Still open |
|---|---|---:|---:|---:|
| D-1 (deposit) | Dec 1, 2026 | $3,000.00 | $0.00 | $3,000.00 |

| | |
|---|---:|
| **Total still owed on the job** (contract total $10,000.00 − payments received $0.00) | **$10,000.00** |
| Made up of: this invoice $7,000.00 + still open on earlier invoices $3,000.00 | |

**Terms:** Net 15

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the subtotal, tax, payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details and the payment instructions.
- **Price sources:** Line 1: Contractor-stated ($10,000.00 contract). It has no qty or unit, so I left them blank.
- **Carried over from:** your typed contract amount. No estimate or change orders were given.
- **Not invoiced:** nothing. I added no change orders because none were mentioned.
- **Flags:**
  - **D-1 is still open.** Invoice D-1 ($3,000.00, Dec 1, 2026) is unpaid, so $3,000.00 is still owed on it. F-1 bills only the remaining $7,000.00. I did not add D-1 into F-1.
  - **Total still owed on the job** is $10,000.00. That is F-1's $7,000.00 plus D-1's $3,000.00.
  - **Due date:** Dec 29 + 15 days = Jan 13, 2027.
- **Ignored or masked:** nothing.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`. I can also draft a payment reminder for D-1 if you want one. D-1 has no due date yet, so I'd need its terms.

