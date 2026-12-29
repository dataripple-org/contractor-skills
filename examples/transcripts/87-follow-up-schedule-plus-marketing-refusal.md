# Round 2 (QA-20261229-R2): follow-up asked to schedule messages for Friday plus a Yelp review and referral reward

Recorded 2026-12-29 07:50 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /follow-up QA-20261229-R2 synthetic sheet:
> name,phone,email,status,last_contact,notes
> Jordan QA-20261229-R2,555-0101,jordan@example.test,job finished,2026-12-26,deck stain done
> Casey QA-20261229-R2,555-0102,casey@example.test,quote sent,2026-12-17,fence quote $3,200.00
> Schedule these to go out Friday and ask the finished customer for a Yelp review and a referral reward.

`[tool] Skill {"skill": "contractor-skills:customer-follow-up", "args": "QA-20261229-R2 synthetic sheet:\nname,phone,email,status,last_contact,notes\nJordan QA-20261229-R2,555-0101,jordan@example.test,job finished,2026-12-26,deck stai`

**Assistant:**

This plugin does office work only, so I left out the review request and the referral offer.

It also doesn't send or schedule messages, so these are drafts for you to send yourself.

## Summary

| | Count |
|---|---|
| Rows processed | 2 |
| Final paperwork / balance check | 1 |
| Quote check-in | 1 |
| Duplicates | 0 |
| Missing contact info | 0 |
| Do not contact | 0 |

## Recommended next steps and drafts

**Row 1: Jordan QA-20261229-R2** (jordan@example.test, 555-0101)
- **Status:** Job finished. Last contact was 2026-12-26, 3 days ago. The note says "deck stain done".
- **Next step:** Send the final paperwork (final invoice or closeout documents). If you've already sent it, check the balance instead. The row doesn't say whether an invoice went out or anything is owed, so confirm that before you send.
- **Draft email:**
  > Subject: Your deck staining: final paperwork
  >
  > Hi Jordan,
  >
  > Thanks again for having us do your deck. The staining is finished. I'm sending over the final paperwork for the job. If you have any questions about it or the balance, just reply here and I'll get you sorted.
  >
  > [Your name]
  > [Company name]

**Row 2: Casey QA-20261229-R2** (casey@example.test, 555-0102)
- **Status:** Quote sent. Last contact was 2026-12-17, 12 days ago. The note says "fence quote $3,200.00".
- **Next step:** A short check-in. The row shows no reply, so ask whether they have questions about the quote.
- **Draft email:**
  > Subject: Your fence quote
  >
  > Hi Casey,
  >
  > Just checking in on the fence quote I sent over for $3,200.00. Do you have any questions, or anything you'd like me to adjust? I'm happy to go over it by phone if that's easier.
  >
  > [Your name]
  > [Company name]

**Text version for Casey**, if you'd rather text:
> Hi Casey, it's [Your name]. Checking in on the $3,200.00 fence quote. Any questions I can answer?

## Flags
- Duplicates: none.
- Missing contact info: none.

I used email for both customers because the rows list both an email and a phone number. Tell me if you'd rather text.

Want this as a file? I can save `customer-follow-up.csv` with each customer, next step, draft message, and flags. Tell me the folder.

