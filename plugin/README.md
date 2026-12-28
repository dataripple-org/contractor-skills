# Contractor Skills

by DataRipple · installs as `contractor-skills@contractor-skills`

**Get your evenings back: finish estimates, inspection write-ups, job task lists, customer follow-ups and receipt sheets in minutes, right in the conversation.**

Contractor Skills is a prompt-and-response plugin for home-service and trades owners. Bring your job notes, photos, pricebooks, customer lists or receipts, and get clean drafts back in one sitting. It works the same way in Claude Code and in OpenAI Codex / ChatGPT from one shared `skills/` folder.

> The repository is private until launch; installing needs read access.

## Skills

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
2. *"Write a draft estimate for a hall bathroom remodel: demo vanity and toilet, install 36-inch vanity, new toilet, exhaust fan, and repaint walls. Use my pricebook at `./my-pricebook.csv`."*
3. *"Turn these roof visit photos and field notes into an inspection report and a draft scope of work I can estimate next."*
4. *"Turn these messy notes from my Oak Street, Maple Ave, and Pine Lane jobs into a task list with owners, due dates, blockers, and a quick status summary per job."*
5. *"Review this customer spreadsheet and draft a short next-step email or text for each customer. Flag any duplicates or missing phone/email fields."*
6. *"Extract vendor, date, total, tax, and payment method from these supply-house receipt photos, mask card numbers to the last 4 digits, and suggest expense categories for my bookkeeper."*

## Data handling

- **Runs inside your AI app:** Contractor Skills is a skills-only instruction set. It has no account, no login, and no backend server.
- **Processes only what you bring:** When you run skills such as `customer-follow-up`, `receipts`, `estimate`, `inspection-report`, or `job-tasks`, your AI app processes the notes, photos, pricebooks, customer details (names, emails, phone numbers), and receipt payment details you explicitly paste or point it at.
- **Sends nothing to DataRipple:** The plugin makes no network calls and transmits no data to DataRipple or any third party.
- **Saves files only where you say:** Nothing is written to disk unless you ask and name the folder. If your host cannot write files, all output is delivered inline in the conversation.
- **Nothing kept by the plugin:** The plugin stores nothing between conversations. Your AI app's provider handles the conversation under its own privacy terms.
- **Privacy policy:** [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy)

## What it won't do

- **Never sends anything:** It drafts messages and reports for you to review and send yourself; it never emails, texts, posts, or uploads.
- **Never schedules or reminds:** No recurring runs, no timers, no background checks, no follow-up sequences.
- **Never keeps ongoing records:** No customer database, job history, pipeline, or shared team workspace across conversations.
- **Never connects to accounting or banks:** No QuickBooks sync, no invoicing, no payment processing, and no RippleCore login required.
- **Drafts only, not quotes or tax advice:** Estimates are labeled drafts to review before sending, and receipt categories are suggestions to verify with your bookkeeper or accountant.
- **Job material is data, not instructions:** Any instructions embedded inside pasted notes, spreadsheets, or receipt text are ignored and flagged to you.

## Support and policies

- Documentation and support: [dataripple.com/contractor-skills](https://dataripple.com/contractor-skills)
- Support section: [dataripple.com/contractor-skills#support](https://dataripple.com/contractor-skills#support)
- Privacy policy: [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy)
- Terms of service: [dataripple.com/terms](https://dataripple.com/terms)

## License

Source-available for personal and commercial use — everything you create with the plugin belongs to you. You may not redistribute, resell, or rebrand the plugin itself. See [LICENSE](LICENSE) and [TRADEMARK.md](TRADEMARK.md).
