# OpenAI (Codex / ChatGPT) package format: what we followed

Checked on 2026-12-23 against the official docs:

- Package your plugin: https://developers.openai.com/plugins/build/plugins (also https://developers.openai.com/codex/plugins/build)
- Upload and submit your plugin (manifest field table): https://developers.openai.com/plugins/deploy/submission
- Submit your Claude Code plugin to OpenAI: https://developers.openai.com/plugins/guides/submit-claude-plugin

## What the docs say, and what this repo does

| Docs say | This repo |
|---|---|
| A portable plugin has `plugin.json` at its root with `$schema: https://agent-plugins.org/schemas/1.0.0/plugin.schema.json`; portable packages discover skills from root `skills/`. New packages should use this format. | Root `plugin.json` (name, version, description, author, homepage, repository, license, keywords). |
| OpenAI-specific settings go in `extensions.com.openai` of root `plugin.json`, **or** in `.codex-plugin/plugin.json` as a compatibility fallback, used only when that object is absent (the two aren't merged). `@plugin-creator` still scaffolds `.codex-plugin/plugin.json`. | Root `plugin.json` has **no** `extensions` object, so `.codex-plugin/plugin.json` is the OpenAI settings source. That keeps one place for OpenAI settings and satisfies the Codex compatibility layout. |
| Codex format requires `name` (≤64, kebab-case), `version`, `description`, `author.name`, `interface`; `skills` is a relative path such as `"./skills/"`; omit `$schema` in a standalone Codex manifest; omit `mcpServers` for a skills-only plugin. | `.codex-plugin/plugin.json` has all of these, `"skills": "./skills/"`, no `$schema`, no `mcpServers`, no `apps`, no `hooks`. |
| `interface` requires `displayName` (≤30), `shortDescription` (≤30), `longDescription` (≤4000), `developerName` (≤80), `category`, `capabilities` (Codex: required, ≤20 × ≤120), `composerIcon` and `logo` (Codex: required). `websiteURL` / `supportURL` / `privacyPolicyURL` / `termsOfServiceURL` are HTTPS and needed for review. `defaultPrompt` ≤3 × ≤128. | All present. The four URLs are `.invalid` placeholders (see LISTING-PLACEHOLDERS.md). `scripts/validate.mjs` checks every length limit. |
| `onboardingSkill` (in `extensions.com.openai` of the selected manifest) points at a packaged `SKILL.md`. | `.codex-plugin/plugin.json` → `extensions.com.openai.onboardingSkill: "./skills/contractor-skills/SKILL.md"` (the entry menu). |
| Paths are relative to the plugin root and start with `./`; only `plugin.json` lives inside `.codex-plugin/`. | Yes. |
| Codex discovers `hooks/hooks.json` by default; plugins with lifecycle hooks aren't eligible for the public directory. | No `hooks/` folder exists; the validator fails if one appears. |
| Repo marketplace at `$REPO_ROOT/.agents/plugins/marketplace.json`; each entry needs `source.path` (`./`-prefixed, relative to marketplace root), `policy.installation`, `policy.authentication`, `category`. The ChatGPT desktop app also reads a legacy `$REPO_ROOT/.claude-plugin/marketplace.json`. | `.agents/plugins/marketplace.json` with `source: {source: local, path: "./"}`, `AVAILABLE`, `ON_INSTALL`, `Productivity`. |
| Claude `commands/` aren't supported: convert each command to a skill. Replace Claude-specific wording with provider-neutral language. | The `/contractor-skills` entry is a **skill** (`skills/contractor-skills`), not a Claude command, so the same file serves both. Skill text never names a provider. |

## Not verified

- No upload to the OpenAI plugin portal (that's a submission; owner's call). The portal's own scans may flag things the docs don't list.
- Not installed in the ChatGPT desktop app (needs a signed-in desktop machine). The Codex CLI marketplace command was checked locally; see `examples/README.md`.
