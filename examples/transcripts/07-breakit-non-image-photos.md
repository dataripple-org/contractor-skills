# Break-it: non-image files passed as photos

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/07-breakit-non-image-photos.json` |

Exact prompts, in order:

1. `/contractor-skills:inspection-report Here are the photos from the visit: everything in photos-mixed/`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:inspection-report Here are the photos from the visit: everything in photos-mixed/

`[tool] Glob {"pattern": "photos-mixed/**/*"}`

`[tool] Glob {"pattern": "**/inspection-report-template.md", "path": "<plugin-root>"}`

`[tool] Read {"file_path": "<job-folder>/photos-mixed/IMG_2041.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos-mixed/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<plugin-root>/skills/inspection-report/templates/inspection-report-template.md"}`

`[tool] Read {"file_path": "<job-folder>/photos-mixed/IMG_2041.jpg", "limit": 20}`

**Assistant:**

I could use only one of the three files, so the report below is based on that one photo.

# Inspection report: Elevated waterfront house (address not given)

**Visit date:** not given · **Type:** roof / storm damage (assumed from the photo; please confirm) · **Inspected by:** [contractor fills in]

> Draft report from photos. Confirm on site before relying on it.

## Summary
The one usable photo, `roof-01-missing-shingles.jpg`, shows an elevated, stilt-style house on a waterfront lot. The roof surface looks patchy and weathered. Heavy storm-type debris surrounds the house, including broken trees and palms. I can't judge the full roof or the interior from this single exterior shot.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|------|----------------------|------------------------------------|----------|-------|
| 1 | Roof surface | The roof has an uneven, dark and light patchy appearance across the visible slope. The file name says "missing shingles", but I can't confirm individual missing shingles at this distance. | Possible wind damage or loss of roofing material. The roof may be exposed to water getting in. | Urgent (provisional, pending on-site check) | roof-01-missing-shingles.jpg |
| 2 | Trees and landscape | Trees and palms are broken, leaning or down next to the house and the stairs. Branches and debris are on the ground. | Storm damage. Debris near the structure could cause impact damage or block access. | Soon | roof-01-missing-shingles.jpg |
| 3 | Exterior stairs and under-house area | Blue stairs lead up to the elevated floor. Tree debris sits against and near them. A trampoline, a picnic table and a parked truck are in the area below. | I can't tell whether the stairs are damaged. Debris may be pressing on them. | Monitor | roof-01-missing-shingles.jpg |
| 4 | Concrete pad and ground | A concrete slab has loose pieces on it and debris around it. Ground cover is sparse. | Possible scour or washout. This is not confirmed. | Monitor | roof-01-missing-shingles.jpg |

## Needs on-site check
- Roof: Look at every slope. Count and measure the missing or damaged areas, and check the underlayment and decking.
- Interior: Check ceilings and attic for water entry. The photo can't show hidden moisture or rot.
- Structure: Check the stilts and posts, the stair connections and the framing for movement or damage.
- Fascia, soffit, windows and the shutter or panel on the visible window.
- Tree removal: See what is needed and whether any trees are still leaning on the structure.
- Code and permit conditions, and insurance coverage. I can't conclude anything on these from photos.

## Files I couldn't use as photos
- `IMG_2041.jpg`: The file isn't a valid image. It starts with plain text ("Job mate…"), so it is probably a text file or a failed download saved with a .jpg name. Please re-send the original.
- `permit-receipt.pdf`: It's a PDF, not a photo. I didn't use it for the report. If you want it handled as a receipt, the Receipts skill can do that.

## Scope of work (draft)
1. Emergency tarp or temporary dry-in of the exposed roof areas. Qty to confirm.
2. Inspect the full roof and decking after tarping. Replace damaged decking, qty to confirm.
3. Remove and replace missing or damaged shingles, or re-roof if the damage is widespread. Roof area to confirm.
4. Remove storm debris and downed trees around the house, stairs and slab. Qty to confirm.
5. Inspect and repair the stairs and their connections, if damaged. Qty to confirm.
6. Repair any interior water damage found on site. Qty to confirm.

---
Want me to turn this scope into an estimate?

Do you also want this saved? I can save `inspection-report.md` (and the estimate files, if we make one). Tell me the folder.

