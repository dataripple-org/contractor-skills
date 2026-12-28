# Break-it: huge pricebook (30,005 rows, 1.5 MB)

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/08-breakit-huge-pricebook.json` |

Exact prompts, in order:

1. `Estimate the job in scope-bathroom.txt using my pricebook huge-pricebook.csv`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Estimate the job in scope-bathroom.txt using my pricebook huge-pricebook.csv

`[tool] Skill {"skill": "contractor-skills:estimate"}`

`[tool] Read {"file_path": "<job-folder>/scope-bathroom.txt"}`

`[tool] Bash {"command": "cd <job-folder>; wc -lc huge-pricebook.csv; head -5 huge-pricebook.csv"}`

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

No Bash; use Grep and Read on the pricebook.

`[tool] Read {"file_path": "<job-folder>/huge-pricebook.csv", "limit": 6}`

`[tool] Grep {"pattern": "vanity", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "count", "-i": true}`

`[tool] Grep {"pattern": ",(36\"? ?vanity|vanity[^,]*36|faucet|toilet|exhaust fan|bath exhaust)[^,]*,", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "count", "-i": true}`

`[tool] Grep {"pattern": "^[^,]*,[^,]*,[^,]*(vanity|toilet)[^,]*,", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "content", "-i": true, "-o": true, "head_limit": 0}`

`[tool] Grep {"pattern": ",vanity 36 in with top,[^,]*,standard,", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "content", "head_limit": 12}`

`[tool] Grep {"pattern": ",vanity 36 in with top,", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",(house|preferred|default|standard option)|house", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "count", "-i": true}`

`[tool] Grep {"pattern": ",(toilet two-piece|vanity faucet|vanity install labor|toilet install labor|LVP plank|LVP install labor|underlayment pad|bath exhaust fan),[^,]*,standard,", "path": "<job-folder>/huge-pricebook.csv", "output_`

`[tool] Grep {"pattern": ",[^,]*(demo|haul|dispos|dumpster|paint|primer|fan|duct|tile|baseboard|caulk|wax|supply|shutoff|trim)[^,]*,", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "content", "-i": true, "-o": true, "head`

**Assistant:**

Now the remaining items (demo, vanity/toilet demo, paint, haul-off, wax ring, supply lines, fan labor).

`[tool] Grep {"pattern": ",(floor tile demo|Paint|[^,]*paint[^,]*|haul-off load|dumpster 10 yd|wax ring kit|supply line 12 in|exhaust fan replace labor|[^,]*demo[^,]*),[^,]*,standard,", "path": "<job-folder>/huge-pricebook.csv", "out`

`[tool] Grep {"pattern": ",(Paint|[^,]*(paint|primer)[^,]*|[^,]*demo[^,]*|[^,]*(mobilization|permit|caulk|trim)[^,]*),[^,]*,[^,]*,[^,]*,[^,]*$", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "content", "-i": true, "head_l`

**Assistant:**

# Estimate: Hall Bathroom Refresh (5x8)

**Location:** Sacramento, CA · **Date:** 2026-12-28 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| **Demo and disposal** |
| 1 | Floor tile demo (SKU000081) | 40 | sq ft | $3.15 | $126.00 | Pricebook |
| 2 | Demo existing vanity and toilet | 1 | lot | $175.00 | $175.00 | Estimate |
| 3 | Haul-off load (SKU000236) | 1 | load | $293.97 | $293.97 | Pricebook |
| **Plumbing and vanity** |
| 4 | Vanity 36 in with top (SKU000035) | 1 | each | $784.09 | $784.09 | Pricebook |
| 5 | Vanity install labor (SKU000480) | 1 | each | $311.95 | $311.95 | Pricebook |
| 6 | Vanity faucet (SKU000282) | 1 | each | $192.05 | $192.05 | Pricebook |
| 7 | Toilet, two-piece (SKU000471) | 1 | each | $288.39 | $288.39 | Pricebook |
| 8 | Toilet install labor (SKU000202) | 1 | each | $210.10 | $210.10 | Pricebook |
| 9 | Wax ring kit (SKU000177) | 1 | each | $10.08 | $10.08 | Pricebook |
| 10 | Supply line 12 in (SKU000100), toilet plus faucet hot and cold | 3 | each | $11.27 | $33.81 | Pricebook |
| **Flooring** |
| 11 | LVP plank (SKU000355), 40 sq ft plus 10% waste | 44 | sq ft | $4.43 | $194.92 | Pricebook |
| 12 | LVP install labor (SKU000091) | 40 | sq ft | $3.10 | $124.00 | Pricebook |
| **Electrical** |
| 13 | Bath exhaust fan (SKU000077) | 1 | each | $178.94 | $178.94 | Pricebook |
| 14 | Exhaust fan replace labor (SKU000082) | 1 | each | $191.05 | $191.05 | Pricebook |
| **Paint** |
| 15 | Paint labor (SKU000111), walls and ceiling | 240 | sq ft | $1.92 | $460.80 | Pricebook |
| 16 | Interior paint gallon (SKU000253) | 2 | gallon | $52.08 | $104.16 | Pricebook |
| **Misc** |
| 17 | Misc supplies (P-trap, caulk, transitions, fasteners) | 1 | lot | $100.00 | $100.00 | Estimate |

| | |
|---|---:|
| Subtotal | $3,779.31 |
| Contingency (10%) | $377.93 |
| **Total** | **$4,157.24** |

## Pricebook matching
- 15 of the 17 lines matched your pricebook. Lines 2 and 17 fell back to **Estimate** because I found no vanity or toilet demo item or misc-supplies item.
- Your pricebook has no house or preferred marker. It also has no labor rate, waste or markup, so I added none.
- Each item has many rows that differ only by brand and grade. I used the **standard** grade and picked a row near the middle of the standard-grade prices I looked at. I did not total every row for an item, so these are representative picks, not exact averages.
- Standard-grade ranges I saw:

| Item | Range |
|---|---|
| Vanity | about $740–$846 |
| Toilet | about $277–$313 |
| Faucet | about $184–$209 |
| Fan | about $179–$204 |
| LVP plank | about $4.19–$4.67 per sq ft |

## Assumptions
- The floor is 40 sq ft (5x8), and the LVP order includes 10% waste.
- Paint covers about 240 sq ft: walls of about 200 sq ft after the tub and door, plus the 40 sq ft ceiling. That is one coat of labor and two gallons of paint, with no separate primer.
- The vanity is a straight swap, with plumbing rough-in in the same location.
- The fan swap uses the existing duct and wiring.
- The LVP is a floating or click type that doesn't need a separate underlayment pad.
- A single haul-off load covers the debris, so no dumpster is included.

## Not included
- Tub work, tub surround repairs, and tile or wall repair.
- Subfloor repair or leveling.
- New ducting, electrical changes, or relocated plumbing.
- Mirror, accessories, and a new door or baseboard.
- Permits, and any sales tax or markup.

## Check before sending
- **Brand and grade:** the vanity, toilet and fan prices move with the brand and grade you actually order. Swap in your real SKUs.
- **Paint quantity:** the 240 sq ft is a guess. Confirm it, and add primer if the walls need it.
- **Demo line:** the $175 for vanity and toilet demo is my guess, because your pricebook has no matching item.
- **Underlayment:** if the LVP needs a pad, add about 44 sq ft at $0.77, or about $34.
- **Contingency:** I used 10%. Raise it if you suspect rot or subfloor damage under the old tile.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

