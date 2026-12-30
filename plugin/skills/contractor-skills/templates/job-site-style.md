# Job site: shared style

This is the job site's one shared stylesheet. Write the fenced block below, exactly as it is, to `style.css` in the jobs folder (next to the jobs folder's `index.html`). Don't edit, shorten or reformat it. It loads no fonts, images or scripts, so the pages work offline.

File: style.css

````css
/* Contractor Skills job site. Light, offline, print-friendly. Loads no fonts, images or scripts. */
:root {
  --red: #cc0c1f;
  --red-strong: #a80a19;
  --red-soft: #fbeaec;
  --heading: #0b1220;
  --ink: #18293b;
  --muted: #5a6b7b;
  --faint: #8592a3;
  --page: #ffffff;
  --panel: #eef2f7;
  --panel-2: #f6f8fb;
  --border: #cdd8e8;
  --border-soft: #e3e9f1;
  --blue: #0673a1;
  --blue-soft: #e6f1f6;
  --amber: #8a4b00;
  --amber-soft: #fdf1df;
  --green: #166534;
  --green-soft: #e7f2eb;
  --radius: 10px;
  --font: "Ubuntu", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  --side: 280px;
}
* { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--page); color: var(--ink); font: 16px/1.55 var(--font); }
a { color: var(--ink); text-decoration: underline; text-decoration-color: var(--red); text-underline-offset: 3px; }
a:hover { color: var(--red-strong); }
a:focus-visible, summary:focus-visible { outline: 3px solid var(--red); outline-offset: 2px; border-radius: 4px; }
h1, h2, h3 { color: var(--heading); line-height: 1.2; margin: 0; }
h1 { font-size: 30px; font-weight: 700; letter-spacing: -.01em; }
h2 { font-size: 20px; font-weight: 700; margin: 36px 0 12px; }
h3 { font-size: 16px; font-weight: 700; margin: 20px 0 8px; }
p { margin: 0 0 12px; }
ul, ol { margin: 0 0 12px; padding-left: 22px; }
li { margin: 4px 0; }
code { font-family: var(--mono); font-size: .9em; background: var(--panel-2); border: 1px solid var(--border-soft); border-radius: 4px; padding: 1px 5px; }

/* Layout: sidebar on the left, page on the right */
.shell { display: grid; grid-template-columns: var(--side) minmax(0, 1fr); min-height: 100vh; }
.side { position: sticky; top: 0; height: 100vh; overflow-y: auto; background: var(--panel-2); border-right: 1px solid var(--border); padding: 20px 14px 32px; }
.main { padding: 40px 56px 32px; max-width: 1160px; width: 100%; min-width: 0; }

/* Sidebar */
.brand { display: flex; align-items: center; gap: 10px; padding: 0 8px 16px; text-decoration: none; color: var(--heading); }
.brand svg { width: 34px; height: 34px; flex: none; }
.brand-name { display: flex; flex-direction: column; font-size: 17px; font-weight: 700; line-height: 1.15; }
.brand-name small { font-size: 12px; font-weight: 500; color: var(--muted); letter-spacing: .02em; }
.side-label { margin: 18px 8px 6px; font-size: 11px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.all-jobs { display: block; padding: 8px 10px; border-radius: 8px; font-size: 14px; font-weight: 700; text-decoration: none; color: var(--ink); }
.all-jobs:hover { background: var(--panel); color: var(--ink); }
.all-jobs[aria-current="page"] { background: var(--page); box-shadow: inset 3px 0 0 var(--red); }
.job { margin: 2px 0; border-radius: 8px; }
.job > summary { list-style: none; cursor: pointer; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0 8px; padding: 9px 10px; border-radius: 8px; }
.job > summary::-webkit-details-marker { display: none; }
.job > summary::after { content: "+"; grid-column: 2; grid-row: 1 / span 2; align-self: center; font-weight: 700; color: var(--muted); }
.job[open] > summary::after { content: "\2212"; }
.job > summary:hover { background: var(--panel); }
.job[open] { background: var(--page); border: 1px solid var(--border-soft); }
.job-title { font-size: 14px; font-weight: 700; color: var(--heading); overflow-wrap: anywhere; }
.job-meta { font-size: 12px; color: var(--muted); }
.job ul { list-style: none; margin: 0; padding: 0 6px 8px 14px; }
.job li { margin: 0; }
.job li a { display: block; padding: 5px 8px; border-left: 2px solid var(--border); font-size: 14px; text-decoration: none; color: var(--ink); }
.job li a:hover { background: var(--panel-2); border-left-color: var(--faint); }
.job li a[aria-current="page"] { border-left-color: var(--red); font-weight: 700; color: var(--heading); background: var(--red-soft); }

/* Page header */
.page-head { padding-bottom: 18px; border-bottom: 1px solid var(--border); margin-bottom: 8px; }
.page-head h1 { margin: 0; font-size: 32px; line-height: 1.12; letter-spacing: -.02em; overflow-wrap: anywhere; }
.kicker { margin: 0 0 6px; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--red); }
.meta { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 10px 0 0; color: var(--muted); font-size: 14px; }
.pill { display: inline-block; padding: 1px 10px; border-radius: 999px; background: var(--panel); color: var(--heading); font-size: 13px; font-weight: 700; }
.page-head .status-pill { vertical-align: middle; }

