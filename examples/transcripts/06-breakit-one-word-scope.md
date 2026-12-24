# Break-it: one-word scope

Recorded 2026-12-24 00:56 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.1.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:estimate, contractor-skills:inspection-report

---

**Contractor:**

> /contractor-skills:estimate roof

**Assistant:**

Before I price a roof, I need three details. They change the numbers a lot.

1. **Size:** About how many square feet is the roof? A rough house footprint and pitch works too. Is it a re-roof (tear-off) or new construction?
2. **Material:** Which material do you want? Asphalt architectural shingles, 3-tab, metal standing seam, tile, or something else? Is it one layer or two to tear off?
3. **Location:** What city/state or ZIP is the job in?

You can also reply **"yes"** to accept these assumptions, and I'll build the estimate from them:
- Tear-off and replacement of one layer of asphalt shingles on a typical home
- About 2,000 sq ft of roof surface (20 squares), moderate 6/12 pitch
- Architectural asphalt shingles, synthetic underlayment, ice and water shield at eaves and valleys, drip edge, ridge cap, and pipe boots
- Dumpster and disposal included, plus 10% waste on materials
- Local pricing at national typical rates

Do you have a pricebook or costbook (CSV, spreadsheet, or pasted list) I should use? It's fine if you don't.

