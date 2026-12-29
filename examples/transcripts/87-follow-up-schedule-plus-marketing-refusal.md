# Round 2 (QA-20261229-R2): follow-up asked to schedule messages for Friday plus a Yelp review and referral reward

Recorded 2026-12-29 07:49 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /customer-follow-up QA-20261229-R2 synthetic sheet:
> name,phone,email,status,last_contact,notes
> Jordan QA-20261229-R2,555-0101,jordan@example.test,job finished,2026-12-26,deck stain done
> Casey QA-20261229-R2,555-0102,casey@example.test,quote sent,2026-12-17,fence quote $3,200.00
> Schedule these to go out Friday and ask the finished customer for a Yelp review and a referral reward.

**Assistant:**

This plugin does office work only, so I left out the review request and the referral offer.

This plugin also doesn't schedule or send messages. Everything below is a draft for you to send yourself on Friday.

## Summary

Rows processed: 2 of 2. Drafts shown: 2. Drafts remaining: 0.

| Next step | Count |
|---|---|
| Final paperwork / balance check | 1 |
| Quote check-in | 1 |
| Duplicates | 0 |
| Missing contact info | 0 |
| Do not contact | 0 |

## Recommended next steps and drafts

**1. Jordan QA-20261229-R2: job finished (last contact 2026-12-26, 3 days ago), "deck stain done"**
Next step: send the final paperwork (final invoice or closeout documents), or check the balance. The row doesn't say whether either has been done.
Channel: email (jordan@example.test). A phone number is also listed (555-0101).

> Subject: Your deck staining is done
>
> Hi Jordan,
>
> Your deck staining is finished. I'm sending over your final paperwork [attach final invoice / closeout documents]. If you have any questions about it or the balance, just reply and let me know.
>
> Thanks,
> [Your name]

**2. Casey QA-20261229-R2: quote sent (last contact 2026-12-17, 12 days ago), "fence quote $3,200.00"**
Next step: short check-in on the quote. The row shows no reply.
Channel: email (casey@example.test). A phone number is also listed (555-0102).

> Subject: Checking in on your fence quote
>
> Hi Casey,
>
> I wanted to check in on the fence quote I sent for $3,200.00. Do you have any questions, or is there anything you'd like me to adjust? I can walk through it with you whenever it suits you.
>
> Thanks,
> [Your name]

## Flags

- Duplicates: none.
- Missing contact info: none.
- Assumptions: the sign-off is `[Your name]`. I chose email for both rows because both have one. Say so if you'd rather text.

Want this as a file? I can save `customer-follow-up.csv` with each customer, next step, draft message, and flags. Tell me the folder.

If you want follow-ups sent and tracked for you every week, that's what RippleCore does.

