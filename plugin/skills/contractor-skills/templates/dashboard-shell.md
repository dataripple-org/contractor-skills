# Shared Dashboard Shell, Sidebar & Custom Footer Hooks

Use this exact HTML shell for all ten DataRipple linked-dashboard skills (`schedule`, `owner-update`, `project-finances`, `selections`, `punch-list`, `meetings`, `time-billing`, `seo-audit`, `weekly-briefing`, and `social-reviews`).

## 1. Standalone HTML page shell

Replace the placeholders (`{{TITLE}}`, `{{SLUG}}`, `{{SHORT_TITLE}}`, `{{GROUP}}`, `{{CRUMB_GROUP}}`, `{{PROJECT_NAME}}`, `{{SIDEBAR_HTML}}`, `{{WORKSPACE_HTML}}`, `{{FOOTER_HOOK}}`, `{{EXTRA_TEMPLATES}}`) with the skill's data and catalog entries below.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{{SHORT_TITLE}} · DataRipple Skills</title>
<link rel="stylesheet" href="dataripple-theme.css">
</head>
<body data-dr-skill="{{SLUG}}" data-dr-title="{{SHORT_TITLE}}" data-dr-group="{{GROUP}}">
<div class="dr-shell">
<!-- DR-SIDEBAR:START -->
{{SIDEBAR_HTML}}
<!-- DR-SIDEBAR:END -->
<div class="dr-main">
<header class="topbar">
  <div class="crumb">
    <button class="dr-menu" data-action="sidebar" aria-controls="dr-sidebar" aria-expanded="false" aria-label="Show skills">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
    {{CRUMB_GROUP}}
    <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>
    <b>{{SHORT_TITLE}}</b>
  </div>
  <div class="switcher">
    <span class="project" title="Project">
      <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V4h10v17M15 10h4v11M9 8h2m-2 4h2m-2 4h2"/></svg>
      <span data-dr-editable="project" contenteditable="true">{{PROJECT_NAME}}</span>
    </span>
    <div class="dr-save" role="group" aria-label="Save edits">
      <button class="dr-export" data-action="save-html" title="Download or overwrite this .html file with your saved edits baked in">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/></svg>Export HTML
      </button>
      <span class="dr-status" data-dr-status data-state="saved" aria-live="polite">Saved</span>
      <button class="dr-save-btn" data-action="save" aria-keyshortcuts="Control+S Meta+S" title="Save edits in this browser (Ctrl+S)">
        <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h11l3 3v15H5zM8 3v5h7V3M8 14h8v7H8z"/></svg>Save
      </button>
    </div>
  </div>
</header>
<main class="workspace">
{{WORKSPACE_HTML}}
</main>
<footer class="browser-footer">
  <div class="bf-left">
    <span class="bf-dot" aria-hidden="true"></span>
    <span class="bf-text"><b>Built with DataRipple.</b> {{FOOTER_HOOK}}</span>
  </div>
  <a class="bf-cta" href="https://dataripple.com/contractor-skills#{{SLUG}}" target="_blank" rel="noopener noreferrer">Need more? See RippleCore <svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 18 6M6 6h12v12"/></svg></a>
</footer>
</div>
</div>
<div class="dr-scrim" hidden></div>
<dialog id="drawer" aria-labelledby="panelTitle"><div class="modalbar"><h4 id="panelTitle"></h4><button class="" data-action="close"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5l14 14M19 5 5 19"/></svg>Close</button></div><div id="panel"></div></dialog>
<template id="printButton"><button class="primary" data-action="printPanel"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/></svg>Print or save PDF</button></template>
{{EXTRA_TEMPLATES}}
<div id="printout"></div>
<script src="dataripple-app.js"></script>
</body>
</html>
```

## 2. Shared sidebar block (`<!-- DR-SIDEBAR:START -->` ... `<!-- DR-SIDEBAR:END -->`)

Render ONLY the skills currently present as `*.html` files in the workspace folder, grouped under `Projects`, `Finance & Reports`, and `Marketing` (omit any empty group). Set `aria-current="page"` on the link matching that file's own `data-dr-skill`. Never add `target="_blank"` to sidebar links so clicking a sibling skill opens it in the same browser tab.

```html
<aside class="dr-sidebar" id="dr-sidebar" aria-label="Installed DataRipple skills">
<div class="dr-side-brand">
  <span class="dr-brand-wordmark">
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#5189ad" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15c3-5 7-5 10 0s7 5 6-2"/><path d="M4 9c3-5 7-5 10 0s7 5 6-2" stroke="#15a3c3"/></svg>
    DataRipple
  </span>
</div>
<div class="dr-side-head"><b>DataRipple Skills</b><span class="dr-side-count">{{INSTALLED_COUNT}} installed</span></div>
<div class="dr-side-nav">
  <!-- For each non-empty group (Projects, Finance & Reports, Marketing): -->
  <p class="dr-side-label" id="dr-group-{{GROUP_ID}}">{{GROUP_LABEL}}</p>
  <ul aria-labelledby="dr-group-{{GROUP_ID}}">
    <!-- For each installed skill in that group: -->
    <li><a href="{{TARGET_SLUG}}.html" data-dr-skill-link="{{TARGET_SLUG}}"{{IF_ACTIVE_ARIA_CURRENT}}>{{SKILL_ICON_SVG}}{{TARGET_SHORT_TITLE}}</a></li>
  </ul>
