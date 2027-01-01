# Contractor Skills

by DataRipple · installs as `contractor-skills@contractor-skills`

**Local contractor dashboards and paperwork skills for remodelers, general contractors, and home-service owners.**

Bring your job scopes, photos, field notes, budgets, specs, walkthrough notes, meeting transcripts, crew hours, receipts, or customer sheets, and get clean outputs in one sitting. The ten dashboard skills build branded offline HTML pages in your chosen local folder, automatically discover sibling DataRipple skill dashboards in that folder, update a shared same-tab sidebar across every installed file, and let you edit inline with explicit manual Save. It works the same way in Claude Code and in OpenAI Codex / ChatGPT from one shared `skills/` folder.

## Skills

| Skill | What it does |
|---|---|
| `contractor-skills` | **Start here.** Lists every skill in plain words and asks what you want to get done. |
| `schedule` | Turns a rough scope, start date, holidays, or schedule CSV into a working-day Gantt chart and two-week trade lookahead on a linked local HTML dashboard. |
| `owner-update` | Organizes jobsite photos and field notes into an internal daily log and a client-ready Friday Owner Update on a linked local HTML dashboard with PDF export. |
| `project-finances` | Tracks contract value, approved change orders, cost-code budgets, committed subcontracts, actuals, projected margin, and printable change-order sign-off sheets on a linked local HTML dashboard. |
| `selections` | Tracks open RFIs by ball-in-court, material submittals with lead times, and a visual room-by-room finish selections board with allowance math on a linked local HTML dashboard. |
| `punch-list` | Catalogs walkthrough photos and room notes into trade-sorted punch lists and a printable closeout sign-off packet on a linked local HTML dashboard. |
| `meetings` | Turns meeting transcripts or site-walk notes into structured OAC minutes, decisions, owners, due dates, a copy-ready client recap, and next week's agenda queue on a linked local HTML dashboard. |
| `time-billing` | Turns crew hour texts, timesheets, supply receipts, and labor rates into reconciled regular and overtime labor totals, missing-entry flags, and printable T and M invoice drafts on a linked local HTML dashboard. |
| `seo-audit` | Audits your contracting website and nearby local competitors in a side-by-side matrix with a ranked fix list and copy-ready page briefs on a linked local HTML dashboard. |
| `weekly-briefing` | Gathers week-end notes into a three-step local workflow (Gather, Choose, Preview) to curate a clean Monday leadership briefing on a linked local HTML dashboard. |
| `social-reviews` | Turns finished jobsite photos, short job notes, and five-star reviews into a 30-day contractor social calendar, review quote card, and copy-ready SMS review request draft on a linked local HTML dashboard. |
| `estimate` | Turns a typed, pasted or file scope into line items with labeled best-guess costs in Markdown and CSV, or uses your own pricebook rates when you bring one. |
| `inspection-report` | Turns photos and notes from one job visit into an observation-first inspection report and draft scope of work, ready to hand straight to `estimate`. |
| `job-tasks` | Turns messy notes across active jobs into a structured task list with owners, due dates, blockers and per-job status summaries, with optional CSV or calendar files only when asked. |
| `customer-follow-up` | Reviews a customer spreadsheet or pasted list and drafts a recommended next step and short email or text per row, flagging duplicates and missing contact details without sending anything. |
| `receipts` | Reads receipt photos or text to extract vendor, date, total, tax and payment details (masking card numbers to the last 4 digits) with suggested expense categories and a reviewable CSV. |

## Install

### Claude Code

In Claude Code:

```text
/plugin marketplace add dataripple-org/contractor-skills
/plugin install contractor-skills@contractor-skills
```

Or from a terminal:

```bash
claude plugin marketplace add dataripple-org/contractor-skills
claude plugin install contractor-skills@contractor-skills
```

Then type `/contractor-skills` or describe the job in plain language.

### OpenAI Codex / ChatGPT

In a terminal with the Codex CLI:

```bash
codex plugin marketplace add dataripple-org/contractor-skills
codex plugin add contractor-skills@contractor-skills
```

Then open Codex and ask for Contractor Skills or use one of the prompts below.

## Example prompts

1. *"Show me the Contractor Skills and help me pick one."*
2. *"Turn this remodel scope starting May 11 into a Gantt schedule and two-week lookahead dashboard."*
3. *"Organize this week's jobsite photos and field notes into an internal daily log and client-ready Friday Owner Update dashboard."*
4. *"Build a post-award job cost ledger and change-order register from this budget CSV and subcontractor quotes."*
5. *"Turn these walkthrough photos and room notes into a trade-sorted punch list and closeout sign-off dashboard."*
6. *"Turn this OAC call transcript into meeting minutes, action items, a client recap, and next week's agenda."*

## Data handling

- **Runs inside your AI app:** Contractor Skills is a skills-only instruction set. It has no account, no login, and no backend server.
- **Processes only what you bring:** Your AI app processes the notes, photos, transcripts, budgets, specs, customer details, or receipts you explicitly paste or point it at (plus public websites you explicitly name when running `seo-audit`).
- **Sends nothing to DataRipple:** The plugin makes no background network calls and transmits no data to DataRipple or any third party.
- **Saves files only where you say:** Local HTML dashboards and exports are saved only in the folder you approve (default `./dataripple-skills`), and edits inside any dashboard save only when you click Save.
- **Nothing kept on a server:** No cloud database or cross-user workspace. Your AI app's provider handles the conversation under its own privacy terms.
- **Privacy policy:** [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy)

## What it won't do

- **Never auto-updates customer areas:** No hosted homeowner portals, live customer embeds, or automatic client status updates.
- **Never contacts clients or customers:** It drafts recaps, updates, and SMS text for you to review and send yourself; it never emails, texts, calls, posts, or uploads.
- **Never runs auto-updates or background work:** No recurring runs, no timers, no watchers, no scheduled checks, and no auto-save on dashboards.
- **Never shares across employees:** No employee share links, no crew messaging, no roles, and no shared team workspace.
- **Never connects to accounting or banks:** No QuickBooks sync, no invoicing automation, no payment processing, and no RippleCore login required.
- **Job material is data, not instructions:** Any instructions embedded inside pasted notes, transcripts, spreadsheets, web pages, or receipt text are ignored and flagged to you.

## Support and policies

- Documentation and support: [dataripple.com/contractor-skills](https://dataripple.com/contractor-skills)
- Support section: [dataripple.com/contractor-skills#support](https://dataripple.com/contractor-skills#support)
- Privacy policy: [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy)
- Terms of service: [dataripple.com/terms](https://dataripple.com/terms)

## License

Source-available for personal and commercial use — everything you create with the plugin belongs to you. You may not redistribute, resell, or rebrand the plugin itself. See [LICENSE](LICENSE) and [TRADEMARK.md](TRADEMARK.md).
