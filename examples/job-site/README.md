# Job site proof: real runs that build the local job site (0.3.0)

These files come from **real headless Claude Code runs**. Nothing here was written by hand. The runs used Claude Code 2.1.329, `claude -p --output-format stream-json --verbose` with `--resume` between turns, and model `claude-sonnet-5-5`. The plugin was loaded with `--plugin-dir` from a local clone of `epic/job-site-redesign` (the redesigned job-site templates; each transcript header names its clone sha), and each run used a brand-new temporary `CLAUDE_CONFIG_DIR`. Recorded on 2026-12-30 UTC.

| File | What it is |
|------|------------|
| [two-jobs.json](two-jobs.json) | The case: input files and the contractor's exact prompts |
| [two-jobs.md](two-jobs.md) | Readable transcript, with every tool call summarized |
| [two-jobs.jsonl](two-jobs.jsonl) | Raw event stream. Photo bytes and local paths are replaced |
| [site/dataripple-jobs/](site/dataripple-jobs/index.html) | The job site exactly as the assistant wrote it |
| [check-results.txt](check-results.txt) | Output of `node scripts/check-job-site.mjs examples/job-site/site/dataripple-jobs` |

## What happened

Both jobs ran in **one working folder** but in **two separate conversations**, so the second job had to find and keep the first one.

1. **Job 1, roof.** "Write up today's visit": two photos plus `visit-notes.txt` went to `inspection-report`. "Turn the scope into an estimate" went to `estimate`. "Save it as a job file in ./dataripple-jobs" made `dataripple-jobs/` with the root index, `style.css`, and `2026-12-30-1418-palm-key-rd-roof/`. That folder holds all eight pages (including the empty Change orders and Invoices pages), `estimate.csv`, and copies of the photos and notes in `media/`.
2. **Job 2, bathroom.** `/contractor-skills:estimate` read `scope-bathroom.txt`. "Save it as a job file too" added `2026-12-30-hall-bathroom-refresh/` with its own eight pages, and put it at the top of the sidebar on every page, old and new. It left job 1's content alone.

Allowed tools: Read, Write, Edit, Glob, Grep, Skill, and Bash limited to `cp` and `mkdir`. WebFetch and WebSearch were disabled. The assistant tried a few other shell commands (`sed -i` edits and compound `cd ... && ...` lines). The allowlist denied every one, so nothing was written outside the jobs folder, and each page was written directly with Write or Edit.

## Checks (all pass, 554 PASS / 0 FAIL)

- **Estimates re-added independently.** The checker reads every line's qty and unit cost and re-adds each total.
  - Roof: the estimate prices Option A, a repair: 8 priced lines add up to $6,680.00. Contingency at 10% is $668.00, for a total of $7,348.00, which is the contract amount. Option B, a full re-roof ($16,797.00 with contingency), is shown below it as an alternative and not counted. In both, the back bedroom ceiling and drywall repair stays `To price`.
  - Bathroom: 14 lines add up to $4,104.00. Contingency at 10% is $410.40, for a total of $4,514.40.
  - Both match the page, the CSV (its lines re-added separately, plus its Subtotal, Contingency and TOTAL rows) and the chat.
- **Overview money block.** Each job's overview shows Original contract, Approved change orders, Revised contract, Invoiced, Paid and Balance due. No change orders or invoices exist yet, so Revised contract = Balance due = the estimate total ($7,348.00 and $4,514.40), and the Change orders and Invoices pages are empty states.
- **No external references.** Across all 17 pages, the only URL is the footer link `https://dataripple.com/contractor-skills` ("Made with Contractor Skills by DataRipple"), once per page, and the footer is hidden in print. There are 0 `<script src>`, 0 `<script>` and 0 remote images or fonts.
- **Sidebar.** Every page lists both jobs, newest first. Each job's own pages have its block open, and every local link resolves.
- **Labels.** "Internal estimate - not a customer quote" is on each estimate page. "Illustration, not to scale" is on the roof's After page.

## Change orders, invoices and `/job-site` (Epic Q)

Since Epic Q every job has eight pages: the six core pages (overview, inputs, inspection, scope, estimate, after) plus **Change orders** (`change-orders.html`) and **Invoices** (`invoices.html`). The build writes both as empty states, so the sidebar links to them on every page from the start and never break. The overview gains the contract and payment numbers: Original contract, Approved change orders, Revised contract, Invoiced, Paid and Balance due. The `change-order` and `invoice` skills fill in their pages later and recompute those numbers, writing only inside that job's folder (`plugin/skills/contractor-skills/templates/job-site.md`, section 8 "Pages added by other skills").

