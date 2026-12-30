# Roof showcase job: inputs, recording script and the real recording

This folder holds the case for the repo's showcase job site: a full roof replacement, from the first inspection to a drafted final invoice. **It was recorded for real on Dec 30, 2026** with `scripts/record-job-site.py` on the new job-site templates (model `claude-sonnet-5-5`, plugin loaded with `--plugin-dir`, a brand-new `CLAUDE_CONFIG_DIR`, one turn per call). The transcript is [halvorsen-roof-job-site.md](halvorsen-roof-job-site.md) (raw events in [halvorsen-roof-job-site.jsonl](halvorsen-roof-job-site.jsonl)), the site it wrote is [site/dataripple-jobs/](site/dataripple-jobs/index.html), and [check-results.txt](check-results.txt) is `node scripts/check-job-site.mjs --full-refresh` on it: 329 PASS, 0 FAIL, every total below matched to the cent. The transcript header names the clone at the start (`8d61bb1`); the epic branch merged two small plugin text changes during the run, so sessions 3 to 7 ran with the change-order label line from `53929e2`, and session 7 also with the one-current-step lifecycle wording from `6051adf`. Neither changes any amount. Session 8, the closing `/job-site` refresh, was recorded afterwards on `ae438da`, resumed with the script's `--state` file from the committed seven-session site and working folder, so the transcript and `.jsonl` have session 8 appended.

Everyone and everything in it is made up: the homeowners (Renée & Tomás Halvorsen), the address (4182 N Larkspur Hollow Ln, Boise, ID 83703), the company (Bitterbrush Roofing Co., Wes Andrade, job BR-26-117) and the invoice numbers. The five photos in [`../../inputs/roof-showcase/photos/`](../../inputs/roof-showcase/photos/) are computer-generated stand-ins, rendered procedurally with Python (Pillow and NumPy) for this example: no stock photos, no camera, no EXIF or location data, each JPEG under 250 KB. They show what the visit notes describe (curling shingles on the south slope, soft decking at the north valley with a screwdriver pushed in, a cracked pipe boot, a rusted drip edge over stained fascia, and the attic stain under the valley), so the job looks real without using anyone's house.

| File | What it is |
|------|------------|
| [halvorsen-roof-job-site.json](halvorsen-roof-job-site.json) | The case: input files and the contractor's exact prompts, eight separate conversations in one working folder |
| [`../../inputs/roof-showcase/`](../../inputs/roof-showcase/) | The inputs: 5 photos, `visit-notes.txt`, `scope-and-pricing.txt`, `co-1-decking-note.txt`, `co-2-ridge-vent-note.txt` |

## The job

A 1978 Boise ranch house, 24 squares, one layer of architectural shingles at end of life. The inspection finds curling shingles, soft decking at the north valley, a cracked pipe boot, a rusted drip edge with stained fascia, and a water stain in the attic. The contractor prices the reroof with their own installed prices, takes a 30% deposit at signing, finds 6 rotted OSB sheets at tear-off (CO-1), adds ridge vent at the owner's request (CO-2), bills a second draw at dry-in, and drafts the final invoice.

**Tax.** Idaho roofing contractors on a lump-sum job usually pay sales tax on their materials when they buy them and don't charge it on the customer's invoice. The contractor says exactly that in `scope-and-pricing.txt` and again in each change-order prompt, so every document should show the no-tax state honestly: the estimate `Tax: none` (total including tax = total), each change order "No tax applies to this change order", and no tax on any invoice. The skills don't decide this; the contractor does.

**Prompts never give the answers.** The prompts give only what a contractor would type: their own prices (in the files), percentages, their own invoice numbers, dates and terms, what was paid and when. They never state an estimate total, a change-order total, a revised contract, a deposit amount, a balance or a final amount. The one dollar amount in a prompt is the contractor's own second draw ($8,325.00), which is a contract milestone the contractor sets, not a computed number.

## Recording script

Run it exactly as the case file says, with no edits to the prompts. One working folder, eight separate conversations (no `--resume` between sessions), one turn per call:

```bash
export CLAUDE_CONFIG_DIR=$(mktemp -d)   # clean, temporary profile
# authenticate this one command from your own environment; nothing is stored
python3 scripts/record-job-site.py examples/job-site/roof-showcase/halvorsen-roof-job-site.json examples/job-site/roof-showcase --state /tmp/roof-showcase-state.json
# repeat the same command until it prints "wrote transcript and site copy"
node scripts/check-job-site.mjs examples/job-site/roof-showcase/site/dataripple-jobs --full-refresh > examples/job-site/roof-showcase/check-results.txt
```

