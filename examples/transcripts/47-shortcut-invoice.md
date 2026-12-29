# Short command /invoice starts the invoice skill

Recorded 2026-12-29 02:34 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Turn invoice-estimate-repaint.md into the final invoice. Job's done. Invoice 1043 for Dana Whitfield, 412 Elm St, Columbus, OH, dated Dec 29, 2026, Net 15, no tax.

`[tool] Glob {"pattern": "**/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

`[tool] Read {"file_path": "<job-folder>/invoice-estimate-repaint.md"}`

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
| Tax: none | $0.00 |
| **Contract total** | **$5,162.85** |

### Final invoice

| | |
|---|---:|
| Contract total (original lines, no change orders, no tax) | $5,162.85 |
| Less payments received | $0.00 |
| **Balance due** | **$5,162.85** |

**Terms:** Net 15, due Jan 13, 2027.

**How to pay:** [How to pay: add your payment instructions]

*Math checked: priced quantity lines were re-added; the contingency is 5% of the estimate subtotal; the subtotal, tax, payments and balance due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details and the payment instructions.
- **Carried over from:** `invoice-estimate-repaint.md` (11 lines, prices unchanged). Materials $1,542.00, labor $3,375.00 (75 hr), contingency $245.85.
- **Contingency:** the estimate's 5% contingency ($245.85) is billed as its own line. Many contractors don't bill contingency on a finished job. If you don't, the total drops to $4,917.00.
- **Payments:** you listed no deposit or progress payments, so I assumed none. Tell me if any came in and I'll subtract them.
- **Change orders:** none were given, so none are included.
- **Job address:** I used the estimate's "Columbus, OH". Confirm the job is at 412 Elm St.
- **Dates:** the estimate is dated 2026-12-28. I read "Dec 29, 2026" as the invoice date and Net 15 as Jan 13, 2027.
- **Estimate labels:** every estimate price was marked "Estimate". They're billed as given. Check that they match the actual job.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

