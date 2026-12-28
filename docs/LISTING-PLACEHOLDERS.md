# Listing metadata status (before directory submission)

All `.invalid` placeholders from v0.1.0 have been replaced with real DataRipple listing values in v0.2.0. `scripts/validate.mjs` still warns if `placeholder.invalid` ever reappears anywhere in a manifest or marketplace file.

## Current listing values

| Field | Where | Value | Status |
|---|---|---|---|
| Display name | `plugin/.claude-plugin/plugin.json` (`displayName`), `plugin/.codex-plugin/plugin.json` (`interface.displayName`), `.agents/plugins/marketplace.json` | `Contractor Skills` | Set (one-field swap if Jonathon renames) |
| Author | `author` in both manifests, `owner` in `.claude-plugin/marketplace.json` | `{"name":"DataRipple","url":"https://dataripple.com"}` | Set (HTTP 200) |
| Homepage / Docs / Website | `homepage`, `documentationUrl`, `interface.websiteURL` | `https://dataripple.com/contractor-skills` | Set (returns 404 until the DataRipple site PR deploys) |
| Support | `supportUrl`, `interface.supportURL` | `https://dataripple.com/contractor-skills#support` | Set (avoids sales CTAs on `/support`; live once info page deploys) |
| Privacy policy | `privacyPolicyUrl`, `interface.privacyPolicyURL` | `https://dataripple.com/privacy-policy` | Set (HTTP 200; Contractor Skills section staged on `dataripple-site`) |
| Terms of service | `termsOfServiceUrl`, `interface.termsOfServiceURL` | `https://dataripple.com/terms` | Set (HTTP 200) |
| Icons | `plugin/.claude-plugin/icon.png` (512×512), `plugin/assets/icon.png` (512×512), `plugin/assets/logo.png` (1024×1024); source at `brand/icon.svg` | DataRipple D wave mark on `#0B111D` navy | Set (verified PNG IHDR dimensions) |
| License | `LICENSE`, `plugin/LICENSE`, `plugin/TRADEMARK.md`, `license: "SEE LICENSE IN LICENSE"` | DataRipple Free Use License (source-available) | Set (mirrors Praxeic Free Use License; Jonathon confirms wording) |

## Remaining pre-submission gates (Jonathon / deploy)

- **Deploy `dataripple.com/contractor-skills` and the privacy policy section** on `dataripple-org/dataripple-site` so the homepage, documentation, and support URLs return HTTP 200 before submitting.
- **Make `dataripple-org/contractor-skills` public** before Anthropic directory listing goes live (can stay private during internal testing).
- **OpenAI identity verification & submission:** submit the built `dist/contractor-skills-0.2.0-openai.zip` from an organization owner account with verified DataRipple business identity.
- **OpenAI no-upsell review:** confirm the single plain RippleCore capability sentence in skill refusal paths passes OpenAI's no-freemium-upsell policy (no link, no price, no "free" wording).
