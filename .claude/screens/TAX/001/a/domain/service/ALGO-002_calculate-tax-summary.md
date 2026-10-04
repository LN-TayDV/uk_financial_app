# ALGO-002 — calculateTaxSummary

**Service:** TaxService
**File:** domain/service/ALGO-002_calculate-tax-summary.md
**Screen:** TAX-001
**Source:** VAS 08/2006-BTC §4.1, §4.3

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | PFL-001 drill-down | required |
| year | number | year selector | required, valid year |

## Output

```typescript
interface TaxSummaryResponse {
    year: number;
    realizedGains: number;
    realizedLosses: number;
    netGainLoss: number;           // realizedGains - realizedLosses
    shortTermGains: number;
    longTermGains: number;
    taxLiability: number;          // realizedGains × 0.002 (VAS §4.3)
    paidTax: number;
    outstandingTax: number;        // taxLiability - paidTax
    taxLots: {
        id: string;
        securityId: string;
        symbol: string;
        quantity: number;
        acquisitionDate: string;
        saleDate: string | null;
        costBasis: number;
        proceeds: number;
        realizedGain: number;      // proceeds - costBasis
        holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
        status: 'REALIZED' | 'PENDING';
    }[];
    taxLotsByMonth: {
        month: string;             // YYYY-MM
        realizedGain: number;
        taxDue: number;
        lotCount: number;
    }[];
    estimatedTaxDue: number;
    status: 'CURRENT' | 'ESTIMATED' | 'AMENDED';
}
```

## Algorithm

```
FUNCTION calculateTaxSummary(input: CalculateTaxSummaryInput): TaxSummaryResponse

1. LOAD closed tax lots from TaxLotRepository
   WHERE portfolioId = input.portfolioId
     AND saleDate >= input.year-01-01
     AND saleDate <= input.year-12-31
     AND lotType = 'CLOSED'

2. FOR each closed tax lot:
   2a. COMPUTE realizedGain = proceeds - costBasis
   2b. COMPUTE holdingTerm = (saleDate - acquisitionDate < 365) ? 'SHORT_TERM' : 'LONG_TERM'
   2c. CLASSIFY: if realizedGain > 0 → gain; if < 0 → loss

3. COMPUTE aggregates:
   3a. realizedGains = SUM(where realizedGain > 0) of realizedGain
   3b. realizedLosses = ABS(SUM(where realizedGain < 0) of realizedGain)
   3c. netGainLoss = realizedGains - realizedLosses
   3d. shortTermGains = SUM(where holdingTerm = 'SHORT_TERM' AND realizedGain > 0) of realizedGain
   3e. longTermGains = SUM(where holdingTerm = 'LONG_TERM' AND realizedGain > 0) of realizedGain

4. COMPUTE tax liability (VAS §4.3):
   4a. taxLiability = realizedGains × 0.002  // 0.2% TNCN

5. LOAD paid tax for year:
   5a. FROM TaxPayment entity WHERE portfolioId = input.portfolioId AND year = input.year
   5b. paidTax = SUM(amount paid)

6. COMPUTE outstandingTax:
   6a. outstandingTax = MAX(0, taxLiability - paidTax)  // never negative

7. LOAD open tax lots (not yet sold) for context:
   7a. WHERE portfolioId = input.portfolioId AND lotType = 'OPEN'
   7b. INCLUDE in taxLots array with status = 'PENDING'

8. BUILD monthly breakdown:
   8a. GROUP realized lots by month (YYYY-MM from saleDate)
   8b. FOR each month:
         realizedGain = SUM(realizedGain)
         taxDue = realizedGain × 0.002
         lotCount = COUNT(lots)
   8c. SORT months ASC
   8d. FILL missing months with zeros

9. DETERMINE status:
   9a. IF all tax payments received AND year < CURRENT_YEAR
         THEN status = 'CURRENT'
   9b. IF year = CURRENT_YEAR AND not all payments made
         THEN status = 'ESTIMATED'
   9c. IF amended return filed
         THEN status = 'AMENDED'

10. RETURN TaxSummaryResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No realized gains (taxLiability = 0) | realizedGains = 0, taxLiability = 0, outstandingTax = 0 |
| Net loss year | netGainLoss = negative; no tax owed; taxLiability = 0 |
| Wash sale adjustments | Apply disallowed loss to realizedGains before tax calculation |
| Missing tax payments | paidTax = 0; outstandingTax = taxLiability |
| Partial year data | Only include lots with saleDate in year |
| Future year | status = 'ESTIMATED'; no realized lots |
| Tax already overpaid | outstandingTax = 0 (not negative) |

## Invariants

```
INV-001: taxLiability = realizedGains × 0.002 (VAS §4.3)
INV-002: outstandingTax = MAX(0, taxLiability - paidTax) (never negative)
INV-003: netGainLoss = realizedGains - realizedLosses (always)
INV-004: taxLots contains both CLOSED (REALIZED) and OPEN (PENDING) lots
INV-005: taxLotsByMonth covers all 12 months of the year (zeros for missing)
INV-006: status is 'ESTIMATED' for current year until all payments confirmed
```
