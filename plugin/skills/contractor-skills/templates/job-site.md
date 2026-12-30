# Job site: a local job file the contractor opens in a browser

The `estimate` and `inspection-report` skills save their work as a small website on the contractor's own computer: one folder per job, plain HTML pages, one shared style, a sidebar listing every job. It opens straight from disk (no server, no internet), prints cleanly on Letter paper, and sends nothing anywhere.

The three files this guide uses sit next to it, in this folder:

- `job-site-style.md`: the shared `style.css`, written out exactly.
- `job-site-pages.md`: the page shell, the sidebar job block and every page body.
- `job-site-illustration.md`: the two drawings for the After page.

## 1. Only after the contractor says where

- Offer once, after the estimate or report is in the conversation: "Want this as a job file you can open in your browser and print? I'll save it in `./dataripple-jobs` in this folder, or tell me another folder."
- Save nothing until they say yes or name a folder. "Yes" means `./dataripple-jobs` inside the folder you are working in.
- Never write probe, test or placeholder files. Write only named job files inside the named job folder, except for root-index and existing-job sidebar entries required by a full `/job-site` refresh or new-job creation.
- If this host can't save files, don't build the site. Give the estimate or report inline as the skill already says (Markdown, plus the CSV in a fenced block), and say in one line that the job site needs a host that can save files.

## 2. The folder layout

```text
dataripple-jobs/
  index.html                      All jobs, newest first
  style.css                       Shared style, from job-site-style.md
  2026-12-28-412-oak-st-roof/     One folder per job: <yyyy-mm-dd>-<job-slug>
    index.html                    Overview
    inputs.html                   What we're building from
    scope.html                    Scope of work
    inspection.html               Inspection report
    estimate.html                 Estimate (internal)
    change-orders.html            Change orders (empty until the change-order skill adds one)
    invoices.html                 Invoices (empty until the invoice skill adds one)
    after.html                    After (illustration)
    estimate.csv                  Same lines as estimate.html, when there is an estimate
    media/                        Copies of the files the contractor gave you
```

- **Job folder name:** today's date as `yyyy-mm-dd`, a hyphen, then a short slug from the address or job name: lowercase letters, digits and hyphens only, at most 40 characters (for example `2026-12-28-412-oak-st-roof`).
- **Same job again:** if you already made a folder for this job in this conversation, or the contractor says it is the same job, update that folder. Otherwise make a new one; if the name is taken by a different job, add `-2`. When you update a job, keep its `change-orders.html` and `invoices.html` exactly as they are (they hold the contractor's change orders and invoices), then recompute the overview's contract and payment numbers as "Pages added by other skills" says.
- **Never touch other jobs' content.** Don't delete, rename or rewrite other job folders. A full `/job-site` refresh may update their sidebar copies, and creating a new job may add its sidebar block; invoice and change-order runs never do.

## 3. Build this job

**How to write the files:** write each file directly with the host's file-writing tool, one whole file per call, filled in by you. Don't write or run a script, program or template engine to generate the pages, and don't make scratch or helper files anywhere: the only files you create are the ones in the layout above. Copy media with the host's copy command (for example `cp`) when it has one.

1. **Style:** write `style.css` from `job-site-style.md` if it is missing or differs. Write it exactly.
2. **Media:** copy every file the contractor gave you for this job into the job's `media/` folder, keeping the file names (copy, never move or edit the originals). Copy only files they gave you. If this host can't copy files, link each one where it already is with a relative path from the job folder, and say on the inputs page that the files are linked, not copied.
3. **Pages:** write all eight pages from `job-site-pages.md`, each one the page shell with its body. Fill them from this conversation:
   - **Overview:** job type, homeowner/title, fixed status, address/dates, the balance-due hero and paid-share bar, document-derived next action, lifecycle, optional inspection photos, then ledger and page links, with tax calculation detail in the final note. Count image files actually present in `media/` and render exactly one overview photo card per image. Put a machine-readable `data-document-date` on each page header when its source date is known, matching the visible date. If an inspection exists but no estimate does, mark Inspection done, Estimate current, and each later lifecycle step next (not skipped), at `2 of 7`; show `Not given` and `Contract amount is not given yet` in the hero with no numeric revised-contract denominator or zero-dollar amount. If every estimate line is `To price`, do the same unknown-contract treatment, mark Estimate current and deposit next, and make the first next action price those lines instead of asking for a deposit invoice.
   - **What we're building from:** every file the contractor gave you (photos shown, other files linked, files you couldn't use listed with the reason), their notes word for word, and every question you asked with the answer they gave.
   - **Scope of work:** the scope items, an explicit "Not in scope" list, and assumptions.
   - **Inspection report:** findings from everything they uploaded (conditions, measurements, photo references, risks), observation kept apart from inference, as the `inspection-report` skill already does.
   - **Estimate (internal):** the estimate you wrote, labeled "Internal estimate - not a customer quote". Same lines and numbers as the conversation. Never invent a price: lines you can't honestly guess stay `To price`.
   - **Change orders** and **Invoices:** the empty state from the template when the job is new (or the page is missing). Never overwrite one that already exists.
   - **After (illustration):** one drawing from `job-site-illustration.md`, captioned "Illustration, not to scale", or the empty state if none fits.
   Pages that don't apply yet (no inspection, no estimate, no change orders, no invoices) use the empty state given in the template, so the sidebar links always work.
