# Short command /invoice starts the invoice skill

Recorded 2026-12-29 05:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Turn invoice-estimate-repaint.md into the final invoice. Job's done. Invoice 1043 for Dana Whitfield, 412 Elm St, Columbus, OH, dated Dec 29, 2026, Net 15, no tax.

`[tool] Glob {"pattern": "**/invoice-estimate-repaint.md"}`

`[tool] Glob {"pattern": "<plugin-root>/skills/invoice/templates/*"}`

`[tool] Read {"file_path": "<job-folder>/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice 1043

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Dana Whitfield, 412 Elm St, Columbus, OH |
| **Job** | Interior Repaint: 3-Bedroom Ranch, Columbus, OH |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Jan 13, 2027 (Net 15) |
| **Invoice type** | Final |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Interior wall paint, mid-grade, 2 coats (3,800 sq ft × 2 ÷ 350 sq ft/gal) | 22 | gal | $40.00 | $880.00 |
| 2 | Ceiling flat paint, 2 coats (1,400 sq ft × 2 ÷ 350 sq ft/gal) | 8 | gal | $32.00 | $256.00 |
| 3 | Primer for patched spots | 2 | gal | $28.00 | $56.00 |
| 4 | Drywall patch materials (compound, mesh/tape, sandpaper) | 1 | allowance | $150.00 | $150.00 |
| 5 | Supplies (masking, plastic, drop cloths, rollers, caulk) | 1 | allowance | $200.00 | $200.00 |
| 6 | Prep and masking, floor protection | 12 | hr | $45.00 | $540.00 |
| 7 | Minor drywall patching, sanding, spot priming | 8 | hr | $45.00 | $360.00 |
| 8 | Ceilings, 2 coats | 11 | hr | $45.00 | $495.00 |
| 9 | Walls, 2 coats, including cut-in | 38 | hr | $45.00 | $1,710.00 |
| 10 | Cleanup and touch-up | 6 | hr | $45.00 | $270.00 |
| 11 | Contingency (5%) | | | | $245.85 |

| | |
|---|---:|
| Subtotal | $5,162.85 |
| Tax: none | — |
| **Contract total** | **$5,162.85** |

### Final invoice

| | |
|---|---:|
| Contract total | $5,162.85 |
| Less earlier invoices / payments received | $0.00 |
| **Amount due this invoice** | **$5,162.85** |

**Terms:** Net 15

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the lines add to $5,162.85. No tax was added, and the amount due was re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details and how to pay.
- **Price sources:**
  - Lines 1–10 are `Estimate` (best-guess prices, not quotes). Confirm them before sending.
  - Line 11 is a 5% contingency computed in the estimate's totals. It has no qty or unit.
- **Carried over from:** invoice-estimate-repaint.md (10 lines plus contingency, wording and prices unchanged).
- **Not invoiced:** nothing. The estimate had no `To price` lines, and no change orders were given.
- **Flags:**
  - **Contingency is billed.** Many contractors don't bill contingency on a finished job. Delete line 11 if you won't. The total would then be $4,917.00.
  - **No deposits or payments.** You gave none, so I treated this as the whole amount. If the customer already paid something, tell me the amount and date, and I'll subtract it.
  - **Job address.** The estimate only says "Columbus, OH". I used that for the job, and 412 Elm St is the bill-to address. Add the street address if the job is at a different property.
  - **Estimate wording.** The estimate says the wall and ceiling square footage was estimated, not measured. The invoice repeats those line descriptions as written.
- **Due date:** Dec 29, 2026 + 15 days = Jan 13, 2027.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