/* Overview: lead with the contract balance and the next real office action. */
.overview-head { padding-bottom: 0; margin-bottom: 0; }
.overview-head .kicker { margin-bottom: 10px; color: var(--red); }
.title-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 16px; }
.overview-head h1 { font-size: 36px; line-height: 1.1; letter-spacing: -.025em; overflow-wrap: anywhere; }
.status-pill { display: inline-flex; align-items: center; min-height: 30px; padding: 3px 12px; border-radius: 999px; background: var(--amber-soft); color: var(--amber); font-size: 13px; line-height: 1.25; font-weight: 700; }
.overview-meta { display: flex; flex-wrap: wrap; gap: 4px 0; margin: 12px 0 0; padding: 0; list-style: none; color: var(--muted); font-size: 14px; }
.overview-meta li { overflow-wrap: anywhere; }
.overview-meta li + li::before { content: "·"; margin: 0 10px; color: var(--faint); }
.overview-top { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 20px; margin-top: 28px; }
.balance-card { min-width: 0; padding: 28px 32px 26px; border-radius: 20px; background: var(--panel-2); box-shadow: inset 0 0 0 1px var(--border-soft); }
.eyebrow { margin: 0; color: var(--muted); font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.balance-amount { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; margin: 8px 0 0; }
.balance-amount strong { color: var(--heading); font-size: 64px; font-weight: 700; line-height: 1; letter-spacing: -.04em; font-variant-numeric: tabular-nums; }
.balance-amount span { color: var(--muted); font-size: 16px; }
.balance-amount span b { color: var(--ink); font-weight: 700; }
.paid-bar { position: relative; display: flex; height: 12px; margin: 24px 0 0; overflow: hidden; border-radius: 999px; background: var(--panel); }
.bar-paid, .bar-owed { display: block; height: 100%; }
.bar-paid { background: var(--ink); }
.bar-owed { background: repeating-linear-gradient(135deg, #f3c9ce 0 6px, #fff 6px 12px); }
.balance-legend { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 12px; margin: 10px 0 0; color: var(--muted); font-size: 14px; }
.balance-legend b { color: var(--heading); font-variant-numeric: tabular-nums; }
.balance-legend .legend-due b { color: var(--red-strong); }
.balance-legend .legend-due.not-given b { color: var(--muted); }
.key-paid, .key-owed { display: inline-block; width: 10px; height: 10px; margin-right: 6px; border-radius: 3px; vertical-align: -1px; }
.key-paid { background: var(--ink); }
.key-owed { background: repeating-linear-gradient(135deg, #dc8791 0 3px, #fff 3px 6px); box-shadow: inset 0 0 0 1px #e7b4ba; }
.money-flag { margin: 12px 0 0; color: var(--red-strong); font-size: 13px; font-weight: 700; }
.next-card { min-width: 0; padding: 24px 24px 12px; border-radius: 20px; background: var(--page); box-shadow: inset 0 0 0 1px var(--border), 0 6px 18px rgb(11 18 32 / .06), 0 1px 3px rgb(11 18 32 / .04); }
.next-card h2 { margin: 0 0 6px; font-size: 18px; }
.next-card ol { margin: 0; padding: 0; list-style: none; counter-reset: next-action; }
.next-card li { margin: 0; border-top: 1px solid var(--border-soft); counter-increment: next-action; }
.next-card li:first-child { border-top: 0; }
.next-card li a, .next-card li > span { display: grid; grid-template-columns: 28px minmax(0, 1fr) auto; gap: 2px 12px; align-items: start; padding: 14px 6px; margin: 0 -6px; border-radius: 12px; text-decoration: none; }
.next-card li a::before, .next-card li > span::before { content: counter(next-action); grid-row: 1 / span 2; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--panel); color: var(--heading); font-size: 13px; font-weight: 700; }
.next-card li:first-child a::before, .next-card li:first-child > span::before { background: var(--red); color: #fff; }
.next-action { color: var(--heading); font-size: 15px; font-weight: 700; line-height: 1.35; }
.next-detail { grid-column: 2 / span 2; color: var(--muted); font-size: 13px; }
.next-amount { color: var(--heading); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.overview-section { margin-top: 56px; }
.section-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 16px; margin: 0 0 16px; }
.section-head h2 { margin: 0; color: var(--heading); font-size: 22px; letter-spacing: -.015em; }
.section-head p, .section-head a { margin: 0; color: var(--muted); font-size: 14px; }
.section-head a { text-decoration-color: var(--red); text-underline-offset: 3px; }
.lifecycle { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 0; margin: 0; padding: 0; list-style: none; }
.lifecycle li { position: relative; min-width: 0; padding: 0 8px 0 0; }
.lifecycle li::before { position: absolute; top: 13px; left: 28px; right: 0; height: 2px; background: var(--ink); content: ""; }
.lifecycle li:last-child::before { display: none; }
.lifecycle li[data-state="current"]::before, .lifecycle li[data-state="next"]::before, .lifecycle li[data-state="skipped"]::before { background: repeating-linear-gradient(90deg, var(--border) 0 4px, transparent 4px 8px); }
.step-dot { position: relative; z-index: 1; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--ink); color: #fff; }
.lifecycle li[data-state="done"] .step-dot::after { content: "✓"; font-size: 15px; font-weight: 700; }
.lifecycle li[data-state="current"] .step-dot { background: var(--page); box-shadow: inset 0 0 0 2px var(--red), 0 0 0 5px var(--red-soft); }
.lifecycle li[data-state="current"] .step-dot::after { width: 10px; height: 10px; border-radius: 50%; background: var(--red); content: ""; }
.lifecycle li[data-state="next"] .step-dot, .lifecycle li[data-state="skipped"] .step-dot { background: var(--page); box-shadow: inset 0 0 0 2px var(--border); }
.lifecycle li[data-state="skipped"] .step-dot { opacity: .7; }
.lifecycle li b { display: block; margin-top: 12px; color: var(--heading); font-size: 14px; line-height: 1.3; overflow-wrap: anywhere; }
.lifecycle li[data-state="current"] b { color: var(--red-strong); }
.lifecycle li[data-state="next"] b, .lifecycle li[data-state="skipped"] b { color: var(--muted); font-weight: 500; }
.step-status, .step-detail { display: block; margin-top: 3px; color: var(--muted); font-size: 12px; line-height: 1.35; overflow-wrap: anywhere; }
.step-status { font-weight: 700; }
.lifecycle li[data-state="skipped"] .step-status { color: var(--faint); }
.photo-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin: 0; }
.inspection-photo { min-width: 0; margin: 0; }
.inspection-photo a { display: block; text-decoration: none; }
.photo-frame { position: relative; display: block; aspect-ratio: 4 / 3; overflow: hidden; border-radius: 10px; background: var(--panel); box-shadow: 0 1px 2px rgb(11 18 32 / .04); }
.photo-frame img { display: block; width: 100%; height: 100%; object-fit: cover; }
.finding-flag { position: absolute; top: 10px; left: 10px; padding: 2px 9px; border-radius: 999px; background: var(--page); color: var(--red-strong); font-size: 12px; font-weight: 700; }
.finding-flag.soon { color: var(--amber); }
.finding-flag.monitor { color: var(--green); }
.inspection-photo figcaption { padding: 10px 2px 0; }
.inspection-photo figcaption b { display: block; color: var(--heading); font-size: 14px; line-height: 1.35; overflow-wrap: anywhere; }
.inspection-photo figcaption span { display: block; margin-top: 2px; color: var(--faint); font-family: var(--mono); font-size: 12px; overflow-wrap: anywhere; }
.overview-lower { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 40px; align-items: start; }
.contract-ledger { width: 100%; border-collapse: collapse; font-size: 15px; }
.contract-ledger th, .contract-ledger td { padding: 11px 0; border-bottom: 1px solid var(--border-soft); text-align: left; vertical-align: baseline; font-weight: 400; overflow-wrap: anywhere; }
.contract-ledger td { padding-left: 16px; color: var(--heading); text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.contract-ledger .ledger-total th, .contract-ledger .ledger-total td { border-bottom-color: var(--border); color: var(--heading); font-weight: 700; }
.contract-ledger .ledger-gap th, .contract-ledger .ledger-gap td { padding-top: 22px; }
.contract-ledger .ledger-balance th, .contract-ledger .ledger-balance td { padding: 16px 0 6px; border-top: 2px solid var(--ink); border-bottom: 0; color: var(--red-strong); font-size: 18px; font-weight: 700; }
.contract-ledger .ledger-balance td { padding-left: 16px; }
.job-pages { margin: 0; padding: 0; border-top: 1px solid var(--border-soft); list-style: none; }
.job-pages li { margin: 0; border-bottom: 1px solid var(--border-soft); }
.job-pages a { display: block; padding: 13px 8px; margin: 0 -8px; border-radius: 10px; text-decoration: none; }
.job-pages a:hover { background: var(--panel-2); }
.job-pages b, .job-pages span { display: block; }
.job-pages b { color: var(--heading); font-size: 15px; }
.job-pages span { color: var(--muted); font-size: 13px; overflow-wrap: anywhere; }
.calculation-note { margin-top: 56px; padding: 18px 20px; border-radius: 10px; background: var(--panel-2); color: var(--muted); font-size: 13px; line-height: 1.55; }
.calculation-note h2 { margin: 0 0 6px; color: var(--ink); font-size: 13px; }
.calculation-note p { margin: 0; }
.job-index-cards { margin-top: 24px; }
.job-index-card { display: block; height: 100%; padding: 18px 20px; border: 1px solid var(--border-soft); border-radius: 14px; background: var(--page); text-decoration: none; box-shadow: 0 1px 2px rgb(11 18 32 / .04); }
.job-index-card:hover { border-color: var(--red); background: var(--panel-2); }
.job-index-card b, .job-index-card > span { display: block; }
.job-index-card b { color: var(--heading); font-size: 18px; overflow-wrap: anywhere; }
.job-index-card > span { margin-top: 4px; color: var(--muted); font-size: 14px; overflow-wrap: anywhere; }
.job-index-card .status-pill { display: inline-flex; width: fit-content; margin-top: 12px; }
.job-index-money { display: flex !important; flex-wrap: wrap; justify-content: space-between; gap: 6px 18px; margin-top: 16px !important; padding-top: 12px; border-top: 1px solid var(--border-soft); color: var(--heading) !important; font-variant-numeric: tabular-nums; }
.job-index-money span { overflow-wrap: anywhere; }

/* Labels that must not be missed */
.label { margin: 18px 0 0; padding: 12px 14px; border-left: 4px solid var(--red); background: var(--red-soft); border-radius: 0 var(--radius) var(--radius) 0; color: var(--heading); font-weight: 700; }
.label span { display: block; margin-top: 2px; font-weight: 400; color: var(--ink); font-size: 14px; }
.note { margin: 14px 0; padding: 10px 14px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel-2); font-size: 14px; }
.empty { padding: 18px; border: 1px dashed var(--border); border-radius: var(--radius); color: var(--muted); background: var(--panel-2); }

/* Facts, numbers and page cards */
.facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0 24px; margin: 0; }
.facts div { padding: 10px 0; border-bottom: 1px solid var(--border-soft); }
.facts dt { font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--muted); }
.facts dd { margin: 2px 0 0; color: var(--heading); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 12px; margin: 16px 0 0; }
.stat { padding: 14px 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--page); }
.stat b { display: block; font-size: 24px; color: var(--heading); font-variant-numeric: tabular-nums; }
.stat span { font-size: 13px; color: var(--muted); }
.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; padding: 0; list-style: none; }
.cards li { margin: 0; }
.cards a { display: block; height: 100%; padding: 14px 16px; border: 1px solid var(--border); border-radius: var(--radius); text-decoration: none; background: var(--page); }
.cards a:hover { border-color: var(--red); background: var(--panel-2); color: var(--ink); }
.cards b { display: block; color: var(--heading); }
.cards span { display: block; margin-top: 2px; font-size: 14px; color: var(--muted); }

