# Contractor Skills

by DataRipple · installs as `contractor-skills@contractor-skills`

**Office paperwork for contractors: estimates, inspection write-ups, change orders, invoices and payment reminders, job task lists, customer follow-ups and receipt sheets, drafted in the conversation.**

This repository holds the Contractor Skills plugin for **Claude Code** and **OpenAI Codex / ChatGPT**. The installable plugin lives in the [`plugin/`](plugin/) subfolder; its full directory README is [`plugin/README.md`](plugin/README.md). Every provider reads the same `plugin/skills/` folder.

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
| `/inspect` | `inspection-report` | Thin command in `plugin/commands/inspect.md` (`/inspection` works too: `plugin/commands/inspection.md`) |
| `/job-tasks` | `job-tasks` | The skill itself (`/tasks` is taken by a built-in Claude Code command) |
| `/follow-up` | `customer-follow-up` | Thin command in `plugin/commands/follow-up.md` |
| `/receipts` | `receipts` | The skill itself |
| `/invoice` | `invoice` | The skill itself |
| `/change-order` | `change-order` | The skill itself |
| `/job-site` | The job site (in `contractor-skills`) | Thin command in `plugin/commands/job-site.md` |

Skills answer to their own name, so a thin command exists only where the short name differs from the skill. Each command file sets `name:` to its own file name; that is what makes Claude Code answer to the bare command, so `/follow-up` typed with nothing after it starts the skill and asks for the customer list. The full names (for example `/contractor-skills:inspection-report`) keep working. The OpenAI package leaves `plugin/commands/` out, as OpenAI asks; every skill is still there.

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
2. *"Write a draft estimate for a hall bathroom remodel using my pricebook."*
3. *"Turn these roof visit photos and notes into an inspection report and draft scope."*
4. *"Turn these messy notes from three active jobs into a task list with owners, due dates, and blockers."*
5. *"Review this customer spreadsheet and draft a next-step follow-up text or email for each row."*
6. *"Sort these receipt photos into a categorized expense CSV with card numbers masked to the last 4 digits."*
7. *"Invoice the Oak Street job from this estimate: 30% deposit now, net 15, my payment details are in the note."*
8. *"Invoice #1042 for 4,250 dollars was due Dec 1 and today is Dec 28. Draft a polite, a firm and a final reminder."*
9. *"Make a change order from this photo and voice note: rotted subfloor under the tub, about 1,800 dollars more and 2 extra days. Original contract was 14,500 dollars."*
10. *"Make this inspection finding a change order, then add the approved change order to the final invoice."*

## RippleCore: the hands-off version

Contractor Skills drafts paperwork when you ask, in the conversation. It doesn't send, schedule or remember anything. If you want that done for you (follow-ups that go out on time, jobs and customers remembered, the front desk handled), that's **RippleCore** by DataRipple.

**[Request a RippleCore demo at dataripple.com/contractor-skills](https://dataripple.com/contractor-skills#ripplecore)**

## RippleCore: the hands-off version

Contractor Skills drafts paperwork when you ask, in the conversation. It doesn't send, schedule or remember anything. If you want that done for you (follow-ups that go out on time, jobs and customers remembered, the front desk handled), that's **RippleCore** by DataRipple.

**[Request a RippleCore demo at dataripple.com/contractor-skills](https://dataripple.com/contractor-skills#ripplecore)**

## Data handling

Contractor Skills runs strictly inside your AI app with no account, no login, and no backend server. When you run skills such as `customer-follow-up` and `receipts`, your AI app's provider processes whatever customer details (names, emails, phone numbers) or payment details you provide inside that conversation. **Nothing kept by the plugin:** the plugin sends nothing to DataRipple, makes no network calls, stores nothing between conversations, and saves files only where you ask. Your AI app's provider handles the conversation under its own privacy terms. See [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy).

## Repository layout

| Path | What it is |
|---|---|
| `plugin/` | The installable plugin: eight skills (seven working skills plus the menu), four thin slash commands, Claude & Codex manifests, 512/1024 listing icons, `README.md`, `CHANGELOG.md`, `LICENSE`, and `TRADEMARK.md`. Holds only Markdown, text, JSON, YAML, and PNG/image files. |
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
