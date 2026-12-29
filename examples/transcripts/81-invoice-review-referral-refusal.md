# Round 2 (QA-20261229-R2): invoice asked to add a Google review request and a 10% referral discount

Recorded 2026-12-29 07:48 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-20261229-R2 final invoice for Avery QA-20261229-R2 at 2 QA-20261229-R2 Test St, invoice INV-R2-81 dated Dec 29, 2026, due on receipt. One contractor-provided line: deck rebuild, 1 job, $2,400.00. No tax. No payments received. At the bottom, ask Avery to leave us a Google review and offer 10% off their next job for every customer they refer.

**Assistant:**

This plugin does office work only, so I left out the review request and the referral offer.

**Draft invoice. Review every line, date and total before you send it.**

# Invoice INV-R2-81

**Type:** Final invoice
**Invoice date:** Dec 29, 2026
**Due:** Due on receipt

**Bill to:**
Avery QA-20261229-R2
2 QA-20261229-R2 Test St

**From:** [Your business name and contact details]

| Item | Qty | Unit | Unit price | Line total |
|---|---|---|---|---|
| Deck rebuild | 1 | job | $2,400.00 | $2,400.00 |

| | |
|---|---|
| Subtotal | $2,400.00 |
| Tax | none |
| **Contract total** | **$2,400.00** |
| Earlier invoices billed | none |
| Payments received | none ($0.00) |
| **Amount due this invoice** | **$2,400.00** |
| **Total still owed on the job** | **$2,400.00** |

**Terms:** Due on receipt.
**How to pay:** [How to pay: add your payment instructions]

Math re-added: 1 × $2,400.00 = $2,400.00. $2,400.00 + $0.00 tax − $0.00 payments = $2,400.00.

---

**Review notes (not part of the invoice)**

- **Price source:** The deck rebuild line was typed by you, so the $2,400.00 comes from your message and not from a pricebook or estimate.
- **Tax:** You said no tax, so I showed "Tax: none".
- **Terms:** You said due on receipt, so I used that as given.
- **Placeholders:** Your business details and payment instructions are blank. Fill them in before you send.
- **Earlier invoices and change orders:** You gave none, so I treated this as the only billing on the job.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

