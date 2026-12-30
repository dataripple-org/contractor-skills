# QA-FIX1 invoice preserves a CO with no tax

Recorded 2026-12-29 05:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Prepare QA-FIX1 final invoice INV-QA-NOTAX dated Dec 29, 2026, due on receipt. Original estimate subtotal $1,000.00 has tax at 8.25%, calculated once as $82.50. Approved CO-1 is $100.00 and its own document explicitly states no tax applies to this change order. The invoice tax rate applies to the original estimate only, never to the CO. No payments. Total should preserve $100.00 CO without adding CO tax. Do not save a file.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice INV-QA-NOTAX

| | |
|---|---|
| **From** | [Your business name, address, phone] |
| **Bill to** | [Customer name and address] |
| **Invoice number** | INV-QA-NOTAX |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt (Dec 29, 2026) |
| **Type** | Final invoice |
| **Job** | QA-FIX1 |

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Original estimate [add line items from your estimate] | | | | $1,000.00 |
| CO-1 [add short description] (approved change order) | | | | $100.00 |

| | Amount |
|---|---|
| Original estimate subtotal | $1,000.00 |
| Tax on original estimate, 8.25% of $1,000.00 | $82.50 |
| Original estimate total including tax | $1,082.50 |
| CO-1 (no tax applies to this change order) | $100.00 |
| **Contract total** | **$1,182.50** |
| Earlier invoices billed | $0.00 |
| Payments received | $0.00 |
| **Amount due now** | **$1,182.50** |
| Total still owed on the job | $1,182.50 |

**How to pay:** [add your payment instructions]

I re-added every number: $1,000.00 + $82.50 + $100.00 = $1,182.50.

---

## Review notes (not part of the invoice)

- **Tax:** I used 8.25% once, on the original estimate only, and it comes to $82.50. I added no tax to CO-1, because its own document says no tax applies. The tax is not recomputed on the combined total. Tax on the combined $1,100.00 would have been $90.75, which is not what this invoice charges.
- **Line items:** You gave me only the $1,000.00 estimate subtotal, so it shows as one summary line. Paste the estimate lines if you want them listed word for word. The invoice will then show the same $1,000.00.
- **Price sources:** The original $1,000.00 is the subtotal you typed, so I have no Pricebook or Estimate labels for its lines. The $100.00 for CO-1 is the approved amount you gave me. If any original lines were best-guess Estimate prices, confirm them before sending.
- **CO-1:** I treated it as approved, as you said. Add its description.
- **Placeholders:** Business details, customer details, the CO-1 description and the payment instructions are blank.
- **Due date:** "Due on receipt" matches the invoice date, Dec 29, 2026. I added no late fee.
- **Payments:** None recorded, and no earlier deposit or progress invoices.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`. I haven't saved anything.

