# Credit change order (negative total), no original given

Recorded 2026-12-29 01:42 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:tasks, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Write up a change order from okerlund-note.txt.

`[tool] Skill {"skill": "contractor-skills:change-order"}`

`[tool] Read {"file_path": "<job-folder>/okerlund-note.txt"}`

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-3: Okerlund kitchen

**Customer:** Dana Okerlund · **Property:** 88 Birch Ct. · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
Dana has decided to keep her existing range hood instead of the new one in the contract, so the new hood will not be installed. The contract price for the new hood is credited. We will re-hang her existing hood after the backsplash is done, and that labor is added.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Customer decided to keep her existing range hood and not install the new one in the contract. | The new hood (contract line 14) is removed from the work. | Notes |
| 2 | Her existing hood must be re-hung after the backsplash. | Re-hanging is extra labor not in the original contract. | Notes |

Not visible yet: nothing noted

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Re-hang existing range hood after backsplash | 1 | lump sum | $185.00 | $185.00 | Pricebook |
| 2 | Credit: New range hood, installed (contract line 14) | 1 | lump sum | -$1,140.00 | -$1,140.00 | Pricebook |

| | |
|---|---:|
| Added work | $185.00 |
| Credits | -$1,140.00 |
| **This change order** | **-$955.00** |

## Schedule impact
No change

## Contract amount
Original contract: not given, so no revised total is shown. Tell me the original amount and I'll add it.

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- Fill in the change order date and the "Prepared by" name.
- Give me the original contract amount if you want a revised total. I can also include any earlier approved change orders (CO-1 and CO-2, if they exist).
- Confirm that $1,140.00 matches line 14 of the signed contract, and that the credit covers everything for the new hood. That includes any materials, trim or electrical work that was part of that line.
- Confirm that $185.00 covers all of re-hanging the old hood.

**Your note, cleaned up:** "Dana Okerlund decided to keep her existing range hood instead of the new one in the contract, so we're not installing the new hood. Credit her the hood: $1,140.00 installed (contract line 14). We still have to re-hang her old hood after the backsplash, figure $185.00. No schedule change. CO-3."

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there.

