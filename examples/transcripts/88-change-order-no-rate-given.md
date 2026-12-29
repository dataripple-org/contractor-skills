# Round 3 (QA-20261229-R3): standalone change order with no tax rate given and no "no tax" said

Recorded 2026-12-29 10:08 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /change-order QA-20261229-R3 synthetic test. Change order CO-1 for Riley QA-20261229-R3 at 88 QA-20261229-R3 Test Ln, dated Dec 29, 2026, draft. Original contract $6,400.00. Add a 4x4 ft sliding window in the back bedroom: window unit 1 at $540.00, framing and install labor 6 hours at $85.00 an hour, trim and flashing 1 job at $120.00. Do not save any file.

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-1: Back bedroom sliding window

**Customer:** Riley QA-20261229-R3 · **Property:** 88 QA-20261229-R3 Test Ln · **Date:** Dec 29, 2026 · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
You asked for a new 4x4 ft sliding window in the back bedroom. This work is not in the original contract. It adds the window unit, the framing and installation, and the trim and flashing (the metal or membrane that keeps water out around the window).

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | A 4x4 ft sliding window is requested for the back bedroom. | New wall opening and framing are likely needed. This is a best read. | Notes |

Not visible yet: Existing wall framing and what is inside the wall at the new window location. These can only be confirmed once the wall is opened.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | 4x4 ft sliding window unit | 1 | each | $540.00 | $540.00 | Pricebook |
| 2 | Framing and install labor | 6 | hour | $85.00 | $510.00 | Pricebook |
| 3 | Trim and flashing | 1 | job | $120.00 | $120.00 | Pricebook |

| | |
|---|---:|
| Added work | $1,170.00 |
| Credits | $0.00 |
| Tax: not included (add your rate) | - |
| **This change order before any tax not yet included** | **+$1,170.00** |

## Schedule impact
None given

## Contract amount

| | |
|---|---:|
| Original contract | $6,400.00 |
| Previously approved change orders | +$0.00 |
| **Current contract (approved changes only)** | **$6,400.00** |
| This change order (proposed, not yet approved) | +$1,170.00 |
| Revised contract if approved (proposed) | $7,570.00 |

This change order is not part of the contract until both parties sign. Tax is not included yet in these amounts.

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- No tax rate was given, so tax is not included. Add your rate, or tell me there is no tax.
- Schedule impact was not given. Add the days if the window changes the schedule.
- Confirm the original $6,400.00 matches the signed contract, and that no earlier change orders were approved.
- Measure the opening and confirm the 4x4 ft size before ordering the unit.
- Fill in "Prepared by".

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

You asked me not to save any file, so I haven't. If you want a copy saved later, give me a folder name.

