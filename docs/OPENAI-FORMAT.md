# OpenAI (Codex / ChatGPT) package format: what we followed

Checked against official OpenAI plugin docs:

- Package your plugin: https://developers.openai.com/plugins/build/plugins (also https://developers.openai.com/codex/plugins/build)
- Upload and submit your plugin: https://developers.openai.com/plugins/deploy/submission
- Submission errors (field limits, 13 categories, ZIP rules): https://developers.openai.com/plugins/deploy/submission-errors
- Submit your Claude Code plugin to OpenAI: https://developers.openai.com/plugins/guides/submit-claude-plugin

## What the docs say, and what this repo does

| Docs say | This repo |
|---|---|
| Ship the installable plugin in its own folder (`plugin/`) so the OpenAI ZIP contains one plugin root (`.codex-plugin/plugin.json` at ZIP root, `skills/`, `assets/`, `README.md`, `LICENSE`, `CHANGELOG.md`, `TRADEMARK.md`). | `plugin/` is the package root. The old repo-root `plugin.json` was removed in 0.2.0. `node scripts/pack-openai-zip.mjs` exports `HEAD:plugin` into `dist/contractor-skills-<version>-openai.zip`. |
| Codex format requires `name` (≤64, kebab-case), `version`, `description` (≤1,024 for final submission), `author.name` (≤120), `interface`; `skills` is `"./skills/"`; omit `$schema`; omit `mcpServers`, `apps`, and `hooks` for a skills-only plugin. | `plugin/.codex-plugin/plugin.json` satisfies all of these with `"skills": "./skills/"`, no `$schema`, and no hooks/apps/MCP declarations. |
| `interface` limits: `displayName` (≤30, one line), `shortDescription` (≤30, one line), `longDescription` (≤4,000), `developerName` (≤80, one line), `category` (one of the 13 allowed values), `capabilities` (≤20 items, ≤120 chars each, one line), `defaultPrompt` (≤3 unique items, ≤128 chars each, one line, no `@mention`), `keywords` (≤25). | All enforced by `scripts/validate.mjs` and `scripts/pack-openai-zip.mjs`. |
| Supported `interface.category` values (13): `Productivity`, `Creativity`, `Developer Tools`, `Business & Operations`, `Data & Analytics`, `Communication`, `Education & Research`, `Security`, `Finance`, `Healthcare`, `Travel`, `Entertainment`, `Other`. | Set to `Productivity`. Both `scripts/validate.mjs` and `scripts/pack-openai-zip.mjs` reject any value outside this exact 13-item list. |
| Square icons ≥48 px and ≤4,096 px, PNG/JPEG/WebP/SVG, ≤5 MiB; `brandColor` contrasting against white. | `plugin/assets/icon.png` (512×512 PNG) and `plugin/assets/logo.png` (1024×1024 PNG) with `brandColor: "#0B111D"`. Validator reads PNG IHDR dimensions. |
| Listing URLs (`websiteURL`, `supportURL`, `privacyPolicyURL`, `termsOfServiceURL`) must be HTTPS, ≤1,024 chars, with no upgrade/purchase pitch. | Point to `https://dataripple.com/contractor-skills`, `https://dataripple.com/contractor-skills#support`, `https://dataripple.com/privacy-policy`, and `https://dataripple.com/terms`. |
| `onboardingSkill` in `extensions.com.openai` points at a packaged `SKILL.md`. | `"./skills/contractor-skills/SKILL.md"`. |
| ZIP limits: non-empty, ≤100 MB compressed, ≤512 MiB uncompressed, ≤5,000 entries, ≤100 MiB per member, ≤20 path segments, no `..`/backslashes/symlinks/collisions, one plugin root, ≥1 `skills/<name>/SKILL.md`, `plugin-name:skill-name` ≤64. | Checked before writing by `scripts/pack-openai-zip.mjs`. |
| Codex discovers `hooks/hooks.json` by default; plugins with lifecycle hooks aren't eligible for the public directory. | No `hooks/` folder or `hooks.json` exists anywhere; `scripts/validate.mjs` and `scripts/audit-plugin-files.mjs` fail if one appears. |
| Repo marketplace at `$REPO_ROOT/.agents/plugins/marketplace.json`; each entry needs `source.path` (`./`-prefixed, pointing at `./plugin`), `version`, `policy.installation`, `policy.authentication`, `category`. | `.agents/plugins/marketplace.json` points `source.path` at `./plugin`, version `0.3.0`, `AVAILABLE`, `ON_INSTALL`, `Productivity`. |
| Provider-neutral skill text and no `commands/` ("Turn each Markdown command into a skill"). | Every entry point (including `contractor-skills`) is a skill under `plugin/skills/`; skill text never names a provider. `plugin/commands/` holds three thin Claude Code shortcuts (`/inspection`, `/follow-up`, `/job-site`) that only start a skill that already ships, so `scripts/pack-openai-zip.mjs` leaves `commands/` out of the ZIP (and fails if a `commands/` or `agents/` entry ever reaches it). The ZIP matches `plugin/` byte for byte apart from `commands/`. In Codex and ChatGPT the contractor asks for the skill by name instead. |

## Build the OpenAI ZIP

```bash
node scripts/pack-openai-zip.mjs
```

This exports a clean copy of `HEAD:plugin` from Git (never including untracked files or `dist/`), leaves out the Claude Code only `commands/` folder (it prints what it left out), verifies all OpenAI archive and manifest rules, and writes `dist/contractor-skills-<version>-openai.zip` (`dist/` is gitignored).

## Not verified here

- No upload to `https://platform.openai.com/plugins` (owner submission only).
- ChatGPT web/mobile runtime testing requires an interactive signed-in ChatGPT session.
