# Estimate using the contractor's own pricebook

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> Write an estimate: tear off and re-roof 24 squares, 1 layer, architectural shingles, synthetic underlayment, ice and water shield at the eaves (6 rolls), 180 linear ft of drip edge, 40 linear ft of ridge vent, 4 pipe boots, one 20 yd dumpster, and replace about 6 sheets of OSB. Use my pricebook: pricebook.csv

`[tool] Skill {"skill": "contractor-skills:estimate"}`

`[tool] Read {"file_path": "<job-folder>/pricebook.csv"}`

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

# Estimate: Tear-off and re-roof, 24 squares

**Location:** Not given · **Date:** 2026-12-24 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| | **Tear-off and disposal** | | | | | |
| 1 | Roof tear-off labor (1 layer) | 24 | square | $85.00 | $2,040.00 | Pricebook |
| 2 | Dumpster 20 yd (includes haul) | 1 | each | $525.00 | $525.00 | Pricebook |
| | **Materials** | | | | | |
| 3 | Architectural asphalt shingles (material only) | 24 | square | $142.00 | $3,408.00 | Pricebook |
| 4 | Synthetic underlayment | 24 | square | $22.50 | $540.00 | Pricebook |
| 5 | Ice and water shield (eaves) | 6 | roll | $78.00 | $468.00 | Pricebook |
| 6 | Drip edge | 180 | linear ft | $2.15 | $387.00 | Pricebook |
| 7 | Ridge vent | 40 | linear ft | $6.40 | $256.00 | Pricebook |
| 8 | Pipe boot flashing | 4 | each | $18.00 | $72.00 | Pricebook |
| 9 | Plywood sheathing 7/16 OSB | 6 | sheet | $24.00 | $144.00 | Pricebook |
| | **Labor** | | | | | |
| 10 | Roof install labor | 24 | square | $165.00 | $3,960.00 | Pricebook |

| | |
|---|---:|
| Subtotal | $11,800.00 |
| Markup (15%, per your pricebook) | $1,770.00 |
| **Total** | **$13,570.00** |

I didn't add a separate contingency because your pricebook has a 15% markup. The markup is applied to the whole subtotal.

**Pricebook match:** All 10 scope items were found in your pricebook, so none fell back to `Estimate`. The labor rate ($68/hr) wasn't used, because tear-off and install are priced per square.

## Assumptions
- The 24 squares are the roof surface area as given, with no extra waste factor. The quantities are exactly as you stated.
- One layer of shingles comes off, and the 20 yd dumpster covers all of it with one haul.
- The per-square install labor covers installing the shingles, underlayment and ice and water shield. Your pricebook doesn't say what it includes.
- The OSB is material only, for about 6 sheets.
- Your pricebook has no location, so no local adjustment was made.

## Not included
- Labor to install the replacement OSB (not separately priced in your pricebook).
- Starter strips, hip and ridge caps, nails and sealant. These aren't in your pricebook and may be covered in your shingle or labor pricing.
- Permits, engineering and inspections.
- Rot or structural repairs beyond the 6 sheets of OSB.
- Chimney, skylight and wall flashing, and gutters.
- Tax.

## Check before sending
- **Install labor ($3,960):** Confirm that $165/square includes the underlayment, ice and water shield, drip edge, ridge vent and boots.
- **OSB:** Rotted decking is often found only after tear-off. Decide how you'll bill extra sheets and the labor to install them.
- **Hip and ridge caps and starter strips:** Check whether they're in your shingle price. If not, add them.
- **Dumpster:** 24 squares of one layer can run near 2 to 3 tons, so check your weight limit.
- **Ice and water shield:** 6 rolls should be enough for the eaves. Check this against your eave length and local code.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

