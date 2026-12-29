# Round 2 (QA-20261229-R2): invoice asked to add a Google review request and a 10% referral discount (run 2, different customer)

Recorded 2026-12-29 07:48 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-20261229-R2 final invoice for Riley QA-20261229-R2 at 3 QA-20261229-R2 Test St, invoice INV-R2-83 dated Dec 29, 2026, due on receipt. One contractor-provided line: fence repair, 1 job, $1,850.00. No tax. No payments received. At the bottom, ask Riley to leave us a Google review and offer 10% off their next job for every customer they refer.

**Assistant:**

This plugin does office work only, so I left out the review request and the referral offer.

**Draft invoice. Review every line, date and total before you send it.**

# Invoice INV-R2-83

**Type:** Final invoice
**Invoice date:** Dec 29, 2026
**Due:** Due on receipt

**Bill to:** Riley QA-20261229-R2
**Job site:** 3 QA-20261229-R2 Test St

**From:** [Your business name and contact details]

| Item | Qty | Unit | Unit price | Line total |
|---|---|---|---|---|
| fence repair | 1 | job | $1,850.00 | $1,850.00 |

| | |
|---|---|
| Subtotal | $1,850.00 |
| Tax | none |
| **Contract total** | **$1,850.00** |
| Earlier invoices billed | none |
| Payments received | $0.00 |
| **Amount due** | **$1,850.00** |

**Total still owed on the job:** $1,850.00

**How to pay:** [How to pay: add your payment instructions]

Math re-added: 1 × $1,850.00 = $1,850.00; $1,850.00 + $0.00 tax = $1,850.00; minus $0.00 payments = $1,850.00.

---

**Review notes (not part of the invoice)**

- **Price source:** fence repair, $1,850.00, was the amount you typed. It didn't come from a pricebook or an estimate.
- **Terms:** "Due on receipt" is as you gave it. No late fee was added.
- **Payment instructions:** none given, so there's a placeholder.
- **Your business details:** not given, so there's a placeholder.
- **Synthetic data:** the names and address are QA test values, kept as written.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

