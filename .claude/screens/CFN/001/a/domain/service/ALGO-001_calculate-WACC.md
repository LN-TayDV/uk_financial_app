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

## Book Evidence Trace (validation only, no logic change) [CC-CFN-001-01]

- **WACC weighted-average** (step 2 weights E/V·D/V, step 8 `wacc = E/V·re + D/V·rd_afterTax`):
  matches Benninga 5th Ch.3 p109 "WACC = weighted average of cost of equity and after-tax cost of debt,
  weights = market values of equity E and debt D" — evidence `BR-02-benninga5-WACC-001`. **MATCH.**
- **CAPM cost of equity** (step 6a `re = Rf + beta × MRP`): matches Benninga 5th Ch.3 §3.7–3.8 p111 —
  evidence `BR-02-benninga5-CAPM-001`. **MATCH.**
- **After-tax debt** (step 7d `rd_afterTax = rd × (1 − T)`): matches Benninga 5th p109 term `(1−T)·r_d`. **MATCH.**
- **No formula logic changed** in this trace (evidence-gated, rule 2026-11-04, `CLAUDE.md` §2).
  Downstream consumers (EVA #141, ROIC #234, Economic Spread #233) remain Damodaran-sourced per
  `domain/design.md` — out of scope for this trace.

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | WACC = E/V×Re + D/V×Rd×(1−T), with Re = Rf + β×MRP (CAPM) |
| **Inputs** | `equityValue` (E, VND), `debtValue` (D, VND), `riskFreeRate` (Rf, %), `betaAdjusted` (β), `marketRiskPremium` (MRP, %), `interestExpense`, `taxRate` (T, %) |
| **Dependencies** | WACC params ← **CFN/101** (owner of the WACC parameter set) · market data (Rf, β, MRP) · BCTC (E, D, interest, tax) |
| **Unit** | decimal (0.10 = 10%) for wacc/re/rd; weights decimal ∈ [0,1] |
| **Period** | POINT_IN_TIME (companyId + periodId) |
| **Output** | `WACCResponse { wacc, components{re, rd, taxRate, equityWeight, debtWeight, marketRiskPremium, betaAdjusted, riskFreeRate}, costOfEquity, costOfDebt, calculatedAt }` |
| **Validation** | E+V > 0 else error · E/V + D/V = 1 · wacc ∈ [0,1] · rd_afterTax = rd×(1−T) · negative β clamped to 0.5 with warning · missing market data → industry median, flagged estimated |
| **Provenance** | WACC weighted average (market-value E & D weights, after-tax debt) — `BR-02-benninga5-WACC-001` (Benninga 5th p109, DIRECTLY_VERIFIED) · CAPM Re — `BR-02-benninga5-CAPM-001` (p111, DIRECTLY_VERIFIED) |

> **D-04 — formula-config ownership.** CFN-001 **references** the WACC parameter
> set owned by **CFN/101** (whose formula-config surface is FRM-owned) and the FRM
> formula catalog; it does **not** define its own WACC parameter configuration.
> CFN-101 ALGO-001 `calculateWACCParameters` is the single parameter definition
> (`SCREEN_MASTER/audit/DECISIONS.md` D-04).
