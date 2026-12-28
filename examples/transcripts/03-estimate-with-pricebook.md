# Estimate using the contractor's own pricebook

Recorded 2026-12-28 07:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/03-estimate-with-pricebook.json` |

Exact prompts, in order:

1. `Write an estimate: tear off and re-roof 24 squares, 1 layer, architectural shingles, synthetic underlayment, ice and water shield at the eaves (6 rolls), 180 linear ft of drip edge, 40 linear ft of ridge vent, 4 pipe boots, one 20 yd dumpster, and replace about 6 sheets of OSB. Use my pricebook: pricebook.csv`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Write an estimate: tear off and re-roof 24 squares, 1 layer, architectural shingles, synthetic underlayment, ice and water shield at the eaves (6 rolls), 180 linear ft of drip edge, 40 linear ft of ridge vent, 4 pipe boots, one 20 yd dumpster, and replace about 6 sheets of OSB. Use my pricebook: pricebook.csv

`[tool] Skill {"skill": "contractor-skills:estimate"}`

`[tool] Read {"file_path": "<job-folder>/pricebook.csv"}`

**Assistant:**

# Roof Tear-Off and Re-Roof Estimate

**Job:** 24-square tear-off and re-roof, 1 layer
**Location:** Not given
**Date:** 2026-12-28
**Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| | **Demo** | | | | | |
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

**Subtotal:** $11,800.00
**Markup (15%, applied to subtotal):** $11,800.00 × 0.15 = $1,770.00
**Total:** **$13,570.00**

**Pricebook match:** all 10 scope items were in your pricebook, so no lines fell back to Estimate. I used your prices unchanged.

## Assumptions
- Quantities are exactly as you gave them. I added no waste factor, because your pricebook doesn't list one.
- Install labor at $165/sq is assumed to cover shingles, underlayment, ice and water shield, drip edge, ridge vent, boots and the OSB swap.
- The 6 OSB sheets are priced as material only. I added no extra labor for the sheathing.
- The ridge vent is the only ridge item, with no separate ridge cap shingles.
- There is one layer to remove and one 20 yd dumpster is enough.

## Not included
- Starter strip, ridge cap shingles, roofing nails and caulk or sealant. None are in the pricebook or the scope.
- Permit, tax, and any rot repair beyond the 6 sheets of OSB.
- Chimney, skylight or step flashing, and any extra layers or hidden damage.
- Delivery or roof-load fees, and steep-pitch or high-roof charges.

## Check before sending
- **Waste:** shingles at exactly 24 squares leave no room for waste. 10% would add about $341 of material.
- **Starter and ridge cap:** these are usually needed and aren't priced. Add them from your supplier's price.
- **Dumpster:** 24 squares of one layer can run close to or over a 20 yd. Check the weight limit.
- **OSB labor:** confirm that $165/sq covers the sheet replacement, or add hours at $68/hr.
- **Markup:** 15% on the whole subtotal includes the dumpster. Confirm that's how you want it applied.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

