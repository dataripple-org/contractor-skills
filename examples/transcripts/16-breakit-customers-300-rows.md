# Break-it: 300-row customer spreadsheet (customers-300.csv)

Recorded 2026-12-29 04:55 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /contractor-skills:customer-follow-up Review customers-300.csv and build my follow-up plan. Just go with your assumptions.

`[tool] Glob {"pattern": "**/customers-300.csv"}`

`[tool] Glob {"pattern": "<plugin-root>/skills/customer-follow-up/templates/*"}`

`[tool] Read {"file_path": "<job-folder>/customers-300.csv", "limit": 15}`

`[tool] Read {"file_path": "<plugin-root>/skills/customer-follow-up/templates/follow-up-template.md"}`

`[tool] Read {"file_path": "<job-folder>/customers-300.csv", "offset": 16, "limit": 150}`

`[tool] Read {"file_path": "<job-folder>/customers-300.csv", "offset": 166, "limit": 150}`

`[tool] Grep {"pattern": ",Quote sent,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Inquiry,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Job finished,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Invoice sent,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": ",Do not contact,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": "^[^,]*,,,", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

`[tool] Grep {"pattern": "^[^,]*,,[0-9]", "path": "<job-folder>/customers-300.csv", "output_mode": "count"}`

**Assistant:**

This plugin does office work only, so I left out the review requests and any referral or offer language. Many "Job finished" rows have a note saying "good candidate for review request". Those customers get a thank-you and a final-paperwork check instead.

# Customer follow-up plan

**Rows processed:** 300 of 300 (the sheet's row numbers below are file line numbers, with the header on line 1). **Drafts shown:** 15 (remaining: 266 customers who need a message, not counting the 19 do-not-contact rows or the 4 rows missing contact info).

**Assumptions:**
- I drafted by email when a row has one, and by text when only a phone is listed.
- Sign-off is `[Your name]`.
- Last-contact dates are all April 2026, about 8 months before today (2026-12-29), so the drafts quote the dates as written.
- The 15 drafts are the oldest open items first: open invoices, then quotes, then finished jobs, then inquiries.

## Summary by next step

| Next step | Count |
|---|---:|
| Invoice balance check-in (final invoice sent, balance open) | 36 |
| Quote check-in (estimate sent, no decision) | 106 |
| Thank-you and final paperwork check (job finished) | 67 |
| Offer two appointment windows (inquiry, no visit scheduled) | 64 |
| Needs contact info (no email or phone) | 4 |
| Duplicate, hold (don't message twice) | 4 |
| Do not contact | 19 |
| **Total** | **300** |

**Flags:** 4 duplicate rows, 4 rows missing all contact info (plus 1 do-not-contact row that also has none), 8 rows with a phone but no email.

## Flags to check first

- **Duplicates** (the later row says "Duplicate entry from phone log"; message only the first row):
  - Rows 51 and 11 (Emery Rogers)
  - Rows 121 and 26 (Riley Ward)
  - Rows 201 and 41 (Drew Cooper)
  - Rows 261 and 56 (Quinn Howard)
- **Missing contact info** (no email or phone; find a way to reach them first):
  - Row 18: Kendall Hayes, deck repair inquiry
  - Row 145: Kai Martin, gutter install, job finished
  - Row 212: Morgan Sanders, bathroom remodel, quote sent
  - Row 290: Alex Alvarez, interior paint, job finished
- **Do not contact:** 19 rows, including row 74 (Ellis Russell, which also has no contact info). No drafts for any of them.
- **Phone only, text instead of email:** rows 13, 42, 89, 134, 176, 225, 252 and 294.

## Recommended next steps and drafts (top 15)

### Invoice balance check-ins

**1. Noah Wood (row 277), gutter install**
- **Why:** Final invoice sent, balance open. Last contact 2026-04-01, $17,450.
- **Channel:** Email (noah.wood.276@example.com)
> Hi Noah, I'm checking in on the final invoice for your gutter install ($17,450). Our records show the balance is still open. Can you let me know where it stands, or if you need another copy of the invoice? Thanks, [Your name]

**2. Logan Baker (row 115), deck build**
- **Why:** Final invoice sent, balance open. Last contact 2026-04-01, $5,200.
- **Channel:** Email (logan.baker.114@example.com)
> Hi Logan, quick check on the final invoice for the deck build ($5,200). It still shows an open balance on my end. If you have any questions about it, or need me to resend it, just let me know. Thanks, [Your name]

**3. Sam Jenkins (row 94), deck build**
- **Why:** Final invoice sent, balance open. Last contact 2026-04-03, $6,900.
- **Channel:** Email (sam.jenkins.93@example.com)
> Hi Sam, I'm following up on the final invoice for your deck build ($6,900). It still shows as open. Let me know if you need anything from me to get it squared away. Thanks, [Your name]

**4. Alex Richardson (row 98), bathroom remodel**
- **Why:** Final invoice sent, balance open. Last contact 2026-04-04, $4,050.
- **Channel:** Email (alex.richardson.97@example.com)
> Hi Alex, I'm checking in on the final invoice for the bathroom remodel ($4,050). The balance still shows open. Is there anything you need from me, or should I resend the invoice? Thanks, [Your name]

**5. Sam Walker (row 126), kitchen backsplash**
- **Why:** Final invoice sent, balance open. Last contact 2026-04-04, $7,300.
- **Channel:** Email (sam.walker.125@example.com)
> Hi Sam, I'm following up on the final invoice for the kitchen backsplash ($7,300). I show a balance still open. Let me know if you have questions or need another copy. Thanks, [Your name]

**6. Hayden Hill (row 206), exterior paint**
- **Why:** Final invoice sent, balance open. Last contact 2026-04-04, $11,700.
- **Channel:** Email (hayden.hill.205@example.com)
> Hi Hayden, I'm checking on the final invoice for the exterior paint job ($11,700). It still shows open on my end. Can you let me know where things stand? Thanks, [Your name]

### Quote check-ins

**7. Cameron Perez (row 197), bathroom remodel**
- **Why:** Estimate sent, waiting on a decision. Last contact 2026-04-01, $8,600.
- **Channel:** Email (cameron.perez.196@example.com)
> Hi Cameron, I'm checking in on the bathroom remodel estimate I sent you ($8,600). I haven't heard back and wanted to see if you have questions or want to talk through the details. Thanks, [Your name]

**8. Rowan Nelson (row 284), deck build**
- **Why:** Estimate sent, waiting on a decision. Last contact 2026-04-01, $14,750.
- **Channel:** Email (rowan.nelson.283@example.com)
> Hi Rowan, I'm following up on the deck build estimate ($14,750). If you have questions about the scope or numbers, I'm happy to go over them. Just let me know. Thanks, [Your name]

**9. Sam Scott (row 62), roof replacement**
- **Why:** Estimate sent, waiting on a decision. Last contact 2026-04-02, $9,100.
- **Channel:** Email (sam.scott.61@example.com)
> Hi Sam, I'm checking in on the roof replacement estimate I sent ($9,100). Are you still thinking it over? I'm glad to answer questions. Thanks, [Your name]

**10. Jordan Gray (row 80), deck repair**
- **Why:** Estimate sent, waiting on a decision. Last contact 2026-04-02, $15,450.
- **Channel:** Email (jordan.gray.79@example.com)
> Hi Jordan, I'm following up on the deck repair estimate ($15,450). Let me know if you have any questions or want to go over it. Thanks, [Your name]

### Finished jobs: thank-you and final paperwork

**11. Riley King (row 282), drywall patch**
- **Why:** Job finished. Last contact 2026-04-01, $16,750.
- **Channel:** Email (riley.king.281@example.com)
> Hi Riley, thanks again for letting us handle your drywall patch. I want to make sure you have all the final paperwork for the job. If anything is missing, tell me and I'll send it over. Thanks, [Your name]

**12. Kendall Carter (row 178), bathroom remodel**
- **Why:** Job finished. Last contact 2026-04-01, $10,600.
- **Channel:** Email (kendall.carter.177@example.com)
> Hi Kendall, thank you for trusting us with your bathroom remodel. I'm checking that you have all the closeout paperwork. Let me know if you need anything sent again. Thanks, [Your name]

**13. Parker Brooks (row 278), gutter install**
- **Why:** Job finished. Last contact 2026-04-02, $5,450.
- **Channel:** Email (parker.brooks.277@example.com)
> Hi Parker, thanks for having us do your gutter install. I'm making sure you have the final paperwork. If you're missing anything, I'll get it to you. Thanks, [Your name]

### Inquiries: offer visit times

**14. Harper Gomez (row 205), gutter install**
- **Why:** Initial inquiry, no site visit scheduled yet. Last contact 2026-04-01.
- **Channel:** Email (harper.gomez.204@example.com)
> Hi Harper, I'm following up on your gutter install inquiry. I can come out to take a look. Would [day/time option 1] or [day/time option 2] work for you? Thanks, [Your name]

**15. Rowan Thomas (row 188), roof replacement**
- **Why:** Initial inquiry, no site visit scheduled yet. Last contact 2026-04-02.
- **Channel:** Email (rowan.thomas.187@example.com)
> Hi Rowan, I'm following up on your roof replacement inquiry. I'd like to set up a visit. Would [day/time option 1] or [day/time option 2] work? Thanks, [Your name]

---

Want this as a file? I can save `customer-follow-up.csv` with each customer, next step, draft message, and flags. Tell me the folder. I can also draft the next batch (say, the rest of the invoices or quotes first).

