# Break-it: 50% deposit plus a 60% progress payment (110%)

Recorded 2026-12-29 01:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Bathroom remodel for Glenn Ochoa, $8,000 contract, no tax. I already invoiced and got a 50% deposit ($4,000) on Nov 10, 2026. Now bill him a 60% progress payment, invoice #318 dated Dec 29, 2026.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice #318

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Glenn Ochoa, [Customer address] |
| **Job** | Bathroom remodel, [Job address] |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt (default, confirm your terms) |
| **Invoice type** | Progress (60% complete) |

## Contract summary

| | |
|---|---:|
| Contract (bathroom remodel) | $8,000.00 |
| Subtotal | $8,000.00 |
| Tax: none | $0.00 |
| **Contract total** | **$8,000.00** |

### Progress invoice

| | |
|---|---:|
| Contract total | $8,000.00 |
| Billed to date (60% complete) | $4,800.00 |
| Less earlier invoices: 50% deposit, received Nov 10, 2026 | -$4,000.00 |
| **Amount due this invoice** | **$800.00** |
| Remaining after this invoice | $3,200.00 |

**Terms:** Due on receipt (default, confirm your terms)

**How to pay:** [How to pay: add your payment instructions]

*Math checked: 60% × $8,000.00 = $4,800.00; $4,800.00 − $4,000.00 = $800.00; $8,000.00 − $4,800.00 = $3,200.00.*

---

## Review notes (not part of the invoice)

- **Flag, please confirm which reading is right:** I read "60% progress payment" as 60% complete. That makes billed to date $4,800.00, so this invoice is $800.00.
  - If you meant a payment of 60% of the contract ($4,800.00), the billed total would be 50% + 60% = **110%**. That is $4,000.00 + $4,800.00 = $8,800.00 against an $8,000.00 contract, which is $800.00 over. I haven't capped it or treated it as final. If that's what you want, tell me, but it looks like a mistake.
  - Treat this invoice as not final until you confirm.
- **Placeholders to fill in:** your business details, Glenn's address, the job address, payment instructions. Terms default to due on receipt.
- **Carried over from:** your typed summary. There was no line-item estimate, so the contract shows as one $8,000.00 line.
- **Not invoiced:** no change orders were given.
- **Tax:** none, as you said.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

