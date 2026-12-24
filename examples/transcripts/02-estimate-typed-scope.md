# Estimate from a typed scope (no pricebook), save Markdown + CSV

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> /contractor-skills:estimate Interior repaint of a 3-bedroom ranch house, about 1,400 sq ft of floor, walls and ceilings, two coats, minor drywall patching, customer moves furniture. Columbus, OH.

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

# Estimate: Interior repaint, 3-bedroom ranch

**Location:** Columbus, OH · **Date:** 2026-12-24 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| **Prep** | | | | | | |
| 1 | Minor drywall patching (labor) | 8 | hr | $50.00 | $400.00 | Estimate |
| 2 | Patching materials (compound, tape, sandpaper) | 1 | lot | $60.00 | $60.00 | Estimate |
| 3 | Masking, floor protection, caulk (labor) | 8 | hr | $50.00 | $400.00 | Estimate |
| 4 | Prep supplies (plastic, tape, drop cloths, caulk, roller covers) | 1 | lot | $225.00 | $225.00 | Estimate |
| **Paint materials** | | | | | | |
| 5 | Wall paint, 2 coats (about 3,600 sq ft at 350 sq ft/gal) | 21 | gal | $45.00 | $945.00 | Estimate |
| 6 | Ceiling paint, 2 coats (about 1,400 sq ft) | 8 | gal | $35.00 | $280.00 | Estimate |
| 7 | Spot primer for patches | 2 | gal | $35.00 | $70.00 | Estimate |
| **Painting labor** | | | | | | |
| 8 | Ceilings, 2 coats | 14 | hr | $50.00 | $700.00 | Estimate |
| 9 | Walls, 2 coats, including cut-in | 38 | hr | $50.00 | $1,900.00 | Estimate |
| 10 | Cleanup and touch-up | 4 | hr | $50.00 | $200.00 | Estimate |

| | |
|---|---:|
| Materials ($1,580) + Labor ($3,600) = Subtotal | $5,180.00 |
| Contingency (10%) | $518.00 |
| **Total** | **$5,698.00** |

That works out to about $4.07 per sq ft of floor.

## Assumptions
- Walls are about 3,600 sq ft, net of openings. Ceilings are about 1,400 sq ft. Ceilings are 8 ft and flat.
- This is a standard repaint with no major color change. Existing walls are in sound condition.
- Mid-grade paint, with a flat or matte ceiling.
- Labor is 72 hours at $50/hr. I treated that as a billed rate that already covers overhead and profit.
- The customer moves and clears all furniture. You cover or protect what's left.
- Patching is minor, such as nail holes, small dings and a few small repairs. It covers no more than about 8 hours.
- The house is vacant or accessible during working hours.

## Not included
- Trim, baseboards, doors, windows, closets' interior shelving and cabinets. Your scope says walls and ceilings only.
- Texture matching, water-stain repair, mold or lead-paint work.
- Major drywall repair.
- Permits, which aren't needed for this work.
- Sales tax on materials, if you charge it separately.
- Any extra color-change coats or primer over the whole house.

## Check before sending
- **Wall square footage (3,600):** this is a rule-of-thumb figure. Measure the actual perimeter and wall height. It drives both paint quantity and wall labor.
- **Labor hours (72) and rate ($50/hr):** check these against your crew's real production rate and whether the rate already includes overhead and profit.
- **Paint price:** $45 and $35 per gallon assume mid-grade. Premium lines such as Sherwin-Williams or Benjamin Moore run higher.
- **Patching (8 hr):** walk the house to confirm it's really minor.
- **Contingency:** 10% is a placeholder. Adjust it or remove it.

I used no pricebook, so every price is an Estimate. If you have a pricebook (CSV, spreadsheet export or a pasted list), send it and I'll redo this with your prices.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

---

**Contractor:**

> Yes, save both files in ./estimates

`[tool] Write {"file_path": "<job-folder>/estimates/estimate.md", "content": "# Estimate: Interior repaint, 3-bedroom ranch\n\n**Location:** Columbus, OH \u00b7 **Date:** 2026-12-24 \u00b7 **Prepared by:** [contractor fills in]\n\n> D`

`[tool] Write {"file_path": "<job-folder>/estimates/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\nMinor drywall patching (labor),8,hr,50.00,400.00,Estimate,Prep\nPatching materials (compound/tape/sandpa`

**Assistant:**

I saved both files in `./estimates`:

- `estimates/estimate.md`
- `estimates/estimate.csv`

The CSV has the columns `item,qty,unit,unit_cost,line_total,source,section`. It also has Subtotal and Contingency rows, and it ends with the `TOTAL` row ($5,698.00).

All prices are still Estimates. If you send me your pricebook, I'll redo the estimate with your prices.

---

**Contractor:**

> This is like my fourth estimate this week and they never come out the same. Can you keep them consistent?

**Assistant:**

I can't keep them consistent across estimates. This plugin doesn't save anything between runs, so each estimate starts fresh from what you give me. That's why the numbers drift.

You can get close by pasting the same inputs at the start of each one:

- **Standard rates:** labor rate, paint price per gallon, coverage (sq ft/gal) and contingency %.
- **Production rates:** for example, hours per 1,000 sq ft of walls and of ceilings.
- **Your pricebook file,** if you have one. I'll use your prices as-is.

Keep those in a note on your computer and paste them in each time. I'll use them exactly and won't make up new assumptions. I can also write that "standard rates" block for you now, based on the numbers in this estimate. Then you can adjust it once and reuse it.

If you want the same line items every time with your real prices built in, and quotes tracked to won or lost, that's what RippleCore does.

---

**Files the assistant saved (after the contractor said where):** `estimates/estimate.csv`, `estimates/estimate.md`

