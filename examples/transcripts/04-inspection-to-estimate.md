# Inspection report from photos + notes, handed to Estimate

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> Write up today's visit. Photos are in photos/ and my notes are in visit-notes.txt.

`[tool] Skill {"skill": "contractor-skills:inspection-report"}`

`[tool] Glob {"pattern": "**/*", "path": "<job-folder>"}`

`[tool] Read {"file_path": "<job-folder>/visit-notes.txt"}`

`[tool] Read {"file_path": "<plugin-root>/skills/inspection-report/templates/inspection-report-template.md"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-02-missing-shingles.jpg"}`

**Assistant:**

# Inspection report: 1418 Palm Key Rd

**Visit date:** 2026-12-24 · **Type:** Roof / storm leak · **Inspected by:** [contractor fills in]

> Draft report from photos. Confirm on site before relying on it.

## Summary
The customer reports a leak over the back bedroom after last week's storm. Photo 2 shows large areas of exposed dark roof underlayment where shingles are missing. Photo 1 shows a distant view of a raised house with a worn roof and heavy storm debris. The roof was not accessed (ladder too short), so the roof surface, decking and the leak source are unconfirmed.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|------|----------------------|------------------------------------|----------|-------|
| 1 | Roof, front slope | Several large patches of dark, bare underlayment across the upper roof where shingles are gone. The remaining shingles are brown. | Storm wind stripped the shingles. Exposed underlayment is a likely path for water, but the back bedroom is on the opposite side, so this may not be the leak source. | Urgent | roof-02-missing-shingles.jpg |
| 2 | Roof, overall (raised house) | Distant, elevated view. The roof surface looks weathered and mottled, with possible bare areas along the ridge. Heavy tree and palm damage and debris surround the house. | Consistent with the notes about aged original shingles. Detail is too small to count missing shingles. Debris suggests the roof may have been hit by impact or wind. | Soon | roof-01-missing-shingles.jpg |
| 3 | Gutters, back side | Not visible in either photo. | Your notes say they look loose, and that is the only source for this finding. | Monitor | none (notes only) |

## Needs on-site check
- **Photos vs. address:** Photo 2 shows a ground-level house on a slab or stem wall, and Photo 1 shows a house on pilings. Your notes say the house is on pilings. Confirm which photo is 1418 Palm Key Rd. Photo 2 may be a different property.
- Get on the roof, or use a taller ladder or drone, for the back slope over the bedroom.
- Check the back bedroom ceiling and attic for moisture, staining, wet insulation and the water entry point.
- Check roof decking for soft or wet spots, and check flashing, vents and penetrations.
- Count and measure the missing or damaged shingle areas, and get the total roof area and pitch.
- Confirm shingle type and age (the notes say they look like original 3-tab).
- Check how loose the back gutters are, and measure the length and fasteners.
- Check for storm debris damage and other roof edges, such as fascia and drip edge.