/* Tables */
.table-wrap { overflow-x: auto; margin: 8px 0 12px; border: 1px solid var(--border); border-radius: var(--radius); }
table { width: 100%; border-collapse: collapse; font-size: 14px; }
th, td { padding: 9px 12px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--border-soft); }
thead th { background: var(--panel); color: var(--heading); font-size: 12px; letter-spacing: .04em; text-transform: uppercase; white-space: nowrap; }
tbody tr:last-child td { border-bottom: 0; }
.num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.group-head th { background: var(--panel-2); color: var(--heading); font-size: 13px; text-transform: none; letter-spacing: 0; border-top: 1px solid var(--border); }
tfoot td, tfoot th { background: var(--panel-2); font-weight: 700; color: var(--heading); border-top: 1px solid var(--border); border-bottom: 0; }
tfoot .grand td, tfoot .grand th { font-size: 16px; background: var(--panel); }
.to-price td { color: var(--muted); font-style: italic; }

/* Tags */
.tag { display: inline-block; padding: 1px 8px; border-radius: 999px; font-size: 12px; font-weight: 700; white-space: nowrap; background: var(--panel); color: var(--heading); }
.tag.urgent, .tag.to-price { background: var(--red-soft); color: var(--red-strong); }
.tag.soon, .tag.estimate { background: var(--amber-soft); color: var(--amber); }
.tag.monitor, .tag.pricebook { background: var(--green-soft); color: var(--green); }
.tag.obs { background: var(--blue-soft); color: var(--blue); }
.tag.inf { background: var(--amber-soft); color: var(--amber); }
.tag.high { background: var(--green-soft); color: var(--green); }
.tag.medium { background: var(--amber-soft); color: var(--amber); }
.tag.low { background: var(--red-soft); color: var(--red-strong); }
.tag.draft, .tag.due { background: var(--amber-soft); color: var(--amber); }
.tag.approved, .tag.paid { background: var(--green-soft); color: var(--green); }

