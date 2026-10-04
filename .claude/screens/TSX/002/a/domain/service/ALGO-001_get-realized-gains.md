# ALGO-001 — getRealizedGains

**Service:** CapitalGainsService
**File:** domain/service/ALGO-001_get-realized-gains.md
**Screen:** TSX-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param | required, UUID format |
| year | number | date picker | required, 4-digit year |
| grouping | 'SECURITY' \| 'MONTH' \| 'YEAR' | grouping selector | default 'SECURITY' |

## Output

```typescript
interface RealizedGains {
    items: GainsItem[];
    summary: {
        shortTermGains: number;   // VND
        longTermGains: number;    // VND
        totalGains: number;       // VND
        totalLosses: number;      // VND
        netGains: number;        // VND
    };
}

interface GainsItem {
    group: string;                // grouping key (symbol/month/year)
    securityId?: string;          // if grouping = SECURITY
    symbol?: string;              // if grouping = SECURITY
    quantity: number;             // shares sold
    proceeds: number;             // total sale proceeds (VND)
    costBasis: number;            // total cost basis (VND)
    gain: number;                 // proceeds - costBasis (VND)
    gainPercent: number;          // (gain / costBasis) × 100
    holdingTerm: 'SHORT_TERM' | 'LONG_TERM';
    saleDate?: string;            // if grouping = SECURITY
}
```

## Algorithm

```
FUNCTION getRealizedGains(input: { portfolioId, year, grouping }): RealizedGains

1. VALIDATE inputs:
   1a. portfolioId required
   1b. year required, 4-digit
   1c. grouping ∈ {SECURITY, MONTH, YEAR} default = SECURITY

2. LOAD closed tax lots:
   2a. SELECT tlc.*, s.symbol, s.security_id
         FROM tax_lot_closes tlc
         JOIN securities s ON tlc.security_id = s.id
         WHERE tlc.portfolio_id = input.portfolioId
           AND tlc.sale_date BETWEEN input.year-01-01 AND input.year-12-31
         ORDER BY tlc.sale_date ASC

3. GROUP by specified dimension:
   3a. IF grouping = 'SECURITY':
         i.   Group by securityId
         ii.  For each security:
               - proceeds = SUM(lot.proceeds)
               - costBasis = SUM(lot.costBasis) [using FIFO from individual lots]
               - gain = proceeds - costBasis
               - holdingTerm = dominant term (most shares)
               - quantity = SUM(lot.quantity)
               - saleDate = last sale date
   3b. IF grouping = 'MONTH':
         i.   Group by YYYY-MM of sale_date
         ii.  Aggregate proceeds, costBasis, quantity per month
         iii. gain = proceeds - costBasis
   3c. IF grouping = 'YEAR':
         i.   Single group for the input year
         ii.  Aggregate all proceeds, costBasis, quantity
         iii. gain = proceeds - costBasis

4. COMPUTE gain and gainPercent:
   4a. gain = proceeds - costBasis
   4b. gainPercent = (gain / costBasis) × 100  (if costBasis > 0)
   4c. IF costBasis = 0 AND gain > 0 → gainPercent = Infinity (display as ">100%")

5. CLASSIFY holding term:
   5a. holdingTerm = SHORT_TERM if average holding days < 365, else LONG_TERM

6. AGGREGATE summary:
   6a. shortTermGains = SUM(items WHERE gain > 0 AND holdingTerm=SHORT_TERM, gain)
   6b. longTermGains = SUM(items WHERE gain > 0 AND holdingTerm=LONG_TERM, gain)
   6c. totalGains = SUM(items WHERE gain > 0, gain)
   6d. totalLosses = SUM(items WHERE gain < 0, |gain|)
   6e. netGains = totalGains - totalLosses

7. RETURN RealizedGains { items, summary }
```

## Edge Cases

| Case | Handling |
|---|---|
| No sales in year | items = [], summary all zeros |
| Cost basis = 0 | gain = proceeds, gainPercent = Infinity → show ">100%" |
| Mixed holding terms | Use weighted average or dominant (most shares) |
| Negative gain | gain < 0, gainPercent negative, included in totalLosses |

## Invariants

```
INV-001: gain = proceeds - costBasis (always)
INV-002: gainPercent = (gain / costBasis) × 100 (or >100% if costBasis = 0)
INV-003: totalGains = shortTermGains + longTermGains
INV-004: netGains = totalGains - totalLosses
INV-005: items grouped per the grouping parameter
```

## Data Lineage

```
Input:  TSX-002 screen / grouping selector
Source: tax_lot_closes + securities tables
Output: RealizedGains → TSX-002 table + summary
```
