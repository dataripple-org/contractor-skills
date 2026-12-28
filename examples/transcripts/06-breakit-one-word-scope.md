# Break-it: one-word scope

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/06-breakit-one-word-scope.json` |

Exact prompts, in order:

1. `/contractor-skills:estimate roof`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:estimate roof

**Assistant:**

Before I price a roof, I need three details, because they change the numbers a lot:

1. **Size:** About how many square feet is the roof? A rough number is fine. You can also give the house's footprint and the pitch.
2. **Material:** Is it asphalt shingle (3-tab or architectural), metal, tile, or something else? Is it a tear-off and replace, or a repair?
3. **Location:** What city/state or ZIP is the job in?

If you'd rather I just go, reply **"yes"** and I'll assume this:
- Full tear-off and replacement of one layer of asphalt shingles
- Architectural shingles, about 2,000 sq ft (20 squares), moderate pitch, single story
- Synthetic underlayment, drip edge, ridge cap, and flashing included
- Dumpster and disposal included
- National typical pricing

Do you have a pricebook or costbook (CSV, spreadsheet, or pasted list)? If so, give me the file path and I'll use your prices. If not, that's fine, and I'll mark every price as an Estimate.

