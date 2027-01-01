# Contractor Skills

by DataRipple · installs as `contractor-skills@contractor-skills`

**Local contractor dashboards and paperwork skills for remodelers, general contractors, and trades owners — built in minutes right in the conversation, linked together in one local browser workspace.**

This repository holds the Contractor Skills plugin for **Claude Code** and **OpenAI Codex / ChatGPT**. The installable plugin lives in the [`plugin/`](plugin/) subfolder; its full directory README is [`plugin/README.md`](plugin/README.md). Every provider reads the same `plugin/skills/` folder.

## Linked local dashboard skills

Each of the ten dashboard skills builds a branded offline HTML page in your chosen local folder (default `./dataripple-skills/`), supports inline editing with manual **Save** (no auto-save), scans for sibling installed DataRipple skills in that folder, and updates the shared left sidebar across every installed HTML file so clicking any sibling replaces your current browser tab seamlessly.

| Skill | Group | What it does |
|---|---|---|
| `schedule` | Projects | Turns a rough scope, start date, holidays, or schedule CSV into a working-day Gantt chart and two-week trade lookahead with trade filters, baseline ghosts, and print view. |
| `owner-update` | Projects | Organizes jobsite photos and field notes into an internal daily log and a client-ready Friday Owner Update with selectable photo cards and PDF export. |
| `project-finances` | Projects | Tracks contract value, approved change orders, cost-code budgets, committed subcontracts, actuals, projected margin, CSV export, and printable change-order sign-off sheets. |
| `selections` | Projects | Tracks open RFIs by ball-in-court, submittals with lead-time submit-by dates, and a visual room-by-room finish selections board with allowance math. |
| `punch-list` | Projects | Catalogs walkthrough photos and room notes into trade-sorted punch lists, readiness progress, and a printable closeout sign-off packet. |
| `meetings` | Projects | Turns meeting transcripts or site-walk notes into OAC minutes, decisions, owners, due dates, a copy-ready client recap, and next week's agenda queue. |
| `time-billing` | Finance & Reports | Turns crew hour texts, timesheets, supply receipts, and labor rates into reconciled regular/overtime labor totals, missing-entry flags, and printable T and M invoice drafts. |
| `seo-audit` | Marketing | Compares your contracting website against nearby competitors in a side-by-side matrix with a ranked fix list and copy-ready page briefs. |
| `weekly-briefing` | Finance & Reports | Runs a three-step local workflow (`Gather` → `Choose` → `Preview`) to curate weekly job notes into a Monday leadership digest. |
| `social-reviews` | Marketing | Turns finished jobsite photos, short job notes, and five-star reviews into a 30-day contractor social calendar, quote card, and copy-ready SMS review request draft. |

## Entry menu & quick conversation paperwork skills

| Skill | What it does |
|---|---|
| `contractor-skills` | **Start here.** Lists every skill in plain words and asks what you want to get done. |
| `estimate` | Turns a typed, pasted or file scope into line items with labeled best-guess costs in Markdown and CSV, or uses your own pricebook rates when you bring one. |
| `inspection-report` | Turns photos and notes from one job visit into an observation-first inspection report and draft scope of work, ready to hand straight to `estimate`. |
| `job-tasks` | Turns messy notes across active jobs into a structured task list with owners, due dates, blockers and per-job status summaries, with optional CSV or calendar files only when asked. |
| `customer-follow-up` | Reviews a customer spreadsheet or pasted list and drafts a recommended next step and short email or text per row, flagging duplicates and missing contact details without sending anything. |
| `receipts` | Reads receipt photos or text to extract vendor, date, total, tax and payment details (masking card numbers to the last 4 digits) with suggested expense categories and a reviewable CSV. |

## Install

### Claude Code

```text
/plugin marketplace add dataripple-org/contractor-skills
/plugin install contractor-skills@contractor-skills
```

Or from a terminal:

```bash
claude plugin marketplace add dataripple-org/contractor-skills
claude plugin install contractor-skills@contractor-skills
```

### OpenAI Codex / ChatGPT

```bash
codex plugin marketplace add dataripple-org/contractor-skills
codex plugin add contractor-skills@contractor-skills
```

## Example prompts

1. *"Show me the Contractor Skills and help me pick one."*
2. *"Build a jobsite Gantt schedule and two-week lookahead dashboard for this kitchen remodel scope starting May 11."*
3. *"Turn these Friday jobsite photos and field notes into an internal daily log and client-ready Owner Update dashboard."*
4. *"Build a post-award job cost ledger and change order register from this budget CSV and sub quotes."*
5. *"Turn these walkthrough photos and room notes into a trade-sorted punch list and closeout sign-off dashboard."*
6. *"Turn this OAC call transcript into meeting minutes, action items, a client recap, and next week's agenda."*

## Strict local guardrails & RippleCore

Contractor Skills runs locally when you ask: it never auto-updates customer areas, never contacts any client or customer, never runs auto-updates or schedules, and never generates employee share links. Each dashboard naturally surfaces the handoffs where a single local page runs out of road — and links to **RippleCore** by DataRipple when you want live sub confirmations, mobile field logs, e-signed change orders, QuickBooks sync, automated review requests, and team workflows.

**[See Contractor Skills & RippleCore at dataripple.com/contractor-skills](https://dataripple.com/contractor-skills)**

## Data handling

Contractor Skills runs strictly inside your AI app with no account, no login, and no backend server. Your AI app's provider processes only the notes, photos, transcripts, spreadsheets, customer details, or receipts you explicitly bring into the conversation. **Nothing kept by the plugin:** the plugin sends nothing to DataRipple, makes no network calls (except when you explicitly ask `seo-audit` to inspect public websites you name), runs no background processes, and saves local dashboard files only in the folder you approve. See [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy).

## Repository layout

| Path | What it is |
|---|---|
| `plugin/` | The installable plugin: 16 skill folders (`contractor-skills`, 10 linked-dashboard skills, 5 paperwork skills), shared dashboard templates, Claude & Codex manifests, 512/1024 listing icons, `README.md`, `CHANGELOG.md`, `LICENSE`, and `TRADEMARK.md`. Holds only Markdown, text, JSON, YAML, and PNG/image files. |
| `.claude-plugin/marketplace.json`, `.agents/plugins/marketplace.json` | Marketplace catalogs for Claude Code and Codex pointing at `./plugin`. |
| `brand/` | Editable vector source (`brand/icon.svg`) for the DataRipple mark (outside `plugin/`). |
| `docs/` | Product rules ([`docs/RULES.md`](docs/RULES.md)), adding a skill ([`docs/ADDING-A-SKILL.md`](docs/ADDING-A-SKILL.md)), listing status ([`docs/LISTING-PLACEHOLDERS.md`](docs/LISTING-PLACEHOLDERS.md)), and OpenAI format notes ([`docs/OPENAI-FORMAT.md`](docs/OPENAI-FORMAT.md)). |
| `examples/` | Sample inputs, test cases, and recorded transcripts. |
| `scripts/` | Zero-dependency tooling: `validate.mjs`, `audit-plugin-files.mjs`, `pack-openai-zip.mjs`, `make-icons.mjs`, and example helpers. |

## Check it locally

```bash
node scripts/validate.mjs
node scripts/audit-plugin-files.mjs
claude plugin validate plugin --profile directory --strict
node scripts/pack-openai-zip.mjs
```

## License

Source-available for personal and commercial use (not open source). See [LICENSE](LICENSE) and [`plugin/TRADEMARK.md`](plugin/TRADEMARK.md).
