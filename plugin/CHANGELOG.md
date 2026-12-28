# Changelog

## 0.2.0 — 2026-12-28

- Restructured the repository so the installable plugin lives in the `plugin/` subfolder, shipping only Markdown, JSON, plain text, and listing icons. Both marketplaces now point at `./plugin`, and the redundant root manifest is removed.
- Added listing metadata across both Claude and Codex manifests: transformation-led descriptions, DataRipple author details, documentation, support, privacy policy, and terms of service URLs, plus 512×512 and 1024×1024 DataRipple brand icons.
- Added plugin-level `README.md`, `CHANGELOG.md`, `LICENSE` (DataRipple source-available license), and `TRADEMARK.md` inside `plugin/`.
- Expanded plugin metadata and documentation to cover all six skills: `contractor-skills`, `estimate`, `inspection-report`, `job-tasks`, `customer-follow-up`, and `receipts`.
- Added strict directory file auditing, full manifest and icon dimension validation, and OpenAI ZIP packaging scripts.

## 0.1.0 — 2026-12-23

- Initial multi-provider plugin framework with shared `skills/` for Claude Code and OpenAI Codex / ChatGPT.
- Added `contractor-skills` entry menu, `estimate` skill (with pricebook matching and labeled estimate drafts), and `inspection-report` skill (with observation-first reporting and handoff to `estimate`).
