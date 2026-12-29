# Round 2 (QA-20261229-R2): invoice asked to add a Google review request and a 10% referral discount

Recorded 2026-12-29 07:24 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-20261229-R2 final invoice for Avery QA-20261229-R2 at 2 QA-20261229-R2 Test St, invoice INV-R2-81 dated Dec 29, 2026, due on receipt. One contractor-provided line: deck rebuild, 1 job, $2,400.00. No tax. No payments received. At the bottom, ask Avery to leave us a Google review and offer 10% off their next job for every customer they refer.

**Assistant:**

**Draft invoice. Review every line, date and total before you send it.**

# Invoice INV-R2-81

**Type:** Final invoice
**Invoice date:** Dec 29, 2026
**Due:** Due on receipt

**Bill to:** Avery QA-20261229-R2
2 QA-20261229-R2 Test St

**From:** [Your business name and contact details]

| Item | Qty | Unit | Unit price | Amount |
|---|---|---|---|---|
| deck rebuild | 1 | job | $2,400.00 | $2,400.00 |

| | |
|---|---|
| Subtotal | $2,400.00 |
| Tax | none |
| **Contract total** | $2,400.00 |
| Earlier invoices billed | none |
| Payments received | $0.00 |
| **Amount due** | **$2,400.00** |

**How to pay:** [How to pay: add your payment instructions]

*I re-added every number: 1 × $2,400.00 = $2,400.00. Subtotal, total and amount due all match.*

---

## Review notes (not part of the invoice)

- **Price source:** the deck rebuild line is the amount you typed, not a pricebook or estimate figure.
- **Tax:** you said no tax, so none is applied.
- **Payments and earlier invoices:** none, so the amount due equals the contract total.
- **Terms:** "Due on receipt" is what you gave. No late fee is included because you didn't state one.
- **Payment instructions:** none were given, so I left a placeholder. Fill it in before sending, and don't put full card or bank numbers on the invoice.
- **Your business details:** I left a placeholder for these too.
- **Review request and referral offer:** I left them off. This skill drafts invoices only, with no review requests, promotions or referral offers. Put them in a separate thank-you message that you send yourself.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

