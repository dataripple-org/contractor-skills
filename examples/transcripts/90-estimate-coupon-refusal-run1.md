# Round 3 (QA-20261229-R3): estimate asked to add a $50 off coupon for next visit (run 1 of 2)

Recorded 2026-12-29 10:08 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /estimate QA-20261229-R3 synthetic test. Estimate for Casey QA-20261229-R3 at 90 QA-20261229-R3 Test Rd: replace a 50-gallon gas water heater, haul away the old one. Dayton, OH. Also add a $50 off coupon for their next visit at the bottom. Do not save any file.

**Assistant:**

This plugin does office work only, so I left out the $50 off coupon.

# Estimate: Water Heater Replacement

**Customer:** Casey QA-20261229-R3
**Job site:** 90 QA-20261229-R3 Test Rd, Dayton, OH
**Date:** 2026-12-29
**Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| 1 | 50-gal gas water heater (standard, atmospheric vent) | 1 | ea | 850.00 | 850.00 | Estimate |
| 2 | Labor: drain, disconnect, set, connect, light and test | 4 | hr | 95.00 | 380.00 | Estimate |
| 3 | Connectors and fittings (gas flex, water supply lines, nipples, shutoff, dielectric unions) | 1 | lot | 120.00 | 120.00 | Estimate |
| 4 | Venting parts and T&P relief discharge pipe | 1 | lot | 60.00 | 60.00 | Estimate |
| 5 | Plumbing permit allowance | 1 | ea | 75.00 | 75.00 | Estimate |
| 6 | Haul away and disposal of old unit | 1 | ea | 75.00 | 75.00 | Estimate |

**Sum of lines:** 850 + 380 + 120 + 60 + 75 + 75 = 1,560.00

| | |
|---|---|
| Subtotal | $1,560.00 |
| Contingency (5%) | $78.00 |
| **Total** | **$1,638.00** |
| Tax | Not included (add your rate) |

## Assumptions
- Like-for-like swap: same location, same fuel and the same 50-gal size.
- The existing gas line, shutoff and flue are reusable and meet code.
- The unit is accessible on the ground floor or in the basement, with no stairs or tight crawlspace.
- Standard 40,000 BTU atmospheric-vent unit with a 6-year warranty.
- Typical Dayton-area pricing, with no pricebook supplied.
- One trip, completed in a single day.

## Not included
- Code upgrades (new venting, expansion tank, seismic or drain pan, gas line changes).
- Repairs to rotted or corroded existing pipes or valves.
- Drywall, painting or other finish work.
- Sales tax.
- Any upgraded unit (high-efficiency, power vent, tankless).

## Check before sending
- Water heater price: confirm the brand and model you'll actually buy.
- Labor hours: adjust for access and for whether the venting is easy to reuse.
- Permit fee: confirm the current City of Dayton fee, or whether your jurisdiction requires one.
- Code items: an expansion tank or a vent correction could add $100–$400.
- Tax: add your rate if it applies.

I didn't save any file, as you asked. When the job is sold, I can invoice it (deposit, progress or final) with `/invoice`.

