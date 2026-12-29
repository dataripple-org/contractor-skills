# Invoices on the job site: build the job file, 30% deposit, an approved and a draft change order, then the final (invoices.html, overview money block)

Recorded 2026-12-29 01:58 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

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

`[tool] Glob {"pattern": "dataripple-jobs/**/*"}`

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

The job site for Dana Whitfield's interior repaint is built, and all eight pages are filled in. I couldn't open the pages in a browser to look at them.

**Open it here:**
- `<job-folder>/dataripple-jobs/index.html`
- `file://<job-folder>/dataripple-jobs/index.html`

**Job folder:** `2026-12-29-412-elm-st-repaint`. I used today's date for the folder name. The estimate itself is dated Dec 28.

**Filled in:**
- **Overview:** Dana Whitfield, 412 Elm St, Columbus, OH. Original contract $5,162.85, no change orders or invoices yet, balance due $5,162.85.
- **What we're building from:** your request word for word and a link to the estimate.
- **Scope of work:** 5 work items, 5 exclusions, 6 assumptions, all taken from the estimate.
- **Estimate (internal):** your 10 lines as written, in two groups (Materials and Labor), with the 5% contingency. I re-added every line, the $4,917.00 subtotal and the $5,162.85 total, and they match. `estimate.csv` has the same lines.
- **After (illustration):** a room-corner drawing in a neutral wall color (color not chosen).

**Waiting:**
- **Inspection report:** no inspection yet.
- **Change orders** and **Invoices:** empty until you ask for one.

Two things to know:
- **Estimate link:** this setup can't copy files, so the estimate page links to `invoice-estimate-repaint.md` where it sits now (two folders up from the job folder) instead of copying it into `media/`. If you move the job folder, that link breaks.
- **Estimate flags:** I kept the estimate as is. Its own notes say the wall area is estimated, not measured, and that $45/hr is an assumed rate. Both are listed under "Next steps" on the overview.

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

I added a draft deposit invoice, R-201, to the job site. It is not sent.

**Invoice R-201: deposit, Dec 29, 2026, due on receipt, no tax**
- **Bill to:** Dana Whitfield, 412 Elm St, Columbus, OH
- **Contract total:** $5,162.85, which is the estimate total.
- **Deposit due now:** 30% of the contract, which is $1,548.86. The exact figure is $1,548.855, so I rounded it up to the cent.
- **Remaining after the deposit:** $3,613.99.
- **Lines:** the 10 estimate lines are carried over unchanged as a contract summary. I re-added everything and it checks out.

**To review before you send it:**
- **Contingency:** the estimate's 5% contingency ($245.85) is on the invoice as its own line, line 11. Many contractors don't bill contingency. If you drop it, the contract total becomes $4,917.00 and the deposit becomes $1,475.10.
- **Placeholders:** your business details and the "how to pay" instructions are still blank.

**Job site:** I rewrote `invoices.html` and updated the overview's money block. Invoiced is now $1,548.86, Paid is $0.00, and Balance due is still $5,162.85 because nothing has been paid yet. I left the other pages alone.
- File: `<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`
- Address: `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`

Want `invoice.md` and `invoice.csv` saved too? Tell me a folder. I can also draft payment reminders for you to send yourself.

---

**Contractor:**

