# Listing placeholders (fill before any marketplace submission)

These fields use clearly fake URLs on the reserved `.invalid` domain so nobody mistakes them for real pages. `scripts/validate.mjs` reports each one as a TODO (a warning, not a failure). Real values come from Epic O's marketplace research (`Memory/contractor-skills-plugin/marketplace-requirements.json`) and Jonathon.

| Field | Where | Placeholder |
|---|---|---|
| Homepage | `homepage` in `plugin.json`, `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json` | `https://placeholder.invalid/contractor-skills/homepage` |
| Website | `.codex-plugin/plugin.json` → `interface.websiteURL` | `https://placeholder.invalid/contractor-skills/homepage` |
| Support | `.codex-plugin/plugin.json` → `interface.supportURL` | `https://placeholder.invalid/contractor-skills/support` |
| Privacy policy | `.codex-plugin/plugin.json` → `interface.privacyPolicyURL` | `https://placeholder.invalid/contractor-skills/privacy` |
| Terms of service | `.codex-plugin/plugin.json` → `interface.termsOfServiceURL` | `https://placeholder.invalid/contractor-skills/terms` |
| Icon / logo | `assets/icon.png`, `assets/logo.png` | Generated placeholder (blue house). Replace with brand art. |
| Author email / URL | `author` in all three manifests | Omitted. Add a support email/URL before submission. |
| License | `LICENSE`, `license` fields | Apache-2.0 placeholder; Jonathon decides before public. |

Per OpenAI's submission docs, the four listing URLs must be HTTPS without credentials; skills-only metadata validation doesn't require all four, but they're needed for review. See [OPENAI-FORMAT.md](OPENAI-FORMAT.md).
