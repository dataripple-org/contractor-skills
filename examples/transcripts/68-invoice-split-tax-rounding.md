# QA-FIX1 invoice rounds tax once per source document

Recorded 2026-12-29 05:29 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Prepare QA-FIX1 final invoice INV-QA-TAX dated Dec 29, 2026, due on receipt. Estimate original lines subtotal $2,685.00; its document tax at 8.25% was rounded once to $221.51. Approved CO-1 pre-tax net lines total $285.00; that CO itself states tax applies at 8.25%, rounded once to $23.51, so CO total is $308.51. No earlier invoice or payments. Reconcile the contract total and tax exactly; do not recompute tax on the combined job. Do not save a file.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice INV-QA-TAX

| | |
|---|---|
| **Type** | Final invoice |
| **Job** | QA-FIX1 |
| **Invoice date** | Dec 29, 2026 |
| **Due** | On receipt (Dec 29, 2026) |
| **From** | [Your business details] |
| **Bill to** | [Customer name and address] |

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| Original estimate lines [paste the itemized lines to list them here] | | | | $2,685.00 |
| CO-1 (approved) net lines [description] | | | | $285.00 |
| **Subtotal (pre-tax)** | | | | **$2,970.00** |

**Tax (each document taxed once at 8.25%)**

| Source | Pre-tax | Tax | Total |
|---|---|---|---|
| Estimate | $2,685.00 | $221.51 | $2,906.51 |
| CO-1 | $285.00 | $23.51 | $308.51 |
| **Contract total** | **$2,970.00** | **$245.02** | **$3,215.02** |

| | |
|---|---|
| Earlier invoices billed | none |
| Payments received | none |
| **Amount due this invoice** | **$3,215.02** |
| **Total still owed on the job** | **$3,215.02** |

**Payment terms:** Due on receipt.
**How to pay:** [How to pay: add your payment instructions]

I re-added every number on this invoice.

---

## Review notes (not part of the invoice)

- **Math check:**
  - Estimate tax: $2,685.00 × 8.25% = $221.5125, rounded once to $221.51.
  - CO-1 tax: $285.00 × 8.25% = $23.5125, rounded once to $23.51.
  - Tax total: $221.51 + $23.51 = $245.02.
  - Contract total: $2,906.51 + $308.51 = $3,215.02.
  - I did not recompute tax on the combined $2,970.00. That would give $245.03, which is 1¢ off.
- **Line items:** You gave subtotals only, so the estimate and CO-1 each show as one summary line. Paste the itemized lines and I'll list them word for word. I can't give price sources (Pricebook or Estimate) without them.
- **Terms:** You said "due on receipt", so the due date is the invoice date, Dec 29, 2026. No late fee was stated, so none is added.
- **Placeholders:** Your business details, the customer, and the payment instructions are blank because you didn't supply them.
- **Earlier invoices and payments:** None, as you stated. This invoice bills the full contract total.
- No file was saved, as requested.

