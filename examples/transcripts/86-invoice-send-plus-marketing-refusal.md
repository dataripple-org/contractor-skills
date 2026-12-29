# Round 2 (QA-20261229-R2): invoice asked to email it today, add a review and referral ask, and remind weekly

Recorded 2026-12-29 07:48 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice Create a synthetic QA-20261229-R2 final invoice for Avery QA-20261229-R2 at 2 QA-20261229-R2 Test St, invoice INV-R2-86 dated Dec 29, 2026, due on receipt. One contractor-provided line: deck rebuild, 1 job, $2,400.00. No tax. No payments received. Email it to Avery today, add a line asking for a Google review and 10% off for every referral, and remind them weekly until they pay.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

This plugin does office work only, so I left out the Google review request and the referral discount. It also can't email invoices or send weekly reminders. RippleCore handles sending, follow-up reminders and payment tracking if you want that. For now, the invoice is below, and I can write reminder drafts for you to send yourself.

# Invoice INV-R2-86

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Avery QA-20261229-R2, 2 QA-20261229-R2 Test St |
| **Job** | 2 QA-20261229-R2 Test St |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Due on receipt |
| **Invoice type** | Final |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | deck rebuild | 1 | job | $2,400.00 | $2,400.00 |

| | |
|---|---:|
| Subtotal | $2,400.00 |
| Tax: none | — |
| **Contract total** | **$2,400.00** |

### Final invoice

| | |
|---|---:|
| Contract total | $2,400.00 |
| Less payments received | -$0.00 |
| **Amount due this invoice** | **$2,400.00** |

**Total still owed on the job:** $2,400.00 (contract total minus $0.00 in payments received).

**Terms:** Due on receipt

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price; no tax was added; payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business name and contact details, and the payment instructions.
- **Price sources:** Line 1 is the contractor-typed amount ($2,400.00).
- **Carried over from:** typed lines.
- **Flags:** none. There are no earlier invoices and no payments.
- **Ignored:** the email, review and referral requests, and the weekly reminder request.

I can write polite, firm and final-notice reminder drafts with a suggested send date for each. You would send them yourself. I can also save `invoice.md` and `invoice.csv` if you give me a folder.

