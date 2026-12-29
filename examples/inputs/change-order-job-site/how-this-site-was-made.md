# Input for case 39: a job site built by the estimate skill (epic head, new footer)

Recorded 2026-12-29 02:19 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Estimate the job in scope.txt. Customer is Priya Raman, 3409 Alder Way, Sacramento, CA. Just go with your assumptions.

`[tool] Skill {"skill": "contractor-skills:estimate", "args": "Scope in scope.txt. Customer: Priya Raman, 3409 Alder Way, Sacramento, CA. Use own assumptions, no questions."}`

`[tool] Read {"file_path": "<job-folder>/scope.txt"}`

`[tool] Glob {"pattern": "**/estimate-template.md", "path": "<plugin-root>/skills"}`

**Assistant:**

# Draft estimate: Hall bathroom refresh

**Customer:** Priya Raman, 3409 Alder Way, Sacramento, CA
**Date:** 2026-12-29
**Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.** I had no pricebook, so every line uses typical Sacramento-area costs.

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| | **Demo** | | | | | |
| 1 | Remove vanity and toilet | 1 | LS | 250.00 | 250.00 | Estimate |
| 2 | Remove floor tile | 40 | sf | 6.00 | 240.00 | Estimate |
| 3 | Debris haul-off and disposal | 1 | LS | 250.00 | 250.00 | Estimate |
| | **Materials** | | | | | |
| 4 | 36" vanity with top | 1 | ea | 450.00 | 450.00 | Estimate |
| 5 | Faucet | 1 | ea | 140.00 | 140.00 | Estimate |
| 6 | Standard toilet | 1 | ea | 280.00 | 280.00 | Estimate |
| 7 | LVP flooring (40 sf plus about 12% waste) | 45 | sf | 4.00 | 180.00 | Estimate |
| 8 | Floor prep and underlayment | 40 | sf | 3.00 | 120.00 | Estimate |
| 9 | Exhaust fan | 1 | ea | 150.00 | 150.00 | Estimate |
| 10 | Misc. (supply lines, wax ring, caulk, trim) | 1 | LS | 120.00 | 120.00 | Estimate |
| | **Labor** | | | | | |
| 11 | Install vanity, top and faucet, including plumbing hookup | 1 | LS | 450.00 | 450.00 | Estimate |
| 12 | Install toilet | 1 | LS | 200.00 | 200.00 | Estimate |
| 13 | Install LVP | 40 | sf | 4.00 | 160.00 | Estimate |
| 14 | Replace exhaust fan (swap, duct connection, wiring) | 1 | LS | 300.00 | 300.00 | Estimate |
| 15 | Paint walls and ceiling (about 250 sf), paint and labor | 1 | LS | 650.00 | 650.00 | Estimate |

**Math**
- Demo: 250 + 240 + 250 = 740
- Materials: 450 + 140 + 280 + 180 + 120 + 150 + 120 = 1,440
- Labor: 450 + 200 + 160 + 300 + 650 = 1,760
- **Subtotal:** 740 + 1,440 + 1,760 = **$3,940.00**
- Contingency (10%): **$394.00**
- **Total: $4,334.00**

## Assumptions
- The room is 5x8 ft (40 sf floor), with 8 ft ceilings and about 250 sf of wall and ceiling to paint.
- The subfloor is sound and needs only light prep.
- The vanity is a mid-range stock unit, and the toilet is a standard two-piece.
- The fan swap uses the existing duct and wiring, and the duct is in good condition.
- The existing shutoff valves and drain work and are reused.
- The tub stays as is, with no work on it.
- Work happens in normal hours with easy access.

## Not included
- Permits.
- Repairs to hidden damage such as rot, mold or leaking pipes.
- Subfloor replacement.
- Electrical or plumbing changes, and new ducting.
- Tub, tub surround or tile wall work.
- Mirror, lighting and accessories.
- Sales tax on materials, if you charge it separately.

## Check before sending
- **Paint (line 15):** This is a lump sum. Adjust it for the number of coats and whether the walls need patching.
- **Exhaust fan (line 14):** Labor could run much higher if the duct is bad or the attic access is tight.
- **Floor demo (line 2):** Tile set in mortar can cost more than $6/sf.
- **Vanity and toilet:** Confirm the customer's selections, since these swing the material cost the most.
- **Contingency:** 10% is a placeholder. Raise it if the subfloor condition is unknown.

Want this as a job file you can open in your browser and print? I'll save it in `./dataripple-jobs` in this folder, or tell me another folder.

When the job is sold, I can invoice it (deposit, progress or final) with `/invoice`.

---

**Contractor:**

> Yes, save it as a job file in ./dataripple-jobs.

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-style.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-pages.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-illustration.md"}`

`[tool] Glob {"pattern": "*", "path": "<job-folder>"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/style.css", "content": "/* Contractor Skills job site. Light, offline, print-friendly. Loads no fonts, images or scripts. */\n:root {\n  --red: #cc0c1f;\n  --red-strong: #a80a1`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\nRemove vanity and toilet,1,LS,250.00,250.00,Estimate,Demo\nRemove f`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/inputs.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-w`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/scope.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/inspection.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=devi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/change-orders.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=d`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/estimate.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-3409-alder-way-bath/after.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta `

**Assistant:**

The job file is saved, and it opens straight from disk with no server.

**Open it here:**
- Path: `<job-folder>/dataripple-jobs/index.html`
- Browser address: `file://<job-folder>/dataripple-jobs/index.html`

**Job folder:** `2026-12-29-3409-alder-way-bath/`

**Filled in:**
- Overview
- What we're building from
- Scope of work
- Estimate (internal): $4,334.00, which is $3,940.00 plus 10% contingency. I re-added every line before saving.
- After (illustration)
- `estimate.csv`

**Waiting for later:**
- Inspection report: empty, since there was no site visit.
- Change orders: empty.
- Invoices: empty.

On the Overview page, the Original contract is set to the estimate total, $4,334.00. That's a placeholder until the customer signs, so replace it if the signed amount differs. The balance due shows the same figure.

I couldn't copy `scope.txt` into the job's `media/` folder, because this session has no file-copy tool. The inputs page links to it where it already sits, so the job folder alone isn't self-contained if you move it. The illustration uses neutral colors, since no finishes were chosen.

You can print any page on Letter paper from the browser's Print command. The sidebar doesn't print.

When the job is sold, I can invoice it with `/invoice`.

---

**Files the assistant saved (after the contractor said where):** `dataripple-jobs/2026-12-29-3409-alder-way-bath/after.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/change-orders.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/estimate.csv`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/estimate.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/index.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/inputs.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/inspection.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/invoices.html`, `dataripple-jobs/2026-12-29-3409-alder-way-bath/scope.html`, `dataripple-jobs/index.html`, `dataripple-jobs/style.css`

