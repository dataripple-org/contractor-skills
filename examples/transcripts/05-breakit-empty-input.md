# Break-it: empty input

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/05-breakit-empty-input.json` |

Exact prompts, in order:

1. `/contractor-skills:estimate`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:estimate

**Assistant:**

There's no scope yet. What's the job? Type or paste the scope, or tell me the file it's in.

If you can, also tell me:
- **Size or quantity** (square feet, linear feet, or how many)
- **Material or quality level**
- **Location** (city/state or ZIP, so I can use rough local pricing)

If you have a pricebook or costbook (CSV, spreadsheet export, or a pasted list), I'll use your prices. If not, I'll use typical costs and mark every price as an Estimate.

