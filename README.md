# Contractor Skills

by DataRipple · installs as `contractor-skills@contractor-skills`

**Get your evenings back: finish estimates, inspection write-ups, job task lists, customer follow-ups and receipt sheets in minutes, right in the conversation.**

This repository holds the Contractor Skills plugin for **Claude Code** and **OpenAI Codex / ChatGPT**. The installable plugin lives in the [`plugin/`](plugin/) subfolder; its full directory README is [`plugin/README.md`](plugin/README.md). Every provider reads the same `plugin/skills/` folder.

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

## RippleCore: the hands-off version

Contractor Skills drafts paperwork when you ask, in the conversation. It doesn't send, schedule or remember anything. If you want that done for you (follow-ups that go out on time, jobs and customers remembered, the front desk handled), that's **RippleCore** by DataRipple.

**[Request a RippleCore demo at dataripple.com/contractor-skills](https://dataripple.com/contractor-skills#ripplecore)**

## Data handling

Contractor Skills runs strictly inside your AI app with no account, no login, and no backend server. When you run skills such as `customer-follow-up` and `receipts`, your AI app's provider processes whatever customer details (names, emails, phone numbers) or payment details you provide inside that conversation. **Nothing kept by the plugin:** the plugin sends nothing to DataRipple, makes no network calls, stores nothing between conversations, and saves files only where you ask. Your AI app's provider handles the conversation under its own privacy terms. See [dataripple.com/privacy-policy](https://dataripple.com/privacy-policy).

## Repository layout

| Path | What it is |
|---|---|
| `plugin/` | The installable plugin: six skills, Claude & Codex manifests, 512/1024 listing icons, `README.md`, `CHANGELOG.md`, `LICENSE`, and `TRADEMARK.md`. Holds only Markdown, text, JSON, YAML, and PNG/image files. |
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
