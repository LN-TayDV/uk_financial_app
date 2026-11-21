# ALGO-001 — getFundingPosition

**Service:** FundingService
**File:** domain/service/ALGO-001_get-funding-position.md
**Screen:** CAS-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface FundingPosition {
    totalDebt: number;            // VND
    debtByType: DebtInstrument[];
    totalEquity: number;          // VND
    debtToEquity: number;        // ratio
    interestCoverage: number;     // ICR: EBIT / interest expense
    creditRating: string | null;
    covenants: CovenantStatus[];
}

interface DebtInstrument {
    type: string;               // e.g. "TERM_LOAN", "BOND", "REVOLVING_CREDIT"
    principal: number;          // VND
    rate: number;              // interest rate %
    maturity: string;          // ISO date
    nextPayment: number;       // VND, next payment due
    nextPaymentDate: string;  // ISO date
}

interface CovenantStatus {
    covenantId: string;
    metricName: string;
    actual: number;
    threshold: number;
    status: 'OK' | 'WARNING' | 'BREACH';
}
```

## Algorithm

```
FUNCTION getFundingPosition(input: { companyId, periodId }): FundingPosition

1. VALIDATE inputs:
   1a. companyId and periodId required

2. LOAD debt schedule from DATA-05:
   2a. SELECT * FROM debt_instruments
         WHERE company_id = input.companyId
           AND maturity_date >= period.start_date
         ORDER BY maturity_date ASC
   2b. debtInstruments = map to DebtInstrument[]

3. LOAD equity from B01 (balance sheet):
   3a. SELECT equity_value FROM balance_sheet
         WHERE company_id = input.companyId
           AND period_id = input.periodId
   3b. totalEquity = balance_sheet.equity

4. COMPUTE total debt:
   4a. totalDebt = SUM(debtInstruments, principal)

5. COMPUTE debt by type:
   5a. Group debtInstruments by type
   5b. For each type: sum principals, average rates

6. LOAD income statement for period:
   6a. SELECT ebit, interest_expense FROM income_statement
         WHERE company_id = input.companyId
           AND period_id = input.periodId

7. COMPUTE debt to equity:
   7a. debtToEquity = totalDebt / totalEquity  (if totalEquity > 0)
   7b. IF totalEquity = 0 → debtToEquity = Infinity

8. COMPUTE interest coverage ratio (ICR):
   8a. ICR = EBIT / interest_expense  (BC-3 #128)
   8b. IF interest_expense = 0 → ICR = Infinity

9. LOAD credit rating:
   9a. SELECT rating FROM credit_ratings
         WHERE company_id = input.companyId
         ORDER BY rated_at DESC LIMIT 1

10. CHECK covenant status from CFN-102:
    10a. Load covenants configured in CFN-102
    10b. Load actual values from BCTC for periodId
    10c. Compute headroom for each covenant
    10d. Status:
          - BREACH: actual < threshold
          - WARNING: headroom < 10% of threshold
          - OK: otherwise

11. RETURN FundingPosition { totalDebt, debtByType, totalEquity, debtToEquity, interestCoverage, creditRating, covenants }
```

## Edge Cases

| Case | Handling |
|---|---|
| No debt instruments | totalDebt = 0, debtByType = [] |
| totalEquity = 0 | debtToEquity = Infinity, handle gracefully in display |
| interest expense = 0 | ICR = Infinity (no debt) |
| No credit rating | creditRating = null |
| No covenants configured | covenants = [] |
| Multiple instruments of same type | Aggregated by type |

## Invariants

```
INV-001: totalDebt = SUM(debtByType[*].principal)
INV-002: debtToEquity = totalDebt / totalEquity (or Infinity)
INV-003: interestCoverage = EBIT / interest_expense (BC-3 #128)
INV-004: covenants status computed from actual vs threshold
```

## Data Lineage

```
Input:  CAS-101 screen / period selector
Source: DATA-05 (debt instruments), B01 (equity), income statement (ICR), CFN-102 (covenants)
Output: FundingPosition → CAS-101 KPIs + debt table
```
