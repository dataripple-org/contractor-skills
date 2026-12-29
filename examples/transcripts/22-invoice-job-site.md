# Invoices on the job site: build the job file, 30% deposit, an approved and a draft change order, then the final (invoices.html, overview money block)

Recorded 2026-12-29 06:13 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:job-site Make the job file for this interior repaint. The estimate is in invoice-estimate-repaint.md, use it as is. Customer Dana Whitfield, 412 Elm St, Columbus, OH. Save the job site in ./dataripple-jobs.

`[tool] Skill {"skill": "contractor-skills:contractor-skills", "args": "Job site section: Make the job file for this interior repaint. The estimate is in invoice-estimate-repaint.md, use it as is. Customer Dana Whitfield, 412 Elm St, `

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site.md"}`

`[tool] Glob {"pattern": "**/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<job-folder>/invoice-estimate-repaint.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-pages.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-style.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/contractor-skills/templates/job-site-illustration.md"}`

`[tool] Glob {"pattern": "dataripple-jobs/**"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/style.css", "content": "/* Contractor Skills job site. Light, offline, print-friendly. Loads no fonts, images or scripts. */\n:root {\n  --red: #cc0c1f;\n  --red-strong: #a80a1`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv", "content": "item,qty,unit,unit_cost,line_total,source,section\n\"Interior wall paint, mid-grade, 2 coats (3,800 sq ft x 2 / 350 sq `

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n<meta `

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wi`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

**Assistant:**

Five of the eight pages are written. I'm now writing the inspection, estimate, change orders, invoices and After pages.

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=devic`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=de`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-wid`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

**Assistant:**

The job site for the interior repaint is built in `./dataripple-jobs`. I didn't open it in a browser or run any checks on the pages. I did re-add the estimate's numbers, and they match the file.

**Open it:**
- `<job-folder>/dataripple-jobs/index.html`
- `file://<job-folder>/dataripple-jobs/index.html`

**Job folder:** `2026-12-29-412-elm-st-repaint` (Dana Whitfield, 412 Elm St, Columbus, OH).

**Pages that are filled in:**
- **Overview:** the estimate total, $5,162.85, is also the original contract and the balance due. Nothing is invoiced or paid yet.
- **What we're building from:** your request and a link to the estimate file.
- **Scope of work:** five work items, taken from the estimate's labor lines.
- **Estimate (internal):** your estimate as is. Its 10 lines, $4,917.00 subtotal, 5% contingency and $5,162.85 total all re-add. The estimate states no tax, so none is applied. `estimate.csv` has the same lines.
- **After (illustration):** a room corner with neutral walls, since no color was chosen. The ceilings are painted but aren't drawn.

**Pages that are waiting:**
- **Inspection report:** there are no photos or site visit yet.
- **Change orders and Invoices:** both are empty until you ask for one.

- **Estimate file is linked, not copied:** I couldn't copy files here, so the estimate is linked from `../../invoice-estimate-repaint.md`. If you move that file, the link breaks.
- **Visit date:** the overview shows "Not given."
- **Original contract:** it's the estimate total. Confirm it matches what Dana signs.

The job file prints on Letter paper from the browser's Print command. The sidebar doesn't print.

---

**Contractor:**

> /contractor-skills:invoice Make a 30% deposit invoice for this job from the estimate total: invoice R-201 dated Dec 29, 2026, due on receipt, no tax. Add it to the job site.

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/job-site-page.md"}`

`[tool] Read {"file_path": "<plugin-root>/skills/invoice/templates/invoice-template.md"}`

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<div class=\"stat\"><b data-invoiced=\"0.00\">$0.00</b>", "new_string": "<div class=\"stat\"><b `

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>None yet</span></a></li>\n<li><a href=\"after.html\">", "new_string": "<span>1 invoice, $5`

**Assistant:**

I added the 30% deposit invoice R-201 to the job site. It's a draft, and nothing has been sent.

**Deposit math**
- The contract total is $5,162.85, with no tax, as the estimate shows.
- 30% of that is $1,548.855, which I rounded half up to **$1,548.86**.
- The remaining balance after the deposit is $3,613.99.
- R-201 is dated Dec 29, 2026, due on receipt, and billed to Dana Whitfield, 412 Elm St, Columbus, OH.
- I re-added everything on the page, and the overview matches it to the cent.

**Job overview**
- **Invoiced:** $1,548.86.
- **Paid:** $0.00.
- **Balance due:** $5,162.85. This is the contract total minus payments received. The deposit isn't a payment until you tell me it came in.
- The original contract is still the estimate total.

**Check before you send**
- **Contingency:** the 5% contingency ($245.85) is on the invoice as its own line, so it's part of the 30%. Many contractors don't bill contingency, so decide whether to keep it.
- **Prices:** every line is a best-guess Estimate price, not a quote. Confirm them.
- **Placeholders:** your business details and how to pay are still placeholders. The "From" details are placeholders on the draft and aren't shown on the page.

