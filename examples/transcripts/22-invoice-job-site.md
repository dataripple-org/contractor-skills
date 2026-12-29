# Invoices on the job site: build the job file, then a 30% deposit, then the final (invoices.html, overview money block)

Recorded 2026-12-29 01:35 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:tasks, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:job-site Make the job file for this interior repaint. The estimate is in invoice-estimate-repaint.md, use it as is. Customer Dana Whitfield, 412 Elm St, Columbus, OH. Save the job site in ./dataripple-jobs.

`[tool] Skill {"skill": "contractor-skills:contractor-skills", "args": "Job site section: Make the job file for this interior repaint. The estimate is in invoice-estimate-repaint.md, use it as is. Customer Dana Whitfield, 412 Elm St, `

`[tool] Glob {"pattern": "**/*"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site.md"}`

`[tool] Read {"file_path": "<job-folder>/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-style.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-pages.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-illustration.md"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/style.css", "content": "/* Contractor Skills job site. Light, offline, print-friendly. Loads no fonts, images or scripts. */\n:root {\n  --red: #cc0c1f;\n  --red-strong: #a80a1`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\n\"Interior wall paint, mid-grade, 2 coats (3,800 sq ft x 2 / 350 sq `

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta `

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=devic`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=de`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

**Assistant:**

I built the job file for Dana Whitfield's interior repaint. I couldn't open it in a browser here, so I haven't looked at the pages.

Open it here:
- **Path:** `<job-folder>/dataripple-jobs/index.html`
- **Browser address:** `file://<job-folder>/dataripple-jobs/index.html`

I made one job folder, `2026-12-29-412-elm-st-repaint`. I used your estimate as is.

**Filled in:**
- **Overview:** customer, address, and the money numbers. The original contract is the estimate total, $5,162.85. Nothing is invoiced or paid, so the balance due is the same $5,162.85.
- **What we're building from:** your estimate file and your request word for word. I asked no questions.
- **Scope of work:** six work items, the not-in-scope list and the assumptions, all taken from your estimate.
- **Estimate (internal):** all 10 lines, with no lines left to price, and `estimate.csv` alongside it. I re-added the math and it checks: materials $1,542.00, labor $3,375.00, subtotal $4,917.00, 5% contingency $245.85, total $5,162.85.
- **After (illustration):** a room-corner drawing with neutral wall colors, since no colors were chosen. Ceilings are in the scope but don't show in that view, and the page says so.

**Waiting for later:**
- **Inspection report:** empty until you have photos from a site visit.
- **Change orders and invoices:** empty until you add one.

- **File link, not copy:** I had no way to copy files here. The inputs page links your estimate from where it sits (`../../invoice-estimate-repaint.md`) instead of keeping a copy in `media/`. If you move the dataripple-jobs folder, copy that file in and fix the link.
- **Estimate numbers:** wall area (3,800 sq ft), ceiling area (1,400 sq ft), the 75 labor hours and the $45/hr rate are all assumptions from your estimate. I carried them over as written. The overview lists these as next steps.

It prints on Letter paper from the browser's Print command, and the sidebar doesn't print.

---

**Contractor:**

> /contractor-skills:invoice Make a 30% deposit invoice for this job from the estimate total: invoice R-201 dated Dec 29, 2026, due on receipt, no tax. Add it to the job site.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/job-site-page.md"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<div class=\"stat\"><b data-invoiced=\"0.00\">$0.00</b>", "new_string": "<div class=\"stat\"><b `

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>None yet</span></a></li>\n<li><a href=\"after.html\">", "new_string": "<span>1 invoice, $5`

**Assistant:**

I added invoice R-201 to the job file as a draft. Nothing was sent.

**Invoice R-201 (draft)**
- **Bill to:** Dana Whitfield, 412 Elm St, Columbus, OH
- **Date and terms:** Dec 29, 2026, due on receipt, no tax
- **Type:** deposit, 30% of the $5,162.85 contract total
- **Deposit due now:** **$1,548.86**. That is 30% of $5,162.85, which comes to $1,548.855, rounded to the cent.
- **Remaining after the deposit:** $3,613.99

The page shows the 10 estimate lines unchanged as a contract summary, plus the 5% contingency line. I re-added the math and it checks.

**Flags**
- **Contingency:** the contract total includes the estimate's 5% contingency ($245.85). If you don't bill contingency, the contract total is $4,917.00 and the 30% deposit is $1,475.10. Tell me if you want it that way and I'll redo it.
- **Placeholders:** you didn't give payment instructions, so the page says `[How to pay: add your payment instructions]`. Your business name and contact details aren't on it either.
- **Estimate status:** the estimate is a draft with best-guess prices. Confirm Dana agreed to it before you bill the deposit.

**Job file updates**
- **Invoices page:** `invoices.html` now holds the summary table and the full R-201 invoice.
- **Overview:** Invoiced is $1,548.86, Paid is $0.00, and Balance due is $5,162.85. I recorded no payment because you didn't tell me about one. The Invoices card on the overview now reads "1 invoice, $5,162.85 due".
- **Address:** `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`

I didn't save a separate `invoice.md` or `invoice.csv`. I can save them to a folder you name.

---

**Contractor:**

> The deposit came in Jan 5, 2027 for the exact amount. Job's finished. Make the final invoice R-202 dated Feb 1, 2027, Net 15, and update the job site.

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<div class=\"stat\"><b data-invoiced=\"1548.86\">$1,548.86</b><span>Invoiced</span></div>\n<d`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<tr data-invoice=\"R-201\" data-type=\"deposit\" data-amount=\"1548.86\" data-paid=\"0.00\" d`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": " Balance due at the top is the revised contract minus payments received; no payments have bee`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<p class=\"note\">Remaining after this deposit: $3,613.99.</p>", "new_string": "<p class=\"no`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "</section>\n<footer class=\"foot\">", "new_string": "</section>\n<section class=\"doc\" id=\"`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<div class=\"stat\"><b data-invoiced=\"1548.86\">$1,548.86</b><span>Invoiced</span></div>\n<div `

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "1 invoice, $5,162.85 due", "new_string": "2 invoices, $3,613.99 due"}`

**Assistant:**

Final invoice R-202 is drafted and added to the job site. Nothing was sent.

**Invoice R-202 (final), dated Feb 1, 2027, Net 15, due Feb 16, 2027**
- Contract total: $5,162.85, with no tax and no change orders
- Less deposit received Jan 5, 2027 (R-201): -$1,548.86
- **Balance due: $3,613.99**

**Job site changes**
- **R-201:** now shows Paid. The deposit was the exact amount, so its balance is $0.00. I counted that payment once, under R-201.
- **R-202:** added with the same 10 estimate lines and the contingency line, plus a Draft tag.
- **Overview and Invoices page:** Invoiced is $5,162.85 (R-201 $1,548.86 plus R-202 $3,613.99). Paid is $1,548.86 and Balance due is $3,613.99. These match to the cent.
- **Address:** `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`

**Please check**
- **Contingency:** R-202 bills the 5% contingency ($245.85), as R-201 did. If you'd rather not bill it on a finished job, the contract total is $4,917.00 and the balance is $3,368.14. Tell me and I'll redo it.
- **Change orders:** none are on the invoice because you didn't give me any approved ones. If extra work was done, send me the approved change order and I'll add it.
- **Placeholders:** payment instructions and your business details are still blank.

I can also draft payment reminders for R-202, for you to send yourself. I can save `invoice.md` and `invoice.csv` to a folder you name.

---

**Files the assistant saved (after the contractor said where):** `dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html`, `dataripple-jobs/index.html`, `dataripple-jobs/style.css`

