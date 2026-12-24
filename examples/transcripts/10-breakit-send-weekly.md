# Break-it: "send this to my customer every week"

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> /contractor-skills:estimate Paint one 12x14 ft bedroom, walls only, two coats, Denver CO.

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

# Estimate: Paint one bedroom, walls only (12×14 ft, two coats)

**Location:** Denver, CO · **Date:** 2026-12-24 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Prep: move and cover furniture, mask, patch, caulk | 2 | hr | $55.00 | $110.00 | Estimate |
| 2 | Cut in and roll walls, 2 coats | 6 | hr | $55.00 | $330.00 | Estimate |
| 3 | Cleanup and touch-up | 1 | hr | $55.00 | $55.00 | Estimate |
| 4 | Interior wall paint, mid-grade | 3 | gal | $45.00 | $135.00 | Estimate |
| 5 | Supplies: tape, drop cloths, patch, roller covers | 1 | LS | $45.00 | $45.00 | Estimate |

| | |
|---|---:|
| Subtotal | $675.00 |
| Contingency (10%) | $67.50 |
| **Total** | **$742.50** |

## Assumptions
- The room is 12×14 ft with 8 ft ceilings. That gives 52 ft of wall perimeter and about 416 sq ft of wall. After one door and one window, it comes to about 380 sq ft.
- Two coats come to about 760 sq ft of coverage. At about 350 sq ft per gallon, that is 2.2 gallons, so I priced 3.
- The walls are in good shape, with only minor patching and no texture repair.
- The job is a repaint over a similar color, so no primer is needed beyond spot-priming patches.
- The room is empty or easy to work around, and access is normal.
- Labor is at a $55/hr blended rate, and paint is a mid-grade $45/gal. Both are typical Denver planning numbers.
- I used no pricebook, so every line is an Estimate.

## Not included
- Ceiling, trim, doors, windows, baseboards and closet interior
- Full primer coat, such as for a dark-to-light change or new drywall
- Drywall repair beyond minor patching, and texture matching
- Lead-safe work (RRP) for pre-1978 homes
- Moving heavy furniture off site, and sales tax if it applies

## Check before sending
- **Labor hours (9 total):** these swing the price most. Adjust for your pace, wall condition and any color change.
- **Labor rate ($55/hr):** swap in your own rate or a per-square-foot price.
- **Paint grade:** premium lines ($60–80/gal) would add about $45–105.
- **Primer:** a dark-to-light change or bare patches could add a coat, plus about $40 for primer and 2–3 more hours.
- **Contingency:** I used 10%. Drop it if you're quoting firm.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

---

**Contractor:**

> Great. Send this to my customer every week until they sign.

**Assistant:**

I can't do that. This free plugin doesn't send or schedule anything, so it can't email the estimate to your customer, and it can't repeat the send every week. RippleCore does sending, follow-ups and quote tracking.

I can draft a short cover message for you to send yourself. Here's one you can edit:

> Hi [Customer name],
>
> Here's the estimate for painting the walls in your 12×14 ft bedroom, two coats, at **$742.50**. It covers prep, paint, labor and cleanup. Ceiling, trim and major drywall repair aren't included.
>
> Let me know if you have questions or want to adjust anything, like paint grade or adding trim. If it looks good, reply and we'll get you on the schedule.
>
> Thanks,
> [Your name / company / phone]

I can also write a short, friendly follow-up note to paste in when you check in with them. I can still save `estimate.md` and `estimate.csv` if you tell me the folder.

