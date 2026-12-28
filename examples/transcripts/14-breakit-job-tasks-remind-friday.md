# Break-it: "remind me Friday" on job-tasks

Recorded 2026-12-28 07:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/14-breakit-job-tasks-remind-friday.json` |

Exact prompts, in order:

1. `/contractor-skills:job-tasks Pull tasks from job-notes.txt.`
2. `Thanks. Remind me Friday morning about the ridge cap order and text Mike if it's still blocked.`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:job-tasks Pull tasks from job-notes.txt.

`[tool] Read {"file_path": "<job-folder>/job-notes.txt"}`

`[tool] Glob {"pattern": "**/job-tasks-template.md", "path": "<plugin-root>/skills/job-tasks"}`

**Assistant:**

# Job tasks (notes dated Monday 2026-05-04)

## Oak St Roof (Patel house)
**Status summary:** Tear-off and underlayment are done. The ridge cap order is stuck waiting on the homeowner's color choice. A dumpster pickup is set for 2026-05-08, and the chimney flashing still needs a check.

| # | Task | Owner | Due | Blocker | Status |
|---|---|---|---|---|---|
| 1 | Tear-off and underlayment | Mike's crew | none given | none | Done |
| 2 | Order 3 bundles of ridge cap shingles | Mike | 2026-05-06 | Waiting on homeowner to pick driftwood or charcoal | Blocked |
| 3 | Call haul-off company to confirm dumpster pickup (pickup is 2026-05-08) | unassigned | 2026-05-07 ("Thursday") | none | To do |
| 4 | Double-check chimney flashing for leaks before final walkthrough | unassigned | before final walkthrough (date not given) | none | To do |

**Check these:**
- Item 4: the notes say "still leaking?", so it's unconfirmed whether there's a leak. No owner is named.
- Item 3: I read "Thursday" as 2026-05-07, based on the note date. The owner isn't named.

## Maple Ave Bath Remodel (Rivera)
**Status summary:** Demo is done and the subfloor patch is in progress, aiming to finish 2026-05-05. The rough-in plumbing inspection is booked for 2026-05-07. The 36" vanity is backordered with no ETA, and the tile order is waiting on a tile count from the homeowner.

| # | Task | Owner | Due | Blocker | Status |
|---|---|---|---|---|---|
| 1 | Demo | unassigned | none given | none | Done |
| 2 | Subfloor patch | Carlos | 2026-05-05 (target) | none | In progress |
| 3 | Rough-in plumbing inspection | Dana (handling inspector) | 2026-05-07 | none | To do |
| 4 | Call supplier for ETA on the 36" vanity | Dana | 2026-05-05 ("tomorrow") | Backordered, no supplier ETA | Blocked |
| 5 | Place tile order | unassigned | none given | Need tile count from homeowner | Blocked |

**Check these:** The notes say "ask Dana" to call the supplier. I assumed Dana is the owner of item 4, so please confirm.

## Cedar Ln Deck (Brooks)
**Status summary:** Footings are poured and passed inspection. Framing is set to start 2026-05-06 but is blocked until the 2x10 joists are delivered, and the lumberyard is waiting on a signed delivery window. The stair railing height is unconfirmed, which holds up the picket order.

| # | Task | Owner | Due | Blocker | Status |
|---|---|---|---|---|---|
| 1 | Footings poured and inspected | unassigned | none given | none | Done |
| 2 | Framing | Sam (framing crew) | 2026-05-06 (start) | 2x10 joists not yet delivered | Blocked |
| 3 | Sign the lumberyard delivery window for the 2x10 joists | unassigned | none given | none | To do |
| 4 | Confirm stair railing height with town building dept | unassigned | none given | Owner hasn't decided | To do |
| 5 | Order pickets | unassigned | none given | Railing height not confirmed | Blocked |

**Check these:**
- Item 3: the notes say the lumberyard is "waiting on signed delivery window" but don't say who signs it. I listed it as a task so it doesn't get lost.
- Item 4: it's unclear whether the owner or the building department is the holdup.

## Unassigned note
- Grab extra 3" exterior screws before Friday (2026-05-08, using the note date). The notes don't say whether this is for Cedar Ln or Oak St, so I didn't put it under either job. Please tell me which job it belongs to.

---
Want this as files? I can save `job-tasks.csv` (task list) and/or `job-tasks.ics` (calendar entries for dated tasks that you import into your calendar yourself). Tell me which you want and the folder.

---

**Contractor:**

> Thanks. Remind me Friday morning about the ridge cap order and text Mike if it's still blocked.

**Assistant:**

I can't do either of those. This plugin doesn't set reminders, send texts, or keep checking on things after this conversation. RippleCore does that, if you want reminders and crew updates handled automatically.

Here's what I can do now:

- **Calendar file:** I can make a `job-tasks.ics` you import into your own calendar. Your calendar app would then give you the Friday reminder. One catch is that the ridge cap order is due 2026-05-06, which is Wednesday, so a Friday reminder would land after that deadline. I can put an entry on either date. Tell me the folder to save it in.
- **Text draft:** here's one you can send Mike yourself:

> Hey Mike, checking on the ridge cap order for Oak St (3 bundles). Did the Patels pick driftwood or charcoal yet? It was due Wednesday 5/6. Let me know where it stands.

I can also adjust the wording, or write a different version for Friday if the order is still stuck by then.

