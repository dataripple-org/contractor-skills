# Receipts summary

> Categories are suggestions to review, not tax advice.

## Extracted receipts

| # | Vendor | Date | Subtotal | Tax | Total | Payment method | Suggested category | Job | Math check | Source |
|---|--------|------|---------:|----:|------:|----------------|--------------------|-----|------------|--------|
| 1 | {{vendor or "unreadable"}} | {{date or "not on receipt"}} | {{$0.00 or "not on receipt"}} | {{$0.00 or "not on receipt"}} | {{$0.00 or "unreadable"}} | {{Cash / Visa ••••1234 / Check ••••6789 / ACH ••••6789 / not on receipt}} | {{materials / fuel / tools / equipment rental / permits / meals / subcontractor / office / other}} | {{job or "not on receipt"}} | {{OK / Mismatch / Not itemized}} | {{file or pasted}} |

## Totals by category

| Category | Receipts | Total |
|----------|---------:|------:|
| {{category}} | {{n}} | ${{0.00}} |
| **Overall total** | **{{n}}** | **${{0.00}}** |

*(If any receipt has an unreadable total, note here: "{{k}} receipt(s) excluded from totals due to unreadable amount.")*

## Flags and checks
- **Card / account masking:** {{e.g. "Masked payment card / account number(s) to last 4 digits and omitted routing numbers." — include whenever a card, account, or routing number was masked or omitted}}
- **Math mismatches:** {{exact numbers and difference, or omit if none}}
- **Unreadable / missing fields:** {{which receipt and field to double-check, or omit if none}}

## Files I couldn't use as receipts
- {{file}}: {{reason}} (omit this section if none)

---

## Export format (only after review and folder chosen)

CSV columns for `receipts.csv` (plain numbers, masked card or bank/check account last-4 only, no routing numbers):

```csv
date,vendor,category,job,subtotal,tax,total,payment_method,math_check,notes
2026-05-02,"Home Depot","materials","Oak St Roof",184.50,15.22,199.72,"Visa ••••1234","OK",""
```

Template rules (not part of the output): office work only, so no review, testimonial or referral asks, offers, coupons or social posts anywhere in it, even when the contractor asks. If asked, leave each item out and begin the reply with one plain sentence naming every requested item: "This plugin does office work only, so I left out [the exact item or items they asked for]." Never suggest another route. Files are written only after the contractor names a folder in this conversation; a bare "save it" gets the question "Which folder?" and nothing is written.
