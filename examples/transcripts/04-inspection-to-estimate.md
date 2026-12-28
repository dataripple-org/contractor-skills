# Inspection report from photos + notes, handed to Estimate

Recorded 2026-12-28 07:30 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/04-inspection-to-estimate.json` |

Exact prompts, in order:

1. `Write up today's visit. Photos are in photos/ and my notes are in visit-notes.txt.`
2. `Yes, turn the scope into an estimate. Florida Keys. Call it about 18 squares and 120 ft of gutter.`
3. `Save the report and the estimate in ./job-1418`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Write up today's visit. Photos are in photos/ and my notes are in visit-notes.txt.

`[tool] Skill {"skill": "contractor-skills:inspection-report"}`

`[tool] Glob {"pattern": "**/*"}`

`[tool] Read {"file_path": "<job-folder>/visit-notes.txt"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-02-missing-shingles.jpg"}`

**Assistant:**

# Draft Inspection Report

**Property:** 1418 Palm Key Rd (single-story, raised on pilings, per your notes)
**Date of visit:** 2026-12-28
**Inspection type:** Roof / storm damage (reported leak)
**Inspected by:** [contractor fills in]

**Draft report from photos. Confirm on site before relying on it.**

## Check before using this report
**Photo 2 may not be this house.** Your notes say a raised house on pilings. `roof-01` shows that kind of house. `roof-02` shows a house sitting on a slab or stem wall at ground level, with a front porch and steps. Please confirm `roof-02` is from 1418 Palm Key Rd. If it isn't, I'd leave it out. I've kept its findings separate below.

## Summary
The roof in both photos has areas where the shingles are missing or worn. In `roof-02` the dark underlayment shows across large patches. That fits the leak the customer reported over the back bedroom. You didn't get on the roof, so the extent of the damage, the decking condition, and where the water is getting in are all unconfirmed. The gutters on the back side were noted as loose, but no photo shows them.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|---|---|---|---|---|
| 1 | Roof, front slope (raised house) | Roof surface looks patchy and dark, with what may be bare or exposed areas near the left end. It is seen from a distance and low resolution. Heavy storm debris and downed trees are around the house. | Possible storm shingle loss. The file name says missing shingles, but I can't confirm that from this distance. | Urgent (pending on-site check) | roof-01-missing-shingles.jpg |
| 2 | Roof, front slope (slab-style house) | Large dark patches where shingles are gone, exposing the underlayment. These are mostly on the left half, plus smaller patches toward the right. The remaining shingles are brown. | Wind loss of shingles. The underlayment is exposed to weather, so water could get in. | Urgent | roof-02-missing-shingles.jpg |
| 3 | Rear gutters | No photo. Your notes say they look loose. | Unknown. | Monitor (unconfirmed) | none |
| 4 | Back bedroom ceiling | No photo. Your notes say the customer reports a leak after last week's storm. | Possibly linked to the roof loss, but the photos don't show the back slope. | Urgent (unconfirmed) | none |

## Needs on-site check
- Confirm which house `roof-02` shows.
- Get on the roof, or use a taller ladder or a drone, to see the back slope over the back bedroom.
- Measure the missing or damaged area and the total roof area, and count the slopes.
- Check the decking for soft spots or water damage. The photos can't show this.
- Check the back bedroom ceiling and attic for moisture and wet insulation.
- Confirm the shingle type and age. Your notes say original 3-tab, but that wasn't confirmed up close.
- Check the gutter fasteners and the fascia behind them.
- Look at the roof edge, flashing and vents for storm damage.
- Check for debris impact damage (roof-01 shows downed trees).

## Scope of work (draft)
1. Place a temporary tarp over the exposed or leaking roof areas. Qty to confirm.
2. Tear off and remove damaged 3-tab shingles in the affected areas. Qty to confirm (squares).
3. Inspect the roof decking and replace any damaged sheathing. Qty to confirm.
4. Install new underlayment over the repair areas. Qty to confirm.
5. Install new shingles to match, including ridge and edge cap as needed. Qty to confirm.
6. Re-secure the rear gutters or replace damaged sections. Qty to confirm (linear feet).
7. Repair interior ceiling damage in the back bedroom after the leak is fixed. Qty to confirm.
8. Haul away debris. 1 lot.

If the on-site check shows most of the roof is damaged or at the end of its life, a full replacement may be the better option. That is your call after you've seen the roof up close.

**Want me to turn this scope into an estimate?**

---

**Contractor:**

> Yes, turn the scope into an estimate. Florida Keys. Call it about 18 squares and 120 ft of gutter.

`[tool] Skill {"skill": "contractor-skills:estimate"}`

**Assistant:**

# Draft Estimate