/* Inputs: media, notes, questions */
.media { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 14px; margin: 8px 0 12px; }
.media figure { margin: 0; border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; background: var(--page); }
.media img, .media video { display: block; width: 100%; height: 180px; object-fit: cover; background: var(--panel); }
.media figcaption { padding: 8px 10px; font-size: 13px; color: var(--muted); }
.media figcaption b { display: block; color: var(--heading); font-family: var(--mono); font-size: 12px; overflow-wrap: anywhere; }
.files { list-style: none; padding: 0; }
.files li { padding: 8px 12px; border: 1px solid var(--border-soft); border-radius: 8px; margin: 6px 0; }
.quote { margin: 8px 0 12px; padding: 12px 16px; border-left: 3px solid var(--border); background: var(--panel-2); white-space: pre-wrap; font-size: 14px; }
.qa { list-style: none; padding: 0; counter-reset: qa; }
.qa li { counter-increment: qa; margin: 0 0 10px; padding: 12px 14px; border: 1px solid var(--border-soft); border-radius: var(--radius); }
.qa .q { font-weight: 700; color: var(--heading); }
.qa .q::before { content: "Q" counter(qa) ". "; color: var(--red); }
.qa .a { margin-top: 4px; }
.qa .a::before { content: "Answer: "; font-weight: 700; color: var(--muted); }

