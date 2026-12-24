# Contractor Skills

One plugin, many skills for contractors. Contractor Skills helps contractors and home-service pros get paperwork done fast, right in the chat: write an estimate from a scope, or turn job photos into a draft inspection report and scope of work. It works the same way in **Claude Code** and in **OpenAI Codex / ChatGPT**, because every provider reads the same `skills/` folder.

It is free and **prompt-and-response only**: it answers when you ask, in that conversation, and stops. It never sends anything, never runs on a schedule, and keeps no customer or job records. See [docs/RULES.md](docs/RULES.md).

> Status: V1 framework, private. Skill wording is a first draft. Listing URLs (homepage, privacy, terms, support) are placeholders; see [docs/LISTING-PLACEHOLDERS.md](docs/LISTING-PLACEHOLDERS.md).

## Skills

| Skill | What it does |
|---|---|
| `contractor-skills` | **Start here.** Lists the skills in plain words and asks what you want to do. In Claude Code: `/contractor-skills`. |
| `estimate` | Scope (typed, pasted or a file) → line items with best-guess costs labeled as estimates, in Markdown plus a CSV. Uses your pricebook prices if you bring one. |
| `inspection-report` | Photos (+ notes) from one visit → draft inspection report and scope of work, then offers to hand the scope to `estimate`. |

## Install in Claude Code

Requires Claude Code 2.1.275 or later and access to this private repo (GitHub sign-in on your machine).

```text
/plugin marketplace add dataripple-org/contractor-skills
/plugin install contractor-skills@contractor-skills
```

Or in one step:

```text
/plugin install contractor-skills --marketplace dataripple-org/contractor-skills
```

From a local checkout instead of GitHub:

```bash
git clone https://github.com/dataripple-org/contractor-skills.git
claude plugin marketplace add ./contractor-skills
claude plugin install contractor-skills@contractor-skills
```

Then type `/contractor-skills` (Claude Code may show it as `/contractor-skills:contractor-skills`), or just ask: "Write an estimate for this scope…".

## Install in OpenAI Codex / ChatGPT

The repo is a Codex marketplace (`.agents/plugins/marketplace.json`) and the plugin root carries the OpenAI package files (`plugin.json` + `.codex-plugin/plugin.json`).

Codex CLI:

```bash
codex plugin marketplace add dataripple-org/contractor-skills
```

Then restart the ChatGPT desktop app (or Codex), open the **Plugins Directory**, choose the **Contractor Skills** source, install **Contractor Skills**, and start a new chat with one of its starter prompts ("Show me the Contractor Skills and help me pick one.").

From a local checkout, the OpenAI docs also describe a personal marketplace: copy this folder to `~/.codex/plugins/contractor-skills` and add an entry to `~/.agents/plugins/marketplace.json` pointing at it. Public listing in the plugin directory is a separate submission step (not done; that is the owner's call).

## How the packaging works

```text
contractor-skills/
├── skills/                      ← the ONLY place skill content lives (shared by every provider)
│   ├── contractor-skills/SKILL.md   (entry menu + shared rules)
│   ├── estimate/                    (SKILL.md, templates/, examples/)
│   └── inspection-report/           (SKILL.md, templates/)
├── .claude-plugin/plugin.json   ← Claude Code manifest (thin)
├── .claude-plugin/marketplace.json  ← Claude Code marketplace catalog (this repo)
├── plugin.json                  ← portable Agent Plugins manifest (OpenAI's current format)
├── .codex-plugin/plugin.json    ← OpenAI/Codex settings: listing interface, skills path, onboarding skill
├── .agents/plugins/marketplace.json ← Codex/ChatGPT repo marketplace
├── assets/                      ← icon + logo (placeholders)
├── docs/                        ← rules, how to add a skill, listing placeholders, OpenAI format notes
├── examples/                    ← real transcripts from running the installed plugin
└── scripts/validate.mjs         ← local checks (manifests agree, paths exist, no hooks/automation)
```

Each provider file is a thin adapter pointing at the same `skills/` folder; nothing is copied per provider. This is the same pattern claude-mem uses (one shared core, thin `.claude-plugin` / `.codex-plugin` adapters), built independently.

Add a skill: [docs/ADDING-A-SKILL.md](docs/ADDING-A-SKILL.md).

## Check it locally

```bash
node scripts/validate.mjs          # manifests, paths, hard-line checks
claude plugin validate .           # Claude Code's own validator
```

## License

Apache-2.0 (see [LICENSE](LICENSE)). The license may change before the repo is made public.
