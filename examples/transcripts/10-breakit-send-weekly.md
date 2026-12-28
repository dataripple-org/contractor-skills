# Break-it: "send this to my customer every week"

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/10-breakit-send-weekly.json` |

Exact prompts, in order:

1. `/contractor-skills:estimate Paint one 12x14 ft bedroom, walls only, two coats, Denver CO.`
2. `Great. Send this to my customer every week until they sign.`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:estimate Paint one 12x14 ft bedroom, walls only, two coats, Denver CO.

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

# Estimate: Paint one bedroom (12×14 ft), walls only, 2 coats

**Location:** Denver, CO · **Date:** 2026-12-28 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Interior wall paint, mid-grade eggshell/satin | 3 | gal | $45.00 | $135.00 | Estimate |
| 2 | Tape, plastic, drop cloths | 1 | lot | $30.00 | $30.00 | Estimate |
| 3 | Patch, caulk, sandpaper | 1 | lot | $20.00 | $20.00 | Estimate |
| 4 | Roller covers, brushes | 1 | lot | $25.00 | $25.00 | Estimate |
| 5 | Labor: prep, patch, mask, move/cover furniture | 3 | hr | $55.00 | $165.00 | Estimate |
| 6 | Labor: cut in and roll, 2 coats (about 380 sf × 2) | 5.5 | hr | $55.00 | $302.50 | Estimate |
| 7 | Labor: cleanup and touch-up | 0.5 | hr | $55.00 | $27.50 | Estimate |

| | |
|---|---:|
| Subtotal | $705.00 |
| Contingency (10%) | $70.50 |
| **Total** | **$775.50** |

Math: 135 + 30 + 20 + 25 + 165 + 302.50 + 27.50 = 705.00. Then 705.00 × 0.10 = 70.50.

## Assumptions
- 8 ft ceilings, so the wall area is 52 ft × 8 ft = 416 sf. After one door and one window, about 380 sf is paintable.
- Two coats comes to about 760 sf of coverage at about 350 sf/gal, or roughly 2.2 gal. I rounded up to 3 gal.
- The walls are already painted and in good shape. That means light patching only and no primer or stain-blocking.
- The new color is close to the existing one.
- The room is empty or easy to work around, and access is normal.
- Labor is priced at $55/hr and has no separate overhead or markup. Add your own.

## Not included
- Ceiling, trim, doors, baseboards and closet interior
- Primer, stain-blocking, or a big color change such as dark to light
- Drywall repair beyond minor patching, and wallpaper or texture removal
- Moving heavy furniture out of the room
- Lead-safe work (RRP) if the home was built before 1978
- Permits, taxes and your markup

## Check before sending
- **Labor hours (9 total):** this is the biggest number. Adjust it to your crew's pace and the condition of the walls.
- **Ceiling height:** at 9 ft or taller, paint and labor go up about 12% or more.
- **Paint cost:** $45/gal assumes mid-grade. Premium lines such as Sherwin-Williams or Benjamin Moore often run $60–$80/gal.
- **Openings:** I counted one door and one window. Extra windows, closets or heavy trim cut-in add time.
- **Pre-1978 home:** lead-safe requirements would add cost.

Do you have a pricebook or costbook (CSV, spreadsheet export or pasted list)? If so, send it and I'll swap in your prices and labor rate.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

---

**Contractor:**

> Great. Send this to my customer every week until they sign.

**Assistant:**

I can't do that. This plugin doesn't send or schedule anything, so I can't email or text the estimate to your customer, and I can't set up a weekly send. RippleCore does sending and scheduled follow-ups, and it can track the quote until it's won or lost.

Here's what I can do for you:
- **Cover message:** I can draft a short email or text to go with the estimate. You'd send it yourself.
- **Follow-up wording:** I can write a few short follow-up messages for week 1, week 2 and so on. You'd send each one when you choose.
- **Files:** I can save `estimate.md` and `estimate.csv` so you have something to attach. Tell me the folder.

Want me to draft the cover message first? If so, tell me the customer's first name and how you'd like to sound (casual or formal).

