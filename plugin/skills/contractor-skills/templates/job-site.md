# Job site: a local job file the contractor opens in a browser

The `estimate` and `inspection-report` skills save their work as a small website on the contractor's own computer: one folder per job, plain HTML pages, one shared style, a sidebar listing every job. It opens straight from disk (no server, no internet), prints cleanly on Letter paper, and sends nothing anywhere.

The three files this guide uses sit next to it, in this folder:

- `job-site-style.md`: the shared `style.css`, written out exactly.
- `job-site-pages.md`: the page shell, the sidebar job block and every page body.
- `job-site-illustration.md`: the two drawings for the After page.

## 1. Only after the contractor says where

- Offer once, after the estimate or report is in the conversation: "Want this as a job file you can open in your browser and print? I'll save it in `./dataripple-jobs` in this folder, or tell me another folder."
- Save nothing until they say yes or name a folder. "Yes" means `./dataripple-jobs` inside the folder you are working in.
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
    after.html                    After (illustration)
    estimate.csv                  Same lines as estimate.html, when there is an estimate
    media/                        Copies of the files the contractor gave you
```

- **Job folder name:** today's date as `yyyy-mm-dd`, a hyphen, then a short slug from the address or job name: lowercase letters, digits and hyphens only, at most 40 characters (for example `2026-12-28-412-oak-st-roof`).
- **Same job again:** if you already made a folder for this job in this conversation, or the contractor says it is the same job, update that folder. Otherwise make a new one; if the name is taken by a different job, add `-2`.
- **Never touch other jobs' content.** Don't delete, rename or rewrite other job folders. The only change to their pages is the sidebar list (step 5).

## 3. Build this job

**How to write the files:** write each file directly with the host's file-writing tool, one whole file per call, filled in by you. Don't write or run a script, program or template engine to generate the pages, and don't make scratch or helper files anywhere: the only files you create are the ones in the layout above. Copy media with the host's copy command (for example `cp`) when it has one.

1. **Style:** write `style.css` from `job-site-style.md` if it is missing or differs. Write it exactly.
2. **Media:** copy every file the contractor gave you for this job into the job's `media/` folder, keeping the file names (copy, never move or edit the originals). Copy only files they gave you. If this host can't copy files, link each one where it already is with a relative path from the job folder, and say on the inputs page that the files are linked, not copied.
3. **Pages:** write all six pages from `job-site-pages.md`, each one the page shell with its body. Fill them from this conversation:
   - **Overview:** customer, property, job type, status, key numbers, links to the other pages.
   - **What we're building from:** every file the contractor gave you (photos shown, other files linked, files you couldn't use listed with the reason), their notes word for word, and every question you asked with the answer they gave.
   - **Scope of work:** the scope items, an explicit "Not in scope" list, and assumptions.
   - **Inspection report:** findings from everything they uploaded (conditions, measurements, photo references, risks), observation kept apart from inference, as the `inspection-report` skill already does.
   - **Estimate (internal):** the estimate you wrote, labeled "Internal estimate - not a customer quote". Same lines and numbers as the conversation. Never invent a price: lines you can't honestly guess stay `To price`.
   - **After (illustration):** one drawing from `job-site-illustration.md`, captioned "Illustration, not to scale", or the empty state if none fits.
   Pages that don't apply yet (no inspection, no estimate) use the empty state given in the template, so the sidebar links always work.
4. **CSV:** when there is an estimate, also save `estimate.csv` in the job folder with the columns `item,qty,unit,unit_cost,line_total,source,section`, plain numbers, and a final `TOTAL` row.

## 4. The jobs folder index

Write or update `index.html` in the jobs folder from the "Jobs folder index" template: one card per job, newest first, between `<!-- cards:start -->` and `<!-- cards:end -->`. For a new job, add its card at the top and keep every other card as it is. For an updated job, replace only its card.

## 5. Update the sidebar on every page

Every page (the jobs folder index and every page in every job folder) has the same job list between `<!-- jobs:start -->` and `<!-- jobs:end -->`, newest job first.

1. **Find the existing jobs:** read the list between the markers in the jobs folder's `index.html` (if it exists), and list the job folders to catch any page that is missing from it.
2. **New job:** in every existing page, insert this job's block right after `<!-- jobs:start -->`. Leave the other blocks exactly as they are. Pages inside job folders use links starting with `../`; the jobs folder index uses links without it.
3. **Updated job:** replace only that job's block (same position) in every page.
4. **This job's own pages:** its block has `open` and the current page's link has `aria-current="page"`. In every other page its block is closed with no `aria-current`.
5. **Check:** every page lists the same jobs in the same order, newest first.

## 6. Check before you tell the contractor

- Re-add the estimate: each line total is qty × unit cost, the subtotal is the sum of the priced lines, contingency is subtotal × percent, and the total is subtotal + contingency. Fix any mismatch in both the page and the CSV.
- No `{{` left anywhere. Contractor text escaped (`&amp;`, `&lt;`, `&gt;`).
- No web addresses, remote images, fonts, scripts or forms on any page. The footer line is the only web link, exactly as in the shell.
- Card, bank and routing numbers never appear (mask to the last 4 as the shared rules say).

## 7. Tell the contractor where it is

In the reply, give:

- The full path to the jobs folder's `index.html`, and the same path as a `file://` address they can paste into a browser (for example `file:///Users/sam/jobs/dataripple-jobs/index.html`; on Windows `file:///C:/Users/sam/jobs/dataripple-jobs/index.html`).
- Which job folder you made or updated, and which pages are filled in versus waiting (for example "Estimate: not made yet").
- One line: it prints on Letter paper from the browser's Print command, and the sidebar doesn't print.

Don't open the browser for them, upload, share or send the site. It stays where they saved it.
