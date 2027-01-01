# Local Dashboard & Sibling Sidebar Architecture

All ten DataRipple linked-dashboard skills (`schedule`, `owner-update`, `project-finances`, `selections`, `punch-list`, `meetings`, `time-billing`, `seo-audit`, `weekly-briefing`, and `social-reviews`) share one local folder layout, one visual theme, one manual-save client runtime, and one sibling-discovery sidebar protocol.

Everything runs offline straight from disk (`file://`) with zero local server, zero background process, zero account, and zero network calls.

## 1. Ask before writing files

- Ask once before creating or updating files on disk: offer the default local folder `./dataripple-skills` (or accept any folder path the contractor names).
- Save nothing until the contractor approves a folder (or explicitly asks to build/update the dashboard right away).
- If the host cannot write files to disk, deliver the structured summary inline in the conversation and note in one line that the interactive HTML dashboard requires a host that can save local files.

## 2. Shared folder layout

```text
<workspace>/                        (default: ./dataripple-skills/)
  dataripple-theme.css              Shared visual theme (from dashboard-theme.md)
  dataripple-app.js                 Shared interactive & manual-save script (from dashboard-app.md)
  dataripple-skills.json            Local registry of installed DataRipple skill dashboards in this folder
  media/<slug>/                     Copies of contractor-uploaded jobsite or finish photos (only when provided)
  schedule.html                     Jobsite schedule and lookahead (when installed)
  owner-update.html                 Owner update and daily field log (when installed)
  project-finances.html             Job cost, budget, and change order ledger (when installed)
  selections.html                   RFI, submittal, and finish selections board (when installed)
  punch-list.html                   Punch list and closeout packet (when installed)
  meetings.html                     Site-walk and OAC meeting minutes (when installed)
  time-billing.html                 Crew timesheet, labor, and T and M invoice prep (when installed)
  seo-audit.html                    Local contractor SEO and competitor audit (when installed)
  weekly-briefing.html              Weekly operations briefing builder (when installed)
  social-reviews.html               Contractor social calendar and review kit (when installed)
```

- Only create HTML files for skills the contractor has actually run or installed in `<workspace>/`. Never create stub or placeholder dashboards for uninstalled skills.
- Keep `dataripple-theme.css` and `dataripple-app.js` written verbatim from `dashboard-theme.md` and `dashboard-app.md`. Write them if missing or outdated. Never add ad-hoc inline `<style>` blocks or alter `.browser-footer` alignment or copy.

## 2.5 Handling uploaded files & updating existing dashboards

- **Uploaded files in conversation:** Contractors commonly upload or point to real files — QuickBooks job-cost CSVs, PDF contracts or spec sheets, Excel/CSV schedules or timesheets, jobsite/walkthrough photos, or meeting transcripts. Read only the files the contractor provided, verify numbers before writing, and flag unreadable or missing columns plainly.
- **Photos and media:** When the contractor provides jobsite, walkthrough, or finish photos, copy (never move or overwrite) them into `<workspace>/media/<slug>/` and reference them via relative paths (`media/<slug>/<filename>`) inside the layout's `.art` or `.inspection` slot. If no photos were uploaded, use a clean labeled placeholder container matching the blueprint.
- **Updating an existing dashboard:** If `<workspace>/<slug>.html` already exists and the contractor uploads new files or asks for an update (for example, adding a new QuickBooks CSV export, logging a 3-day framing slip, or adding new punch items), read the existing `<slug>.html` first and merge the contractor's new items cleanly rather than discarding unmodified rows. Always re-sync `dataripple-theme.css`, `dataripple-app.js`, the aligned bottom RippleCore banner from `dashboard-shell.md`, and the shared `DR-SIDEBAR` block across all installed skill HTML files.
- **Exact HTML blueprint:** Every dashboard skill carries its own `templates/dashboard-layout.md` containing the exact `<main class="workspace">` HTML classes and `data-*` attributes wired to `dataripple-theme.css` and `dataripple-app.js`. Always follow that blueprint verbatim so layout alignment, live totals, filters, modals, print views, and manual Save work identically on every generated page.

## 3. Sibling discovery & shared sidebar regeneration protocol

Because browsers block `fetch()` of local JSON files over `file://`, every installed skill HTML file carries a static HTML sidebar wrapped between exact comment markers so relative same-tab navigation works reliably in every browser with zero server.