Model `claude-sonnet-5-5` (the script's default), plugin loaded with `--plugin-dir plugin` from the recording commit. Allowed tools: Read, Write, Edit, Glob, Grep, Skill, and Bash limited to `cp` and `mkdir`; WebFetch and WebSearch are disabled.

### What each conversation does, and the numbers it must land on

| # | Conversation | Contractor gives | Must produce (to the cent) | Overview after this step |
|---|------|------|------|------|
| 1 | Inspection from 5 photos + `visit-notes.txt` (2 turns: write-up, then "Save the report as a job file in ./dataripple-jobs") | Photos, notes, name and company | Draft inspection report and scope; new job folder in `./dataripple-jobs` with all eight pages; Estimate, Change orders and Invoices pages empty | No contract amount yet |
| 2 | `/estimate` from `scope-and-pricing.txt`, added to the same job | The 12 installed prices; no contingency and no sales tax (said in the note and again in the prompt) | Estimate **$18,450.00**, `Tax: none`, total including tax $18,450.00 | Original $18,450.00 · COs $0.00 · Revised $18,450.00 · Invoiced $0.00 · Paid $0.00 · Balance $18,450.00 |
| 3 | `/invoice` deposit, invoice 1187, Dec 9, 2026, due on receipt; paid by check Dec 10, 2026 | "30% at signing" | Deposit **$5,535.00**, paid $5,535.00, invoice balance $0.00 | Invoiced $5,535.00 · Paid $5,535.00 · Balance $12,915.00 |
| 4 | `/change-order` CO-1 from `co-1-decking-note.txt`, Dec 14, 2026, approved | 6 sheets at $145.00, valley rebuild $270.00, +1 working day, no tax | CO-1 **+$1,140.00**, Approved, "No tax applies to this change order" | COs +$1,140.00 · Revised $19,590.00 · Paid $5,535.00 · Balance $14,055.00 |
| 5 | `/change-order` CO-2 from `co-2-ridge-vent-note.txt`, Dec 15, 2026, approved | 32 lf at $15.00, cut-in $130.00, no schedule change, no tax | CO-2 **+$610.00**, Approved | COs +$1,750.00 · Revised **$20,200.00** · Paid $5,535.00 · Balance $14,665.00 |
| 6 | `/invoice` progress, invoice 1191, Dec 16, 2026, Net 10 (due Dec 26, 2026); paid by ACH Dec 18, 2026 | Second draw $8,325.00 at dry-in | Progress **$8,325.00**, paid; left to bill after it $6,340.00 | Invoiced $13,860.00 · Paid **$13,860.00** · Balance $6,340.00 |
| 7 | `/invoice` final, invoice 1203, Dec 22, 2026, Net 10 (due Jan 1, 2027); nothing paid, draft | "Whatever is left, both change orders on it" | Final **$6,340.00**, unpaid; both COs as their own lines | Original $18,450.00 · COs +$1,750.00 · Revised $20,200.00 · Invoiced $20,200.00 · Paid $13,860.00 · Balance due **$6,340.00** |
| 8 | `/job-site` refresh of the existing site | Nothing but "refresh the job site"; no amounts | No document or amount changes; the root jobs index card and sidebar move from the session-1 snapshot (Inspected, Not given) to Final invoice drafted, Balance due $6,340.00, Revised contract $20,200.00 | Same as step 7 |

### Hand check (every number above, re-added)

Estimate, 12 lines (qty × unit price):

```
Reroof permit                  1 × 185.00   =    185.00
Tear off + haul off           24 × 110.00   =  2,640.00
Ice & water shield             6 × 145.00   =    870.00
Synthetic underlayment        24 × 42.00    =  1,008.00
Architectural shingles        24 × 420.00   = 10,080.00
Starter + hip & ridge cap      1 × 640.00   =    640.00
Drip edge                    210 × 4.50     =    945.00
Pipe boots                     4 × 65.00    =    260.00
Chimney flashing               1 × 680.00   =    680.00
Fascia                        32 × 12.00    =    384.00
Box vents                      6 × 68.00    =    408.00
Cleanup + magnet sweep         1 × 350.00   =    350.00
185 + 2,640 + 870 + 1,008 + 10,080 + 640 + 945 + 260 + 680 + 384 + 408 + 350 = 18,450.00
Contingency: none (contractor). Tax: none (contractor). Estimate total = 18,450.00
```

```
CO-1  6 × 145.00 = 870.00; + 1 × 270.00 = 270.00     → 1,140.00
CO-2  32 × 15.00 = 480.00; + 1 × 130.00 = 130.00     →   610.00
Revised contract  18,450.00 + 1,140.00 + 610.00       = 20,200.00
Deposit           30% × 18,450.00 (contract at signing, before any CO) = 5,535.00
Progress          8,325.00 (contractor's milestone)
Billed before final  5,535.00 + 8,325.00              = 13,860.00
Final             20,200.00 − 13,860.00               =  6,340.00
Invoiced to date  5,535.00 + 8,325.00 + 6,340.00      = 20,200.00 (= revised, 100% billed)
Paid              5,535.00 + 8,325.00                 = 13,860.00
Balance due       20,200.00 − 13,860.00               =  6,340.00 (= the open final invoice)
```

**The root jobs index.** Only `/job-site` (or the step that first creates the site) refreshes the root `dataripple-jobs/index.html` and other jobs' sidebars. The estimate, invoice and change-order runs in steps 2 to 7 write only inside the job folder, so after step 7 the root card still showed the session-1 snapshot. Step 8 is the contractor running `/job-site` to bring it current.

The deposit comes before the change orders on purpose: that's when a real deposit is taken, and it means "30% at signing" lands on $5,535.00 without the prompt naming the base.

### What to check in the recording

- `node scripts/check-job-site.mjs` passes with 0 FAIL, with and without `--full-refresh`, and the overview shows the last row of the table exactly.
- After session 8 the root index card and sidebar say Final invoice drafted, Balance due $6,340.00, Revised contract $20,200.00, and no job page or amount changed in that session.
- Session 2 adds the estimate to the job from session 1 (same folder, inspection page kept), not a second job.
- Estimate: no contingency row, or contingency shown as none; `Tax: none`; all 12 lines marked `Pricebook` (they are the contractor's own prices).
- CO-1 and CO-2: status Approved with their dates, "No tax applies to this change order", CO-1 schedule "+1 working day", CO-2 "None".
- Invoices: 1187 paid Dec 10, 2026; 1191 paid Dec 18, 2026; 1203 open and unpaid, with CO-1 and CO-2 as their own lines; no tax on any invoice; due dates Dec 26, 2026 (1191) and Jan 1, 2027 (1203).
- No marketing, no links except the one footer info link, no remote assets, and no files written outside `./dataripple-jobs`.
- If a number misses, don't edit the prompts to feed the answer; find the skill or template step that went wrong and correct it there, then record again.
