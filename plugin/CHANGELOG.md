# Changelog

## 0.3.0 — 2026-12-28

- New: **job files.** The `estimate` and `inspection-report` skills can save each job as a small local website in `./dataripple-jobs` (only after the contractor approves the folder): an overview, what the job was built from (every photo and file, every question and answer), the scope with an explicit "Not in scope" list, the inspection report, an internal estimate labeled "Internal estimate - not a customer quote", and an after illustration labeled "Illustration, not to scale". A sidebar lists every job, newest first; each job opens to its pages.
- The pages are static and self-contained: they work offline straight from disk, load no fonts, images or scripts from the web, have no tracking, and print cleanly on Letter paper. Hosts that can't save files still get the estimate or report inline.
- `estimate`: a line with no honest cost guess gets a clearly marked placeholder, stays out of the total and is listed under unknowns, instead of getting a made-up number.
- Every job site page ends with one plain footer line, "Made with Contractor Skills by DataRipple", linking the info page dataripple.com/contractor-skills. It is the only web link on the pages, shows on screen only (not in print) and never appears inside a change order or invoice.
- The entry menu mentions job files. Templates live in `contractor-skills/templates/` (`job-site.md`, `job-site-style.md`, `job-site-pages.md`, `job-site-illustration.md`).
- New: **`invoice` skill.** Turns an estimate, approved change orders, job notes or typed line items into a full, deposit, progress or final invoice. Carried-over line amounts stay as they were, the math is re-added to the cent, tax is added only at a rate the contractor gives, and invoice numbers, dates and payment instructions come from the contractor or stay clearly labeled placeholders. Card and bank numbers are masked to the last 4.
- New: **payment reminders** (in `invoice`, on request): polite, firm and final notice drafts, each with the invoice number, the amount and the days overdue worked out from the dates given. No lien, collections or legal-threat wording; a late fee only if the contractor's own terms have one. Drafts only: nothing is sent or scheduled.
- New: **`change-order` skill.** Turns a photo, voice note or typed note about extra work into a plain-English change order: what changed and why, what the photos show kept apart from what is inferred, cost lines (added work or credits) marked Estimate or Pricebook, schedule impact, original to revised contract total only when the original is given, approval lines for both parties and "Work proceeds after both sign".
- Job files gain a **Change orders** page and an **Invoices** page (reminder drafts shown under their invoice), linked from every job's sidebar from the start with empty states so links never break. The job overview shows Original contract, Approved change orders, Revised contract, Invoiced, Paid and Balance due, recomputed from the pages. Adding a change order or invoice writes only inside that job's folder. The page footer doesn't print, so printed change orders and invoices stay strictly business.
- New: **short commands.** `/estimate`, `/inspect` (or `/inspection`), `/job-tasks`, `/follow-up`, `/receipts`, `/invoice`, `/change-order` and `/job-site`, plus `/contractor-skills` for the menu. Skills answer to their own name; `/inspect`, `/inspection`, `/follow-up` and `/job-site` are thin Markdown commands in `commands/` that start the matching skill. Each command file sets `name:`, which is what lets Claude Code answer to the bare command (`/follow-up` typed on its own starts the skill and asks for its input); without it only `/contractor-skills:follow-up` worked. Claude Code only; the OpenAI package leaves `commands/` out. The menu lists all seven working skills and the job site with their commands.
- Office work only: the skills write no marketing for the contractor (no review, testimonial or referral asks, promotions, money-off offers, social posts or ads), even when the contractor asks; they say so in one line and offer the office version (a thank-you, final paperwork or a balance check). Nothing is saved until the contractor names a folder in the conversation: a bare "save it" gets "Which folder?" and no file.

## 0.2.0 — 2026-12-28

- Restructured the repository so the installable plugin lives in the `plugin/` subfolder, shipping only Markdown, JSON, plain text, and listing icons. Both marketplaces now point at `./plugin`, and the redundant root manifest is removed.
- Added listing metadata across both Claude and Codex manifests: transformation-led descriptions, DataRipple author details, documentation, support, privacy policy, and terms of service URLs, plus 512×512 and 1024×1024 DataRipple brand icons.
- Added plugin-level `README.md`, `CHANGELOG.md`, `LICENSE` (DataRipple source-available license), and `TRADEMARK.md` inside `plugin/`.
- Expanded plugin metadata and documentation to cover all six skills: `contractor-skills`, `estimate`, `inspection-report`, `job-tasks`, `customer-follow-up`, and `receipts`.
- Added strict directory file auditing, full manifest and icon dimension validation, and OpenAI ZIP packaging scripts.

## 0.1.0 — 2026-12-23

- Initial multi-provider plugin framework with shared `skills/` for Claude Code and OpenAI Codex / ChatGPT.
- Added `contractor-skills` entry menu, `estimate` skill (with pricebook matching and labeled estimate drafts), and `inspection-report` skill (with observation-first reporting and handoff to `estimate`).
