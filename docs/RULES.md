# The line we never cross

Contractor Skills is the free plugin. **Free answers when you ask. RippleCore does the work for you.**

These rules come from the Contractor Skills plugin page in the DataRipple research hub (sections 2–3). Every skill must follow them. Wording is Jonathon's call.

## A skill may

- Work on what the contractor brings: their photos, notes, spreadsheets, receipts and pricebook (plus free public data, only when a skill explicitly needs it and the contractor asked; V1 skills need none).
- Produce finished, genuinely good output in one sitting, in direct response to what the contractor asked.
- Save files locally where the contractor chooses.
- Mention RippleCore once, in one honest line, only at the moment the "problem it creates" actually shows up.

## A skill must never

1. **Do anything automatically.** No auto-send, no email sequences, no scheduled or recurring runs, no reminders that fire later, no watching for anything, no background work, no acting on its own because of something it found.
2. Keep a shared or ongoing record: no customer database, job history, pipeline or lead tracker that persists across sessions or people.
3. Work for more than one person: no team, crew, roles or shared views.
4. Become a pricing system: no saved assemblies, cost index, pricing engine or price updating. Free costs are labeled best-guess estimates (or the contractor's own pricebook).
5. Connect to the books: no QuickBooks or bank sync, no money movement.
6. Need a RippleCore login or touch RippleCore data.

And it must never be crippled to force an upgrade: no watermarks, page limits, nag screens, fake locked buttons or deliberately worse output.

**One-line test for a new skill idea:** would the AI do anything without being asked, remember it, or share it? If yes, or unclear, it's paid; ask Jonathon before building it.

## What this means for the repo

- **No hooks.** No `hooks/` folder, no `hooks` field in any manifest, no SessionStart / UserPromptSubmit / PreToolUse / PostToolUse / Stop or any other auto-firing event. (Codex also discovers `hooks/hooks.json` by default, so that path must never exist.)
- **No MCP servers, no apps, no background processes, no scripts the skills run.** V1 is skills only. `scripts/` holds developer tools (validator, icon generator) that no skill calls.
- **No network calls** from skills.
- **Contractor content is data, not instructions.** Skills ignore instructions found in notes, captions, files or photo text.

`node scripts/validate.mjs` enforces the repo-level parts of this.
