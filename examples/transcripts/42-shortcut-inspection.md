# Short command /inspection starts the inspection-report skill

Recorded 2026-12-29 01:30 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:tasks, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /inspection Write up today's visit. Photos are in photos/ and my notes are in visit-notes.txt.

**Assistant:**

The `/inspection` command isn't installed in this session. The inspection-report skill covers this task, so I'll use that.

`[tool] Skill {"skill": "contractor-skills:inspection-report"}`

`[tool] Glob {"pattern": "photos/**/*"}`

`[tool] Read {"file_path": "<job-folder>/visit-notes.txt"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-01-missing-shingles.jpg"}`

`[tool] Read {"file_path": "<job-folder>/photos/roof-02-missing-shingles.jpg"}`

`[tool] Glob {"pattern": "**/inspection-report-template.md", "path": "<plugin-root>/skills/inspection-report"}`

`[tool] Read {"file_path": "<plugin-root>/skills/inspection-report/templates/inspection-report-template.md"}`

**Assistant:**

# Inspection report: 1418 Palm Key Rd

**Visit date:** 2026-12-29 (today, per your message) · **Type:** Roof / storm leak · **Inspected by:** [contractor fills in]

> Draft report from photos. Confirm on site before relying on it.

## Summary
The customer reports a leak over the back bedroom after last week's storm. The photos show dark, exposed patches on the roof where shingles appear to be missing. The roof was not accessed (ladder too short), so condition, decking and the leak source are unconfirmed. Your notes say the back gutters look loose, and no photo shows them.

## Findings

| # | Area | What the photo shows | Likely cause / meaning (inference) | Severity | Photo |
|---|------|----------------------|------------------------------------|----------|-------|
| 1 | Roof, front slope (house with front entry) | Several large dark patches across the roof where the brown shingle surface is absent. They run along the upper and left sections, with smaller patches toward the right. | Shingles blown off, exposing underlayment or decking. Likely storm wind damage. | Urgent | roof-02-missing-shingles.jpg |
| 2 | Roof, raised house on pilings | Photographed from a distance. The roof looks weathered and uneven, with darker patches near the edges. Nearby trees and debris are down. | Possible shingle loss or storm damage. Too far away to judge. | Soon | roof-01-missing-shingles.jpg |
| 3 | Roof over back bedroom | No photo. | Customer reports a leak. This is consistent with exposed areas, but the link is not confirmed. | Urgent | none |
| 4 | Back gutters | No photo. Your note says they look loose. | Possible fastener or fascia issue. | Monitor | none (notes only) |

## Needs on-site check
- **Which house is this?** Your notes say a single-story raised house on pilings. `roof-01` shows a raised house, but `roof-02` shows a slab or stem-wall house at ground level. Please confirm both photos are from 1418 Palm Key Rd.
- Neither photo shows the back of the house, where the leak is reported.
- Roof age and material (you noted it looks like original 3-tab). Confirm the age and the number of layers.
- Decking condition under the exposed areas (soft or wet spots).
- Attic or ceiling at the back bedroom: moisture, staining, wet insulation.
- Extent and count of missing shingles, plus the roof area in squares.
- Gutter attachment and fascia condition on the back side.
- Whether temporary protection (tarp) is already in place.

## Scope of work (draft)
1. Inspect the roof surface up close, including the back slope over the bedroom (qty to confirm).
2. Install temporary tarp or waterproofing over exposed areas (qty to confirm).
3. Replace missing 3-tab shingles and underlayment at damaged areas (qty to confirm).
4. Repair or replace any damaged roof decking found (qty to confirm).
5. Re-secure or replace loose back-side gutters (linear feet to confirm).
6. Check the back bedroom ceiling and attic for water damage and note any repairs (qty to confirm).
7. Haul away debris from the work (qty to confirm).

**Not in scope until confirmed:** full roof replacement, interior drywall or paint repair, mold treatment, and any structural repair.

---
Want me to turn this scope into an estimate? I can also save this as a job file you can open in your browser and print. It would go in `./dataripple-jobs` in this folder, or tell me another folder.

