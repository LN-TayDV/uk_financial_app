# ALGO-001 — getTaxSummary

**Service:** TaxSummaryService
**File:** domain/service/ALGO-001_get-tax-summary.md
**Screen:** TSX-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param / HOM-001 drill-down | required, UUID format |
| year | number | date picker / default current year | required, 4-digit year |

## Output

```typescript
interface TaxSummary {
    items: TaxLotItem[];
    totals: {
        realizedGains: number;    // total short + long term gains (VND)
        realizedLosses: number;  // total losses (VND)
        netGainLoss: number;     // gains - losses (VND)
        shortTermGains: number;  // holding < 1 year (VND)
        longTermGains: number;   // holding >= 1 year (VND)
        totalTaxDue: number;     // estimated tax liability (VND)
        totalTaxPaid: number;    // tax already withheld (VND)
        outstanding: number;      // taxDue - taxPaid (VND)
    };
    year: number;
    generatedAt: string;         // ISO timestamp
}

interface TaxLotItem {
    securityId: string;
    symbol: string;
    realizedGain: number;       // proceeds - costBasis (VND)
    realizedLoss: number;       // 0 if gain (VND)
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
    taxPaid: number;            // withholding tax already paid (VND)
    taxDue: number;             // estimated tax on this lot (VND)
    washSaleAdjustment: number; // wash sale disallowed loss add-back (VND)
}
```

## Algorithm

```
FUNCTION getTaxSummary(input: { portfolioId, year }): TaxSummary

1. VALIDATE input:
   1a. IF portfolioId is null/empty THEN throw ValidationError
   1b. IF year is not 4-digit number THEN throw ValidationError
   1c. Verify portfolio exists and user has access

2. AGGREGATE tax lot closes:
   2a. SELECT * FROM tax_lot_closes
         WHERE portfolio_id = input.portfolioId
           AND sale_date BETWEEN input.year-01-01 AND input.year-12-31
   2b. lots = map to TaxLotItem[]

3. CLASSIFY holding term:
   3a. FOR each lot IN lots:
         i.   holdingDays = sale_date - acquisition_date
         ii.  IF holdingDays < 365
                THEN lot.holdingTerm = 'SHORT_TERM'
                ELSE lot.holdingTerm = 'LONG_TERM'

4. COMPUTE wash sale adjustments:
   4a. Check for wash sale violations (purchase of same security within 30 days before/after loss)
   4b. IF wash sale detected:
         i.   disallowedLoss = min(washSaleAmount, realizedLoss)
         ii.  lot.washSaleAdjustment = disallowedLoss
         iii. lot.realizedLoss += disallowedLoss  (add back disallowed portion)
   4c. Apply wash sale rule: loss from wash sale is disallowed and added to replacement lot's cost basis

5. COMPUTE tax per lot:
   5a. IF lot.realizedGain > 0:
         i.   IF holdingTerm = 'SHORT_TERM': taxRate = 25% (Vietnamese PIT for short-term)
         ii.  IF holdingTerm = 'LONG_TERM': taxRate = 0.5% (financial asset tax)
         iii. lot.taxDue = lot.realizedGain × taxRate
   5b. ELSE: lot.taxDue = 0

6. AGGREGATE totals:
   6a. shortTermGains = SUM(lots WHERE holdingTerm=SHORT_TERM AND gain > 0, gain)
   6b. longTermGains = SUM(lots WHERE holdingTerm=LONG_TERM AND gain > 0, gain)
   6c. realizedGains = shortTermGains + longTermGains
   6d. realizedLosses = SUM(lots WHERE gain < 0, |gain|)
   6e. netGainLoss = realizedGains - realizedLosses
   6f. totalTaxDue = SUM(lots, taxDue)
   6g. totalTaxPaid = SUM(lots, taxPaid)
   6h. outstanding = totalTaxDue - totalTaxPaid

7. RETURN TaxSummary { items: lots, totals, year, generatedAt: NOW() }
```

## Edge Cases

| Case | Handling |
|---|---|
| No sales in year | items = [], all totals = 0 |
| All sales are losses | realizedGains = 0, realizedLosses > 0, taxDue = 0 |
| Wash sale detected | washSaleAdjustment > 0, realizedLoss increased |
| Short-term = long-term boundary | 365 days exactly → LONG_TERM |
| TaxPaid > TaxDue | outstanding can be negative (over-withheld — refund) |

## Invariants

```
INV-001: netGainLoss = realizedGains - realizedLosses
INV-002: outstanding = totalTaxDue - totalTaxPaid
INV-003: holdingTerm = SHORT_TERM iff holdingDays < 365
INV-004: realizedGain = proceeds - costBasis (can be negative)
INV-005: taxDue >= 0 always
INV-006: totalTaxDue = SUM(items.taxDue)
```

## Data Lineage

```
Input:  TSX-001 screen / HOM-001 drill-down → portfolioId, year
Source: tax_lot_closes (from broker feed or DATA domain)
Output: TaxSummary → TSX-001 table + KPI cards
```
