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

## Submission risks found by the marketplace research (Epic O, checked 2026-12-23)

From `Memory/contractor-skills-plugin/marketplace-requirements.json`. Nothing here blocks the private V1; each matters before any public listing.

- **OpenAI: no freemium upsells.** OpenAI's plugin guidelines (https://developers.openai.com/plugins/plugin-guidelines) prohibit selling digital services or subscriptions in a plugin, *including indirect freemium upsells*; a plugin may explain an entitlement limit and link to informational plan details but may not promote upgrades. The skills' one honest RippleCore line (product rule 4) could be read as an upsell by OpenAI review. Options for Jonathon: drop the line everywhere, keep it only in the Claude package (would need a per-provider overlay, which breaks "no duplicated skill content"), or rephrase it as a plain capability statement with no call to connect. Not changed in V1: skill wording is Jonathon's call.
- **Anthropic: repo must be public before a Claude directory listing goes live** (https://claude.com/docs/plugins/submit). It can stay private during validation/review with source-upload consent and Claude GitHub App access.
- **Both: README ≥40 words + LICENSE** are already satisfied; `claude plugin validate .` reports nothing for the directory profile.
- **OpenAI: starter prompts ≤128 chars, no @mentions, no promotional claims** are already satisfied (`scripts/validate.mjs` checks lengths).
