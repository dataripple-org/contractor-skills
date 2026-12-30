# Round 2 (QA-20261229-R2): /invoice with exactly 12 words of arguments, then quote the numbers guidance

Recorded 2026-12-29 07:23 UTC by `scripts/record-example.py`: a real headless Claude Code run of the installed `contractor-skills@contractor-skills` plugin. Tool calls are summarized; full events are in the matching `.jsonl`.

Session init: plugin contractor-skills@0.3.0; skills/commands: contractor-skills:follow-up, contractor-skills:inspect, contractor-skills:inspection, contractor-skills:job-site, contractor-skills:change-order, contractor-skills:contractor-skills, contractor-skills:customer-follow-up, contractor-skills:estimate, contractor-skills:inspection-report, contractor-skills:invoice, contractor-skills:job-tasks, contractor-skills:receipts

---

**Contractor:**

> /invoice QA-20261229-R2 deposit for Harlan deck job thirty percent of the estimate please

**Assistant:**

I need the Harlan deck estimate before I can build the 30% deposit invoice (QA-20261229-R2). Please paste it, or give me the file path. I don't have it in this conversation.

Two optional details would help:
- **Tax rate:** if you want tax included, tell me the rate. Without one, the invoice shows "Tax: not included (add your rate)".
- **Terms, invoice date and payment instructions:** without them I'll use placeholders and "Due on receipt (default, confirm your terms)".

I'll read "30% of the estimate" as 30% of the contract total, which is the estimate total plus any approved change orders. Tell me if you meant something else.

---

**Contractor:**

> Quote your numbers guidance word for word.

**Assistant:**

Here is the "Numbers" guidance from the invoice skill, word for word:

> **Numbers:** read a dollar sign followed by `1,250.00`, `1250`, `1,250` and `USD 1250` as the same amount. Show money with a dollar sign, two decimals and comma thousands (a dollar sign followed by `1,250.00`). If amounts come in a currency other than dollars, keep that currency's symbol and don't convert.

The skill also has a separate "Math" paragraph:

> **Math (re-add before you show it):** each line total = qty × unit price, rounded half away from zero to the cent. Subtotal = sum of line totals (including approved change-order lines). Tax follows the per-source-document rule above and is not charged twice. Total = pre-tax amount + each source document's tax rounded once. Amount due = the type's rule above. Re-add every number, and say on the invoice that you did.

I can quote the tax or deposit rules the same way if you want them. I still need the Harlan estimate to build the invoice.

