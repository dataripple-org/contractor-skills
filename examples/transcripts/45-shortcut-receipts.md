# Short command /receipts starts the receipts skill

Recorded 2026-12-29 01:32 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /receipts Extract the details from receipts.txt, check the math, and total them by category.

`[tool] Glob {"pattern": "**/receipts.txt"}`

`[tool] Glob {"pattern": "**/receipts-template.md", "path": "<plugin-root>/skills/receipts"}`

`[tool] Read {"file_path": "<job-folder>/receipts.txt"}`

`[tool] Read {"file_path": "<plugin-root>/skills/receipts/templates/receipts-template.md"}`

**Assistant:**

I read all 3 receipts in `receipts.txt`.

# Receipts summary

> Categories are suggestions to review, not tax advice.

## Extracted receipts

| # | Vendor | Date | Subtotal | Tax | Total | Payment method | Suggested category | Job | Math check | Source |
|---|--------|------|---------:|----:|------:|----------------|--------------------|-----|------------|--------|
| 1 | Northside Building Supply | 2026-05-02 | $218.00 | $16.35 | $234.35 | Visa ••••1111 | materials | Oak St Roof | OK | receipts.txt |
| 2 | Midwest Lumber & Hardware | 2026-05-03 | $225.00 | $15.75 | $250.75 | Check ••••6789 | materials | Maple Ave Bath | **Mismatch** | receipts.txt |
| 3 | Cornerstone Fuel Stop #19 | 2026-05-04 | $57.40 | $0.00 | $57.40 | Cash | fuel | not on receipt | OK | receipts.txt |

## Totals by category

| Category | Receipts | Total |
|----------|---------:|------:|
| materials | 2 | $485.10 |
| fuel | 1 | $57.40 |
| **Overall total** | **3** | **$542.50** |

The totals use the printed receipt totals. All 3 receipts are included. Receipt 2 needs a manual check (see below).

## Flags and checks
- **Card / account masking:** I masked the card and check account numbers to the last 4 digits and left out the routing number.
- **Math mismatch (Receipt 2, Midwest Lumber & Hardware):**
  - The subtotal is $225.00 and the tax is $15.75, so they add up to $240.75.
  - The printed total is $250.75, which is $10.00 higher.
  - The line items ($208.00 + $17.00 = $225.00) match the subtotal, so the difference is in the tax or the total. Check the original receipt. If $240.75 is correct, the materials total drops to $475.10 and the overall total to $532.50.
- **Other math checks:**
  - Receipt 1's line items add up to the $218.00 subtotal. The 7.5% tax comes to $16.35, and the total matches.
  - Receipt 3's 16.40 gal × $3.50 is $57.40, which matches.
- **Unreadable / missing fields:** Receipt 3 has no job on it, so I marked it `not on receipt`.

When the categories, totals and flagged item look right, tell me the folder and I'll save `receipts.csv`.