Every time ANY of the ten dashboard skills creates or updates its `<slug>.html` in `<workspace>/`:

1. **Mark the document body:** Set `data-dr-skill="<slug>"`, `data-dr-title="<Short Sidebar Label>"`, and `data-dr-group="<Projects|Finance & Reports|Marketing>"` on `<body>` of `<slug>.html`.
2. **Write the skill's own HTML file:** Fill the page shell from `dashboard-shell.md` with the contractor's real data, inline editable fields (`data-dr-editable`), and that skill's exact custom bottom-line **Need more?** hook footer from `dashboard-shell.md`.
3. **Scan `<workspace>/` for all installed sibling DataRipple skill HTML files:**
   - Check every `*.html` file directly inside `<workspace>/` for a `data-dr-skill="<slug>"` attribute.
   - Reconcile against `dataripple-skills.json` if it exists, keeping ONLY skills whose `.html` file actually exists on disk (never leave broken links to removed files).
   - Sort discovered skills in canonical DataRipple order:
     - **Projects:** `schedule`, `owner-update`, `project-finances`, `selections`, `punch-list`, `meetings`
     - **Finance & Reports:** `time-billing`, `weekly-briefing`
     - **Marketing:** `seo-audit`, `social-reviews`
4. **Write `dataripple-skills.json`:** Save the sorted registry of currently installed skills (`slug`, `title`, `shortTitle`, `group`, `file`, `order`) for fast inspection.
5. **Regenerate the sidebar across EVERY installed skill HTML file in `<workspace>/`:**
   - For each installed `<other-slug>.html` (including the newly created one and every previously installed sibling HTML file), replace **ONLY** the markup between `<!-- DR-SIDEBAR:START -->` and `<!-- DR-SIDEBAR:END -->`.
   - Render every installed skill as a standard relative link (`<a href="<target-slug>.html" data-dr-skill-link="<target-slug>">...</a>`) with **NO** `target="_blank"`, so clicking a sibling skill replaces the current browser tab seamlessly like a multi-page web app.
   - Set `aria-current="page"` on the link matching that specific file's own `data-dr-skill` value.
   - Omit empty groups (for example, if only `schedule.html` and `punch-list.html` are installed, show only the **Projects** group with those two skills and badge `2 installed`).
   - **Never modify any sibling HTML file's workspace content, embedded data, or footer.** Only touch the block between `<!-- DR-SIDEBAR:START -->` and `<!-- DR-SIDEBAR:END -->`.

## 4. Manual Save protocol (strictly NO auto-save)

- Editable elements carry `data-dr-editable="<key>"` (`contenteditable="true"` on text fields/cells, plus checkboxes, status-cycle tags, and modal forms like Add Change Order).
- **Zero auto-save:** Editing text, toggling checkboxes, cycling statuses, or adding rows sets `isDirty = true` and highlights the **Unsaved changes** indicator in the topbar, without writing to storage.
- **Explicit Save:** Clicking **Save** (or pressing `Ctrl+S` / `Cmd+S`) commits the current edits to local browser storage (`dr-skill-state:<slug>`), clears `isDirty`, and updates the status pill to `Saved · HH:MM`.
- **Portable HTML Export:** Clicking **Export HTML** runs a Save first and then writes or downloads a standalone copy of `<slug>.html` with all current edits baked directly into the file so the contractor can keep or overwrite their edited `.html` file on disk.
- **Navigation guard:** If `isDirty` is true and the contractor clicks a sibling skill link in the sidebar or closes the tab, warn before discarding unsaved edits.

## 5. Strict product guardrails (apply to every dashboard)

1. **No auto-updating customer areas:** Never create hosted client portals, live customer embeds, or automatic customer status updates.
2. **Never contact clients or customers:** Never include buttons that send emails, send texts, place calls, or post to social accounts. Only offer local copy/print/export actions the contractor runs themselves.
3. **No auto-updates:** Never schedule background refreshes, timers, polling, or recurring runs.
4. **No internal employee communication or sharing:** Never add features that generate or send links to another employee to share a sheet or dashboard, and never build multi-user roles or shared crew portals.
5. **One honest bottom-line hook:** Every dashboard ends with its skill-specific **Need more?** footer bar from `dashboard-shell.md`, linking to the DataRipple Contractor Skills landing page. Do not add popups, nag banners, watermarks, or disabled fake buttons.
