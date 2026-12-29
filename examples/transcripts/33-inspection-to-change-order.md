# Chain: inspection report finding -> "make this a change order"

Recorded 2026-12-29 02:19 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Write up today's visit. Photos are in photos/ and my notes are in visit-notes.txt.

`[tool] Skill {"skill": "contractor-skills:inspection-report"}`

`[tool] Glob {"pattern": "**/*"}`

`[tool] Read {"file_path": "<job-folder>/visit-notes.txt"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-02-missing-shingles.jpg"}`

`[tool] Glob {"pattern": "**/inspection-report-template.md", "path": "<plugin-root>/skills/inspection-report"}`

`[tool] Read {"file_path": "<plugin-root>/skills/inspection-report/templates/inspection-report-template.md"}`

**Assistant:**

# Inspection report: 1418 Palm Key Rd

**Visit date:** 2026-12-29 (today's date; your notes don't give one) · **Type:** Roof / storm leak · **Inspected by:** [contractor fills in]

> Draft report from photos. Confirm on site before relying on it.

## Summary
The customer reports a leak over the back bedroom after last week's storm. Both photos show exposed dark roof surface where shingles are missing. The roof was not walked because the ladder was too short, so everything below comes from the ground and from your notes. The roof deck, underlayment and attic have not been checked.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|------|----------------------|------------------------------------|----------|-------|
| 1 | Roof, main slope (house on pilings, water behind) | Large dark patches across the upper roof where the lighter surface is gone. The remaining roof looks weathered and grey. Heavy storm debris and downed trees surround the house. | Wind-stripped shingles, possibly with debris impact. The dark areas may be exposed underlayment or deck. Water could get in there. | Urgent | roof-01-missing-shingles.jpg |
| 2 | Roof, front slope (ground-level house with a front entry gable) | Several large dark patches on the left slope and smaller ones toward the right. The brown shingles are missing in those areas. | Wind damage, with the missing material in several separate areas. Possible entry points for water. | Urgent | roof-02-missing-shingles.jpg |
| 3 | Back-bedroom leak (from the customer) | Not visible in either photo. | The customer's report, not something I can confirm. It could be linked to the missing shingles, but the photos don't show which area is above the bedroom. | Urgent | none (notes only) |
| 4 | Gutters, back side | Not visible in either photo. | Your note says they look loose. Likely storm movement or failed fasteners. | Soon | none (notes only) |
| 5 | Roof age and type | Not clear from the photos. | Your note says the roof looks like original 3-tab shingles. If so, it is near or past the end of its life, which affects repair versus replace. | Monitor | none (notes only) |

## Needs on-site check
- **The two photos look like different houses.** Photo 1 shows a raised house on pilings next to water. Photo 2 shows a low, ground-level house on a slab with a front gable. Your notes describe a house on pilings. Please confirm which photo (if either) is 1418 Palm Key Rd before this goes further.
- Get on the roof, or use a taller ladder or a drone. Measure the missing or damaged area and check the deck and underlayment for soaking or rot.
- Find the attic or ceiling area above the back bedroom. Check for wet insulation, stains and moisture readings, and see how they line up with the roof damage.
- Check the back-side gutters and fascia: how many feet are loose, and whether the fascia is damaged.
- Confirm the shingle type, layers and age.
- Photograph the back slope and the gutters. Neither is in the current photos.
- Look for tarp or temporary protection needs before the next rain.

## Scope of work (draft)
1. Emergency tarp or temporary dry-in of exposed roof areas. Qty to confirm (area).
2. Remove damaged shingles and debris at the affected areas. Qty to confirm.
3. Inspect the roof deck, and replace damaged sheathing as needed. Qty to confirm.
4. Install new underlayment and 3-tab or architectural shingles to match, in the damaged areas. Sq ft to confirm. If the roof is original and brittle, price a full replacement as an alternate.
5. Re-secure or replace the loose back-side gutters. Linear feet to confirm.
6. Inspect and repair the interior leak damage at the back bedroom (ceiling, insulation). Scope to confirm after the attic check.

**Not in scope until confirmed:** interior drywall and paint, insulation replacement, tree and debris removal beyond the roof, and any insurance or code conclusions.

---
Want me to turn this scope into an estimate? If this job is already under contract, I can make a change order for it with `/change-order` instead. I can also save the report as a job file you can open in your browser and print, in `./dataripple-jobs`, or in another folder if you tell me.

---

**Contractor:**

> We're already under contract on this roof for $14,200. The missing shingles weren't in it. Make the missing-shingle finding a change order, CO-2. Figure 3 squares of shingle repair.

`[tool] Skill {"skill": "contractor-skills:change-order"}`

`[tool] Glob {"pattern": "**/change-order-template.md", "path": "<plugin-root>/skills/change-order"}`

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-2: Roof replacement, missing shingle repair

**Customer:** [customer to fill in] · **Property:** 1418 Palm Key Rd · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
Shingles are missing in several areas of the roof. This was not included in the original contract. Where shingles are gone, the roof is open to water, and the customer reported a leak over the back bedroom after last week's storm. This change adds repair of the missing-shingle areas, about 3 squares. A square is 100 square feet of roof.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Large dark patches on the roof where the shingle surface is missing. | Wind took the shingles off during the storm. The dark areas may be exposed underlayment or roof deck. This is a best read from the ground. | roof-01-missing-shingles.jpg, roof-02-missing-shingles.jpg |
| 2 | The customer reports a leak over the back bedroom after the storm last week. | The missing shingles may be letting water in. The photos don't show which area is above the bedroom. | Notes |
| 3 | The roof looks like original 3-tab shingles. The roof was not walked because the ladder was too short. | The existing shingles may be old, which could affect how well new shingles match. | Notes |

Not visible yet: the condition of the roof deck and underlayment under the missing shingles, any water damage inside the attic or the back bedroom, and the exact size of the damaged areas. The 3 squares is an estimate until measured.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Shingle repair: remove damaged shingles, install new underlayment and shingles in missing areas | 3 | square | $450.00 | $1,350.00 | Estimate |

| | |
|---|---:|
| Added work | $1,350.00 |
| **This change order** | **+$1,350.00** |

## Schedule impact
None given

## Contract amount

| | |
|---|---:|
| Original contract | $14,200.00 |
| Previously approved change orders | +$0.00 |
| **Current contract (approved changes only)** | **$14,200.00** |
| This change order (proposed, not yet approved) | +$1,350.00 |
| Revised contract if approved (proposed) | $15,550.00 |

This change order is not part of the contract until both parties sign.

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- **Photo mismatch.** Photo 1 shows a raised house on pilings by the water. Photo 2 shows a ground-level slab house. Your notes say the house is on pilings. Confirm both photos are of 1418 Palm Key Rd before the customer sees them. If one isn't, I'll remove it.
- **Price.** You gave 3 squares but no rate. I used $450 per square as a typical estimate. Give me your own rate and I'll mark it Pricebook.
- **Previous change orders.** I assumed CO-1 is not approved, or doesn't change the contract, so the current contract is $14,200. If CO-1 is approved, tell me its amount.
- Measure the actual damaged area. Decking replacement, the back-bedroom interior repair and the loose gutters are not in this change order. The leak repair and gutters would be separate items.
- Fill in the customer name and date. Schedule impact says "None given". Give me days if it adds any.
- Confirm $14,200 matches the signed contract.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there.

