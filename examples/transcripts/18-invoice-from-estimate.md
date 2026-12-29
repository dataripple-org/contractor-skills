# Invoice from an estimate-skill estimate (lines carried over, tax at a stated rate, saved after a folder is named)

Recorded 2026-12-29 01:54 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice The repaint job is done. Invoice the full job from estimate.md. Invoice #1042, dated Dec 29, 2026. Customer: Priya Raman, 2210 Elm Ridge Dr, Columbus OH. Terms Net 15. Sales tax 7.5%.

`[tool] Glob {"pattern": "**/estimate*"}`

`[tool] Glob {"pattern": "<plugin-root>/skills/invoice/templates/*"}`

`[tool] Read {"file_path": "<job-folder>/estimate.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice 1042

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Priya Raman, 2210 Elm Ridge Dr, Columbus OH |
| **Job** | Interior Repaint: 3-Bedroom Ranch, Columbus, OH |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Jan 13, 2027 (Net 15) |
| **Invoice type** | Full |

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
| 11 | Contingency (5%) | 1 | item | $245.85 | $245.85 |

| | |
|---|---:|
| Subtotal | $5,162.85 |
| Tax (7.5% on $5,162.85) | $387.21 |
| **Total** | **$5,550.06** |

### Full invoice

| | |
|---|---:|
| Total | $5,550.06 |
| Payments received | $0.00 |
| **Amount due** | **$5,550.06** |

**Terms:** Net 15

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the subtotal, tax and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details and the payment instructions.
- **Carried over from:** estimate.md (10 priced lines plus the contingency line, wording and prices unchanged).
- **Flags:**
  - **Contingency:** I kept the 5% contingency ($245.85) as its own line, and tax is applied to it. Many contractors don't bill contingency on a finished job. If you drop it, the subtotal is $4,917.00, tax is $368.78 and the total is $5,285.78. The estimate gave no qty or unit for this line, so I used 1 / item.
  - **Tax:** I used 7.5% on the whole subtotal because you didn't name taxable lines. Confirm that's what you want.
  - **Job address:** I used the Bill to address for the customer only. The job address isn't given, so I used the estimate's job name and city. Add the street address if it differs.
  - **Estimate prices:** the estimate labels every price "Estimate" (best guesses). They are billed as written, so confirm they match the actual work, especially hours and gallons.
  - **Payments:** none were given, so I assumed none received (no deposit).

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Looks right. Save it in ./invoices

`[tool] Write {"file_path": "<job-folder>/invoices/invoice.md", "content": "# Invoice 1042\n\n> **Draft invoice. Review every line, date and total before you send it.**\n\n| | |\n|---|---|\n| **From** | [Your business name and contact`

`[tool] Write {"file_path": "<job-folder>/invoices/invoice.csv", "content": "invoice_number,invoice_date,due_date,type,kind,item,qty,unit,unit_price,amount\n\"1042\",\"2026-12-29\",\"2027-01-13\",\"full\",\"line\",\"Interior wall pain`

**Assistant:**

I saved both files in `./invoices`:

- `invoices/invoice.md`
- `invoices/invoice.csv`

The invoice is still a draft. Before you send it, fill in your business details and payment instructions. Also decide whether to keep the 5% contingency line. If you drop it, the total becomes $5,285.78.

---

**Files the assistant saved (after the contractor said where):** `invoices/invoice.csv`, `invoices/invoice.md`

