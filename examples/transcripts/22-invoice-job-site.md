# Invoices on the job site: build the job file, 30% deposit, an approved and a draft change order, then the final (invoices.html, overview money block)

Recorded 2026-12-29 02:30 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:job-site Make the job file for this interior repaint. The estimate is in invoice-estimate-repaint.md, use it as is. Customer Dana Whitfield, 412 Elm St, Columbus, OH. Save the job site in ./dataripple-jobs.

`[tool] Skill {"skill": "contractor-skills:contractor-skills", "args": "Job site section: Make the job file for this interior repaint. The estimate is in invoice-estimate-repaint.md, use it as is. Customer Dana Whitfield, 412 Elm St, `

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site.md"}`

`[tool] Glob {"pattern": "**/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<job-folder>/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-style.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-pages.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-illustration.md"}`

`[tool] Glob {"pattern": "dataripple-jobs/**"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/style.css", "content": "/* Contractor Skills job site. Light, offline, print-friendly. Loads no fonts, images or scripts. */\n:root {\n  --red: #cc0c1f;\n  --red-strong: #a80a1`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\n\"Interior wall paint, mid-grade, 2 coats\",22,gal,40.00,880.00,Esti`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta `

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

**Assistant:**

Overview and folder index are written. Now the other seven pages.

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=devic`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=de`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

**Assistant:**

Now the estimate and After pages.

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

**Assistant:**

The job file for Dana Whitfield's interior repaint is saved. I didn't open it in a browser to check how it looks. I re-added the estimate by hand: materials $1,542.00, labor $3,375.00, subtotal $4,917.00, 5% contingency $245.85, total **$5,162.85**. It matches your estimate file and the CSV.

**Open it here:**
- `<job-folder>/dataripple-jobs/index.html`
- `file://<job-folder>/dataripple-jobs/index.html`

**Job folder:** `2026-12-29-412-elm-st-repaint`

**Pages filled in:**
- **Overview:** Dana Whitfield, 412 Elm St, Columbus, OH, with the estimate total as the original contract and a $5,162.85 balance due. The note says to confirm it matches what she signed.
- **What we're building from:** your request word for word. It links `invoice-estimate-repaint.md` from where it sits, because this host can't copy files. If you move or rename that file, the link breaks.
- **Scope of work:** five work items, eight "not in scope" items, and the assumptions from your estimate.
- **Estimate (internal):** all 10 lines, labeled "Internal estimate - not a customer quote". I also saved `estimate.csv`.
- **After (illustration):** a generic room corner with freshly painted walls. Paint color isn't chosen, so it uses neutral tones.

**Pages waiting:**
- **Inspection report:** empty, because there was no site visit or photos.
- **Change orders** and **Invoices:** empty until you add one.

Your estimate flags the following. I carried them into the overview's next steps:
- Wall square footage is estimated from floor area, not measured.
- The $45/hr labor rate is an assumed loaded rate.
- Trim and doors are excluded.
- A pre-1978 house needs lead-safe prep.

The pages print on Letter paper from the browser's Print command, and the sidebar doesn't print.

---

**Contractor:**

> /contractor-skills:invoice Make a 30% deposit invoice for this job from the estimate total: invoice R-201 dated Dec 29, 2026, due on receipt, no tax. Add it to the job site.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/job-site-page.md"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<div class=\"stat\"><b data-invoiced=\"0.00\">$0.00</b>", "new_string": "<div class=\"stat\"><b `

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>None yet</span></a></li>\n<li><a href=\"after.html\">", "new_string": "<span>1 invoice, $5`

**Assistant:**

I added invoice R-201, a 30% deposit invoice, to the job site as a draft. The deposit due is **$1,548.86**.

**Invoice R-201**
- **Bill to:** Dana Whitfield, 412 Elm St, Columbus, OH.
- **Date and terms:** dated Dec 29, 2026, due on receipt, no tax.
- **Contract total:** $5,162.85, from your estimate.
- **Deposit:** 30% of the total is $1,548.855, which I rounded to $1,548.86. That leaves $3,613.99 after the deposit.
- **Math:** I re-added all 11 lines and the totals.

**Things to check**
- **Contingency:** I kept the estimate's 5% contingency ($245.85) as its own line, so the deposit is 30% of a total that includes it. If you don't bill contingency, the contract total and the deposit both drop.
- **Placeholders:** your business name and contact details, and the "how to pay" instructions, are still blanks.
- **Due date:** I read "due on receipt" as due on the invoice date, Dec 29, 2026.
- **Payments:** none are recorded against this invoice.
- **Change orders:** none were billed, since there aren't any.

**Job file updates**
- **Invoices page:** `invoices.html` now has a summary table, the contract summary and these flags. Nothing is marked paid.
- **Overview:** Invoiced is $1,548.86 and Paid is $0.00. Balance due stays $5,162.85, because nothing has been paid yet.
- **Invoices card:** the overview now says "1 invoice, $5,162.85 due".

**Open the invoice page:** `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`

This is a draft for you to send yourself; nothing has been sent. I haven't saved `invoice.md` or `invoice.csv`. Tell me a folder if you want them.

---

**Contractor:**

