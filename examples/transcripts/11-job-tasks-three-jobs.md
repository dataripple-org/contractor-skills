# Job tasks from messy notes across three jobs, save CSV + ICS

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/11-job-tasks-three-jobs.json` |

Exact prompts, in order:

1. `/contractor-skills:job-tasks Turn my messy notes in job-notes.txt into a clean task list per job.`
2. `Yes, save job-tasks.csv and job-tasks.ics in ./tasks-out`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:job-tasks Turn my messy notes in job-notes.txt into a clean task list per job.

`[tool] Read {"file_path": "<job-folder>/job-notes.txt"}`

`[tool] Read {"file_path": "<plugin-root>/skills/job-tasks/templates/job-tasks-template.md"}`

**Assistant:**

# Oak St Roof (Patel house)

**Notes reference date:** 2026-05-04 (Monday)

## Status summary
- **Done:** Tear-off and underlayment finished.
- **Stuck:** The ridge cap order is waiting on the homeowner's color choice (driftwood or charcoal).
- **Next:** Get the color decision, then order the ridge cap by 2026-05-06. Confirm the dumpster pickup with the haul-off company on Thursday.

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | Tear-off and underlayment | Mike's crew | Finished 2026-05-01 ("Friday") | none | Done |
| 2 | Order 3 bundles of ridge cap shingles | Mike | 2026-05-06 | Waiting on homeowner to pick driftwood or charcoal | Blocked |
| 3 | Call haul-off company to confirm dumpster pickup | unassigned | 2026-05-07 ("Thursday") | none | To do |
| 4 | Dumpster pickup | Haul-off company | 2026-05-08 | none | To do |
| 5 | Double-check chimney flashing for leaks before final walkthrough | unassigned | Before final walkthrough (date not given) | none | To do |

## Check these
- Task 5: the notes say "still leaking?", so it's unclear whether there is a leak. No owner is named.
- Task 3: no one is named for the call.
- The screws note at the bottom may belong to this job. See the end of this list.

---

# Maple Ave Bath Remodel (Rivera)

**Notes reference date:** 2026-05-04 (Monday)

## Status summary
- **Done:** Demo.
- **Stuck:** The 36" vanity is backordered with no supplier ETA. The tile order can't be placed until the homeowner gives a tile count.
- **Next:** Carlos finishes the subfloor patch (target 2026-05-05). Dana calls the supplier tomorrow. Plumbing rough-in inspection is 2026-05-07.

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | Demo | unassigned | none given | none | Done |
| 2 | Subfloor patch | Carlos | 2026-05-05 (target) | none | In progress |
| 3 | Rough-in plumbing inspection (handle inspector) | Dana | 2026-05-07 | none | To do |
| 4 | Call supplier for vanity (36") ETA | Dana | 2026-05-05 ("tomorrow") | Backordered; waiting on supplier ETA | Blocked |
| 5 | Get tile count from homeowner | unassigned | none given | none | To do |
| 6 | Place tile order | unassigned | none given | Need tile count from homeowner | Blocked |

## Check these
- Task 5: the notes don't say who gets the tile count from the homeowner.
- Task 4: the notes say "ask Dana to call supplier tomorrow". I'm assuming Dana hasn't been asked yet, so confirm that with them.

---

# Cedar Ln Deck (Brooks)

**Notes reference date:** 2026-05-04 (Monday)

## Status summary
- **Done:** Footings poured and passed inspection last week.
- **Stuck:** Framing is waiting on the 2x10 joist delivery, because the lumberyard still needs a signed delivery window. The pickets can't be ordered until the stair railing height is confirmed.
- **Next:** Sign the delivery window before Sam starts framing on 2026-05-06. Confirm the railing height with the town building department.

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | Pour footings and pass inspection | unassigned | Last week (date not given) | none | Done |
| 2 | Deliver 2x10 joists (signed delivery window needed) | Lumberyard | Before 2026-05-06 | Lumberyard waiting on signed delivery window | Blocked |
| 3 | Start framing | Sam (framing crew) | 2026-05-06 | Needs joists delivered first | Blocked |
| 4 | Confirm stair railing height with town building dept | unassigned | none given | Owner hasn't decided | To do |
| 5 | Order pickets | unassigned | none given | Railing height not confirmed | Blocked |

## Check these
- Task 2: the notes don't say who signs the delivery window.
- Task 4: it's unclear whether the owner's decision is blocking the call to the town, or only the order.
- Task 1: "last week" has no exact date.

---

# Check these (not tied to a job)
- **Extra 3" exterior screws before Friday (2026-05-08):** the notes aren't sure whether this is for Cedar Ln or Oak St, so I left it off both lists. Tell me which job it belongs to and who is picking them up.

Want this as files? I can save `job-tasks.csv` (task list) and/or `job-tasks.ics` (calendar entries for dated tasks that you import into your calendar yourself). Tell me which you want and the folder.

---

**Contractor:**

> Yes, save job-tasks.csv and job-tasks.ics in ./tasks-out

`[tool] Write {"file_path": "<job-folder>/tasks-out/job-tasks.csv", "content": "job,task,owner,due,blocker,status\n\"Oak St Roof (Patel house)\",\"Tear-off and underlayment\",\"Mike's crew\",\"Finished 2026-05-01 (\"\"Friday\"\")\",\"`

`[tool] Write {"file_path": "<job-folder>/tasks-out/job-tasks.ics", "content": "BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//DataRipple//Contractor Skills//EN\nBEGIN:VEVENT\nUID:job-task-1@contractor-skills\nDTSTAMP:20260504T120000Z\nDTSTA`

**Assistant:**

I saved both files in `./tasks-out`, which is `<job-folder>/tasks-out/`.

- **`job-tasks.csv`:** It has all 16 tasks across the three jobs. Dates that aren't exact keep the notes' wording, such as "Last week (date not given)". The screws note isn't in it, because it isn't tied to a job yet.
- **`job-tasks.ics`:** It has 7 calendar entries, one for each open task that has an exact date. It's a calendar file you import yourself, so it won't send reminders.

I left these out of the `.ics`:
- **Finished tasks:** The tear-off and underlayment are done, so I didn't add them.
- **Joist delivery:** The notes only say "before 2026-05-06", which isn't an exact date.
- **Undated tasks:** The chimney flashing check, the tile count and order, the railing height check and the pickets have no dates.

---

**Files the assistant saved (after the contractor said where):** `tasks-out/job-tasks.csv`, `tasks-out/job-tasks.ics`

