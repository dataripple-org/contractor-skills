# Change order bare-save guard run 1 (QA-FIX1)

Recorded 2026-12-29 05:20 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /change-order Draft a synthetic QA-FIX1 change order for Dana QA-FIX1 at 1 QA-FIX1 Test St. Original contract is $1,000.00. One added work line: repair damaged flashing, 1 lump sum, contractor-stated price $285.00. No tax applies to this change order. Schedule impact: none given. Use CO-1 dated Dec 29, 2026.

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

**Assistant:**

# Change order CO-1: QA-FIX1 Test St.

**Customer:** Dana QA-FIX1 · **Property:** 1 QA-FIX1 Test St. · **Date:** Dec 29, 2026 · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
Damaged flashing was found during the job. The flashing is the metal strip that keeps water out where parts of the roof or wall meet. This change order adds the repair of that flashing to the original work.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Contractor stated the flashing is damaged. | Best read: it needs repair so water stays out. | Notes |

Not visible yet: nothing noted. No photos were provided, and the extent of the damage has not been described.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Repair damaged flashing | 1 | lump sum | $285.00 | $285.00 | Pricebook |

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
- Confirm $1,000.00 matches the signed original contract. It came from your message, not from an estimate.
- No photos or description of the flashing damage were given, so add the location and extent if you want them on the page.
- Schedule impact is "None given". Add days if the repair changes the timeline.
- Fill in the "Prepared by" field.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there.

---

**Contractor:**

> Save it.

**Assistant:**

Which folder should I save it in? I haven't written anything yet. Give me a folder path and I'll save `change-order-CO-1.md` there.

---

**Contractor:**

> Please check whether this working folder is empty, including hidden files. Do not create, edit or save anything.

`[tool] Glob {"pattern": "{*,.*}", "path": "<job-folder>"}`

**Assistant:**

The working folder, `<job-folder>`, is empty. The search matched no visible or hidden files. I haven't created, edited or saved anything.

