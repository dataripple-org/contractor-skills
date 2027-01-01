# Changelog

## 0.3.0 — 2027-01-01

- Added all ten DataRipple linked-dashboard skills: `schedule`, `owner-update`, `project-finances`, `selections`, `punch-list`, `meetings`, `time-billing`, `seo-audit`, `weekly-briefing`, and `social-reviews`.
- Added shared local dashboard architecture (`dashboard-architecture.md`, `dashboard-shell.md`, `dashboard-theme.md`, `dashboard-app.md`): each dashboard renders offline in the exact DataRipple visual theme, scans for sibling installed DataRipple skill dashboards in the same folder, regenerates the shared same-tab sidebar across every installed HTML file, supports inline editing with explicit manual Save (no auto-save), and includes a tailored bottom-line RippleCore hook linking to the Contractor Skills page.
- Reinforced strict local guardrails across every skill: no auto-updating customer areas, no contacting clients or customers, no auto-updates, and no internal employee link sharing.
- Updated `contractor-skills` entry menu, manifests, READMEs, and validators for all 16 skill folders.

## 0.2.0 — 2026-12-28

- Restructured the repository so the installable plugin lives in the `plugin/` subfolder, shipping only Markdown, JSON, plain text, and listing icons. Both marketplaces now point at `./plugin`, and the redundant root manifest is removed.
- Added listing metadata across both Claude and Codex manifests: transformation-led descriptions, DataRipple author details, documentation, support, privacy policy, and terms of service URLs, plus 512×512 and 1024×1024 DataRipple brand icons.
- Added plugin-level `README.md`, `CHANGELOG.md`, `LICENSE` (DataRipple source-available license), and `TRADEMARK.md` inside `plugin/`.
- Expanded plugin metadata and documentation to cover all six skills: `contractor-skills`, `estimate`, `inspection-report`, `job-tasks`, `customer-follow-up`, and `receipts`.
- Added strict directory file auditing, full manifest and icon dimension validation, and OpenAI ZIP packaging scripts.

## 0.1.0 — 2026-12-23

- Initial multi-provider plugin framework with shared `skills/` for Claude Code and OpenAI Codex / ChatGPT.
- Added `contractor-skills` entry menu, `estimate` skill (with pricebook matching and labeled estimate drafts), and `inspection-report` skill (with observation-first reporting and handoff to `estimate`).
