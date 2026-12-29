# QA-FIX1 change order explicitly says no tax

Recorded 2026-12-29 05:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /change-order Create QA-FIX1 CO-9 for Dana QA-FIX1 at 9 QA-FIX1 Test St, original contract $1,000.00, one added flashing repair line 1 job at $285.00. The contractor says no tax applies to this change order. Date Dec 29, 2026; draft. State the tax treatment plainly and keep the total at $285.00. Do not save any file.

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-9: Flashing repair

**Customer:** Dana QA-FIX1 · **Property:** 9 QA-FIX1 Test St · **Date:** Dec 29, 2026 · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
The contractor is adding one flashing repair to the original job. Flashing is the thin metal that keeps water out where parts of a roof or wall meet. This repair is not in the original contract, so it is being added as a separate line for your approval.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | The contractor stated that a flashing repair is needed. | Best read: the flashing needs repair work that is not in the original scope. | Notes |

Not visible yet: no photos or measurements were provided, so the extent of the flashing damage is not confirmed.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Flashing repair | 1 | job | $285.00 | $285.00 | Pricebook |

| | |
|---|---:|
| Added work | $285.00 |
| Credits | -$0.00 |
| Tax treatment | No tax applies to this change order |
| Tax (none; rounded once on this change order's taxable net lines) | $0.00 |
| **This change order, including its stated tax** | **+$285.00** |

## Schedule impact
None given

## Contract amount
Every amount includes the tax stated by its own source document.

| | |
|---|---:|
| Original contract | $1,000.00 |
| Previously approved change orders | +$0.00 |
| **Current contract (approved changes only)** | **$1,000.00** |
| This change order (proposed, not yet approved) | +$285.00 |
| Revised contract if approved (proposed) | $1,285.00 |

This change order is not part of the contract until both parties sign. Any tax shown above applies only to this change order's own taxable lines and is rounded once on this document.

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- **Tax:** the contractor said no tax applies, so the change order says "No tax applies to this change order" and the total stays at $285.00.
- **Original contract:** I used $1,000.00 as given and assumed it already includes any tax stated in the original contract. I also assumed no earlier approved change orders. Please confirm both.
- **Schedule:** no days were given, so it says "None given". Add days if the repair changes the schedule.
- **Details:** add a short description of where the flashing is and what the repair involves. Add photos if you have them.
- **Prepared by:** fill in your name or company.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there. I haven't saved any file.

