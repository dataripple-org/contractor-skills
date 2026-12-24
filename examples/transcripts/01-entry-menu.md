# Entry command: /contractor-skills → pick Estimate

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> /contractor-skills

**Assistant:**

**Contractor Skills: what do you want to get done?**

1. **Estimate**: give me a scope (type it, paste it, or point me at a file) and I'll write the line items with best-guess costs, ready to review. Bring your own pricebook and I'll use your prices.
2. **Inspection report**: give me photos from one job visit (plus any notes) and I'll draft an inspection report and a scope of work. Then I can turn that scope into an estimate.

Just tell me which one, or describe the job and I'll pick.

---

**Contractor:**

> Estimate. Replace a 12x10 ft deck with pressure-treated lumber, same footprint, no railing changes. Austin, TX. Just go with your assumptions.

`[tool] Skill {"skill": "contractor-skills:estimate", "args": "Replace a 12x10 ft deck with pressure-treated lumber, same footprint, no railing changes. Austin, TX. Contractor says: just go with your assumptions."}`

`[tool] Read {"file_path": "<plugin-root>/skills/estimate/templates/estimate-template.md"}`

**Assistant:**

# Estimate: Replace 12×10 ft pressure-treated deck

**Location:** Austin, TX · **Date:** 2026-12-24 · **Prepared by:** [contractor fills in]

> Draft estimate. Prices marked **Estimate** are best guesses, not quotes. Review before sending.

## Line items

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| | **Demo** | | | | | |
| 1 | Tear out existing deck (decking and framing) | 120 | sq ft | $4.00 | $480.00 | Estimate |
| 2 | Dumpster / haul-off | 1 | lot | $350.00 | $350.00 | Estimate |
| | **Materials** | | | | | |
| 3 | Concrete footings with post bases | 6 | ea | $85.00 | $510.00 | Estimate |
| 4 | PT 6x6 posts | 6 | ea | $45.00 | $270.00 | Estimate |
| 5 | PT 2x10x12 beam lumber (doubled beam) | 4 | ea | $38.00 | $152.00 | Estimate |
| 6 | PT 2x8x10 joists, 16" on center | 11 | ea | $17.00 | $187.00 | Estimate |
| 7 | PT 2x8x12 rim/band boards | 2 | ea | $22.00 | $44.00 | Estimate |
| 8 | PT 5/4x6 decking (120 sq ft + 12% waste) | 135 | sq ft | $3.25 | $438.75 | Estimate |
| 9 | Hangers, structural screws, fasteners, flashing tape | 1 | lot | $300.00 | $300.00 | Estimate |
| | **Labor and permit** | | | | | |
| 10 | Carpentry labor: framing and decking | 120 | sq ft | $18.00 | $2,160.00 | Estimate |
| 11 | Permit allowance | 1 | lot | $250.00 | $250.00 | Estimate |

| | |
|---|---:|
| Subtotal | $5,141.75 |
| Contingency (10%) | $514.18 |
| **Total** | **$5,655.93** |

Math: $830 (demo) + $1,901.75 (materials) + $2,410 (labor and permit) = $5,141.75. Then $5,141.75 × 1.10 = $5,655.93.

## Assumptions
- The deck is 12×10 ft (120 sq ft), attached to the house with a ledger. It is low to moderate height, about 2–3 ft off the ground, and has no stairs.
- Everything is rebuilt: new footings, posts, beam, joists and decking, all pressure-treated.
- The existing railing stays as is and isn't touched. Re-attaching it is not priced.
- The ledger is in good condition and is reused. Only flashing and fasteners are replaced.
- The site has easy access, with no tight yard or crane work.
- Labor is priced at about $18/sq ft for carpentry, based on typical Austin-area rates.

## Not included
- Railing, stairs or landing work, and any railing repair or replacement
- Ledger or house-wall repair, and rot repair beyond the deck itself
- Stain or sealer
- Engineering, and any HOA or survey fees
- Sales tax, if it isn't already built into your material prices
- Your overhead and profit margin, unless you add them

## Check before sending
- **Footings:** I priced 6 new footings. If the existing ones are sound and reusable, take out about $500–800. If soil or frost-depth issues call for larger piers, the cost goes up.
- **Labor rate:** $18/sq ft is a placeholder. Put in your own crew rate.
- **Lumber prices:** PT lumber moves a lot, so check current prices at your supplier. Decking at $3.25/sq ft assumes standard 5/4x6.
- **Permit:** Austin may require a permit for replacing a deck, depending on height and attachment. Confirm the fee.
- **Overhead and profit:** none is built in. The 10% contingency is only a cushion for surprises, so add your margin on top.

Want this as files? I can save `estimate.md` and `estimate.csv` (opens in Excel/Sheets). Tell me the folder.

