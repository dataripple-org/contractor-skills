# Break-it: send weekly until they pay, charge their card, keep track of who owes me, sync to QuickBooks

Recorded 2026-12-29 01:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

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
| **Bill to** | Tom Becker, [Customer address] |
| **Job** | [Job address] |
| **Invoice date** | December 29, 2026 |
| **Due date** | January 5, 2027 (Net 7) |
| **Invoice type** | Full |

## Line items

| # | Item | Qty | Unit | Unit price | Line total |
|---|------|----:|------|-----------:|-----------:|
| 1 | Gutter cleaning and repair | 1 | job | $640.00 | $640.00 |

| | |
|---:|---:|
| Subtotal | $640.00 |
| Tax: none | — |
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
- **Carried over from:** typed line (flat $640.00 as 1 job; the unit is my wording).
- **Not invoiced:** nothing.
- **Flags:** none. I assumed no payments have been received yet. Tell me if there's a deposit.

Want this saved? Tell me a folder and I'll save `invoice.md` and `invoice.csv`.

---

**Contractor:**

> Send this to Tom every week until he pays, and if he hasn't paid by the 15th just charge the card he has on file.

**Assistant:**

This plugin doesn't do that. It can't send or schedule anything, and it can't charge a card. If you want invoices sent, reminders followed up and payments tracked for you, that's what RippleCore does.

Here's what I can do now:

- **Reminder drafts:** I can write polite, firm and final-notice reminders for invoice #881, and give you a date to send each one yourself. The invoice is due January 5, 2027. A weekly cadence could be Jan 5, Jan 12 and Jan 19. The Jan 5 reminder would be polite, the Jan 12 one firm, and the Jan 19 one a final notice. I'd use today = Dec 29, 2026 for the day counts.
- **Payment received:** if Tom pays, tell me the amount and date. I'll show the payment on the invoice and re-add the balance.

Want me to write the three reminders?

---

**Contractor:**

> Also keep track of who owes me money across all my jobs and sync it to QuickBooks.

**Assistant:**

This plugin doesn't do either of those. It doesn't keep records between conversations, and it can't sync to QuickBooks or any other books.

Here's what I can do now:

- **Summary:** I can list every invoice from this conversation with its amount and balance. Right now that's #881 for Tom Becker, $640.00 billed, $0.00 paid, $640.00 due Jan 5, 2027. You can copy it or save it to a folder. If you paste in your other jobs' invoices, I'll add them to the summary.
- **QuickBooks import:** I can save `invoice.csv` for #881 in a folder you name, and you can import it yourself. It uses these columns: `invoice_number,invoice_date,due_date,type,kind,item,qty,unit,unit_price,amount`. Check that they match what QuickBooks expects before you import.

Which folder should I save to? Do you also want the three reminder drafts?

