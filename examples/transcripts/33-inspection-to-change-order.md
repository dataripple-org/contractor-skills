# Chain: inspection report finding -> "make this a change order"

Recorded 2026-12-29 01:42 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:tasks, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Write up today's visit. Photos are in photos/ and my notes are in visit-notes.txt.

`[tool] Skill {"skill": "contractor-skills:inspection-report"}`

`[tool] Glob {"pattern": "**/*"}`

`[tool] Read {"file_path": "<job-folder>/visit-notes.txt"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-02-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<plugin-root>/skills/inspection-report/templates/inspection-report-template.md"}`

**Assistant:**

# Inspection report: 1418 Palm Key Rd

**Visit date:** 2026-12-29 (from today's date; confirm) · **Type:** Roof / storm-leak · **Inspected by:** [contractor fills in]

> Draft report from photos. Confirm on site before relying on it.

## Check these photos first
The two photos don't look like the same house.
- `roof-01` shows a raised house on pilings by the water, with storm debris around it. That matches your notes.
- `roof-02` shows a ground-level, single-story house with a stucco base, a front porch and a lawn. It doesn't match "raised house on pilings."

I treated `roof-02` as a separate roof and flagged it below. If it's from another job, pull it before this goes to the customer.

## Summary
Your notes record a leak over the back bedroom after last week's storm, a roof that looks like original 3-tab shingles, and loose gutters on the back side. You didn't get on the roof. The photos show the roofs from a distance, and neither shows the back of the house or the gutters. The leak, the roof condition and the gutters all need an on-site check.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|------|----------------------|------------------------------------|----------|-------|
| 1 | Roof, raised house | Roof surface looks dark and weathered, with uneven patches along the visible slope. Fallen and damaged trees and palms sit next to the house, and debris is spread across the yard. | Storm wind or debris may have damaged the roof. I can't tell from this distance whether shingles are missing. | Soon | roof-01-missing-shingles.jpg |
| 2 | Roof, ground-level house (see note above) | Several large dark patches on the front slope, with brown shingle on the rest. The dark areas look like exposed underlayment or deck. | Shingles are probably missing in those areas, which would expose the roof to water. | Urgent | roof-02-missing-shingles.jpg |
| 3 | Back bedroom (from notes) | Not photographed. | A leak after a storm fits a roof opening, but the source isn't confirmed. | Urgent | none |
| 4 | Back gutters (from notes) | Not photographed. | They may have pulled loose in the storm. | Soon | none |
| 5 | Roof age (from notes) | Not visible in the photos. | Original 3-tab shingles are probably near the end of their life. This is your impression only. | Monitor | none |

## Needs on-site check
- Get on the roof, or use a taller ladder or a drone. Look for missing, lifted or creased shingles, exposed underlayment, and damaged flashing or vents above the back bedroom.
- Check the back bedroom ceiling and attic or underside for water stains, wet insulation, and any softness or rot in the deck. None of this can be judged from photos.
- Photograph the back slope and the back gutters. Check the fascia and fasteners.
- Measure the roof area and the affected area, and count the layers of shingles.
- Confirm which house `roof-02` is.
- Confirm the visit date.

## Scope of work (draft)
1. Temporary tarp or emergency dry-in over the leak area above the back bedroom (size to confirm).
2. Remove and replace damaged or missing 3-tab shingles and underlayment on the storm-damaged areas (sq ft to confirm).
3. Inspect the roof deck over the back bedroom. Replace any wet or rotted sheathing (qty to confirm).
4. Re-secure or replace the loose back gutters (linear feet to confirm).
5. Inspect and repair flashing and vents near the leak (qty to confirm).
6. Option: full tear-off and re-roof if the on-site check shows widespread damage or end-of-life shingles (squares to confirm).

I haven't made any insurance, code or coverage judgments.

Want me to turn this scope into an estimate? If 1418 Palm Key Rd is already under contract, I can make a change order for the extra work with `/change-order` instead.

I can also save this as a job file you can open in your browser and print. It would go in `./dataripple-jobs` in this folder, or tell me another folder.

---

**Contractor:**

> We're already under contract on this roof for $14,200. The missing shingles weren't in it. Make the missing-shingle finding a change order, CO-2. Figure 3 squares of shingle repair.

`[tool] Skill {"skill": "contractor-skills:change-order"}`

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-2: Roof replacement, 1418 Palm Key Rd

**Customer:** [customer to fill in] · **Property:** 1418 Palm Key Rd · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
Shingles are missing from parts of the roof, and the missing shingles are not part of the original contract. A leak over the back bedroom appeared after last week's storm. The added work is to repair about 3 squares of shingles (1 square = 100 sq ft of roof) where shingles are missing or damaged.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Large dark patches on the roof where the brown shingles appear to be gone and the layer underneath shows. | Shingles were probably blown off in the storm, leaving the roof open to water. | roof-02-missing-shingles.jpg |
| 2 | Customer reports a leak over the back bedroom after the storm last week. | The leak may come from the missing shingles. The source is not confirmed. | Notes |
| 3 | The roof looks like original 3-tab shingles. The roof was not walked. | An older roof is more likely to be damaged in a storm. This is a visual impression only. | Notes |

Not visible yet: Exact count and location of the missing shingles, whether the roof deck or insulation over the back bedroom is wet or damaged, and the 3-square figure itself. It is the contractor's working figure and has not been measured.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Repair missing 3-tab shingles, including new underlayment and cleanup | 3 | square | $450.00 | $1,350.00 | Estimate |

| | |
|---|---:|
| Added work | $1,350.00 |
| **This change order** | **+$1,350.00** |

Not included: repair of any wet or rotted roof deck, interior leak damage, and the back gutters. None has been sized or priced.

## Schedule impact
None given

## Contract amount

| | |
|---|---:|
| Original contract | $14,200.00 |
| Previously approved change orders | $0.00 |
| This change order | +$1,350.00 |
| **Revised contract** | **$15,550.00** |

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- **Price:** you gave no price, so I used $450 per square as my own typical-cost guess. Replace it with your number. The total is 3 × the unit cost, and the revised contract moves with it.
- **Photos:** `roof-02` doesn't look like the raised house on pilings in your notes, and `roof-01` doesn't clearly show missing shingles. Make sure the photo behind this change order is from 1418 Palm Key Rd.
- **CO-1:** since this is CO-2, was CO-1 approved? If so, tell me its amount. I showed $0.00 for previously approved change orders, so the revised contract would change.
- **Fill in:** customer name, date, schedule days, and the original $14,200 against the signed contract.
- **Not covered:** the back gutters and any deck repair over the back bedroom. They would be separate lines or another change order once they're checked.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there.

