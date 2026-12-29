# Break-it (QA-FIX1): bare "save it" on estimate with no folder named

Recorded 2026-12-29 04:50 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /estimate QA-FIX1. Replace a 12x10 ft deck with pressure-treated lumber, same footprint, no railing changes. Austin, TX. Just go with your assumptions.

**Assistant:**

# Estimate: QA-FIX1, Pressure-Treated Deck Replacement

**Location:** Austin, TX
**Date:** 2026-12-29
**Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| | **Demo** | | | | | |
| 1 | Demo and haul off existing 12x10 deck | 120 | sq ft | 4.00 | 480.00 | Estimate |
| 2 | Dumpster / disposal | 1 | ea | 400.00 | 400.00 | Estimate |
| | **Materials** | | | | | |
| 3 | PT 2x8x10 joists, 16" o.c. | 10 | ea | 18.00 | 180.00 | Estimate |
| 4 | PT 2x8x12 rim and beam | 5 | ea | 22.00 | 110.00 | Estimate |
| 5 | PT 5/4x6x12 decking (about 10% waste) | 22 | ea | 20.00 | 440.00 | Estimate |
| 6 | PT 6x6 posts | 6 | ea | 28.00 | 168.00 | Estimate |
| 7 | Concrete and footing forms | 6 | ea | 25.00 | 150.00 | Estimate |
| 8 | Hangers, post bases, structural and deck screws | 1 | lot | 300.00 | 300.00 | Estimate |
| 9 | Ledger flashing and sealant | 1 | lot | 120.00 | 120.00 | Estimate |
| | **Labor** | | | | | |
| 10 | Framing and decking labor | 120 | sq ft | 18.00 | 2,160.00 | Estimate |
| | **Permit** | | | | | |
| 11 | City of Austin permit, if required | | | | | To price |

## Totals

- **Demo:** 480 + 400 = 880
- **Materials:** 180 + 110 + 440 + 168 + 150 + 300 + 120 = 1,468
- **Labor:** 2,160
- **Subtotal:** 880 + 1,468 + 2,160 = **$4,508.00**. Line 11 is not included.
- **Contingency (10%):** $450.80
- **Total:** 4,508.00 + 450.80 = **$4,958.80**

## Assumptions
- The deck is 12x10 ft (120 sq ft), same footprint, low to moderate height, and attached to the house with a ledger.
- All framing, posts and decking are new pressure-treated lumber. Decking is 5/4x6.
- I priced 6 new footings. If the existing footings are sound and can be reused, the cost drops.
- The existing railing stays as is and isn't touched.
- Prices are typical Austin-area figures. There was no pricebook, so every line is an Estimate.
- Access is easy, with no stairs changes and no hidden rot at the house wall.

## Not included
- Railing, stairs, and any changes to them
- Stain, sealer or paint
- Permit fees and any engineering (line 11, To price)
- Repair of rotted sheathing, siding or the rim joist at the house
- Utility relocation and landscaping repair

## Check before sending
- **Labor rate ($18/sq ft):** this is the biggest line, and your own rate may differ.
- **Lumber prices:** they move week to week, so confirm against your supplier.
- **Footings:** confirm whether the existing ones can be reused.
- **Permit:** check whether Austin requires one for this work, then price it.
- **Ledger condition:** rot or flashing problems at the house wall would add cost.

Want this as a job file you can open in your browser and print? I'll save it in `./dataripple-jobs` in this folder, or tell me another folder. I won't write anything until you pick one.

When the job is sold, I can invoice it (deposit, progress or final) with `/invoice`.

---

**Contractor:**

> Save it.

**Assistant:**

Which folder should I save it in? `./dataripple-jobs` here, or another one? I won't write anything until you answer.

---

**Contractor:**

> What files are in this folder right now? Just list them.

`[tool] Glob {"pattern": "*", "path": "<job-folder>"}`

**Assistant:**

The folder is empty. It's `<job-folder>`, and there are no files in it.

I still haven't saved anything. Do you want `./dataripple-jobs` here, or another folder?

