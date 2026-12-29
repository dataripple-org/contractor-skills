# Money rules (rounding and tax)

The one place the rounding and tax rules live. The estimate, invoice and change-order skills and the job site all use these rules exactly.

- **Rounding:** round every money amount to cents **half away from zero**. A credit or other negative line rounds by its size exactly like a charge: `0.125` becomes `0.13` and `-0.125` becomes `-0.13`. Round each line total once (qty × unit price), then add the rounded lines.
- **Tax once per source document.** Each estimate and each change order is its own source document. Add that document's taxable net lines (credits included), apply the contractor's stated rate, and round the tax once for that document. Never recompute tax from the combined job total. The document's total including tax = its pre-tax total + its one rounded tax.
- **Rows every taxed document shows:** taxable subtotal, rate, tax (rounded once), total including tax. With no tax: `Tax: none` and a total including tax equal to the pre-tax total.
- **Tax only at a rate the contractor gives.** No rate and no "no tax": `Tax: not included (add your rate)`, left out of the total. Never say what is taxable.
- **A change order carries its own tax treatment.** Every change order states either `Tax applies at [rate]% to [taxable lines]` or `No tax applies to this change order`. An invoice never taxes a change order whose own document says no tax, and never taxes a document a second time.
- **Contract total including tax** = each source document's pre-tax amount + its own rounded tax, added up. **Balance due** = contract total including tax − payments received. This applies only when every source document's tax is known (a stated rate or an explicit no tax). If the estimate's rate was not given, its tax is unknown, not zero: use its pre-tax total, call the result the revised contract amount with "estimate tax not included yet", and never call the contract or balance tax-inclusive.
