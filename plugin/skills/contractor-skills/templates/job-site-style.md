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
.main { padding: 36px 48px 28px; max-width: 980px; width: 100%; }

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
.kicker { margin: 0 0 6px; font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--red); }
.meta { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 10px 0 0; color: var(--muted); font-size: 14px; }
.pill { display: inline-block; padding: 1px 10px; border-radius: 999px; background: var(--panel); color: var(--heading); font-size: 13px; font-weight: 700; }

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
  .side { position: static; height: auto; border-right: 0; border-bottom: 1px solid var(--border); }
  .main { padding: 24px 18px; }
  h1 { font-size: 24px; }
}

/* Print: Letter paper, no sidebar, keep labels and tags readable */
@page { size: Letter; margin: 0.6in 0.6in 0.7in; }
@media print {
  body { font-size: 11pt; background: #fff; }
  .shell { display: block; }
  .side { display: none; }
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
  .foot { display: none; }
}
````
