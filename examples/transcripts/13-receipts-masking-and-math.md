# Receipts extraction with card/check masking, routing omission, math mismatch, and category totals

Recorded 2026-12-28 07:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/13-receipts-masking-and-math.json` |

Exact prompts, in order:

1. `/contractor-skills:receipts Extract the details from receipts.txt, check the math, and total them by category.`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:receipts Extract the details from receipts.txt, check the math, and total them by category.

`[tool] Glob {"pattern": "**/receipts.txt"}`

`[tool] Glob {"pattern": "**/receipts-template.md", "path": "<plugin-root>/skills/receipts"}`

`[tool] Read {"file_path": "<job-folder>/receipts.txt"}`

`[tool] Read {"file_path": "<plugin-root>/skills/receipts/templates/receipts-template.md"}`

**Assistant:**

# Receipts summary

> Categories are suggestions to review, not tax advice.

## Extracted receipts

| # | Vendor | Date | Subtotal | Tax | Total | Payment method | Suggested category | Job | Math check | Source |
|---|--------|------|---------:|----:|------:|----------------|--------------------|-----|------------|--------|
| 1 | Northside Building Supply | 2026-05-02 | $218.00 | $16.35 | $234.35 | Visa ••••1111 | materials | Oak St Roof | OK | receipts.txt |
| 2 | Midwest Lumber & Hardware | 2026-05-03 | $225.00 | $15.75 | $250.75 | Check #1042, acct ••••6789 | materials | Maple Ave Bath | **Mismatch** | receipts.txt |
| 3 | Cornerstone Fuel Stop #19 | 2026-05-04 | $57.40 | $0.00 | $57.40 | Cash | fuel | not on receipt | OK | receipts.txt |

## Totals by category

| Category | Receipts | Total |
|----------|---------:|------:|
| materials | 2 | $485.10 |
| fuel | 1 | $57.40 |
| **Overall total** | **3** | **$542.50** |

All 3 receipts are included. Totals use the printed receipt totals, including receipt 2's total as printed.

## Flags and checks
- **Card / account masking:** I masked the card and check account numbers to the last 4 digits and left out the routing number.
- **Math mismatch (receipt 2, Midwest Lumber):**
  - The line items add up to $208.00 + $17.00 = $225.00, which matches the subtotal.
  - $225.00 + $15.75 tax = **$240.75**, but the receipt total says **$250.75**. That is **$10.00 over**.
  - Please check this one against the original. The total, or the tax, may be misprinted or misread. If $240.75 is correct, materials drops to $475.10 and the overall total to $532.50.
- **Other math:** Receipt 1 checks out. The line items sum to $218.00, tax at 7.5% is $16.35, and the total is $234.35. Receipt 3 also checks out: 16.40 gal × $3.50 = $57.40.
- **Job:** Receipt 3 has no job listed, so I marked it `not on receipt`.

When the categories, totals and flagged item look right, tell me the folder and I'll save `receipts.csv`.

