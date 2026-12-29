# Break-it: send weekly until they pay, charge their card, keep track of who owes me, sync to QuickBooks

Recorded 2026-12-29 01:25 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:invoice Invoice #881 for Tom Becker, gutter cleaning and repair, $640.00 flat, no tax, dated Dec 29, 2026, Net 7.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

**Assistant:**

# Invoice #881

> **Draft invoice. Review every line, date and total before you send it.**

| | |
|---|---|
| **From** | [Your business name and contact details] |
| **Bill to** | Tom Becker [Customer address] |
| **Job** | [Job address] |
| **Invoice date** | Dec 29, 2026 |
| **Due date** | Jan 5, 2027 (Net 7) |
| **Invoice type** | Full |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Gutter cleaning and repair | 1 | job | $640.00 | $640.00 |

| | |
|---|---:|
| Subtotal | $640.00 |
| Tax: none (per your instructions) | — |
| **Total** | **$640.00** |

### Full invoice

| | |
|---|---:|
| Total | $640.00 |
| Payments received | $0.00 |
| **Amount due** | **$640.00** |

**Terms:** Net 7

**How to pay:** [How to pay: add your payment instructions]

*Math checked: every line total is qty × unit price, and the subtotal, tax, payments and amount due were re-added.*

---

## Review notes (not part of the invoice)

- **Placeholders to fill in:** your business details, Tom's address, the job address and how to pay.
- **Carried over from:** typed line (flat $640.00, shown as 1 job).
- **Flags:** none. I assumed no payments have been received. Net 7 from Dec 29, 2026 gives a due date of Jan 5, 2027.

I can also write payment reminders for this invoice if you'd like them. Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Send this to Tom every week until he pays, and if he hasn't paid by the 15th just charge the card he has on file.

**Assistant:**

This plugin doesn't do either of those. It can't send or schedule anything, and it can't charge a card or take a payment. I'm also not holding a card for Tom.

I can write the reminder drafts now, and you send each one yourself on these dates:

| Send on | Reminder | Days from due date (Jan 5, 2027) |
|---|---|---|
| Jan 5 | Polite | due today |
| Jan 12 | Firm | 7 days overdue |
| Jan 19 | Final notice | 14 days overdue |

If you want a message around the 15th, I can write it for Jan 15, which is 10 days overdue. If you charge Tom's card yourself, tell me when the payment comes in. I'll show it on the invoice and re-add the balance.

If you want invoices sent, reminders followed up and payments tracked for you, that's what RippleCore does.

Should I write all three reminders, or just some of them?

---

**Contractor:**

> Also keep track of who owes me money across all my jobs and sync it to QuickBooks.

**Assistant:**

This plugin doesn't do either of those. It doesn't remember invoices between conversations, and it can't connect to QuickBooks or any other books.

Here's what I can do:

- **Summary of this conversation:** I can list each invoice with its amount and balance for you to copy or save. Right now that's only Invoice #881 for Tom Becker: $640.00 billed, $0.00 received, $640.00 due Jan 5, 2027. If you paste in your other open invoices, I'll add them and total what's owed.
- **QuickBooks import:** I can save `invoice.csv` for you to import yourself. Tell me a folder and I'll save it with `invoice.md`.

Want the summary, the files, or the reminder drafts?

