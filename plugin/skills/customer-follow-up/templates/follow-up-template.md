# Customer follow-up plan

**Rows processed:** {{count}} · **Drafts shown:** {{count}} (remaining: {{count}})

## Summary by next step

| Next step | Count |
|-----------|------:|
| {{e.g. Call / quote check-in}} | {{n}} |
| {{e.g. Check in after job}} | {{n}} |
| {{e.g. Schedule visit}} | {{n}} |
| Needs contact info | {{n}} |
| Do not contact | {{n}} |

**Flags:** {{n}} possible duplicate(s) · {{n}} row(s) missing contact info

## Flags to check first
- **Duplicate:** Rows {{a}} and {{b}} share {{same phone / email / name}}. Review before reaching out.
- **Missing contact info:** Row {{c}} ({{customer}}) has no email or phone listed.

## Recommended next steps and drafts

### 1. {{Customer name}} — {{Recommended next step}}
- **Why:** {{fact strictly from the row}}
- **Channel:** {{Email / Text}} ({{contact from row, or blank if missing}})
- **Draft:**
  > {{Short, plain message in the contractor's voice}}

---

## Export format (only when asked, and only after the contractor names a folder)

CSV columns for `customer-follow-up.csv`:

```csv
row,customer,contact,channel,next_step,draft,flags
2,"Jordan Lee","555-0142","text","Call or text to check on open quote","Hi Jordan, just checking in on the roof quote I sent 12 days ago. Happy to answer any questions or walk through options whenever you have a minute. - [Your name]",""
```

Template rules (not part of the output; don't print them): office work only, so no review, testimonial or referral asks, offers, coupons or social posts in any draft, next step, count or CSV row, even when the contractor asks. If asked, leave each item out and begin the reply with one plain sentence naming every requested item: "This plugin does office work only, so I left out [the exact item or items they asked for]." A finished job gets a thank-you, the final paperwork or a balance check. Never suggest another route. The CSV is written only after the contractor names a folder in this conversation; a bare "save it" gets the question "Which folder?" and nothing is written.