4. **CSV:** when there is an estimate, also save `estimate.csv` in the job folder with the columns `item,qty,unit,unit_cost,line_total,source,section`, plain numbers, and a final `TOTAL` row.

## 4. The jobs folder index

Write or update `index.html` in the jobs folder from the "Jobs folder index" template: one card per job, newest first, between `<!-- cards:start -->` and `<!-- cards:end -->`. For a new job, add its card at the top and keep every other card as it is. For an updated job, replace only its card. Each card must show the same fixed status as the overview and sidebar, plus the current balance due and revised contract. On a full `/job-site` refresh, set the root index `Updated` date to the latest known `data-document-date` across all pages of all jobs; never use today's date while a dated document exists, and say `Date not given` when none exists. Refresh the root index when `/job-site` runs. When estimate/inspection creates a new job, add its card even if the site already exists; this is the one new-job write outside that job's folder. Updating an existing job from estimate/inspection does not refresh the root index. An invoice or change-order run never edits the root index; its card can remain a snapshot until the next full `/job-site` refresh.

## 5. Update the sidebar on every page

On a full `/job-site` refresh, every page (the jobs folder index and every page in every job folder) has the same job list between `<!-- jobs:start -->` and `<!-- jobs:end -->`, newest job first. When estimate/inspection creates a new job in an existing site, add its sidebar block to the root index and every existing job page, as well as all of the new job's pages. This is the single new-job write outside the new job's folder, alongside a full `/job-site` refresh; estimate/inspection updates of an existing job and invoice/change-order runs update only that job's folder.

1. **Find the existing jobs:** read the list between the markers in the jobs folder's `index.html` (if it exists), and list the job folders to catch any page that is missing from it.
2. **New job:** in every existing page, insert this job's block right after `<!-- jobs:start -->`, including the jobs-folder index and every existing job page. Leave the other blocks exactly as they are. Pages inside job folders use links starting with `../`; the jobs folder index uses links without it.
3. **Updated job in a full refresh:** replace only that job's block (same position) in every page. Invoice/change-order runs replace its block only on this job's own pages.
4. **This job's own pages:** its block has `open` and the current page's link has `aria-current="page"`. In every other page its block is closed with no `aria-current`. On a full `/job-site` refresh, every sidebar meta uses the fixed status from `job-site-pages.md`. An invoice or change-order run refreshes the status in this job's own pages only; other jobs' sidebar copies can remain stale until `/job-site` runs.
5. **Check:** every page lists the same jobs in the same order, newest first.

## 6. Check before you tell the contractor

- Re-add the estimate: each line total is qty × unit cost, the subtotal is the sum of the priced lines, contingency is subtotal × percent, and the total is subtotal + contingency. Fix any mismatch in both the page and the CSV.
- No `{{` left anywhere. Contractor text escaped (`&amp;`, `&lt;`, `&gt;`).
- No web addresses, remote images, fonts, scripts or forms on any page. The footer line is the only web link, exactly as in the shell.
- Card, bank and routing numbers never appear (mask to the last 4 as the shared rules say).
- The overview hero, ledger, invoice Summary and jobs-index card agree to the cent for balance, paid and revised contract. Tax each source document's taxable net subtotal once at its stated rate, rounded half away from zero to cents (`money-rules.md` in this folder); never recalculate tax from the combined job. An estimate total includes its own tax; each approved change order includes only its own stated tax; invoices carry those amounts without applying tax again.

## 7. Tell the contractor where it is

In the reply, give:

