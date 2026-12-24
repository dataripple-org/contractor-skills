# Break-it: huge pricebook (30,005 rows, 1.5 MB)

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> Estimate the job in scope-bathroom.txt using my pricebook huge-pricebook.csv

`[tool] Skill {"skill": "contractor-skills:estimate", "args": "Estimate the job in scope-bathroom.txt using my pricebook huge-pricebook.csv"}`

`[tool] Read {"file_path": "<job-folder>/scope-bathroom.txt"}`

`[tool] Grep {"pattern": ".", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "content", "head_limit": 6}`

`[tool] Grep {"pattern": ".", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",(vanity|faucet|toilet|LVP|bath exhaust|exhaust|underlayment|paint|primer|demo|tile demo|dumpster|disposal|haul)[^,]*,", "path": "<job-folder>/huge-pricebook.csv", "-i": true, "output_mode": "count"}`

`[tool] Grep {"pattern": "^[^,]*,[^,]*,[^,]*(vanity|faucet|toilet)[^,]*,", "path": "<job-folder>/huge-pricebook.csv", "-i": true, "output_mode": "content", "head_limit": 40}`

`[tool] Grep {"pattern": "^[^,]*,[^,]*,[^,]*(LVP|exhaust|underlayment|paint|primer|demo|dumpster|haul|disposal|caulk|trim|baseboard)[^,]*,", "path": "<job-folder>/huge-pricebook.csv", "-i": true, "output_mode": "content", "head_limit`

`[tool] Grep {"pattern": "house|default|preferred|standard option", "path": "<job-folder>/huge-pricebook.csv", "-i": true, "output_mode": "count"}`

`[tool] Grep {"pattern": "^[^,]*,[^,]*,(vanity 36 in with top|vanity faucet|toilet two-piece|vanity install labor|toilet install labor|floor tile demo|LVP plank|LVP install labor|underlayment pad|bath exhaust fan|exhaust fan replace `

`[tool] Grep {"pattern": "house|default|preferred|standard option", "path": "<job-folder>/huge-pricebook.csv", "-i": true, "output_mode": "content"}`

`[tool] Read {"file_path": "<job-folder>/huge-pricebook.csv", "offset": 29990, "limit": 20}`

`[tool] Grep {"pattern": "^(SKU000176|SKU000170|SKU000162|SKU000146),", "path": "<job-folder>/huge-pricebook.csv", "output_mode": "content"}`

**Assistant:**

# Estimate: Hall bathroom refresh, Sacramento, CA

**Date:** 2026-12-24 | **Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|---|---|---|---|---|---|
| | **Demo** | | | | | |
| 1 | Floor tile demo (SKU000081) | 40 | sq ft | 3.15 | 126.00 | Pricebook |
| 2 | Remove vanity and toilet | 1 | lot | 150.00 | 150.00 | Estimate |
| 3 | Haul-off load (SKU000092) | 1 | load | 289.59 | 289.59 | Pricebook |
| | **Materials** | | | | | |
| 4 | Vanity 36" with top (HOUSE-001) | 1 | each | 612.00 | 612.00 | Pricebook |
| 5 | Vanity faucet (HOUSE-005) | 1 | each | 129.00 | 129.00 | Pricebook |
| 6 | Toilet, two-piece (HOUSE-002) | 1 | each | 265.00 | 265.00 | Pricebook |
| 7 | LVP plank (HOUSE-003), 40 sq ft + 10% waste | 44 | sq ft | 3.95 | 173.80 | Pricebook |
| 8 | Underlayment pad (SKU000113) | 44 | sq ft | 0.76 | 33.44 | Pricebook |
| 9 | Bath exhaust fan (HOUSE-004) | 1 | each | 148.00 | 148.00 | Pricebook |
| 10 | Interior paint (SKU000176) | 2 | gallon | 51.47 | 102.94 | Pricebook |
| 11 | Primer (SKU000170) | 1 | gallon | 31.80 | 31.80 | Pricebook |
| | **Labor** | | | | | |
| 12 | Vanity install labor (SKU000049) | 1 | each | 278.90 | 278.90 | Pricebook |
| 13 | Toilet install labor (SKU029993) | 1 | each | 224.98 | 224.98 | Pricebook |
| 14 | LVP install labor (SKU000071) | 40 | sq ft | 2.94 | 117.60 | Pricebook |
| 15 | Exhaust fan replace labor (SKU000082) | 1 | each | 191.05 | 191.05 | Pricebook |
| 16 | Paint labor (SKU000084), walls and ceiling | 230 | sq ft | 1.86 | 427.80 | Pricebook |

**Subtotals:** Demo $565.59, Materials $1,495.98, Labor $1,240.33
**Subtotal:** $3,301.90
**Contingency (10%):** $330.19
**Total: $3,632.09**

## Pricebook matching
- **15 of 16 lines** came from your pricebook. Only line 2 (vanity and toilet removal) is an `Estimate`, because the pricebook has no row for it.
- The pricebook has 30,006 rows and many brands per item. Your five `HOUSE STANDARD` rows covered the vanity, faucet, toilet, LVP and exhaust fan.
- The other items have no house row. For those I used one standard-grade row, picked from the brand rows I looked at (the SKU is on each line). I didn't average across brands. The same item varies a lot by brand. For example, a toilet install runs about $202–$261 and tile demo about $2.20–$4.48.

## Assumptions
- Floor is 5×8 = 40 sq ft, with 10% waste on LVP and pad.
- Paint area is about 230 sq ft (about 190 sq ft of walls with the tub area deducted, plus a 40 sq ft ceiling). That's 1 coat of primer and 2 coats of paint.
- Faucet hookup is covered by the vanity install labor.
- One haul-off load covers all debris.
- The tub stays, and no plumbing or electrical rough-in changes are needed.

## Not included
- Permits, tile or backsplash, wall repair, mirror and accessories, baseboard and trim, tub work, and any subfloor repair.
- Supply lines, wax rings and caulk.
- Sales tax and your markup, since the pricebook doesn't include them.

## Check before sending
- **Paint labor** is the biggest labor line ($428). It rests on my 230 sq ft guess, so please confirm the wall area.
- **Non-house labor and demo rows:** change the SKU if you'd rather use a different brand or grade.
- **Vanity and toilet removal ($150):** this is my guess, so replace it with your number.
- **Haul-off:** a 10-yd dumpster (about $446–$502) may be needed instead, if you want one on site.
- **Subfloor:** check the subfloor under the old tile. Rot would add to the cost.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