</div>
<p class="dr-side-foot">These pages run from this folder. Click Save to keep your edits in this browser.</p>
</aside>
```

## 3. Canonical skill catalog, icons & custom bottom-line hooks

Use these exact order numbers, sidebar labels, groups, landing-page anchors, and custom bottom-line **Need more?** hooks verbatim:

| Order | Slug | File | Sidebar Label | Group | Crumb Group | Landing URL | Custom Bottom-Line Hook (`{{FOOTER_HOOK}}`) |
|---|---|---|---|---|---|---|---|
| 1 | `schedule` | `schedule.html` | Schedule | Projects | Projects | `https://dataripple.com/contractor-skills#schedule` | Tired of re-exporting PDFs and texting six subs every time a trade slips? RippleCore turns this schedule into a live timeline with sub date confirmations and mobile field check-offs. |
| 2 | `owner-update` | `owner-update.html` | Owner Updates | Projects | Projects | `https://dataripple.com/contractor-skills#owner-update` | Still chasing crew phones every Friday and guessing if the homeowner opened your PDF? RippleCore pulls mobile daily logs straight into live Owner Updates with read receipts and client approvals. |
| 3 | `project-finances` | `project-finances.html` | Project Finances | Projects | Projects | `https://dataripple.com/contractor-skills#project-finances` | Still exporting QuickBooks CSVs by hand and waiting on wet-ink change orders? RippleCore syncs live job costs two-way with QuickBooks, collects e-signed COs, and locks margin visibility by role. |
| 4 | `selections` | `selections.html` | Selections & RFIs | Projects | Projects | `https://dataripple.com/contractor-skills#selections` | Still emailing architects by hand and chasing homeowner approval on every finish overage? RippleCore puts selections, RFI email routing, and submittal reminders in one live client portal. |
| 5 | `punch-list` | `punch-list.html` | Punch List | Projects | Projects | `https://dataripple.com/contractor-skills#punch-list` | Still printing trade lists and chasing proof photos from subs by text? RippleCore lets field crews capture punch items on mobile, notifies trades automatically, and links closeout records to warranty work orders. |
| 6 | `meetings` | `meetings.html` | Meetings | Projects | Meetings | `https://dataripple.com/contractor-skills#meetings` | Tired of pasting transcripts and retyping action items for your crew after every OAC call? RippleCore records meetings automatically and pushes approved tasks straight to your team's live board. |
| 7 | `time-billing` | `time-billing.html` | Time & Billing | Finance & Reports | Finance | `https://dataripple.com/contractor-skills#time-billing` | Still chasing Friday hour texts and re-keying T&M drafts into QuickBooks? RippleCore brings mobile crew clocks, manager approvals, QuickBooks sync, and online invoice payments together. |
| 8 | `seo-audit` | `seo-audit.html` | SEO & Competitors | Marketing | Marketing | `https://dataripple.com/contractor-skills#seo-audit` | A one-time audit won't catch next month's ranking drop or a competitor's new service page. RippleCore monitors local Google rankings every week and publishes approved site updates in one click. |
| 9 | `weekly-briefing` | `weekly-briefing.html` | Weekly Briefing | Finance & Reports | Reports | `https://dataripple.com/contractor-skills#weekly-briefing` | Still copy-pasting Friday updates out of email, Slack, and project sheets by hand? RippleCore gathers weekly signals from your live jobs and delivers scheduled leadership briefings automatically. |
| 10 | `social-reviews` | `social-reviews.html` | Social & Reviews | Marketing | Marketing | `https://dataripple.com/contractor-skills#social-reviews` | Still logging into four apps to post jobsite photos and forgetting to ask happy clients for reviews? RippleCore schedules every channel automatically and sends post-job review requests the day a job closes. |

### Sidebar icon SVG paths (`viewBox="0 0 24 24"`, `class="icon"`)

- `schedule`: `M3 5h18v16H3zM7 2v6m10-6v6M3 10h18M7 14h3m4 0h3m-10 3h3`
- `owner-update`: `M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01`
- `project-finances`: `M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3`
- `selections`: `M3 3h7v18H3zM10 7.5 15 4l5 7-10 7M6.5 17h.01`
- `punch-list`: `M10 6h10M10 12h10M10 18h10M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17`
- `meetings`: `M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5a3 3 0 0 1 0 6M18 15c2 .6 3 2.2 3 5`
- `time-billing`: `M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2`
- `weekly-briefing`: `M5 3h10l4 4v14H5zM14 3v5h5M8 12h8m-8 4h8`
- `seo-audit`: `M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13zM15.5 15.5 21 21`
- `social-reviews`: `M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z`

### Extra modal templates required by `project-finances`

Include these two `<template>` tags in `{{EXTRA_TEMPLATES}}` on `project-finances.html`:

```html
<template id="form"><form><label>Scope of work<input name="scope" required maxlength="90" title="Use words, numbers and simple hyphens."></label><label>Amount in dollars<input name="amount" required type="number" min="1" max="999999" step="1"></label><button type="submit" class="primary">Add to change orders</button></form></template>
<template id="signButton"><button class="" data-action="sign"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h10l4 4v14H5zM14 3v6h5M8 13h8m-8 4h5"/></svg>Sign-off</button></template>
```
