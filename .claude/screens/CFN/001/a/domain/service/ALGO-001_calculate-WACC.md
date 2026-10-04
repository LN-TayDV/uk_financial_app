# ALGO-001 — calculateWACC

**Service:** CFOAnalyticsService
**File:** domain/service/ALGO-001_calculate-WACC.md
**Screen:** CFN-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | HOM-001 drill-down / context | required, UUID format |
| periodId | string | HOM-001 / period selector | required, ISO period string |

## Output

```typescript
interface WACCResponse {
    wacc: number;                          // Final WACC value (decimal, e.g. 0.10 = 10%)
    components: {
        re: number;                       // Cost of equity (CAPM, decimal)
        rd: number;                       // Pre-tax cost of debt (decimal)
        taxRate: number;                  // Effective tax rate (decimal)
        equityWeight: number;             // E/V (decimal, 0-1)
        debtWeight: number;                // D/V (decimal, 0-1)
        marketRiskPremium: number;         // MRP (decimal)
        betaAdjusted: number;             // Levered beta
        riskFreeRate: number;             // Rf (decimal)
    };
    costOfEquity: number;                 // Same as re, included for convenience
    costOfDebt: number;                   // After-tax cost of debt (decimal)
    calculatedAt: string;                 // ISO timestamp
}
```

## Algorithm

```
FUNCTION calculateWACC(companyId, periodId): WACCResponse

1. LOAD capitalStructure FROM BCTC (B01 + B02)
   WHERE companyId = input.companyId AND periodId = input.periodId
   LET equityValue   = marketCap OR bookEquity
   LET debtValue     = totalDebt (short-term + long-term)
   LET totalValue    = equityValue + debtValue

2. COMPUTE weights:
   2a. equityWeight = equityValue / totalValue
   2b. debtWeight   = debtValue   / totalValue

3. LOAD riskFreeRate FROM market data
   Retrieve 10Y government bond yield for the period
   (source: market data provider, e.g. VBMA treasury yield)

4. LOAD beta FROM market data
   Retrieve raw (unlevered) beta for the company / industry
   LET betaAdjusted = unleveredBeta (levered via Hamada equation if debt changes)

5. COMPUTE marketRiskPremium (MRP):
   LET marketRiskPremium = historicalEquityReturn - riskFreeRate
   Default to Vietnam market MRP if not available (~7-8%)

6. COMPUTE costOfEquity (CAPM):
   6a. re = riskFreeRate + betaAdjusted × marketRiskPremium
   6b. re = MAX(re, riskFreeRate)   // cap to prevent negative equity premium

7. COMPUTE costOfDebt:
   7a. LOAD interestExpense, totalDebt FROM BCTC
   7b. IF totalDebt > 0
         THEN rd_preTax = interestExpense / totalDebt
         ELSE rd_preTax = riskFreeRate + 0.03  // risk premium above risk-free
   7c. LOAD taxRate FROM income statement
   7d. rd_afterTax = rd_preTax × (1 - taxRate)

8. COMPUTE WACC:
   8a. IF totalValue = 0
         THEN wacc = re   // Pure equity: WACC = cost of equity
         ELSE wacc = (equityWeight × re) + (debtWeight × rd_afterTax)

9. BUILD WACCResponse:
   RETURN {
       wacc,
       components: { re, rd: rd_preTax, taxRate, equityWeight, debtWeight,
                     marketRiskPremium, betaAdjusted, riskFreeRate },
       costOfEquity: re,
       costOfDebt: rd_afterTax,
       calculatedAt: NOW()
   }
```

## Edge Cases

| Case | Handling |
|---|---|
| Zero equity (debt-only) | WACC = after-tax cost of debt; equityWeight = 0 |
| Zero debt (equity-only) | WACC = cost of equity; debtWeight = 0 |
| Negative beta | Clamp beta to 0.5 (minimum); warn; proceed |
| Missing market data (beta/MRP) | Use industry median values; flag response as estimated |
| No debt in period | WACC = costOfEquity; debtWeight = 0; costOfDebt = 0 |
| Zero total value | Return error: "Cannot compute WACC with zero capital" |
| Tax rate = 0 | costOfDebt = rd_preTax (no tax shield) |
| Missing interest expense | Estimate rd from risk-free + spread; warn |

## Invariants

```
INV-001: equityWeight + debtWeight = 1.0  (always)
INV-002: wacc is in range [0, 1]  (always, decimal)
INV-003: equityWeight ∈ [0, 1], debtWeight ∈ [0, 1]  (always)
INV-004: If debtWeight = 0, then WACC = re
INV-005: costOfDebt (after-tax) <= costOfEquity (CAPM) typically
```

## Data Lineage

```
Input:  HOM-001 / context → companyId, periodId
Source: BCTC (B01 equity/debt), market data (beta, Rf, MRP), income statement (tax)
Output: WACCResponse → CFN-001 ROIC/EVA tab, ALGO-CFN-003 (EVA)
```
