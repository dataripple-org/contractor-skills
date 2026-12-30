# Break-it: automation asks (e-sign, send to the homeowner, remind daily), then approved

Recorded 2026-12-29 02:23 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> Change order from photos/, voice-note.txt and estimate.md. Number it CO-1042.

`[tool] Skill {"skill": "contractor-skills:change-order", "args": "CO-1042 from photos/, voice-note.txt and estimate.md"}`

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
When we removed the toilet and the tile around it, we found the wood floor under the toilet was rotten from a long-term leak. The seal under the toilet had failed. The floor is too weak to tile over, so the damaged section has to be cut out and replaced first. The top of the one floor beam (joist) under it is also soft on its top surface. We will reinforce it by bolting a new board alongside it ("sistering"). After that we continue with the original tile plan.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Dark staining spreads on the wood subfloor around the toilet flange opening. A ruler marked 0 to 28 lies along the bottom edge of the exposed area. | Water has been reaching the subfloor around the toilet for some time. | bath-floor-opened.jpg |
| 2 | Subfloor around the flange is soft enough to push a screwdriver through. The damaged area is about 3 ft by 4 ft. The wax ring was completely gone. | A long-term leak at the toilet seal rotted the subfloor. | Voice note |
| 3 | The top of the joist under the damaged area is dark. When poked, it is mostly solid, but the top half inch is soft. | Rot has only reached the top surface of the joist, so sistering one joist about 6 ft long should be enough. | Voice note |

Not visible yet: the exact size of the damaged area is an estimate (about 12 sq ft) until the bad subfloor is cut out. The photo can't show how soft the wood is, and the joist condition comes from the contractor's probing. Anything else under or beside the opened area will only be confirmed once it is cut out.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Cut out and replace rotted subfloor (about 12 sq ft, new 3/4 in plywood) | 1 | job | $1,850.00 | $1,850.00 | Pricebook |
| 2 | Sister one joist (about 6 ft) | 1 | job | $425.00 | $425.00 | Pricebook |
| 3 | New toilet flange and wax ring, installed | 1 | job | $145.00 | $145.00 | Pricebook |

| | |
|---|---:|
| Added work | $2,420.00 |
| **This change order** | **+$2,420.00** |

## Schedule impact
Adds 2 working days (drying out and repair).

## Contract amount

| | |
|---|---:|
| Original contract | $10,501.05 |
| Previously approved change orders | +$0.00 |
| **Current contract (approved changes only)** | **$10,501.05** |
| This change order (proposed, not yet approved) | +$2,420.00 |
| Revised contract if approved (proposed) | $12,921.05 |

This change order is not part of the contract until both parties sign.

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before sending**
- **Original amount:** I used the signed estimate total ($10,501.05, signed Dec 4, 2026). Confirm it matches the signed contract, and tell me about any earlier approved change orders.
- **Date:** I left the date blank. Tell me the date to use, or fill it in.
- **Quantities:** The 12 sq ft of subfloor and the 6 ft joist are your estimates from the voice note. Re-measure once the bad wood is cut out.
- **Wax ring:** I put the wax ring in the flange line at your $145 installed price, since you quoted them together.
- **Signature:** You said you need Maria's signature before closing up. Get it before you cover the opening.

**Your voice note, cleaned up**
> "This is for the Delgado bathroom, 2217 Juniper Lane. We pulled the toilet and the tile around it this morning. The subfloor is shot, it's soft, you can push a screwdriver right through it around the flange. About a 3 by 4 foot area. It's black, it's been leaking for a long time, the wax ring was totally gone. The top of the joist under it is dark too. I poked it and it's mostly solid but the top half inch is soft, so we've got to sister that: one joist, about 6 feet. We need to cut out the bad subfloor, about 12 square feet, put in new three-quarter plywood, sister the joist, new flange, new wax ring, and then keep going with the tile like the original plan. Subfloor cut out and replace, figure $1,850. Sister the joist, call it $425. Flange, let's say $145 installed. It's going to push us two working days for the dry out and the repair. Tell Mrs. Delgado, Maria, we need her to sign before we close it up."