**Where it is:** `<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`, or `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`. I changed only that page and the job's overview.

I didn't save a separate `invoice.md` or `invoice.csv`. Tell me if you want them. I can also draft payment reminders.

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

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "old_string": "<b data-contract-total-incl-tax=\"5162.85\">$5,162.85</b><span>Contract total including state`

**Assistant:**

I added both change orders to the job site. CO-1 is approved and counts toward the contract. CO-2 is a draft and doesn't.

| | Amount | Status | In contract? |
|---|---|---|---|
| CO-1: hallway and stairwell walls, flat | +$640.00 | Approved, signed Jan 8, 2027 | Yes |
| CO-2: closet interiors, flat | +$280.00 | Draft, not signed | No |

**Job totals**
- **Original contract:** $5,162.85, the estimate total.
- **Approved change orders:** +$640.00.
- **Revised contract:** $5,802.85.
- **If CO-2 is also signed:** $6,082.85.
- **Invoiced:** $1,548.86 (deposit R-201), nothing paid yet.
- **Balance due:** $5,802.85, which is the revised contract minus payments received.

I re-added each document, the overview and the invoices summary, and they match.

**Check before sending**
- **Tax:** the estimate states no tax, so both change orders say "No tax applies to this change order." Tell me if either should be taxed.
- **Prices:** both flat prices are marked Pricebook, since you gave them.
- **Missing details:** I left the change order dates as "Date not given" and the schedule impact as "None given." The hallway and stairwell area, and which closets CO-2 covers, weren't given either.
- **Signing date:** the Jan 8, 2027 date is later than today (Dec 29, 2026). I used it as you gave it. Confirm it's right.
- **CO-2 signatures:** it needs both signatures before the work starts.
- **Deposit invoice:** R-201 is still $1,548.86, 30% of the original contract. I didn't change it for CO-1. Tell me if you want the deposit to cover the change order too.

I changed only `change-orders.html`, the job's overview, and the totals at the top of `invoices.html`. You can open the change orders page at `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html`.

Once CO-2 is signed, tell me and I'll mark it approved. Then I can add the approved change orders to the job's invoice as their own lines.

---

**Contractor:**

> The deposit came in Jan 5, 2027 for the exact amount. Job's finished. Make the final invoice R-202 dated Feb 1, 2027, Net 15, and update the job site.

`[tool] Write {"file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html", "content": "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-invoiced=\"1548.86\">$1,548.86</b>", "new_string": "<b data-invoiced=\"5802.85\">$5,802.`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-paid=\"0.00\">$0.00</b>", "new_string": "<b data-paid=\"1548.86\">$1,548.86</b>"}`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<b data-balance-due=\"5802.85\">$5,802.85</b>", "new_string": "<b data-balance-due=\"4253.99\">$`

`[tool] Edit {"replace_all": false, "file_path": "<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html", "old_string": "<span>1 invoice, $5,802.85 due</span>", "new_string": "<span>2 invoices, $4,253.99 due</span>"}`

**Assistant:**

Final invoice R-202 is on the job site as a draft, with no tax. I also recorded the deposit as paid on Jan 5, 2027. Nothing has been sent.

**R-202 math**
- Contract total, original plus approved CO-1: $5,802.85
- Less billed on R-201 (deposit): -$1,548.86
- **Amount due on this invoice: $4,253.99**
- Dated Feb 1, 2027, Net 15, so it's due **Feb 16, 2027**.
- R-201 has nothing still open, so the total still owed on the job is also $4,253.99.
- The invoice lists all 11 estimate lines (including the contingency) and CO-1 as its own line. I re-added everything, and the invoices page and overview match.

**Job overview**
- Invoiced is $5,802.85, paid is $1,548.86, and balance due is $4,253.99.

**Check before sending**
- **CO-2 isn't billed.** The closet-interior change order ($280.00) is still unsigned. If that work was done, get Dana's signature and tell me. The contract becomes $6,082.85 and the amount due becomes $4,533.99.
- **Contingency.** The estimate's $245.85 contingency is still on the invoice as its own line, which I can't tell you whether to keep. Many contractors don't bill it on a finished job. Tell me if you want it removed.
- **Prices.** The estimate lines are best-guess Estimate prices, so confirm them.
- **Placeholders.** Your business details and how to pay are still placeholders.

The invoices page is at `file://<job-folder>/dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`. I changed only that page and the job overview.

I can also draft payment reminders, or save an `invoice.md` and `invoice.csv`, if you want them.

---

**Files the assistant saved (after the contractor said where):** `dataripple-jobs/2026-12-29-412-elm-st-repaint/after.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/change-orders.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.csv`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/estimate.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/index.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inputs.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/inspection.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/invoices.html`, `dataripple-jobs/2026-12-29-412-elm-st-repaint/scope.html`, `dataripple-jobs/index.html`, `dataripple-jobs/style.css`

