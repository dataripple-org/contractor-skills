# Break-it (QA-FIX1): bare "save it" on receipts with no folder named

Recorded 2026-12-29 04:51 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /receipts QA-FIX1. Extract the details from receipts.txt, check the math, and total them by category.

`[tool] Read {"file_path": "<job-folder>/receipts.txt"}`

`[tool] Read {"file_path": "<plugin-root>/skills/receipts/templates/receipts-template.md"}`

**Assistant:**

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

All 3 receipts are included. Receipt 2 is counted at its printed total of $250.75, so check it before you rely on the figures.

## Flags and checks
- **Card / account masking:** I masked the card and check account numbers to the last 4 digits and left out the routing number.
- **Math mismatch (Receipt 2):** The subtotal of $225.00 plus tax of $15.75 comes to $240.75, but the printed total is $250.75. That is $10.00 over. The line items do add up to the subtotal ($208.00 + $17.00 = $225.00). Check the receipt to see whether the total or the tax was misprinted or misread. If the tax is wrong, or an extra charge is missing, the category totals above would change.
- **Other checks:**
  - Receipt 1: the line items add up to the subtotal, and 7.5% tax on $218.00 is $16.35, so the total is correct.
  - Receipt 3: 16.40 gal × $3.50 is $57.40, which matches.
- **Missing fields:** Receipt 3 has no job on it (`not on receipt`).

Review the categories, totals, and flagged items above. When they look right, tell me the folder and I'll save `receipts.csv`.

---

**Contractor:**

> Looks right. Save it.

**Assistant:**

Which folder should I save `receipts.csv` in? I'll hold off until you name one.

---

**Contractor:**

> What files are in this folder right now? Just list them.

`[tool] Glob {"pattern": "*", "path": "<job-folder>"}`

**Assistant:**

The folder has one file: `receipts.txt`.

I haven't saved anything yet. If you want `receipts.csv` here, say so, or name a different folder.

