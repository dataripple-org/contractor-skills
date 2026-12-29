# Bare short command /inspection (nothing after it) starts inspection-report

Recorded 2026-12-29 04:49 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /inspection

`[tool] Skill {"skill": "contractor-skills:inspection-report"}`

**Assistant:**

Send the photos from the visit. Attach them or tell me the folder. Notes are welcome too.

I'll also need to know a few things if your notes don't already cover them:
- What kind of job or inspection this is (roof, water damage, siding, general condition…)
- The property address or job name for the report header
- Anything you noticed that the photos won't show

If you'd rather I just go, I'll work from the photos and mark anything I can't tell as unknown.

