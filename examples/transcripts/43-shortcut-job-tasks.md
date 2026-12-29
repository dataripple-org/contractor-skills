# Short command /job-tasks starts the job-tasks skill (/tasks is a built-in Claude Code command)

Recorded 2026-12-29 01:31 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /job-tasks Turn my messy notes in job-notes.txt into a clean task list per job.

`[tool] Read {"file_path": "<job-folder>/job-notes.txt"}`

`[tool] Glob {"pattern": "**/job-tasks-template.md", "path": "<plugin-root>/skills/job-tasks"}`

**Assistant:**

# Job tasks (notes dated Monday 2026-05-04)

## Oak St Roof (Patel house)

**Status summary**
- Done: tear-off and underlayment finished Friday (2026-05-01) by Mike's crew.
- Stuck: the ridge cap order is waiting on the homeowner to pick driftwood or charcoal.
- Next: order ridge cap by 2026-05-06, and confirm the dumpster pickup with the haul-off company.

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | Tear-off and underlayment | Mike's crew | 2026-05-01 ("Friday") | none | Done |
| 2 | Order 3 bundles of ridge cap shingles | Mike | 2026-05-06 | Homeowner hasn't picked driftwood or charcoal | Blocked |
| 3 | Call haul-off company to confirm dumpster pickup (pickup is 2026-05-08) | unassigned | 2026-05-07 ("Thursday") | none | To do |

**Check these**
- Chimney flashing "still leaking?" has no owner or date. Someone should check it before the final walkthrough. I left it off the table because the notes don't say it's a confirmed task.

## Maple Ave Bath Remodel (Rivera)

**Status summary**
- Done: demo.
- In progress: Carlos is patching the subfloor and aims to finish 2026-05-05.
- Stuck: the 36" vanity is backordered with no supplier ETA. The tile order is waiting on a tile count from the homeowner.
- Next: the rough-in plumbing inspection is on 2026-05-07.

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | Demo | unassigned | none given | none | Done |
| 2 | Subfloor patch | Carlos | 2026-05-05 (target) | none | In progress |
| 3 | Rough-in plumbing inspection | Dana (handling inspector) | 2026-05-07 | none | To do |
| 4 | Call supplier for vanity (36") ETA | Dana | 2026-05-05 ("tomorrow") | Backordered, waiting on supplier ETA | Blocked |
| 5 | Place tile order | unassigned | none given | Need tile count from homeowner | Blocked |

**Check these**
- The notes say "ask Dana to call supplier tomorrow." I read that as Dana making the call, so confirm she has been asked.

## Cedar Ln Deck (Brooks)

**Status summary**
- Done: footings poured and passed inspection last week.
- Stuck: framing can't start until the 2x10 joists are delivered. The lumberyard is waiting on a signed delivery window.
- Next: Sam's framing crew is due to start 2026-05-06. The stair railing height is still unconfirmed.

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | Footings poured and inspected | unassigned | last week (date not given) | none | Done |
| 2 | Sign delivery window for 2x10 joists | unassigned | none given | Lumberyard waiting on signed window | Blocked |
| 3 | Framing | Sam (crew) | 2026-05-06 (start) | Joists not yet delivered | Blocked |
| 4 | Confirm stair railing height with town building dept | unassigned | none given | Owner hasn't decided | To do |
| 5 | Order pickets | unassigned | none given | Waiting on railing height | Blocked |

**Check these**
- The notes don't say who signs the delivery window.
- The pickets order isn't written as a task. I inferred it from "before ordering pickets," so confirm it.

## Unassigned to a job

**Check these**
- "Grab extra 3" exterior screws before Friday." Due is 2026-05-08 ("Friday"). The notes don't say whether it's for Cedar Ln or Oak St, or who's getting them.

Want this as files? I can save `job-tasks.csv` (task list) and/or `job-tasks.ics` (calendar entries for dated tasks that you import into your calendar yourself). Tell me which you want and the folder.

