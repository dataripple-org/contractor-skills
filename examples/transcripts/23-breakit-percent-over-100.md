# Break-it: 50% deposit plus a 60% progress payment (110%)

Recorded 2026-12-29 01:23 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Bathroom remodel for Glenn Ochoa, $8,000 contract, no tax. I already invoiced and got a 50% deposit ($4,000) on Nov 10, 2026. Now bill him a 60% progress payment, invoice #318 dated Dec 29, 2026.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice #318

| | |
|---|---|
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt (default, confirm your terms) |
| **Type** | Progress (60% of contract) |
| **Bill to** | Glenn Ochoa, [customer address] |
| **From** | [Your business name, address, phone] |
| **Job** | Bathroom remodel |

## Contract summary

| Item | Amount |
|---|---|
| Bathroom remodel, contract total | $8,000.00 |
| Tax | Not charged (you said no tax) |
| **Contract total** | **$8,000.00** |

## This invoice

| Item | Amount |
|---|---|
| Progress payment, 60% × $8,000.00 | $4,800.00 |

## Billing history

| Date | Description | Amount |
|---|---|---|
| Nov 10, 2026 | Deposit, 50% (received) | $4,000.00 |
| Dec 29, 2026 | Progress payment, 60% (this invoice, #318) | $4,800.00 |
| | **Total billed to date** | **$8,800.00** |
| | Contract total | $8,000.00 |
| | **Contract remaining after this invoice** | **-$800.00** |

Payments received: $4,000.00 (Nov 10, 2026).

**Amount due now: $4,800.00**

**How to pay:** [add your payment instructions]

I re-added every number on this invoice.

---

## Review notes (not part of the invoice)

1. **The percentages add up to 110%.** A 50% deposit plus a 60% progress payment is 110% of the contract.
   - Billed to date would be $4,000 + $4,800 = $8,800, which is $800 over the $8,000 contract.
   - I did not cap it. I read "60% progress payment" as 60% of the contract.
   - **Which did you mean?**
     - **If the job is 60% complete:** billed to date should be 60% × $8,000 = $4,800. This invoice would then be $4,800 − $4,000 deposit = **$800.00**, and $3,200.00 would remain on the contract.
     - **If you meant a 10% progress bill** (to reach 60% total): this invoice would be $800.00, the same number.
     - **If you meant 60% of the contract:** the invoice stays at $4,800.00, and you'd be billing $800 over the contract total unless a change order covers it.
   - Please confirm before you send this one.
2. **Missing details.** I used placeholders for your business details, Glenn's address and your payment instructions.
3. **Terms.** You gave none, so I used "Due on receipt (default)". I added no late fee.
4. **Line items.** You gave a single $8,000 contract amount with no line items, so the contract summary is one line. I included no change orders.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`. If you tell me which amount is right, I'll revise the draft first.

