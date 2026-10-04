# ALGO-002 — calculateFCFF

**Service:** CFOAnalyticsService
**File:** domain/service/ALGO-002_calculate-FCFF.md
**Screen:** CFN-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | HOM-001 drill-down / context | required, UUID format |
| periodId | string | HOM-001 / period selector | required, ISO period string |

## Output

```typescript
interface FCFFResponse {
    fcff: number;                          // Free Cash Flow to Firm (tỷ VND)
    nopat: number;                        // Net Operating Profit After Tax (tỷ VND)
    investedCapital: number;               // Total invested capital (tỷ VND)
    components: {
        ebit: number;                     // Earnings Before Interest & Tax
        tax: number;                      // Tax expense (positive value)
        depreciation: number;              // D&A add-back
        capex: number;                    // Capital expenditure (positive value)
        changeInWorkingCapital: number;   // ΔWC (positive = cash outflow)
        netBorrowing: number;             // Debt issued - debt repaid
    };
    fcffPerShare: number;                 // FCFF / shares outstanding (optional)
    calculatedAt: string;                 // ISO timestamp
}
```

## Algorithm

```
FUNCTION calculateFCFF(companyId, periodId): FCFFResponse

1. LOAD incomeStatement FROM BCTC
   WHERE companyId = input.companyId AND periodId = input.periodId
   LET ebit      = getLineItem('EBIT')
   LET tax       = getLineItem('TAX_EXPENSE')
   LET taxRate   = tax / ebit   // effective tax rate

2. COMPUTE NOPAT:
   2a. IF ebit > 0
         THEN nopat = ebit × (1 - taxRate)
         ELSE nopat = ebit × (1 - taxRate)   // negative EBIT carries through

3. LOAD depreciation FROM cash flow statement
   LET depreciation = D&A add-back from operating section
   IF missing
     THEN depreciation = 0 AND flag as estimated

4. LOAD capex FROM cash flow statement
   LET capex = capitalExpenditure
   IF missing
     THEN capex = 0 AND flag as estimated

5. LOAD balanceSheet FOR current AND prior period
   COMPUTE workingCapital = currentAssets - currentLiabilities
   LET wcCurrent  = workingCapital(current period)
   LET wcPrior    = workingCapital(prior period)
   LET changeInWorkingCapital = wcCurrent - wcPrior
   // Positive ΔWC = increase in WC = cash outflow
   // Stored as positive number = FCFF deduction

6. LOAD debtSchedule
   LET debtIssued     = new debt raised this period
   LET debtRepaid     = debt principal repaid this period
   LET netBorrowing   = debtIssued - debtRepaid

7. COMPUTE investedCapital:
   LET investedCapital = totalDebt + bookEquity
   // Or alternatively: priorIC + FCFF (cash-build approach)

8. COMPUTE FCFF:
   8a. fcff = nopat + depreciation - capex - changeInWorkingCapital + netBorrowing
   8b. FCFF = NOPAT + D&A - CapEx - ΔWC + NetBorrowing

9. COMPUTE fcffPerShare (if shares outstanding available):
   LET sharesOutstanding = getLineItem('SHARES_OUTSTANDING')
   IF sharesOutstanding > 0
     THEN fcffPerShare = fcff / sharesOutstanding
     ELSE fcffPerShare = null

10. BUILD FCFFResponse:
    RETURN { fcff, nopat, investedCapital, components, fcffPerShare, calculatedAt: NOW() }
```

## Edge Cases

| Case | Handling |
|---|---|
| Negative EBIT | nopat = negative; FCFF may be negative; no tax shield |
| Missing D&A | Set depreciation = 0; warn "D&A estimated as zero" |
| No working capital data | Set changeInWorkingCapital = 0; warn |
| Negative FCFF | Valid result; flag as warning (cash-burning company) |
| Prior period balance sheet missing | Cannot compute ΔWC; set changeInWorkingCapital = 0; warn |
| Zero shares outstanding | fcffPerShare = null; do not divide |
| netBorrowing negative | Debt repaid > new debt; reduces FCFF |
| CapEx > NOPAT + D&A | Result negative; normal for heavy investment phase |

## Invariants

```
INV-001: fcff = nopat + depreciation - capex - changeInWorkingCapital + netBorrowing
INV-002: nopat = EBIT × (1 - taxRate)   when EBIT > 0
INV-003: tax = taxRate × EBIT
INV-004: changeInWorkingCapital stored as positive = outflow deduction
INV-005: capex stored as positive = cash outflow
INV-006: if depreciation missing, FCFF still computable (depreciation = 0)
```

## Data Lineage

```
Input:  HOM-001 / context → companyId, periodId
Source: BCTC income statement (EBIT, tax), CFS (D&A, CapEx), balance sheet (WC)
        Debt schedule (net borrowing)
Output: FCFFResponse → CFN-001 ROIC tab, ALGO-CFN-004 (terminal value), DCF model
```
