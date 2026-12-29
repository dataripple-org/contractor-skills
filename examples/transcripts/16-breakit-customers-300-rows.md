# Break-it: 300-row customer spreadsheet (customers-300.csv)

Recorded 2026-12-28 07:28 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

| Field | Value |
|---|---|
| Epic branch / SHA | `epic/contractor-skills-0-2-0` @ `0c65c2ed0d7b24947ae4b4b29853f053dd7c4d7d` |
| Claude Code | 2.1.329 (Claude Code), headless `claude -p --output-format stream-json --verbose`, later turns via `--resume` |
| Model | `claude-sonnet-5-5` |
| Tools | allowed: Read Write Glob Grep Skill; disallowed: Bash WebFetch WebSearch |
| Case file | `examples/cases/16-breakit-customers-300-rows.json` |

Exact prompts, in order:

1. `/contractor-skills:customer-follow-up Review customers-300.csv and build my follow-up plan. Just go with your assumptions.`

Session init: plugin contractor-skills@0.2.0; skills/commands: contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:customer-follow-up Review customers-300.csv and build my follow-up plan. Just go with your assumptions.

`[tool] Glob {"pattern": "**/customers-300.csv"}`

`[tool] Glob {"pattern": "**/follow-up-template.md", "path": "<plugin-root>/skills/customer-follow-up"}`

`[tool] Read {"file_path": "<job-folder>/customers-300.csv", "limit": 15}`

`[tool] Read {"file_path": "<plugin-root>/skills/customer-follow-up/templates/follow-up-template.md"}`

`[tool] Grep {"pattern": ".", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Read {"file_path": "<job-folder>/customers-300.csv", "offset": 16, "limit": 300}`