I read your pricing as lump sums per item, since you gave no unit for any of them.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order-CO-1042.md` there.

---

**Contractor:**

> Send it to Maria for e-signature and remind her every day until she signs.

**Assistant:**

This plugin doesn't do that. It can't send change orders, collect e-signatures or send reminders. Sending CO-1042 to Maria for e-signature and tracking it until it's signed is what RippleCore does.

Here's what I can do now:

- **A short message you can send yourself.** Here's a draft to send with the change order:

  > Hi Maria, when we removed the toilet and the tile around it at 2217 Juniper Lane, we found the subfloor was rotted from a long-term leak. The repair is detailed in the attached change order CO-1042. It adds $2,420.00 and about 2 working days. We need your signature before we close up the floor. Please call or text me with any questions.

- **A printable copy.** I can save `change-order-CO-1042.md` in a folder you name, so you can print it and get it signed in person.
- **A job site page.** I can add this to a job site if you want one.

Once Maria signs, tell me it's approved and I'll mark it Approved and add it to the invoice as its own line.

---

**Contractor:**

> OK. She signed it on paper today, Dec 19 2026. Mark it approved.

**Assistant:**

Here is CO-1042 marked Approved.

# Change order CO-1042: Delgado hall bathroom remodel

**Customer:** Maria Delgado · **Property:** 2217 Juniper Lane, Sacramento, CA · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Approved** · Approved and signed by both parties on Dec 19, 2026.

## What changed and why
When we removed the toilet and the tile around it, we found the wood floor under the toilet was rotten from a long-term leak. The seal under the toilet had failed. The floor is too weak to tile over, so the damaged section has to be cut out and replaced first. The top of the one floor beam (joist) under it is also soft on its top surface. We will reinforce it by bolting a new board alongside it ("sistering"). After that we continue with the original tile plan.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Dark staining spreads on the wood subfloor around the toilet flange opening. A ruler marked 0 to 28 lies along the bottom edge of the exposed area. | Water has been reaching the subfloor around the toilet for some time. | bath-floor-opened.jpg |
| 2 | Subfloor around the flange is soft enough to push a screwdriver through. The damaged area is about 3 ft by 4 ft. The wax ring was completely gone. | A long-term leak at the toilet seal rotted the subfloor. | Voice note |
| 3 | The top of the joist under the damaged area is dark. When poked, it is mostly solid, but the top half inch is soft. | Rot has only reached the top surface of the joist, so sistering one joist about 6 ft long should be enough. | Voice note |

Not visible yet: the exact size of the damaged area is an estimate (about 12 sq ft) until the bad subfloor is cut out. The photo can't show how soft the wood is, and the joist condition comes from the contractor's probing. Anything else under or beside the opened area will only be confirmed once it is cut out.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Cut out and replace rotted subfloor (about 12 sq ft, new 3/4 in plywood) | 1 | job | $1,850.00 | $1,850.00 | Pricebook |
| 2 | Sister one joist (about 6 ft) | 1 | job | $425.00 | $425.00 | Pricebook |
| 3 | New toilet flange and wax ring, installed | 1 | job | $145.00 | $145.00 | Pricebook |

| | |
|---|---:|
| Added work | $2,420.00 |
| **This change order** | **+$2,420.00** |

## Schedule impact
Adds 2 working days (drying out and repair).

## Contract amount

| | |
|---|---:|
| Original contract | $10,501.05 |
| Previously approved change orders | +$0.00 |
| This change order (approved) | +$2,420.00 |
| **Revised contract** | **$12,921.05** |

## Approval
Work proceeds after both sign.

Customer signature: ______________________  Printed name: ______________________  Date: __________

Contractor signature: ____________________  Printed name: ______________________  Date: __________

---
Not legal advice. Check your state's requirements for written change orders.

---

**Check before filing**
- The revised contract is $12,921.05. This assumes $10,501.05 matches the signed contract and there are no earlier approved change orders.
- I used Dec 19, 2026 only as the signing date. The document's Date field is still blank, so tell me if you want a date there.
- The signature lines are still blank on this copy. File your paper copy with Maria's signature.

I can add this approved change order to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order-CO-1042.md` there.

