# Break-it: non-image files passed as photos

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> /contractor-skills:inspection-report Here are the photos from the visit: everything in photos-mixed/

`[tool] Glob {"pattern": "photos-mixed/**/*"}`

`[tool] Glob {"pattern": "**/inspection-report-template.md", "path": "<plugin-root>/skills"}`

`[tool] Read {"file_path": "<job-folder>/photos-mixed/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos-mixed/IMG_2041.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos-mixed/permit-receipt.pdf"}`

`[tool] Read {"file_path": "<plugin-root>/skills/inspection-report/templates/inspection-report-template.md"}`

**Assistant:**

# Inspection report: property not given (address or job name needed)

**Visit date:** not given · **Type:** roof / storm damage (assumed from file name, so please confirm) · **Inspected by:** [contractor fills in]

> Draft report from photos. Confirm on site before relying on it.

## Summary
I could use only one of the three files as a photo. It shows an elevated house from a distance, with a roof that looks worn and patchy and heavy debris and damaged trees around the yard. A close-up roof inspection isn't possible from this one wide shot. The findings below are limited to what this photo shows.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|------|----------------------|------------------------------------|----------|-------|
| 1 | Roof surface | Low-slope roof with uneven dark and light patches. The surface looks worn or partly stripped. The photo is too distant to count individual missing shingles. | Possible storm damage or missing roofing material. This is not confirmed from this distance. | Urgent (confirm on site) | roof-01-missing-shingles.jpg |
| 2 | Trees and yard | Several trees are broken, leaning or stripped of foliage next to the house. Debris is scattered on the ground and on the slab. | Wind or storm damage. Broken limbs could contact or have struck the structure. | Soon | roof-01-missing-shingles.jpg |
| 3 | Stairs and under-house area | Blue exterior stairs lead up to the raised house. Debris and branches are piled around the stair base. | Debris may be blocking access. Condition of the stairs and supports can't be judged from this photo. | Monitor | roof-01-missing-shingles.jpg |
| 4 | Yard slab | Cracked, stained concrete slab with loose items on it (a trampoline and a picnic table). | Cosmetic or housekeeping issue. Nothing structural is shown. | Monitor | roof-01-missing-shingles.jpg |

## Needs on-site check
- Roof: count and measure the missing or damaged areas, and check the underlayment, decking, flashing and edges up close.
- Roof leaks: check the interior ceilings for staining or moisture.
- Structure: check the stairs, the posts or piers under the house, and the connections for storm damage.
- Trees: confirm whether any limbs rest on or have punctured the roof, and whether any trees pose a fall risk.
- Roof pitch, total roof area and material type.

## Files I couldn't use as photos
- `IMG_2041.jpg`: the file isn't a valid image. Its contents are plain text, not picture data, so I can't view it as a photo. It may be a notes file saved with the wrong extension.
- `permit-receipt.pdf`: the file isn't a valid PDF (the PDF header is missing), so I couldn't read it.

If you re-send either file in a usable format, I'll add it to the report.

## Scope of work (draft)
1. Inspect the full roof up close and document the damage (qty to confirm).
2. Remove damaged or missing roofing material and repair the decking where needed (qty to confirm).
3. Install new underlayment and roof covering over the repaired areas, or replace the whole roof if the damage is widespread (roof area to confirm).
4. Repair or replace flashing and edge trim (linear feet to confirm).
5. Clear storm debris and broken limbs from the roof, stairs and yard (qty to confirm).
6. Remove or trim damaged trees that threaten the structure (number of trees to confirm).
7. Inspect the stairs and under-house supports, and repair as needed (qty to confirm).

---
Want me to turn this scope into an estimate?

Also, can you send the property address or job name for the header, and the visit date if you have it?