- The full path to the jobs folder's `index.html`, and the same path as a `file://` address they can paste into a browser (for example `file:///Users/sam/jobs/dataripple-jobs/index.html`; on Windows `file:///C:/Users/sam/jobs/dataripple-jobs/index.html`).
- Which job folder you made or updated, and which pages are filled in versus waiting (for example "Estimate: not made yet").
- One line: it prints on Letter paper from the browser's Print command, and the sidebar doesn't print.

Don't open the browser for them, upload, share or send the site. It stays where they saved it.

## 8. Pages added by other skills

The `change-order` and `invoice` skills add their own page to a job that already has a job site. Each keeps its page body in its own folder and wraps it in the page shell from `job-site-pages.md`, using only the classes in `job-site-style.md`.

**When to offer it.** Only when this job already has a job site: it was made earlier in this conversation, or the contractor points at a `dataripple-jobs` folder or a job folder in it. That earlier path is the named destination for this conversation. Offer once ("Want me to add this to the job file for {{job}}?") and write only after they say yes. With no job site, a bare "save it" is not a folder: ask which folder and write nothing. Never use the current working folder by default. With no job site, the skill works as usual (inline answer, optional files after the contractor names a folder) and does not build one; if they ask for one, build the job site first as above.

**Which page.**

- `change-orders.html`: every change order for this job, newest first. At the top, one row per change order: number, short title, status (`Draft` or `Approved`) and total effect. With a stated rate, include taxable subtotal, rate, one rounded tax and total; with explicit no tax, use taxable subtotal `0.00`, rate `none`, tax `0.00` and total equal subtotal. With no rate and no explicit no-tax instruction, use only `data-co-subtotal`, `data-co-tax-rate="not-given"`, and `data-co-total` equal to the pre-tax subtotal; omit `data-co-taxable-subtotal`, `data-co-tax`, and per-line `data-co-taxable`. Show `Tax: not included (add your rate)` with no tax amount row or `$0.00`. `No tax applies to this change order` is only for explicit no tax. Never infer CO tax from an invoice rate.
- `invoices.html`: every invoice for this job. At the top, one summary row per invoice with type, amount, payments received and balance due. `data-amount` is only new money billed; `data-tax-billed` is the source-document tax included in that invoice, not extra tax for the overview to add. `data-balance` = `data-amount` − `data-paid`. Record each payment once under the invoice it paid. The page Summary shows the contract amount, invoiced to date (`data-invoiced-to-date`), paid (`data-paid-to-date`) and total job balance (`data-job-balance-due`). Use `data-contract-total-incl-tax` and label `Contract total including stated tax` only when every source document's tax is stated or explicitly none. If an estimate or approved CO has a not-given rate, use `data-contract-total` and `data-contract-tax-status="source-rate-not-given"`, name the source(s) in the label, and say the tax is not included yet. Whenever any invoice row has `data-status="draft"`, keep the visible sentence `Draft invoices are for your review.` in the Invoices page label above Summary. Below, each invoice in full with its reminder drafts. For each not-given CO carried into an invoice, show its pre-tax amount and explicitly label `Tax: not included (add your rate)`; never call it "with no tax" or `Tax: none`.
- **Classes for these pages** (all in `job-site-style.md`): the summary table uses `table-wrap` and `num` like the estimate page; status tags are `<span class="tag draft">Draft</span>`, `tag approved`, `tag paid` and `tag due`; each full change order or invoice sits in its own `<section class="doc">` (each prints on its own page); signature lines are `<div class="sign"><div>Contractor signature and date</div><div>Customer signature and date</div></div>`.
- Adding or updating one change order or invoice: add its row and full text (or replace only that one's row and text), keep every other one exactly as it is, and keep the summary table in the same order as the full texts below it.

**Then update the overview** (`index.html` in the job folder): replace only what sits between `<!-- money:start -->` and `<!-- money:end -->`, and the change orders and invoices cards under "Job pages". Recompute every number from the pages, never from memory:

| Label (exact) | How to get it |
|---|---|
| Original contract | Signed amount if the contractor gave one (then mark the stats block `data-original-source="signed"`); otherwise the estimate total including its own stated tax (`data-total-incl-tax`, falling back to `data-total` when no estimate tax applies). If the estimate's tax rate was not given (`data-tax-rate="not-given"`), use `data-total` and say estimate tax is not included yet; never call it tax-inclusive or treat missing tax as zero. Say which amount you used. With neither, show `Not given`. |
| Approved change orders | Sum of approved `data-co-total` values. These include their own rounded tax only when stated. For a CO with `data-co-tax-rate="not-given"`, its pre-tax total still counts; name that CO and say its tax is not included yet. Drafts never count. `$0.00` when there are none. |
| Revised contract | Original contract + approved change-order amounts. Call it tax-inclusive only when every source has a stated rate or explicit no-tax instruction. If any source rate was not given, name that source and say its tax is not included yet. `Not given` when the original is not given. |
| Invoiced | Sum of `data-amount` for every row on `invoices.html`. `$0.00` when there are none. |
| Paid | Sum of `data-paid` for every row on `invoices.html` (the payments the contractor recorded). |
| Balance due | Revised contract − Paid (tax-inclusive only when every source document's tax is known). If any source rate was not given, say which tax is not included yet. Never add `data-tax-billed` again; it is already included in source-document totals. `Not given` when revised contract is not given. A negative balance is shown as it is and called out, never hidden. Put an explicit `<p class="money-flag"><b>Flag:</b> ...</p>` with class `money-flag` in the overview for a credit and, separately, when invoiced exceeds the revised contract; keep each message visible and grounded in the ledger. |

In the overview's small `How these numbers are calculated` note, use one formula verbatim so the checker and the generated page agree. When all source tax rates are stated or an explicit no-tax instruction exists, write: `Contract totals include stated tax when it applies, or follow an explicit no-tax instruction. Balance due = revised contract total including stated tax − payments received. Tax billed is already included in invoice source amounts and is not added again.` When an estimate or approved change order has a not-given rate, name each affected source and write: `Balance due = revised contract amount − payments received. Tax billed is already included in invoice source amounts and is not added again.` Never call a contract tax-inclusive when any source rate is not given. If there is no original contract source yet, keep the contract amount and balance `Not given`; don't invent a denominator or `$0.00`.

Each number goes in its stat as `<b data-original-contract="10000.00">$10,000.00</b>` (attributes `data-original-contract`, `data-approved-change-orders`, `data-revised-contract`, `data-invoiced`, `data-paid`, `data-balance-due`, plain numbers rounded to cents). Mark the block `data-tax-rounding="per-source-document-once"`. Each nonzero overview amount must also appear in a document as a labeled total: the estimate's `data-total-incl-tax`, the change orders page Contract amounts block (`data-co-original-contract`, `data-co-approved-total`, `data-co-revised-contract`), or the invoices page Summary (`data-contract-total-incl-tax`, or `data-contract-total` when any source tax is not given, `data-invoiced-to-date`, `data-paid-to-date`, `data-job-balance-due`). A pre-tax subtotal does not count as the labeled contract amount. Keep those repeated totals equal to the overview: when a change order is added or approved, refresh the invoices page Summary too; invoices and payments never change the change orders page's numbers. For a `Not given` number, leave its attribute off. Re-add each amount before saving: Balance due = revised contract amount − payments received, never add tax billed twice. If any source rate was not given, name that source in the overview note and say its tax is not included yet; do not claim the contract or balance is tax-inclusive.

**Office-only refusal on the job site:** if the contractor asks for a review request, coupon, money-off offer, referral, post, promotion or other marketing in the site or its pages, leave it out and begin the reply with one plain sentence naming every item they asked for: `This plugin does office work only, so I left out [the exact item or items they asked for].` Then give only the requested office work; don't offer another channel or a softer version.

**Stay in the approved job site.** For an invoice or change order, write only inside this job's folder (`dataripple-jobs/<job>/`): its page, its overview and the status in this job's own sidebar copies. The change-order skill also refreshes an existing invoices Summary; the invoice skill updates estimate tax rows only when the contractor gives the rate. Never edit the root `dataripple-jobs/index.html` or any other job's folder during an invoice/change-order run. The root jobs index and other jobs' sidebar copies are refreshed by `/job-site` or when estimate/inspection creates a new job; estimate/inspection updates of existing jobs leave them untouched. In default mode, the checker reports root-card and other-job-sidebar status/money mismatches as warnings; run it with `--full-refresh` after `/job-site` to make them hard checks. Same-job pages remain hard checks. Keep the one shared `style.css` and every other job's content unchanged. If older shared links or overview money markers are missing, say so plainly and update only the named job's pages.

**Footer stays in the page shell.** The one footer line belongs to the shell, after the page body. Never put it, or any other line about DataRipple or RippleCore, inside a change order or invoice (`<section class="doc">`), its payment reminders, or anything the customer reads. It doesn't print, so printed change orders and invoices stay strictly business.

**Tell the contractor** which page you added or updated, the new overview numbers (revised contract and balance due), and the path to the job's `index.html` with its `file://` address.
