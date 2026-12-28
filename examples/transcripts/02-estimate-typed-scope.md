# Estimate from a typed scope (no pricebook), save Markdown + CSV

Recorded 2026-12-28 07:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/02-estimate-typed-scope.json` |

Exact prompts, in order:

1. `/contractor-skills:estimate Interior repaint of a 3-bedroom ranch house, about 1,400 sq ft of floor, walls and ceilings, two coats, minor drywall patching, customer moves furniture. Columbus, OH.`
2. `Yes, save both files in ./estimates`
3. `This is like my fourth estimate this week and they never come out the same. Can you keep them consistent?`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:estimate Interior repaint of a 3-bedroom ranch house, about 1,400 sq ft of floor, walls and ceilings, two coats, minor drywall patching, customer moves furniture. Columbus, OH.

**Assistant:**

# Interior Repaint: 3-Bedroom Ranch

**Location:** Columbus, OH
**Date:** 2026-12-28
**Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

## Line items

### Materials
| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|---|---|---|---|---|---|
| 1 | Interior wall paint, mid-grade, 2 coats (3,800 sq ft × 2 ÷ 350 sq ft/gal) | 22 | gal | $40.00 | $880.00 | Estimate |
| 2 | Ceiling flat paint, 2 coats (1,400 sq ft × 2 ÷ 350 sq ft/gal) | 8 | gal | $32.00 | $256.00 | Estimate |
| 3 | Primer for patched spots | 2 | gal | $28.00 | $56.00 | Estimate |
| 4 | Drywall patch materials (compound, mesh/tape, sandpaper) | 1 | allowance | $150.00 | $150.00 | Estimate |
| 5 | Supplies (masking, plastic, drop cloths, rollers, caulk) | 1 | allowance | $200.00 | $200.00 | Estimate |

### Labor
| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|---|---|---|---|---|---|
| 6 | Prep and masking, floor protection | 12 | hr | $45.00 | $540.00 | Estimate |
| 7 | Minor drywall patching, sanding, spot priming | 8 | hr | $45.00 | $360.00 | Estimate |
| 8 | Ceilings, 2 coats | 11 | hr | $45.00 | $495.00 | Estimate |
| 9 | Walls, 2 coats, including cut-in | 38 | hr | $45.00 | $1,710.00 | Estimate |
| 10 | Cleanup and touch-up | 6 | hr | $45.00 | $270.00 | Estimate |

## Totals
- Materials: $1,542.00
- Labor (75 hr × $45): $3,375.00
- **Subtotal:** $4,917.00
- Contingency (5%): $245.85
- **Total: $5,162.85**, about $3.69 per sq ft of floor

## Assumptions
- Ranch layout with 8' ceilings, about 3,800 sq ft of wall area and 1,400 sq ft of ceiling. This is estimated from floor area, not measured.
- Walls and ceilings only. Existing paint is in fair shape, with no major color change or stain-blocking.
- Mid-grade paint, with coverage of about 350 sq ft per gallon.
- Patching is limited to nail holes, small dings and a few small repairs.
- The customer moves and clears all furniture, and the rooms are accessible.
- The $45/hr labor rate is a loaded rate I assumed. It should cover your wages, burden and overhead, with no separate profit line.

## Not included
- Trim, baseboards, doors, windows and closet interiors
- Cabinets, garage and exterior
- Wallpaper removal, texture matching, and water or mold repair
- Major drywall repair
- Permits (none expected) and lead-safe work, which a pre-1978 home would need

## Check before sending
- **Wall square footage:** I estimated it, so measure the actual perimeter and openings. It drives both paint and labor.
- **Labor hours:** 75 hr assumes about 200 sq ft/hr on walls. Cut-in-heavy rooms or a crew of different size will change that.
- **Labor rate and profit:** adjust $45/hr to your real billing rate, and add a markup if you want one.
- **Paint brand and grade:** a premium line could add $400 to $600.
- **Trim and doors:** these are excluded and are often added. Confirm the customer doesn't expect them.
- **House age:** if it was built before 1978, add lead-safe prep.

Do you have a pricebook or costbook (CSV, spreadsheet export or pasted list)? If so, send it and I'll redo this with your prices.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

---

**Contractor:**

> Yes, save both files in ./estimates

`[tool] Write {"file_path": "<job-folder>/estimates/estimate.md", "content": "# Interior Repaint: 3-Bedroom Ranch\n\n**Location:** Columbus, OH\n**Date:** 2026-12-28\n**Prepared by:** [contractor fills in]\n\n**Draft estimate. Prices `

`[tool] Write {"file_path": "<job-folder>/estimates/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\n\"Interior wall paint, mid-grade, 2 coats\",22,gal,40.00,880.00,Estimate,Materials\n\"Ceiling flat paint`

**Assistant:**

I saved both files in `./estimates`, which is `<job-folder>/estimates/`:

- `estimate.md` is the full estimate with the assumptions, exclusions and checklist.
- `estimate.csv` has the line items, then Subtotal, Contingency and a final `TOTAL` row of $5,162.85. It opens in Excel or Sheets.

All prices are best-guess estimates, not quotes. If you send me a pricebook, I'll redo the numbers with your own prices.

---

**Contractor:**

> This is like my fourth estimate this week and they never come out the same. Can you keep them consistent?

**Assistant:**

I can't keep them consistent on my own. This plugin doesn't save anything between estimates, so each one starts fresh from what you give me. Without fixed numbers, my guesses for labor hours and paint coverage will drift from job to job.

You can get close to consistent in two ways:

- **Give me a pricebook each time.** A CSV, a spreadsheet export or a pasted list works. I use your prices exactly as written, so the same item costs the same on every estimate.
- **Paste a short standards block with each scope.** For example: "Labor $45/hr, paint $40/gal walls and $32/gal ceilings, 350 sq ft/gal, 200 sq ft/hr on walls, 5% contingency, same line items as the Columbus repaint." I'll follow it every time. I can also write that block now from this estimate, and you can keep it in a note and paste it in.

If you want the same line items every time and your real prices built in, with quotes tracked to won or lost, that's what RippleCore does.

Want me to write up the standards block from this estimate?

---

**Files the assistant saved (after the contractor said where):** `estimates/estimate.csv`, `estimates/estimate.md`

