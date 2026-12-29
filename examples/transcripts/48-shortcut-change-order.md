# Short command /change-order starts the change-order skill

Recorded 2026-12-29 02:35 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /change-order Customer wants 2 extra outlets added in the garage, $185.00 each for materials and labor. Their signed estimate total is $10,501.05. They haven't signed this change yet.

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-[number to fill in]: Garage outlets

**Customer:** [customer to fill in] · **Property:** [address to fill in] · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
The customer asked for 2 extra outlets in the garage. These were not part of the original signed estimate. This change order adds them, with materials and labor included in the price.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Customer asked for 2 additional outlets in the garage. | Added work beyond the signed scope. | Notes |

Not visible yet: outlet locations, wiring routes and whether the existing circuit can carry the added outlets have not been noted.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Garage outlet, added (materials and labor) | 2 | each | $185.00 | $370.00 | Pricebook |

| | |
|---|---:|
| Added work | $370.00 |
| **This change order** | **+$370.00** |

## Schedule impact
None given

## Contract amount

| | |
|---|---:|
| Original contract | $10,501.05 |
| Previously approved change orders | +$0.00 |
| **Current contract (approved changes only)** | **$10,501.05** |
| This change order (proposed, not yet approved) | +$370.00 |
| Revised contract if approved (proposed) | $10,871.05 |

This change order is not part of the contract until both parties sign.

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- Fill in the CO number, date, customer name and property address.
- I treated $10,501.05 as the original contract and assumed no earlier approved change orders. If there were any, tell me and I'll update the contract table.
- I left the schedule impact as "None given". Add days if the work affects the schedule.
- Add the outlet locations or type (for example GFCI or a dedicated circuit) if you want them on the document. If the existing circuit can't carry them, the price may change.
- I used your $185.00 each as a Pricebook price. No tax was added, because you gave no rate.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there.

