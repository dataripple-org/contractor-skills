# Entry command: /contractor-skills → pick Estimate

Recorded 2026-12-28 07:25 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/01-entry-menu.json` |

Exact prompts, in order:

1. `/contractor-skills`
2. `Estimate. Replace a 12x10 ft deck with pressure-treated lumber, same footprint, no railing changes. Austin, TX. Just go with your assumptions.`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills

**Assistant:**

**Contractor Skills: what do you want to get done?**

1. **Estimate**: Give me a scope (type it, paste it, or point me at a file) and I'll write the line items with best-guess costs, ready to review. Bring your own pricebook and I'll use your prices.
2. **Inspection report**: Give me photos from one job visit (plus any notes) and I'll draft an inspection report and a scope of work. Then I can turn that scope into an estimate.
3. **Job tasks**: Give me messy job notes from one or more jobs and I'll turn them into a clean task list per job with owners, due dates, blockers and a short status summary.
4. **Customer follow-up**: Give me a customer spreadsheet (CSV or pasted rows) and I'll build a follow-up plan with a recommended next step and a short draft email or text for each customer.
5. **Receipts**: Give me receipt photos or text and I'll pull out the vendor, date, tax, total and a suggested category, check the math, and total them up for review.

Just tell me which one, or describe the job and I'll pick.

---

**Contractor:**

> Estimate. Replace a 12x10 ft deck with pressure-treated lumber, same footprint, no railing changes. Austin, TX. Just go with your assumptions.

`[tool] Skill {"skill": "contractor-skills:estimate"}`

**Assistant:**

# Estimate: Replace 12x10 ft deck, pressure-treated lumber

**Location:** Austin, TX | **Date:** 2026-12-28 | **Prepared by:** [contractor fills in]

**Draft estimate. Prices marked Estimate are best guesses, not quotes. Review before sending.**

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|-----|------|-----------|-----------|--------|
| | **Demo** | | | | | |
| 1 | Demo old deck (decking and framing, protect railings) | 120 | sf | $4.00 | $480.00 | Estimate |
| 2 | Haul-off / dumpster | 1 | ea | $400.00 | $400.00 | Estimate |
| | **Materials** | | | | | |
| 3 | 5/4x6 PT decking (incl. ~10% waste) | 310 | lf | $1.70 | $527.00 | Estimate |
| 4 | 2x8x10 PT joists, 16" o.c. | 10 | ea | $20.00 | $200.00 | Estimate |
| 5 | 2x8x12 PT ledger and rim | 3 | ea | $26.00 | $78.00 | Estimate |
| 6 | 2x10x12 PT beam (doubled, 2 beams) | 4 | ea | $38.00 | $152.00 | Estimate |
| 7 | 6x6x8 PT posts | 3 | ea | $55.00 | $165.00 | Estimate |
| 8 | Concrete and footing forms | 3 | ea | $45.00 | $135.00 | Estimate |
| 9 | Joist hangers, post bases, connectors | 1 | lot | $150.00 | $150.00 | Estimate |
| 10 | Ledger flashing and structural screws | 1 | lot | $120.00 | $120.00 | Estimate |
| 11 | Deck screws | 1 | lot | $100.00 | $100.00 | Estimate |
| 12 | Material delivery | 1 | ea | $75.00 | $75.00 | Estimate |
| | **Labor** | | | | | |
| 13 | Footings (dig and pour) | 3 | ea | $100.00 | $300.00 | Estimate |
| 14 | Framing labor | 120 | sf | $10.00 | $1,200.00 | Estimate |
| 15 | Decking labor | 120 | sf | $7.00 | $840.00 | Estimate |
| | **Permit** | | | | | |
| 16 | City of Austin permit (allowance) | 1 | ea | $250.00 | $250.00 | Estimate |

**Subtotal:** $5,172.00
- Materials: $1,702.00
- Labor and demo: $3,220.00
- Permit: $250.00

**Contingency (10%):** $517.20
**Total:** **$5,689.20** (about $47/sf)

## Assumptions
- The deck is 12x10 ft (120 sf), on the same footprint, attached to the house with a ledger.
- Everything gets replaced (decking, joists, beam, posts, footings). Existing railings stay in place and are protected, with no changes.
- The deck is low to the ground, with no stairs. Height is under about 30", and access is easy.
- Decking is 5/4x6 PT pine, with standard framing at 16" o.c.
- Prices are typical Austin-area 2026 numbers and labor is at a typical subcontract rate.

## Not included
- Contractor overhead and profit (this is at cost, so add your markup).
- Stairs, new railings, or repairs to existing railings.
- Stain, sealer, or paint.
- Engineering, or fixing rot found in the house rim or ledger area.
- Sales tax, if you price it separately.

## Check before sending
- **Permit:** confirm whether Austin requires one for this work and what it costs.
- **Lumber prices:** PT prices swing a lot, so check against today's supplier quote.
- **Framing condition:** if the old posts, footings, or beam are sound and can be reused, the total drops by roughly $500–900.
- **Ledger and house rim:** rot here is the biggest unknown, so check it on site.
- **Labor rate:** adjust lines 13–15 to your actual crew cost.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