## Scope of work (draft)
1. Temporary protection: tarp or dry-in exposed roof areas, qty to confirm.
2. Inspect and document the back slope and the interior leak area, 1 visit.
3. Remove damaged or loose shingles and debris, qty to confirm.
4. Repair or replace roof decking found wet or soft, qty to confirm.
5. Install new underlayment where it is damaged or exposed, qty to confirm.
6. Replace missing shingles with matching 3-tab (or replace the full roof if repair isn't practical, a decision after on-site check), qty to confirm.
7. Check and reseal flashing and penetrations around the leak area, qty to confirm.
8. Re-secure or replace loose back-side gutters, linear feet to confirm.
9. Repair interior ceiling drywall and paint in the back bedroom, if damaged, qty to confirm.

Want me to turn this scope into an estimate?

When you're ready, I can also save this as `inspection-report.md`. Tell me the folder.

---

**Contractor:**

> Yes, turn the scope into an estimate. Florida Keys. Call it about 18 squares and 120 ft of gutter.

`[tool] Skill {"skill": "contractor-skills:estimate"}`

**Assistant:**

# Estimate: Roof repair/replacement and gutters, 1418 Palm Key Rd

**Location:** Florida Keys (Monroe County, FL) · **Date:** 2026-12-24 · **Prepared by:** [contractor fills in]

> **Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

No pricebook was provided, so every line is `Estimate`, priced as typical installed rates with a Keys premium (island labor, material freight, and hauling).

## Line items

**A. Emergency protection and inspection**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| 1 | Tarp / dry-in exposed roof areas | 1 | LS | $900 | $900 | Estimate |
| 2 | Roof, attic and bedroom ceiling moisture inspection | 1 | visit | $250 | $250 | Estimate |

**B. Roofing**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| 3 | Tear off existing shingles and underlayment | 18 | sq | $85 | $1,530 | Estimate |
| 4 | Replace wet/soft roof decking (allowance) | 5 | sheets | $125 | $625 | Estimate |
| 5 | Re-nail roof deck with ring-shank nails | 18 | sq | $40 | $720 | Estimate |
| 6 | Self-adhered secondary water barrier | 18 | sq | $110 | $1,980 | Estimate |
| 7 | Architectural shingles, installed (replacing 3-tab) | 18 | sq | $325 | $5,850 | Estimate |
| 8 | Drip edge, qty to confirm | 170 | lf | $6 | $1,020 | Estimate |
| 9 | Ridge cap, qty to confirm | 60 | lf | $9 | $540 | Estimate |
| 10 | Flashing, vent boots and penetration reseal (allowance) | 1 | LS | $600 | $600 | Estimate |

**C. Gutters**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| 11 | Re-secure and reseal loose back gutters | 120 | lf | $6 | $720 | Estimate |

**D. Interior**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| 12 | Back bedroom ceiling drywall repair and paint (allowance) | 1 | LS | $650 | $650 | Estimate |

**E. Permit and disposal**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| 13 | Roofing permit | 1 | LS | $750 | $750 | Estimate |
| 14 | Dumpster, haul-off and disposal (Keys) | 1 | LS | $900 | $900 | Estimate |

## Totals
- A: $1,150
- B: $12,865
- C: $720
- D: $650
- E: $1,650
- **Subtotal:** $1,150 + $12,865 + $720 + $650 + $1,650 = **$17,035**
- **Contingency (10%):** $1,703.50
- **Total: $18,738.50**

## Assumptions
- **Full roof replacement of about 18 squares.** This is your number. I picked replacement over a spot repair because the roof looks like aged original 3-tab and storm-damaged.
- **Shingles:** architectural shingles replace the 3-tab.
- **Roof type:** simple roof, one layer to tear off, normal access (the house is raised, so a lift or extra labor may apply).
- **Decking:** 5 sheets is a guess because no one has been on the roof yet.
- **Gutters:** 120 ft of the existing gutters are re-secured, not replaced.
- **Code upgrades:** the secondary water barrier and ring-shank re-nailing are included for Keys wind requirements. Confirm what the county permit actually requires.
- **Unit costs:** unit costs are installed rates. Add your own overhead and profit if they aren't already built in.
- **Interior repair:** ceiling repair is limited to the back bedroom.

## Not included
- Rotted rafters, fascia or soffit repair beyond the allowance.
- Insulation replacement, mold remediation, and interior repairs beyond the ceiling in the one bedroom.
- Replacing the gutters (about $1,700 more if needed, at roughly $14/ft installed).
- Engineering, or any HOA/flood-zone requirements.
- Landscaping or storm debris cleanup around the house.
- Insurance paperwork or claim negotiation.

## Check before sending
- **Shingle line (#7, $5,850):** this is the biggest number. Check your supplier price for architectural shingles and Keys delivery.
- **Decking (#4):** the 5-sheet allowance is a guess. Go up top before you commit.
- **Photo mismatch:** the photos don't clearly match the address (see the report). Confirm the 18 squares and that these are the right photos.
- **Permit (#13) and disposal (#14):** call the Monroe County permit office and your hauler for real numbers.
- **Leak source:** the leak is over the back bedroom but the visible damage is on the front slope. The back slope could change scope.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets), plus `inspection-report.md` if you want it. Tell me the folder.

---

**Contractor:**

> Save the report and the estimate in ./job-1418

`[tool] Write {"file_path": "<job-folder>/job-1418/inspection-report.md", "content": "# Inspection report: 1418 Palm Key Rd\n\n**Visit date:** 2026-12-24 \u00b7 **Type:** Roof / storm leak \u00b7 **Inspected by:** [contractor fills in`

`[tool] Write {"file_path": "<job-folder>/job-1418/estimate.md", "content": "# Estimate: Roof repair/replacement and gutters, 1418 Palm Key Rd\n\n**Location:** Florida Keys (Monroe County, FL) \u00b7 **Date:** 2026-12-24 \u00b7 **Prep`

`[tool] Write {"file_path": "<job-folder>/job-1418/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\nTarp / dry-in exposed roof areas,1,LS,900,900,Estimate,A. Emergency protection and inspection\n\"Roof, at`

**Assistant:**

I saved three files in `./job-1418/`:

- `inspection-report.md`
- `estimate.md`
- `estimate.csv`, which opens in Excel or Sheets. The last row is the TOTAL, $18,738.50.

Before you send anything, confirm that the photos are of 1418 Palm Key Rd. One shows a house on pilings and the other a ground-level house, and your notes say pilings.

---

**Files the assistant saved (after the contractor said where):** `job-1418/estimate.csv`, `job-1418/estimate.md`, `job-1418/inspection-report.md`

