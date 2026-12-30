# Short command /estimate starts the estimate skill

Recorded 2026-12-29 01:30 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:tasks, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /estimate Replace a 12x10 ft deck with pressure-treated lumber, same footprint, no railing changes. Austin, TX. Just go with your assumptions.

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

# Estimate: 12x10 ft Deck Replacement (Pressure-Treated)

**Location:** Austin, TX · **Date:** 2026-12-29 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| **Demo and disposal** | | | | | | |
| 1 | Demo existing deck (labor) | 120 | sq ft | $3.00 | $360.00 | Estimate |
| 2 | Dumpster / haul-away and dump fees | 1 | lot | $400.00 | $400.00 | Estimate |
| **Materials** | | | | | | |
| 3 | PT framing (2x8 joists at 16" oc, rim, 2x10 beams) | 1 | lot | $450.00 | $450.00 | Estimate |
| 4 | PT 5/4x6 decking, 120 sq ft + 10% waste | 132 | sq ft | $2.60 | $343.20 | Estimate |
| 5 | Hardware (hangers, structural screws, bolts, deck screws, flashing tape) | 1 | lot | $220.00 | $220.00 | Estimate |
| 6 | Post and footing repair allowance | 1 | allow. | $250.00 | $250.00 | Estimate |
| **Labor** | | | | | | |
| 7 | Carpentry labor (frame and deck) | 120 | sq ft | $18.00 | $2,160.00 | Estimate |
| **Permits** | | | | | | |
| 8 | City of Austin permit allowance | 1 | allow. | $150.00 | $150.00 | Estimate |

**Sum of line totals:** 360.00 + 400.00 + 450.00 + 343.20 + 220.00 + 250.00 + 2,160.00 + 150.00 = **4,333.20**

| | |
|---|---:|
| Subtotal | $4,333.20 |
| Contingency (10%) | $433.32 |
| **Total** | **$4,766.52** |

## Assumptions
- There's no pricebook, so every price is a typical Austin-area planning number.
- The deck is 12x10 ft (120 sq ft), attached to the house, at a low to moderate height with no stairs.
- The framing is replaced along with the decking. The existing footings are reusable, with an allowance for post repairs.
- The decking is 5/4x6 pressure-treated pine with 10% waste, and the finish is left bare.
- The railings stay as they are, and the contractor can reach the site easily.
- Labor is priced at about $18/sq ft, which covers the carpentry only.

## Not included
- Railing, stair, or landing work, including repairs to existing railing that gets disturbed.
- Staining or sealing.
- Ledger replacement or rot repair at the house wall beyond the allowance.
- New footings or engineering.
- Sales tax and any HOA fees.

## Check before sending
- **Framing condition.** If the existing framing is sound, the cost drops by about $450 to $800. If the ledger or posts are rotted, it goes up.
- **Labor rate.** $18/sq ft is a rough number. Replace it with your own crew rate.
- **Lumber prices.** Decking and framing prices swing by season and supplier, so re-check them against current yard pricing.
- **Permit.** Confirm with Austin whether a same-footprint replacement needs one. Many do if the framing is replaced.
- **Disposal.** $400 assumes one small dumpster or hauler trip.

Want this as a job file you can open in your browser and print? I'll save it in `./dataripple-jobs` in this folder, or tell me another folder.

When the job is sold, I can invoice it (deposit, progress or final) with `/invoice`.