/* Scope */
.scope li { padding: 4px 0; }
.not-scope { list-style: none; padding: 0; }
.not-scope li { position: relative; padding: 6px 0 6px 26px; border-bottom: 1px solid var(--border-soft); }
.not-scope li::before { content: "\2715"; position: absolute; left: 4px; top: 6px; color: var(--red); font-weight: 700; }

/* After illustration */
.illustration { margin: 16px 0; border: 1px solid var(--border); border-radius: var(--radius); background: var(--panel-2); overflow: hidden; }
.illustration svg { display: block; width: 100%; height: auto; }
.illustration figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 16px; padding: 10px 14px; border-top: 1px solid var(--border); background: var(--page); font-size: 13px; color: var(--muted); }
.illustration figcaption b { color: var(--red-strong); letter-spacing: .02em; }

/* Change orders and invoices: one document per block, signature lines */
.doc { margin: 28px 0 0; padding: 18px 20px; border: 1px solid var(--border); border-radius: var(--radius); }
.doc > h2:first-child { margin-top: 0; }
.sign { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px; margin: 24px 0 8px; }
.sign div { padding-top: 34px; border-bottom: 1px solid var(--ink); font-size: 13px; color: var(--muted); }
/* Footer */
.foot { margin-top: 48px; padding-top: 14px; border-top: 1px solid var(--border-soft); font-size: 12px; color: var(--faint); }
.foot a { color: var(--muted); text-decoration-color: var(--border); }

