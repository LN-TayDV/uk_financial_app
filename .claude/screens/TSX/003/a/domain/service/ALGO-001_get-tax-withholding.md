# ALGO-001 — getTaxWithholding

**Service:** WithholdingTaxService
**File:** domain/service/ALGO-001_get-tax-withholding.md
**Screen:** TSX-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| portfolioId | string | URL param | required, UUID format |
| year | number | date picker | required, 4-digit year |

## Output

```typescript
interface WithholdingTax {
    dividends: DividendWithholding[];
    interest: InterestWithholding[];
    summary: {
        grossIncome: number;      // total dividends + interest before tax (VND)
        totalWithholding: number; // total tax withheld (VND)
        netIncome: number;        // grossIncome - totalWithholding (VND)
        withholdingRate: number;  // effective rate: totalWithholding / grossIncome × 100
    };
}

interface DividendWithholding {
    securityId: string;
    symbol: string;
    grossDividend: number;        // dividend paid before tax (VND)
    withholdingTax: number;       // tax withheld at source (VND)
    netDividend: number;          // grossDividend - withholdingTax (VND)
    paymentDate: string;          // ISO date
}

interface InterestWithholding {
    accountId: string;
    accountType: string;
    grossInterest: number;        // interest earned before tax (VND)
    withholdingTax: number;       // tax withheld (VND)
    netInterest: number;         // grossInterest - withholdingTax (VND)
    paymentDate: string;
}
```

## Algorithm

```
FUNCTION getTaxWithholding(input: { portfolioId, year }): WithholdingTax

1. VALIDATE inputs:
   1a. portfolioId required
   1b. year required, 4-digit

2. LOAD dividend payments from broker feed:
   2a. SELECT dp.*, s.symbol, s.security_id
         FROM dividend_payments dp
         JOIN securities s ON dp.security_id = s.id
         WHERE dp.portfolio_id = input.portfolioId
           AND dp.payment_date BETWEEN input.year-01-01 AND input.year-12-31
         ORDER BY dp.payment_date ASC

3. COMPUTE withholding tax per dividend:
   3a. Tax rates for Vietnamese securities:
         i.   Listed shares: 0.1% on gross dividend (Article 14, Circular 111/2013)
         ii.  Unlisted shares / fund: 25% on gross dividend
         iii. Foreign investors (FIE): 25% (treaty rates if applicable)
   3b. FOR each dividend IN results:
         i.   Determine security type and investor type
         ii.  withholdingTax = grossDividend × applicableRate
         iii. netDividend = grossDividend - withholdingTax
         iv.  Map to DividendWithholding

4. LOAD interest income:
   4a. SELECT * FROM interest_income
         WHERE portfolio_id = input.portfolioId
           AND payment_date BETWEEN input.year-01-01 AND input.year-12-31
   4b. NOTE: Interest income tax in Vietnam = 5% on interest (bank deposits)
         withholdingTax = grossInterest × 5%

5. AGGREGATE summary:
   5a. totalDividendsGross = SUM(dividends, grossDividend)
   5b. totalDividendsTax = SUM(dividends, withholdingTax)
   5c. totalInterestGross = SUM(interest, grossInterest)
   5d. totalInterestTax = SUM(interest, withholdingTax)
   5e. grossIncome = totalDividendsGross + totalInterestGross
   5f. totalWithholding = totalDividendsTax + totalInterestTax
   5g. netIncome = grossIncome - totalWithholding
   5h. withholdingRate = (totalWithholding / grossIncome) × 100  (if grossIncome > 0)

6. RETURN WithholdingTax { dividends, interest, summary }
```

## Edge Cases

| Case | Handling |
|---|---|
| No dividend payments in year | dividends = [], grossIncome = interest only |
| No interest income | interest = [], grossIncome = dividends only |
| No income at all | items = [], summary all zeros, withholdingRate = 0 |
| grossIncome = 0 | withholdingRate = 0 (avoid division by zero) |
| Mixed security types | Apply appropriate rate per security |
| Foreign investor treaty rates | Use treaty rate if applicable (document required) |

## Invariants

```
INV-001: netDividend = grossDividend - withholdingTax (per row)
INV-002: netInterest = grossInterest - withholdingTax (per row)
INV-003: grossIncome = SUM(dividends.grossDividend) + SUM(interest.grossInterest)
INV-004: totalWithholding = SUM(dividends.withholdingTax) + SUM(interest.withholdingTax)
INV-005: netIncome = grossIncome - totalWithholding
INV-006: withholdingRate = (totalWithholding / grossIncome) × 100
```

## Data Lineage

```
Input:  TSX-003 screen / year selector
Source: dividend_payments (broker feed), interest_income (bank feed)
Output: WithholdingTax → TSX-003 table + summary
```
