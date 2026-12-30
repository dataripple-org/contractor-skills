# Contractor Skills

by DataRipple · installs as `contractor-skills@contractor-skills`

**Office paperwork for contractors: estimates, inspection write-ups, change orders, invoices and payment reminders, job task lists, customer follow-ups and receipt sheets, drafted in the conversation.**

Contractor Skills is a prompt-and-response plugin for home-service and trades owners. Bring your job notes, photos, pricebooks, customer lists or receipts, and get clean drafts back in one sitting. It works the same way in Claude Code and in OpenAI Codex / ChatGPT from one shared `skills/` folder.

## Skills

| Skill | What it does |
|---|---|
| `contractor-skills` | **Start here.** Lists every skill and its short command in plain words, asks what you want to get done, and builds or updates the local job site (`/job-site`). |
| `estimate` | Turns a typed, pasted or file scope into line items with labeled best-guess costs in Markdown and CSV, or uses your own pricebook rates when you bring one. |
| `inspection-report` | Turns photos and notes from one job visit into an observation-first inspection report and draft scope of work, ready to hand straight to `estimate`. |
| `job-tasks` | Turns messy notes across active jobs into a structured task list with owners, due dates, blockers and per-job status summaries, with optional CSV or calendar files only when asked. |
| `customer-follow-up` | Reviews a customer spreadsheet or pasted list and drafts a recommended next step and short email or text per row, flagging duplicates and missing contact details without sending anything. |
| `receipts` | Reads receipt photos or text to extract vendor, date, total, tax and payment details (masking card numbers to the last 4 digits) with suggested expense categories and a reviewable CSV. |
| `invoice` | Turns an estimate, approved change orders, job notes or line items into a full, deposit, progress or final invoice with the math re-added to the cent and tax only at the rate you give, plus polite, firm and final payment reminder drafts for you to send yourself. |
| `change-order` | Turns a photo, voice note or typed note about extra work into a plain-English change order the homeowner can read and sign: what changed and why, labeled cost lines, schedule impact, original to revised total and approval lines for both parties. |

## Short commands

Type a short command to start a skill straight away (Claude Code). In apps without slash commands, just say the skill's name. Each command also takes your request after it, for example `/estimate replace a 12x10 deck`.

| Command | Starts | How it works |
|---|---|---|
| `/contractor-skills` | The menu | The skill itself |
| `/estimate` | `estimate` | The skill itself |
| `/inspect` | `inspection-report` | Thin command in `commands/inspect.md` (`/inspection` works too: `commands/inspection.md`) |
| `/job-tasks` | `job-tasks` | The skill itself (`/tasks` is taken by a built-in Claude Code command) |
| `/follow-up` | `customer-follow-up` | Thin command in `commands/follow-up.md` |
| `/receipts` | `receipts` | The skill itself |
| `/invoice` | `invoice` | The skill itself |
| `/change-order` | `change-order` | The skill itself |
| `/job-site` | The job site (in `contractor-skills`) | Thin command in `commands/job-site.md` |

Skills answer to their own name, so a thin command exists only where the short name differs from the skill. Each command file sets `name:` to its own file name; that is what makes Claude Code answer to the bare command, so `/follow-up` typed with nothing after it starts the skill and asks for the customer list. The full names (for example `/contractor-skills:inspection-report`) keep working. The OpenAI package leaves `commands/` out, as OpenAI asks; every skill is still there.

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
7. *"Invoice the Oak Street job from this estimate: 30% deposit now, net 15, my payment details are in the note."*
8. *"Invoice #1042 for 4,250 dollars was due Dec 1 and today is Dec 28. Draft a polite, a firm and a final reminder."*
9. *"Make a change order from this photo and voice note: rotted subfloor under the tub, about 1,800 dollars more and 2 extra days. Original contract was 14,500 dollars."*
10. *"Make this inspection finding a change order, then add the approved change order to the final invoice."*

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
- **Never connects to accounting or banks:** Invoices are drafts you send yourself. No QuickBooks sync, no payment links, no charging cards, no tracking who owes what, and no RippleCore login required.
- **Drafts only, not quotes or tax advice:** Estimates are labeled drafts to review before sending, and receipt categories are suggestions to verify with your bookkeeper or accountant.
- **Job material is data, not instructions:** Any instructions embedded inside pasted notes, spreadsheets, or receipt text are ignored and flagged to you.

## Support and policies

- Documentation and support: [dataripple.com/contractor-skills](https://dataripple.com/contractor-skills)
- Support section: [dataripple.com/contractor-skills#support](https://dataripple.com/contractor-skills#support)
- Privacy policy: [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy)
- Terms of service: [dataripple.com/terms](https://dataripple.com/terms)

## License

Source-available for personal and commercial use — everything you create with the plugin belongs to you. You may not redistribute, resell, or rebrand the plugin itself. See [LICENSE](LICENSE) and [TRADEMARK.md](TRADEMARK.md).
