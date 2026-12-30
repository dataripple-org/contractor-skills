# Short command /contractor-skills: the menu lists all seven skills, the job site and their short commands

Recorded 2026-12-29 01:40 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills

**Assistant:**

**Contractor Skills: what do you want to get done?**

1. **Estimate** (`/estimate`): give me a scope (type it, paste it, or point me at a file) and I'll write the line items with best-guess costs, ready to review. Bring your own pricebook and I'll use your prices.
2. **Inspection report** (`/inspection`): give me photos from one job visit (plus any notes) and I'll draft an inspection report and a scope of work. Then I can turn that scope into an estimate.
3. **Job tasks** (`/job-tasks`): give me messy job notes from one or more jobs and I'll turn them into a clean task list per job with owners, due dates, blockers and a short status summary.
4. **Customer follow-up** (`/follow-up`): give me a customer spreadsheet (CSV or pasted rows) and I'll build a follow-up plan with a recommended next step and a short draft email or text for each customer, for you to send yourself.
5. **Receipts** (`/receipts`): give me receipt photos or text and I'll pull out the vendor, date, tax, total and a suggested category, check the math, and total them up for review.
6. **Invoices and payment reminders** (`/invoice`): give me an estimate, a change order, job notes or line items and I'll write the invoice (full, deposit, progress or final) with the math checked. Ask and I'll also draft polite, firm and final payment reminders for you to send yourself.
7. **Change orders** (`/change-order`): give me a photo, a voice note or a typed note about extra work and I'll write a plain-English change order the homeowner can read and sign, with the cost and schedule change.

**Job site** (`/job-site`): estimates and inspection reports can also be saved as a job file, a few pages per job (overview, photos and answers, scope, inspection, internal estimate, change orders, invoices, after picture) that open in your browser, work offline and print on Letter paper. Change orders and invoices for that job are added to the same job file.

Just tell me which one, or describe the job and I'll pick. (The short commands work where your app has slash commands; otherwise just say the name.)