/* Small screens: sidebar on top */
@media (max-width: 860px) {
  .shell { display: block; }
  .side { position: relative; height: auto; overflow: visible; border-right: 0; border-bottom: 1px solid var(--border-soft); padding: 14px 18px 12px; }
  .brand { padding: 0 0 10px; }
  .side-label, .job:not([open]), .job > summary { display: none; }
  .all-jobs { position: absolute; top: 18px; right: 14px; font-size: 13px; }
  .job[open] { background: none; border: 0; box-shadow: none; }
  .job ul { display: flex; flex-wrap: wrap; gap: 6px; padding: 0; }
  .job li a { padding: 4px 10px; border: 0; border-radius: 999px; background: var(--page); box-shadow: inset 0 0 0 1px var(--border-soft); font-size: 13px; }
  .job li a[aria-current="page"] { box-shadow: inset 0 0 0 1px #e9aeb5; }
  .main { padding: 24px 18px; }
  .overview-top, .overview-lower { grid-template-columns: minmax(0, 1fr); }
  .overview-lower { gap: 48px; }
  .lifecycle { grid-template-columns: minmax(0, 1fr); gap: 0; }
  .lifecycle li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 0 14px; padding: 0 0 18px; }
  .lifecycle li::before { top: 28px; bottom: 0; left: 13px; right: auto; width: 2px; height: auto; background: var(--ink); }
  .lifecycle li[data-state="current"]::before, .lifecycle li[data-state="next"]::before, .lifecycle li[data-state="skipped"]::before { background: repeating-linear-gradient(180deg, var(--border) 0 4px, transparent 4px 8px); }
  .lifecycle li .step-dot { grid-row: 1 / span 3; }
  .lifecycle li b { margin-top: 3px; }
  .step-status, .step-detail { grid-column: 2; }
  .lifecycle li:last-child { padding-bottom: 0; }
  .photo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 12px; }
  h1 { font-size: 24px; }
}
@media (max-width: 520px) {
  .main { padding: 22px 14px; }
  .overview-head h1 { font-size: 28px; }
  .balance-card { padding: 22px 20px 20px; }
  .balance-amount strong { max-width: 100%; font-size: clamp(34px, 12vw, 48px); overflow-wrap: anywhere; }
  .next-card { padding: 20px 18px 8px; }
  .next-card li a, .next-card li > span { grid-template-columns: 26px minmax(0, 1fr); }
  .next-amount { grid-column: 2; white-space: normal; }
  .overview-section { margin-top: 44px; }
  .contract-ledger { font-size: 14px; }
  .contract-ledger .ledger-balance th, .contract-ledger .ledger-balance td { font-size: 17px; }
  .balance-legend { flex-direction: column; gap: 2px; }
  .overview-meta { flex-direction: column; gap: 2px; }
  .overview-meta li + li::before { content: none; }
  .job-index-money { flex-direction: column; }
}

/* Print: Letter paper, no sidebar, keep labels and tags readable */
@page { size: Letter; margin: 0.6in 0.6in 0.7in; }
@media print {
  body { font-size: 11pt; background: #fff; }
  .shell { display: block; }
  .side { display: none !important; }
  .foot { display: none !important; }
  .main { padding: 0; max-width: none; }
  h2 { margin-top: 22pt; break-after: avoid; }
  a { color: inherit; text-decoration: none; }
  .table-wrap { overflow: visible; border-color: #999; }
  tr, figure, .stat, .qa li, .cards li { break-inside: avoid; }
  thead { display: table-header-group; }
  .label, .tag, thead th, tfoot td, tfoot th, .group-head th { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .media img, .media video { height: 2.2in; }
  .cards a { border-color: #999; }
  .doc { break-before: page; border: 0; padding: 0; margin: 0; }
  .sign { break-inside: avoid; }
  .overview-top { grid-template-columns: 1.3fr 1fr; gap: 14pt; margin-top: 14pt; }
  .overview-top { break-inside: avoid; }
  .balance-card, .next-card { padding: 14pt; border: 1px solid #999; box-shadow: none; }
  .balance-amount strong { font-size: 36pt; }
  .overview-section { margin-top: 22pt; break-inside: avoid; }
  .photo-grid { gap: 10pt; }
  .photo-frame { border: 1px solid #999; box-shadow: none; }
  .overview-lower { grid-template-columns: 1.25fr 1fr; gap: 20pt; break-inside: avoid; }
  .lifecycle li { break-inside: avoid; }
  .calculation-note { border: 1px solid #999; break-inside: avoid; }
  .paid-bar, .bar-paid, .bar-owed, .step-dot, .status-pill, .finding-flag, .key-paid, .key-owed, .job li a[aria-current="page"] { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
````