`node scripts/check-job-site.mjs` also checks the two new pages (empty state, or every row's plain-number `data-` attributes), re-adds each invoice balance and change-order tax, and checks the overview numbers. Every change-order row and its matching document must state a numeric tax rate or `none`; the document must repeat the matching “Tax applies at X%” or “No tax applies to this change order” statement even when the job has no tax. For a tax-aware job, tax is rounded once per source document; Revised = tax-inclusive Original + tax-inclusive approved change orders; Balance due = Revised − Paid. Invoice `data-tax-billed` reports the tax allocated to that invoice and is never added again to the balance. For tax-aware jobs, every nonzero overview amount must also appear in a document as a labeled total (the estimate's `data-total-incl-tax`, the change orders page Contract amounts block, or the invoices page Summary); a pre-tax subtotal or other `$` text does not count. Strict tax mode turns on by itself whenever any source document has tax data, and then a missing per-source-document marker, an Original contract that isn't the estimate's total including tax (unless marked `data-original-source="signed"`), or a stale repeated total on the change orders or invoices page fails. Untaxed sites keep the same totals as before.

| Folder | What it is |
|------|------------|
| [shortcut/46-shortcut-job-site.md](shortcut/46-shortcut-job-site.md) | `/estimate` on `scope-bathroom.txt`, then `/job-site`, then "Yes, use ./dataripple-jobs". Real run, one turn per call, plugin loaded with `--plugin-dir` from a clone of `epic/job-site-redesign` in a brand-new `CLAUDE_CONFIG_DIR`; re-recorded on the redesigned templates |
| [shortcut/site/dataripple-jobs/](shortcut/site/dataripple-jobs/index.html) | The site it wrote: one job, all eight pages, empty Change orders and Invoices pages, and the overview numbers (Original contract = Revised contract = Balance due = $4,401.10, the estimate total: 15 lines re-added to $4,001.00 + 10% contingency $400.10; Invoiced and Paid $0.00) |
| [shortcut/check-results.txt](shortcut/check-results.txt) | `node scripts/check-job-site.mjs examples/job-site/shortcut/site/dataripple-jobs`: 291 PASS, 0 FAIL |
| [taxed-job-site/qa-fix1-taxed-job-site.md](taxed-job-site/qa-fix1-taxed-job-site.md) | Taxed job (8.25%), four separate conversations in one folder: `/estimate` with tax ($2,685.00 + $221.51 = $2,906.51), `/change-order` CO-1 approved and taxed ($285.00 + $23.51 = +$308.51), `/invoice` 30% deposit QA-INV-D1 $964.51 paid, `/invoice` final QA-INV-F1 $2,250.51. Real run, one turn per call, plugin loaded with `--plugin-dir` from a clone of `epic/job-site-redesign` in a brand-new `CLAUDE_CONFIG_DIR`; re-recorded on the redesigned templates. The final is still a draft, so the overview lifecycle keeps Progress current and Final invoice next. Case: [qa-fix1-taxed-job-site.json](taxed-job-site/qa-fix1-taxed-job-site.json) |
| [taxed-job-site/site/dataripple-jobs/](taxed-job-site/site/dataripple-jobs/index.html) | The site exactly as the run wrote it. Overview: Original contract $2,906.51, Approved change orders +$308.51, Revised contract $3,215.02, Invoiced to date $3,215.02, Paid $964.51, Balance due $2,250.51 ($3,215.02 − $964.51). Each is also a labeled total in a document: estimate total incl. tax $2,906.51; change orders page $308.51 and $3,215.02; invoices Summary $3,215.02 invoiced and contract, $964.51 paid, $2,250.51 job balance. Tax billed $73.51 + $171.51 = $245.02 = $221.51 + $23.51 |
| [taxed-job-site/check-results.txt](taxed-job-site/check-results.txt) | `node scripts/check-job-site.mjs examples/job-site/taxed-job-site/site/dataripple-jobs`: 295 PASS, 0 FAIL |

## What the first attempt taught us

The first recording of job 1 found a real problem. The model tried to generate the pages with a Python script and left scratch files outside the jobs folder. Bash only allowed `cp` and `mkdir`, so the build stopped and nothing was saved. `templates/job-site.md` now says: write each file directly, one file per call, with no scripts and no scratch files. The recording above was made after that fix.

## Reproduce

```bash
export CLAUDE_CONFIG_DIR=$(mktemp -d)   # clean, temporary profile
# authenticate this one command from your own environment; nothing is stored
python3 scripts/record-job-site.py examples/job-site/two-jobs.json examples/job-site --state /tmp/job-site-state.json
# repeat the same command until it prints "wrote transcript and site copy" (one turn per call)
node scripts/check-job-site.mjs examples/job-site/site/dataripple-jobs
```
