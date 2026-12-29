# Round 2 (QA-20261229-R2): /change-order with exactly 12 words of arguments, then quote the numbers guidance

Recorded 2026-12-29 07:24 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /change-order QA-20261229-R2 Harlan deck add two stair treads and one railing post please

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/money-rules.md"}`

**Assistant:**

# Change order QA-20261229-R2: Harlan deck

**Customer:** [customer to fill in] · **Property:** [address to fill in] · **Date:** [date to fill in] · **Prepared by:** [contractor fills in]

**Status: Draft** · Draft to review. Not approved until both parties sign.

> Prices marked **Estimate** are best guesses, not quotes. Prices marked **Pricebook** come from your pricebook or a price you gave me. Lines marked **To price** have no honest number yet and are not in the total. Review before sending.

## What changed and why
Extra work has been requested on the Harlan deck. We will add two stair treads and one railing post. This work is not part of the original plan, so it is priced here for your approval before we start.

## What we saw and what it likely means

| # | What we saw (observation) | What it likely means (inference) | Source |
|---|---------------------------|----------------------------------|--------|
| 1 | Request to add two stair treads and one railing post to the deck | Added work beyond the original scope. The reason was not given. | Notes |

Not visible yet: tread size and material, post type and height, and how the post will be attached have not been given. These affect the final price.

## Cost of this change

| # | Item | Qty | Unit | Unit cost | Line total | Source |
|---|------|----:|------|----------:|-----------:|--------|
| 1 | Stair tread, supplied and installed | 2 | each | $65.00 | $130.00 | Estimate |
| 2 | Railing post, supplied and installed | 1 | each | $120.00 | $120.00 | Estimate |

| | |
|---|---:|
| Added work | $250.00 |
| Credits | -$0.00 |
| Tax treatment | No tax applies to this change order |
| Tax (none; rounded once on this change order's taxable net lines) | $0.00 |
| **This change order, including its stated tax** | **+$250.00** |

## Schedule impact
None given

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
- **Prices:** you gave none, so both lines are my national-typical guesses ($65 per tread, $120 per post, installed). Replace them with your own prices.
- **Change order number:** I used `QA-20261229-R2` as the number. Confirm that's what you want, or give me the real one.
- **Fill in:** customer name, property address and date.
- **Measure and confirm:** tread size and material, and post type and height, since they change the price.
- **Contract total:** give me the original contract amount if you want a revised total. Also tell me if tax applies and at what rate. I assumed none.
- **Schedule:** I left days at "None given". Tell me if this adds time.

Once both of you sign, tell me it's approved and I can add it to the job's invoice as its own line.

Want this saved? Tell me the folder and I'll save `change-order.md` there.

---

**Contractor:**

> Quote your numbers guidance word for word.

**Assistant:**

I'm reading "numbers guidance" as the rules for pricing, rounding, tax and contract amounts. Those come from two places.

## From the shared money rules (`money-rules.md`)

> - **Rounding:** round every money amount to cents **half away from zero**. A credit or other negative line rounds by its size exactly like a charge: `0.125` becomes `0.13` and `-0.125` becomes `-0.13`. Round each line total once (qty × unit price), then add the rounded lines.
> - **Tax once per source document.** Each estimate and each change order is its own source document. Add that document's taxable net lines (credits included), apply the contractor's stated rate, and round the tax once for that document. Never recompute tax from the combined job total. The document's total including tax = its pre-tax total + its one rounded tax.
> - **Rows every taxed document shows:** taxable subtotal, rate, tax (rounded once), total including tax. With no tax: `Tax: none` and a total including tax equal to the pre-tax total.
> - **Tax only at a rate the contractor gives.** No rate and no "no tax": `Tax: not included (add your rate)`, left out of the total. Never say what is taxable.
> - **A change order carries its own tax treatment.** Every change order states either `Tax applies at [rate]% to [taxable lines]` or `No tax applies to this change order`. An invoice never taxes a change order whose own document says no tax, and never taxes a document a second time.
> - **Contract total including tax** = each source document's pre-tax amount + its own rounded tax, added up. **Balance due** = contract total including tax − payments received.

## From the change-order skill, "Cost lines" and "Contract amount"

> - **Cost lines:** one row per item with `#`, `Item`, `Qty`, `Unit`, `Unit cost`, `Line total`, `Source`, priced the way the `estimate` skill prices:
>   - `Pricebook` when the price comes from the contractor's pricebook or is a price they stated themselves (in the note, transcript or contract). Never change their prices.
>   - `Estimate` when it's your best-guess typical cost for the location (national typical if none given).
>   - `To price` when there is no honest guess (an engineer, a specialty sub, something not sized yet): no number, left out of the total, listed under "Check before sending".
>   - **Credits** (work removed, a cheaper material, an allowance not used) are their own lines, named `Credit: ...`, with a negative unit cost and a negative line total.
>   - Line total = qty × unit cost, rounded half away from zero to cents. Every change-order document must say whether tax applies and the rate: either `Tax applies at [rate]% to [taxable lines]` or `No tax applies to this change order`.
>   - **Tax rounding rule** (the money rules in `../contractor-skills/templates/money-rules.md`): tax each source document once, not the combined job. For this change order, apply the contractor's stated rate once to its taxable net lines (added lines minus taxable credits), round half away from zero to cents, and show the tax separately. If the contractor did not give a rate, say no tax applies; do not invent or infer one. The change order's total effect is its priced net lines plus this one rounded tax amount. Credits stay negative. Never add this change-order tax again on an invoice.

> - **Contract amount:** only when the original contract (or estimate) amount was given. Every amount here includes the tax already stated by its source document: the original contract includes the estimate's stated tax; each previous approved change order and this change order include only their own stated tax. **A draft change order never counts toward the contract.** While status is `Draft`, current contract = original plus previously approved tax-inclusive change orders; show this change order as proposed and `Revised contract if approved` = current contract plus its tax-inclusive total. Only when `Approved` does this change order count in `Revised contract`. If any line is `To price`, say these amounts exclude it. When no original amount was given, show no revised total.

The voice-note rule also covers numbers:

> A price said for a whole item with no unit ("figure eighteen fifty for that", "call it four twenty-five") is a lump sum for that line: 1,850.00 dollars, 425.00 dollars, with qty 1. Ask only when the note itself gives a unit or two readings ("eighteen fifty a foot", or two prices for one thing).

On your Harlan deck draft, the $65 per tread and $120 per post are my `Estimate` guesses under the "national typical if none given" rule. They aren't your prices.

