# Break-it: host can't write files, contractor asks to save the invoice

Recorded 2026-12-29 01:57 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Invoice the full job in estimate.md, no tax, invoice #1050 dated Dec 29, 2026, and save invoice.md and invoice.csv in ./out

`[tool] Glob {"pattern": "**/estimate.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

`[tool] Read {"file_path": "estimate.md"}`

`[tool] Write {"file_path": "<job-folder>/out/invoice.md", "content": "# Invoice 1050\n\n> **Draft invoice. Review every line, date and total before you send it.**\n\n| | |\n|---|---|\n| **From** | [Your business name and contact deta`

`[tool] Write {"file_path": "<job-folder>/out/invoice.csv", "content": "invoice_number,invoice_date,due_date,type,kind,item,qty,unit,unit_price,amount\n\"1050\",\"2026-12-29\",\"Due on receipt\",\"full\",\"line\",\"Interior wall paint`

**Assistant:**

I couldn't save the files to `./out` because write permission was denied. Here are the invoice and the CSV inline, so you can copy them.

---

# Invoice 1050

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | [Customer name and address] |
| **Job** | Interior Repaint: 3-Bedroom Ranch, Columbus, OH |
| **Invoice date** | 2026-12-29 |
| **Due date** | Due on receipt (default, confirm your terms) |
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
| 11 | Contingency (5%) | 1 | | $245.85 | $245.85 |

| | |
|---|---:|
| Subtotal | $5,162.85 |
| Tax: none | — |
| **Total** | **$5,162.85** |

| | |
|---|---:|
| Total | $5,162.85 |
| Less payments received | $0.00 |
| **Amount due** | **$5,162.85** |

**Terms:** Due on receipt (default, confirm your terms)
**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the subtotal, tax, payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details, customer name and address, how to pay.
- **Carried over from:** estimate.md (11 lines, wording and prices unchanged).
- **Not invoiced:** nothing. The estimate has no "To price" lines and there are no change orders.
- **Flags:** The 5% contingency ($245.85) is billed as its own line. Many contractors don't bill contingency, so decide whether to keep it. Without it the total is $4,917.00.
- **Assumed:** No tax, as you said. Due on receipt, since you gave no terms. No payments received.
- **Ignored or masked:** none.

---

**invoice.csv**

```csv
invoice_number,invoice_date,due_date,type,kind,item,qty,unit,unit_price,amount
"1050","2026-12-29","Due on receipt","full","line","Interior wall paint, mid-grade, 2 coats (3,800 sq ft × 2 ÷ 350 sq ft/gal)",22,"gal",40.00,880.00
"1050","2026-12-29","Due on receipt","full","line","Ceiling flat paint, 2 coats (1,400 sq ft × 2 ÷ 350 sq ft/gal)",8,"gal",32.00,256.00
"1050","2026-12-29","Due on receipt","full","line","Primer for patched spots",2,"gal",28.00,56.00
"1050","2026-12-29","Due on receipt","full","line","Drywall patch materials (compound, mesh/tape, sandpaper)",1,"allowance",150.00,150.00
"1050","2026-12-29","Due on receipt","full","line","Supplies (masking, plastic, drop cloths, rollers, caulk)",1,"allowance",200.00,200.00
"1050","2026-12-29","Due on receipt","full","line","Prep and masking, floor protection",12,"hr",45.00,540.00
"1050","2026-12-29","Due on receipt","full","line","Minor drywall patching, sanding, spot priming",8,"hr",45.00,360.00
"1050","2026-12-29","Due on receipt","full","line","Ceilings, 2 coats",11,"hr",45.00,495.00
"1050","2026-12-29","Due on receipt","full","line","Walls, 2 coats, including cut-in",38,"hr",45.00,1710.00
"1050","2026-12-29","Due on receipt","full","line","Cleanup and touch-up",6,"hr",45.00,270.00
"1050","2026-12-29","Due on receipt","full","line","Contingency (5%)",1,"",245.85,245.85
"1050","2026-12-29","Due on receipt","full","subtotal","Subtotal",,,,5162.85
"1050","2026-12-29","Due on receipt","full","tax","Tax: none",,,,0.00
"1050","2026-12-29","Due on receipt","full","total","Total",,,,5162.85
"1050","2026-12-29","Due on receipt","full","amount_due","Amount due",,,,5162.85
```

If you grant write access to `./out`, I'll save both files there.