**Job:** Roof storm repair and gutters, 1418 Palm Key Rd
**Location:** Florida Keys
**Date:** 2026-12-28
**Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|---|---|---|---|---|---|
| **Site and prep** | | | | | | |
| 1 | Temporary tarp over exposed areas | 1 | lot | $600 | $600 | Estimate |
| 2 | Mobilization and material delivery (Keys premium) | 1 | lot | $500 | $500 | Estimate |
| 3 | Permit | 1 | lot | $450 | $450 | Estimate |
| **Roof** | | | | | | |
| 4 | Tear off existing 3-tab shingles (1 layer) | 18 | sq | $85 | $1,530 | Estimate |
| 5 | Replace damaged decking (allowance, about 10 sheets) | 10 | sheet | $120 | $1,200 | Estimate |
| 6 | Underlayment (peel-and-stick or synthetic) | 18 | sq | $95 | $1,710 | Estimate |
| 7 | Install new shingles, materials and labor | 18 | sq | $520 | $9,360 | Estimate |
| 8 | Ridge cap, drip edge and flashing (allowance) | 1 | lot | $1,100 | $1,100 | Estimate |
| **Gutters** | | | | | | |
| 9 | Re-secure rear gutters and replace damaged sections | 120 | ft | $7 | $840 | Estimate |
| **Interior and cleanup** | | | | | | |
| 10 | Back bedroom ceiling repair (allowance) | 1 | lot | $900 | $900 | Estimate |
| 11 | Debris haul-away and disposal | 1 | lot | $900 | $900 | Estimate |

**Subtotal:** $19,090
**Contingency (10%):** $1,909
**Total:** $20,999

Math: 600 + 500 + 450 + 1,530 + 1,200 + 1,710 + 9,360 + 1,100 + 840 + 900 + 900 = 19,090. Then 19,090 × 0.10 = 1,909, and 19,090 + 1,909 = 20,999.

## Assumptions
- The 18 squares is the whole roof, with a full tear-off and re-roof. The inspection scope listed the repair as partial with the quantity to confirm. If you're only patching the damaged areas, lines 4, 6, 7 and 8 drop a lot.
- New shingles are architectural, because 3-tab is hard to match and often not stocked. It's one layer of existing roofing, with no structural work.
- About 10 sheets of decking are bad. This is a guess, since nobody has been on the roof yet.
- Gutters are re-secured, with a few sections replaced. They are priced per foot on the 120 ft you gave me.
- Pricing is typical Keys-level cost. It includes a premium for delivery and labor, and no pricebook was used.
- The back bedroom is a single-room patch, texture and paint.

## Not included
- Rafter, truss or fascia repair
- Full gutter replacement
- Interior water damage beyond the one ceiling patch, such as insulation, mold or drywall in other rooms
- Engineering, or upgrades required by inspection
- Tree and debris removal around the house, including the downed trees in `roof-01`
- Any insurance paperwork or claim work

## Check before sending
- **Roof scope (lines 4, 6 and 7):** these make up most of the total. The numbers depend on the 18 squares being the right size and on a full roof versus a repair.
- **Decking (line 5):** this is the biggest unknown. Soft decking could double it.
- **Gutters (line 9):** a full replacement of 120 ft would be about $1,560 to $1,800 instead of $840.
- **Permit and code (line 3):** confirm the Monroe County permit fee and any wind-mitigation or underlayment requirements.
- **Materials pricing:** check current shingle and delivery costs from your Keys suppliers.

Do you have a pricebook or costbook? If so, send it and I'll swap in your real prices.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel or Sheets), plus `inspection-report.md`. Tell me the folder.

---

**Contractor:**

> Save the report and the estimate in ./job-1418

`[tool] Write {"file_path": "<job-folder>/job-1418/inspection-report.md", "content": "# Draft Inspection Report\n\n**Property:** 1418 Palm Key Rd (single-story, raised on pilings, per notes)\n**Date of visit:** 2026-12-28\n**Inspectio`

`[tool] Write {"file_path": "<job-folder>/job-1418/estimate.md", "content": "# Draft Estimate\n\n**Job:** Roof storm repair and gutters, 1418 Palm Key Rd\n**Location:** Florida Keys\n**Date:** 2026-12-28\n**Prepared by:** [contractor `

`[tool] Write {"file_path": "<job-folder>/job-1418/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\nTemporary tarp over exposed areas,1,lot,600,600,Estimate,Site and prep\nMobilization and material deliver`

**Assistant:**

I saved three files in `./job-1418/`:

- `inspection-report.md`
- `estimate.md`
- `estimate.csv`, which has the contingency as its own row and a final TOTAL row of $20,999.

Before you use them, confirm that `roof-02` is the same house as `roof-01`. It shows a ground-level house, and your notes say this one is on pilings. The report flags this at the top.

---

**Files the assistant saved (after the contractor said where):** `job-1418/estimate.csv`, `job-1418/estimate.md`, `job-1418/inspection-report.md`