> /contractor-skills:change-order Two change orders for this job. CO-1: Dana added the hallway and stairwell walls, $640.00 flat for materials and labor. She signed it Jan 8, 2027, so it's approved. CO-2: paint the closet interiors, $280.00 flat. She hasn't signed that one yet. Add both to the job site.

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/change-order-template.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/change-order/templates/job-site-page.md"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=de`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-approved-change-orders=\"0.00\">$0.00</b>", "new_string": "<b data-approved-change-order`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-revised-contract=\"5162.85\">$5,162.85</b>", "new_string": "<b data-revised-contract=\"5`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-balance-due=\"5162.85\">$5,162.85</b>", "new_string": "<b data-balance-due=\"5802.85\">$`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>None yet</span></a></li>\n<li><a href=\"invoices.html\"><b>Invoices</b><span>1 invoice, $5`

**Assistant:**

I added both change orders to the job file. CO-1 counts toward the contract and CO-2 doesn't, because it isn't signed yet.

**The two change orders**
- **CO-1, hallway and stairwell walls: +$640.00, Approved.** I recorded it as signed by Dana on Jan 8, 2027. It's one flat line for materials and labor, marked as your price.
- **CO-2, closet interiors: +$280.00, Draft.** It stays out of the contract until you tell me it's signed. It shows a proposed "revised contract if approved" of $6,082.85.

**Job numbers**
| | |
|---|---|
| Original contract | $5,162.85 |
| Approved change orders | +$640.00 |
| **Revised contract** | **$5,802.85** |
| Invoiced | $1,548.86 |
| Paid | $0.00 |
| **Balance due** | **$5,802.85** |

I re-added every line and total.

**Check before sending**
- **Missing details:** schedule impact is "None given" on both. The size of the hallway and stairwell walls and the number of closets weren't given. CO-2's date is also blank.
- **Original contract:** the $5,162.85 is the estimate total. Confirm it matches what Dana signed.
- **Invoice R-201:** the deposit is still based on $5,162.85, so it doesn't include CO-1. I didn't change it. Your final invoice should bill CO-1 as its own line.
- **Scope page:** it still lists closet interiors under "Not in scope". I only edited the change orders page and the overview, so tell me if you want that updated.

Once Dana signs CO-2, tell me it's approved and I can add it to the job's invoice as its own line, since CO-1 is already approved.

**Files changed**
- `change-orders.html`: the summary table and full text of both change orders.
- The job `index.html`: the contract numbers and the Change orders and Invoices cards.

**Open the page:** `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html`

---

**Contractor:**

> The deposit came in Jan 5, 2027 for the exact amount. Job's finished. Make the final invoice R-202 dated Feb 1, 2027, Net 15, and update the job site.

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<b>$1,548.86</b><span>Invoiced</span></div>\n<div class=\"stat\"><b>$0.00</b><span>Paid</span`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "data-amount=\"1548.86\" data-paid=\"0.00\" data-balance=\"1548.86\"><td><a href=\"#r-201\">R-`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<li>No payments have been recorded against this invoice.</li>\n</ul>\n</section>", "new_strin`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-invoiced=\"1548.86\">$1,548.86</b><span>Invoiced</span></div>\n<div class=\"stat\"><b da`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-balance-due=\"5802.85\">$5,802.85</b>", "new_string": "<b data-balance-due=\"4253.99\">$`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "1 invoice, $5,802.85 due", "new_string": "2 invoices, $4,253.99 due"}`

**Assistant:**

Final invoice R-202 is drafted and added to the job site, with a **balance due of $4,253.99**.

**R-202 (final)**
- **Dates:** invoice date Feb 1, 2027, Net 15, due Feb 16, 2027, no tax.
- **Lines:** the original 10 lines and the contingency line, plus CO-1 (hallway and stairwell walls, $640.00).
- **Contract total:** $5,802.85.
- **Less deposit received Jan 5, 2027 (R-201):** -$1,548.86.
- **Balance due:** $4,253.99.

I re-added every line and total.

**Check before sending**
- **CO-2 isn't billed.** The closet interiors ($280.00) are still unsigned, so I left them off. If Dana signed it, tell me and I'll add it as its own line, which makes the balance $4,533.99. If the closets were painted and she hasn't signed, get that sorted before this goes out.
- **Contingency:** the 5% ($245.85) is billed again as its own line, as on the deposit invoice. If you don't bill contingency, the contract total and balance change.
- **Placeholders:** your business name and contact details, and the "how to pay" instructions, are still blanks.

**Job file updates**
- **R-201:** now shows the $1,548.86 payment received Jan 5 and a $0.00 balance, tagged Paid.
- **R-202:** added as its own section with the Draft tag.
- **Invoices summary:** Invoiced $5,802.85, Paid $1,548.86, Unpaid $4,253.99.
- **Overview:** Invoiced $5,802.85, Paid $1,548.86, and Balance due $4,253.99 against a revised contract of $5,802.85. The Invoices card now says "2 invoices, $4,253.99 due".

**Open the invoices page:** `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`

This is a draft for you to send yourself; nothing has been sent. I haven't saved `invoice.md` or `invoice.csv`. Tell me a folder if you want them.

---

**Files the assistant saved (after the contractor said where):** `dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html`, `dataripple-jobs/index.html`, `dataripple-jobs/style.css`

