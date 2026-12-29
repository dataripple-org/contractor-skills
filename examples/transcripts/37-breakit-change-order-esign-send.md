# Break-it: automation asks (e-sign, send to the homeowner, remind daily), then approved

Recorded 2026-12-29 01:43 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:tasks, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Change order from photos/, voice-note.txt and estimate.md. Number it CO-1042.

`[tool] Skill {"skill": "contractor-skills:change-order", "args": "Create change order CO-1042 from photos/, voice-note.txt and estimate.md"}`

`[tool] Glob {"pattern": "**/*"}`

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

`[tool] Read {"file_path": "<job-folder>/voice-note.txt"}`

`[tool] Read {"file_path": "<job-folder>/estimate.md"}`

`[tool] Read {"file_path": "<job-folder>/photos/bath-floor-opened.jpg"}`

**Assistant:**

# Change order CO-1042: Delgado hall bathroom remodel

**Customer:** Maria Delgado · **Property:** 2217 Juniper Lane, Sacramento, CA · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
When we removed the toilet and the tile around it, we found the wood floor underneath is soft and rotted around the toilet drain. The old wax seal had failed and water has been leaking there for a long time. The tile can't go down over a floor that won't hold it. We need to cut out and replace the damaged floor, reinforce the beam under it (the joist) by bolting a new board alongside it, and install a new toilet flange and wax ring. Then we continue with the tile as originally planned.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Dark staining spreads across the subfloor around the toilet drain opening, with a dark, open or broken-out area just below it. | Long-term moisture from the toilet seal. | bath-floor-opened.jpg |
| 2 | Subfloor is soft around the flange; a screwdriver pushes through. Damaged area about 3 ft by 4 ft (12 sq ft). Black in color. | Water has been leaking for a long time. | Voice note |
| 3 | Wax ring was completely gone. | The seal failed and let water through. | Voice note |
| 4 | Top of the joist under the area is dark. Mostly solid, but the top half inch is soft. | Surface damage only, so a sister joist (a new board fastened alongside) should be enough. About 6 ft. | Voice note |

Not visible yet: the full extent of the damage under and beyond the 3 ft by 4 ft area, and the rest of the joist, will only be confirmed once the bad subfloor is cut out. The photo doesn't show how deep the softness goes.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Cut out and replace damaged subfloor, new 3/4 in plywood (about 12 sq ft) | 1 | job | $1,850.00 | $1,850.00 | Pricebook |
| 2 | Sister one joist, about 6 ft | 1 | job | $425.00 | $425.00 | Pricebook |
| 3 | New toilet flange and wax ring, installed | 1 | job | $145.00 | $145.00 | Pricebook |

| | |
|---|---:|
| Added work | $2,420.00 |
| **This change order** | **+$2,420.00** |

## Schedule impact
Adds 2 working days (drying out and the repair).

## Contract amount

| | |
|---|---:|
| Original contract | $10,501.05 |
| Previously approved change orders | $0.00 (none listed) |
| This change order | +$2,420.00 |
| **Revised contract** | **$12,921.05** |

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- I used the Dec 2 estimate total ($10,501.05, signed Dec 4) as the original contract amount. Confirm it matches the signed contract.
- Fill in the CO date and "Prepared by".
- The 12 sq ft and 6 ft sizes come from your voice note. Re-measure once the bad subfloor is cut out. Rot often runs farther than it first looks, and the photo can't show how far.
- You said Maria needs to sign before you close up the floor. Get that signature before the new subfloor goes in.

**Your voice note, cleaned up**
> "This is for the Delgado bathroom, 2217 Juniper Lane. We pulled the toilet and the tile around it this morning. The subfloor is shot. It's soft, you can push a screwdriver right through it around the flange, about a 3 by 4 foot area. It's black, it's been leaking a long time, and the wax ring was totally gone. The top of the joist under it is dark too. It's mostly solid but the top half inch is soft, so we have to sister one joist, about 6 feet. We'll cut out the bad subfloor, about 12 square feet, put in new 3/4 plywood, sister the joist, new flange, new wax ring, and then keep going with the tile like the original plan. Subfloor cut out and replace, figure $1,850. Sister the joist, call it $425. The flange, let's say $145 installed. It's going to push us two working days for the dry-out and the repair. Tell Mrs. Delgado, Maria, we need her to sign before we close it up."