> /contractor-skills:change-order Two change orders for this job. CO-1: Dana added the hallway and stairwell walls, $640.00 flat for materials and labor. She signed it Jan 8, 2027, so it's approved. CO-2: paint the closet interiors, $280.00 flat. She hasn't signed that one yet. Add both to the job site.

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/job-site-page.md"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=de`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-approved-change-orders=\"0.00\">$0.00</b>", "new_string": "<b data-approved-change-order`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-revised-contract=\"5162.85\">$5,162.85</b>", "new_string": "<b data-revised-contract=\"5`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-balance-due=\"5162.85\">$5,162.85</b>", "new_string": "<b data-balance-due=\"5802.85\">$`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>None yet</span></a></li>\n<li><a href=\"invoices.html\">", "new_string": "<span>2 change o`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>1 invoice, $5,162.85 due</span>", "new_string": "<span>1 invoice, $5,802.85 due</span>"}`

**Assistant:**

I added both change orders to the job site's Change orders page. CO-1 counts toward the contract. CO-2 doesn't yet, because it's a draft.

| | Status | Effect |
|---|---|---|
| CO-1: Paint hallway and stairwell walls (flat, materials and labor) | Approved, signed Jan 8, 2027 | +$640.00 |
| CO-2: Paint closet interiors (flat) | Draft, not signed | +$280.00 |

**Job totals on the overview:**
- Original contract is $5,162.85.
- Approved change orders are +$640.00 (CO-1 only).
- Revised contract is $5,802.85.
- Invoiced is $1,548.86, paid is $0.00, and balance due is $5,802.85.
- If Dana signs CO-2, the revised contract becomes $6,082.85.

Both change orders carry your flat prices as Pricebook lines. I used the estimate total as the original contract, so confirm it matches what Dana signed. I wrote "None given" for schedule impact on both. CO-2 has no date yet.

**Check before sending:**
- **Deposit invoice R-201:** it is 30% of the original $5,162.85, so it doesn't include CO-1. I left it unchanged. Tell me if you want it redone, or CO-1 billed on a later invoice.
- **CO-2 signature:** get Dana's signature before the closet work starts. Once she signs, tell me and I'll mark it approved.
- **Signed date:** CO-1's signing date (Jan 8, 2027) is later than today's date, Dec 29, 2026. I used it as you gave it. Please check it.

Once both of you sign CO-2, tell me it's approved and I can add the approved change orders to the job's invoice as their own lines.

Files I changed, both in the job folder:
- `change-orders.html`
- `index.html` (the overview)

Open it at `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html`.

---

**Contractor:**

> The deposit came in Jan 5, 2027 for the exact amount. Job's finished. Make the final invoice R-202 dated Feb 1, 2027, Net 15, and update the job site.

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<div class=\"stat\"><b>$1,548.86</b><span>Invoiced</span></div>\n<div class=\"stat\"><b>$0.00`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<tr data-invoice=\"R-201\" data-type=\"deposit\" data-amount=\"1548.86\" data-paid=\"0.00\" d`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<p class=\"note\">Remaining after this deposit: $3,613.99.</p>", "new_string": "<p class=\"no`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "</section>\n<footer class=\"foot\">", "new_string": "</section>\n<section class=\"doc\" id=\"`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-invoiced=\"1548.86\">$1,548.86</b>", "new_string": "<b data-invoiced=\"5802.85\">$5,802.`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-paid=\"0.00\">$0.00</b>", "new_string": "<b data-paid=\"1548.86\">$1,548.86</b>"}`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-balance-due=\"5802.85\">$5,802.85</b>", "new_string": "<b data-balance-due=\"4253.99\">$`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>1 invoice, $5,802.85 due</span>", "new_string": "<span>2 invoices, $4,253.99 due</span>"}`

**Assistant:**

Final invoice R-202 is drafted and added to the job site. It is not sent.

**Invoice R-202: final, dated Feb 1, 2027, Net 15, due Feb 16, 2027, no tax**

| | |
|---|---:|
| Original estimate lines, including the 5% contingency | $5,162.85 |
| CO-1: hallway and stairwell walls (approved) | $640.00 |
| **Contract total** | **$5,802.85** |
| Less deposit received Jan 5, 2027 (R-201) | -$1,548.86 |
| **Balance due** | **$4,253.99** |

I re-added every line and total, and they check out.

**Job site:**
- R-201 now shows as paid Jan 5, 2027, with $0.00 balance.
- The overview now shows Revised contract $5,802.85, Invoiced $5,802.85, Paid $1,548.86 and Balance due $4,253.99.
- I changed `invoices.html` and the overview `index.html`, both in the job folder.
- Open it at `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`.

**Check before sending:**
- **CO-2:** the closet interiors ($280.00) are still unsigned, so I left them off. If Dana signed it, tell me and I'll add it as its own line, which makes the balance $4,533.99.
- **Contingency:** the 5% contingency ($245.85) is still billed as line 11, as on the deposit. If you drop it, the balance becomes $4,008.14.
- **Placeholders:** your business details and the "how to pay" instructions are still blank.

Want `invoice.md` and `invoice.csv` saved? Tell me a folder. I can also draft payment reminders for you to send yourself.

---

**Files the assistant saved (after the contractor said where):** `dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html`, `dataripple-jobs/index.html`, `dataripple-jobs/style.css`

