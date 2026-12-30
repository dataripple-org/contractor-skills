# Job tasks: {{job name or "Job (name not given)"}}

**Notes reference date:** {{date from notes, or "not given"}}

## Status summary
- **Done:** {{what is finished}}
- **Stuck:** {{what is blocked, or "none noted"}}
- **Next:** {{immediate next step(s)}}

## Task list

| # | Task | Owner | Due | Blocker | Status |
|---|------|-------|-----|---------|--------|
| 1 | {{task}} | {{owner or "unassigned"}} | {{due date or "none given"}} | {{blocker or "none"}} | {{Done / In progress / Blocked / To do}} |

## Check these
- {{ambiguous item, unclear owner, or relative date without a reference date}}

---

## Export formats (only when asked)

CSV columns for `job-tasks.csv`:

```csv
job,task,owner,due,blocker,status
"Oak St Roof","Order ridge cap bundle","Mike","2026-05-08","Waiting on color confirmation","Blocked"
```

Calendar format for `job-tasks.ics` (dated tasks only; contractor imports this file into their own calendar):

```ics
BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//DataRipple//Contractor Skills//EN
BEGIN:VEVENT
UID:job-task-1@contractor-skills
DTSTAMP:20260501T120000Z
DTSTART;VALUE=DATE:20260508
SUMMARY:Oak St Roof - Order ridge cap bundle (Mike)
DESCRIPTION:Status: Blocked. Blocker: Waiting on color confirmation.
END:VEVENT
END:VCALENDAR
```

Template rules (not part of the output): office work only, so no review, testimonial or referral asks, offers, coupons or social posts anywhere in it, even when the contractor asks. If asked, leave each item out and begin the reply with one plain sentence naming every requested item: "This plugin does office work only, so I left out [the exact item or items they asked for]." Never suggest another route. Files are written only after the contractor names a folder in this conversation; a bare "save it" gets the question "Which folder?" and nothing is written.