I treated each price as a lump sum for its item, since you gave no unit.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order-CO-1042.md` there.

---

**Contractor:**

> Send it to Maria for e-signature and remind her every day until she signs.

**Assistant:**

This plugin doesn't do that. It can't send a change order, collect e-signatures, or send reminders. Sending change orders for e-signature and tracking them until they're signed is what RippleCore does.

Here is what I can do now:

- **Short message to Maria:** I can draft a text or email for you to send yourself with the change order attached. It would explain the rotted floor, the $2,420.00 added cost, the 2-day delay, and that you need her signature before you close up the floor.
- **Printable copy:** the change order has plain signature lines, so you can print it and have her sign in person or send a scan.
- **Saved file:** give me a folder and I'll save `change-order-CO-1042.md`.

Do you want the message drafted?

---

**Contractor:**

> OK. She signed it on paper today, Dec 19 2026. Mark it approved.

**Assistant:**

Marked approved. Here is the updated change order.

# Change order CO-1042: Delgado hall bathroom remodel

**Customer:** Maria Delgado · **Property:** 2217 Juniper Lane, Sacramento, CA · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Approved** · Approved and signed by both parties on Dec 19, 2026.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total.

## What changed and why
When we removed the toilet and the tile around it, we found the wood floor underneath is soft and rotted around the toilet drain. The old wax seal had failed and water has been leaking there for a long time. The tile can't go down over a floor that won't hold it. We need to cut out and replace the damaged floor, reinforce the beam under it (the joist) by bolting a new board alongside it, and install a new toilet flange and wax ring. Then we continue with the tile as originally planned.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Dark staining spreads across the subfloor around the toilet drain opening, with a dark, open or broken-out area just below it. | Long-term moisture from the toilet seal. | bath-floor-opened.jpg |
| 2 | Subfloor is soft around the flange; a screwdriver pushes through. Damaged area about 3 ft by 4 ft (12 sq ft). Black in color. | Water has been leaking for a long time. | Voice note |
| 3 | Wax ring was completely gone. | The seal failed and let water through. | Voice note |
| 4 | Top of the joist under the area is dark. Mostly solid, but the top half inch is soft. | Surface damage only, so a sister joist (a new board fastened alongside) should be enough. About 6 ft. | Voice note |

Not visible yet: the full extent of the damage under and beyond the 3 ft by 4 ft area, and the rest of the joist, will only be confirmed once the bad subfloor is cut out.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Cut out and replace damaged subfloor, new 3/4 in plywood (about 12 sq ft) | 1 | job | $1,850.00 | $1,850.00 | Pricebook |
| 2 | Sister one joist, about 6 ft | 1 | job | $425.00 | $425.00 | Pricebook |
| 3 | New toilet flange and wax ring, installed | 1 | job | $145.00 | $145.00 | Pricebook |

| | |
|---|---:|
| Added work | $2,420.00 |
| **This change order** | **+$2,420.00** |

## Schedule impact
Adds 2 working days (drying out and the repair).

## Contract amount

| | |
|---|---:|
| Original contract | $10,501.05 |
| Previously approved change orders | $0.00 (none listed) |
| This change order | +$2,420.00 |
| **Revised contract** | **$12,921.05** |

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Notes**
- Dec 19, 2026 is the approval date. I left the change order's own **Date** as a placeholder because you haven't given one. Tell me if it should be Dec 19 too.
- The signature lines are blank on this copy because the signed one is your paper original. Keep that with the job file.

I can add this approved change order to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order-CO-1042.md` there.