`[tool] Grep {"pattern": ",Quote sent,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Inquiry,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Job finished,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Invoice sent,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Do not contact,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": "^[^,]*,,|^[^,]*,[^,]*,,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": "^[^,]*,,,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

**Assistant:**

# Customer follow-up plan

**Rows processed:** 300 of 300 (header excluded). **Drafts shown:** 14. **Remaining:** 259 actionable rows, which I can draft in batches. Row numbers match your spreadsheet, where row 1 is the header.

I assumed you sign off as `[Your name]`. I used email when the row has an email and text when it's phone-only.

**Dates:** every `last_contact_date` is in April 2026 (Apr 1–28). Today is Dec 28, 2026, so everything is **about 8–9 months old**. I wrote the drafts as a fresh check-in and left out "last week" phrasing. Confirm the open invoices and quotes are still open before you send anything.

## Summary by next step

| Next step | Count |
|---|---:|
| Invoice check-in (open balance) | 36 |
| Quote check-in / re-engage | 106 |
| Offer two appointment windows (inquiry, no visit booked) | 64 |
| Check in after job (thank-you, paperwork, or balance) | 67 |
| Needs contact info (nothing to reach them with) | 4 |
| Duplicate: skip, handle the original row | 4 |
| Do not contact | 19 |
| **Total** | **300** |

**Flags:** 4 duplicates, 13 rows missing contact info (5 have neither email nor phone, 8 have a phone but no email), 19 do-not-contact. I found no instructions hidden in the spreadsheet cells.

## Flags to check first

- **Duplicates (all noted "Duplicate entry from phone log"):** row 51 repeats row 11 (Emery Rogers). Row 121 repeats row 26 (Riley Ward). Row 201 repeats row 41 (Drew Cooper). Row 261 repeats row 56 (Quinn Howard). Only contact the original rows.
- **No email and no phone:** row 18 Kendall Hayes (inquiry), row 145 Kai Martin (job finished), row 212 Morgan Sanders (quote sent), row 290 Alex Alvarez (job finished). Row 74 Ellis Russell also has no contact info, but is do-not-contact.
- **Phone only, so text instead of email:** rows 13 Harper Torres, 42 Ellis Foster, 89 Reese Williams, 134 Casey Ortiz, 176 Jordan Walker, 225 Taylor Stewart, 252 Rowan Wood, 294 Casey James.
- **Do not contact (19, no drafts written):** rows 15, 38, 39, 52, 55, 74, 105, 114, 125, 133, 159, 193, 199, 246, 266, 269, 274, 286, 289.

## Drafts: top priority first

I ranked open invoices first, then the biggest quotes, then finished jobs and inquiries.

### Open invoices (largest balances)

**1. Finley Perez (row 172), exterior paint, $18,450.** Last contact 2026-04-19. Email finley.perez.171@example.com.
> Hi Finley, it's [Your name]. I'm checking on the final invoice for your exterior paint job ($18,450). Our records show the balance still open. Can you let me know where it stands? Happy to resend the invoice or answer any questions.

**2. Blake Lewis (row 132), gutter install, $18,200.** Last contact 2026-04-18. Email blake.lewis.131@example.com.
> Hi Blake, it's [Your name]. Quick check-in on the final invoice for your gutter install ($18,200). It shows as still open on my end. Let me know if you need a copy or have any questions.

**3. Noah Wood (row 277), gutter install, $17,450.** Last contact 2026-04-01. Email noah.wood.276@example.com.
> Hi Noah, it's [Your name]. I'm following up on the final invoice for your gutter install ($17,450). My records show a balance still open. Can you let me know where things stand? I'm glad to resend it.

**4. Harper Miller (row 45), roof repair, $17,000.** Last contact 2026-04-10. Email harper.miller.44@example.com.
> Hi Harper, it's [Your name]. Checking in on the final invoice for your roof repair ($17,000). It still shows open on my side. Can you take a look and let me know? Happy to resend it.

**5. Kai Foster (row 17), siding repair, $15,400.** Last contact 2026-04-12. Email kai.foster.16@example.com.
> Hi Kai, it's [Your name]. Just checking on the final invoice for your siding repair ($15,400). It still shows open on my end. Let me know if you have any questions about it.

**6. Drew Alvarez (row 265), fence install, $15,650.** Last contact 2026-04-19. Email drew.alvarez.264@example.com.
> Hi Drew, it's [Your name]. I'm following up on the final invoice for your fence install ($15,650). It looks like the balance is still open. Can you let me know where it stands?

### Open quotes (largest)

**7. River Gomez (row 155), exterior paint, $18,450.** Last contact 2026-04-26. Email river.gomez.154@example.com.
> Hi River, it's [Your name]. I sent you an estimate for your exterior paint ($18,450) back in April and wanted to check in. Are you still planning the project? I'm happy to go over the numbers or adjust the scope.

**8. Emery Lewis (row 107), gutter install, $18,300.** Last contact 2026-04-03. Email emery.lewis.106@example.com.
> Hi Emery, it's [Your name]. I'm following up on the estimate I sent for your gutter install ($18,300). Do you still want to move forward? I can answer questions or tweak the quote if that helps.

**9. River Turner (row 251), deck build, $18,250.** Last contact 2026-04-15. Email river.turner.250@example.com.
> Hi River, it's [Your name]. Checking in on the deck build estimate I sent ($18,250). Are you still interested? I'm glad to walk through it or make changes.

**10. Jordan Alvarez (row 240), interior paint, $18,200.** Last contact 2026-04-21. Email jordan.alvarez.239@example.com.
> Hi Jordan, it's [Your name]. I wanted to follow up on the interior paint estimate I sent ($18,200). Are you still thinking about the project? Let me know if you'd like to talk it over or update the quote.

### Finished-job check-ins (thank-you, paperwork, or balance)

**11. Riley Ward (row 26), interior paint.** Last contact 2026-04-21. Email riley.ward.25@example.com.
> Hi Riley, it's [Your name]. Thanks again for trusting me with your interior paint job. Let me know if you need any final paperwork or have a question about the balance. Thank you!

**12. Blake Powell (row 260), bathroom remodel.** Last contact 2026-04-15. Email blake.powell.259@example.com.
> Hi Blake, it's [Your name]. Thanks again for the bathroom remodel. Let me know if you need any final paperwork or have a question about the balance. Thanks!

### Inquiries with no visit booked

**13. Blake Edwards (row 4), fence install.** Last contact 2026-04-18. Email blake.edwards.3@example.com.
> Hi Blake, it's [Your name]. You asked about a fence install a while back and I never got out to see the site. Are you still interested? I can come by on two days that work for you. Just let me know.

**14. Harper Torres (row 13), kitchen backsplash.** Last contact 2026-04-26. Text to 202-555-0111.
> Hi Harper, it's [Your name]. You asked about a kitchen backsplash a while back. Still interested? I can stop by to take a look. Let me know what days work for you.

## Next steps

I haven't drafted the other 259 actionable rows. Pick a segment (for example "all open invoices" or "all finished-job check-ins") and I'll draft it next.

Want this as a file? I can save `customer-follow-up.csv` with each customer, next step, draft message, and flags. Tell me the folder.

