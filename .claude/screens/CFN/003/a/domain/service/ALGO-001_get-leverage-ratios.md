# ALGO-001 — getLeverageRatios

**Service:** LeverageAnalysisService
**File:** domain/service/ALGO-001_get-leverage-ratios.md
**Screen:** CFN-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |

## Output

```typescript
interface LeverageRatios {
    debtToEquity: number;
    debtToCapital: number;
    interestCoverage: number;  // ICR: EBIT / interest expense
    netDebtToEBITDA: number;
    equityMultiplier: number;
    components: {
        debt: number;         // VND
        equity: number;       // VND
        ebit: number;        // VND
        interestExpense: number; // VND
        ebitda: number;      // VND
        netDebt: number;     // VND
    };
}
```

## Algorithm

```
FUNCTION getLeverageRatios(input: { companyId, periodId }): LeverageRatios

1. VALIDATE inputs:
   1a. companyId and periodId required

2. LOAD balance sheet:
   2a. SELECT total_debt, total_equity, total_assets, cash_and_equivalents
         FROM balance_sheet
         WHERE company_id = input.companyId AND period_id = input.periodId

3. LOAD income statement:
   3a. SELECT ebit, interest_expense, depreciation, net_income
         FROM income_statement
         WHERE company_id = input.companyId AND period_id = input.periodId

4. COMPUTE EBITDA:
   4a. ebitda = ebit + depreciation  (depreciation loaded from cash flow statement)

5. COMPUTE net debt:
   5a. netDebt = total_debt - cash_and_equivalents

6. COMPUTE leverage ratios (per BC-3 formulas):
   6a. debtToEquity = total_debt / total_equity
   6b. debtToCapital = total_debt / (total_debt + total_equity)
   6c. interestCoverage = ebit / interest_expense  (BC-3 #128)
   6d. netDebtToEBITDA = netDebt / ebitda  (BC-3 #397)
   6e. equityMultiplier = total_assets / total_equity  (DuPont component)

7. RETURN LeverageRatios { debtToEquity, debtToCapital, interestCoverage, netDebtToEBITDA, equityMultiplier, components }
```

## Edge Cases

| Case | Handling |
|---|---|
| equity = 0 | debtToEquity = Infinity, equityMultiplier = Infinity |
| interestExpense = 0 | interestCoverage = Infinity (no debt) |
| ebitda <= 0 | netDebtToEBITDA = negative or Infinity — flag as warning |
| cash > debt | netDebt = negative (net cash position) |

## Invariants

```
INV-001: debtToCapital = debtToEquity / (1 + debtToEquity)
INV-002: equityMultiplier = 1 + debtToEquity  (when equity > 0)
INV-003: netDebtToEBITDA = (total_debt - cash) / ebitda
INV-004: interestCoverage = ebit / interest_expense (BC-3 #128)
```

## Data Lineage

```
Input:  CFN-003 screen / period selector
Source: balance_sheet, income_statement (BCTC)
Output: LeverageRatios → CFN-003 metrics display
```
