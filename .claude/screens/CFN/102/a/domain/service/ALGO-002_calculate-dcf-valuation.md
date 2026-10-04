# ALGO-002 — calculateDCFValuation

**Service:** FCFFService
**File:** domain/service/ALGO-002_calculate-dcf-valuation.md
**Screen:** CFN-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| wacc | number | form input | required, 0-100% |
| terminalGrowthRate | number | form input | required, -10% to 10% |
| projectionYears | number | form input | required, 1-10 |

## Output

```typescript
interface DCFValuation {
    enterpriseValue: number;         // VND
    equityValue: number;           // VND (EV - net debt)
    sharePrice: number;           // VND per share
    sensitivityTable: SensitivityCell[][];
    irr: number | null;         // IRR if shares data available
    scenarioAnalysis: {
        upside: ScenarioValuation;
        base: ScenarioValuation;
        downside: ScenarioValuation;
    };
}

interface ScenarioValuation {
    terminalGrowthRate: number;
    wacc: number;
    enterpriseValue: number;
    equityValue: number;
    sharePrice: number;
}
```

## Algorithm

```
FUNCTION calculateDCFValuation(input: {
    companyId, wacc, terminalGrowthRate, projectionYears
}): DCFValuation

1. VALIDATE inputs:
   1a. wacc > 0 AND wacc < 100
   1b. terminalGrowthRate >= -0.1 AND <= 0.1
   1c. projectionYears ∈ [1, 10]
   1d. terminalGrowthRate < wacc (Gordon Growth Model constraint)

2. LOAD financial projections:
   2a. Load FCFF projections for projectionYears from FCFF model
   2b. Load balance sheet for net debt:
         netDebt = total_debt - cash_and_equivalents
   2c. Load share count for share price

3. PROJECT FCFF for each year:
   3a. FCFF[1] through FCFF[projectionYears] from projection model

4. COMPUTE terminal value (Gordon Growth Model):
   4a. terminalValue = FCFF[projectionYears] × (1 + terminalGrowthRate) / (wacc - terminalGrowthRate)
   4b. PV of terminalValue = terminalValue / (1 + wacc)^projectionYears

5. DISCOUNT FCFF cash flows:
   5a. FOR t = 1 TO projectionYears:
         PV(FCFF[t]) = FCFF[t] / (1 + wacc)^t
   5b. SumPV_FCFF = Σ PV(FCFF[t])

6. COMPUTE enterprise value:
   6a. enterpriseValue = SumPV_FCFF + PV(terminalValue)

7. COMPUTE equity value:
   7a. equityValue = enterpriseValue - netDebt

8. COMPUTE share price:
   8a. sharePrice = equityValue / shares_outstanding
   8b. IF shares_outstanding = 0 → sharePrice = null

9. BUILD sensitivity table (FCFF × terminal growth):
   9a. Rows: WACC variations (wacc - 1%, wacc, wacc + 1%)
   9b. Columns: TGR variations (TGR - 0.5%, TGR, TGR + 0.5%)
   9c. Each cell: EV computed with those parameters

10. COMPUTE scenario analysis:
    10a. upside: TGR + 0.5%, WACC - 0.5%
    10b. base: input values
    10c. downside: TGR - 0.5%, WACC + 0.5%

11. COMPUTE IRR (if cash flow projections available):
    11a. Build equity cash flows: [-initial_investment, FCFF projections]
    11b. IRR = rate where NPV = 0
    11c. Use Newton-Raphson or bisection algorithm

12. RETURN DCFValuation { enterpriseValue, equityValue, sharePrice, sensitivityTable, irr, scenarioAnalysis }
```

## Edge Cases

| Case | Handling |
|---|---|
| TGR >= WACC | ValidationError — Gordon Growth Model invalid |
| Net debt = 0 | equityValue = enterpriseValue |
| Net cash (debt < 0) | equityValue > enterpriseValue (cash adds value) |
| shares_outstanding = 0 | sharePrice = null |
| IRR does not converge | irr = null, warning shown |
| Very large numbers | Handle VND formatting |

## Invariants

```
INV-001: enterpriseValue = Σ PV(FCFF[t]) + PV(terminalValue)
INV-002: equityValue = enterpriseValue - netDebt
INV-003: sharePrice = equityValue / shares_outstanding
INV-004: terminalGrowthRate < wacc (model constraint)
INV-005: sensitivityTable rows = WACC variants, columns = TGR variants
```

## Data Lineage

```
Input:  CFN-102 DCF form / WACC + TGR inputs
Source: FCFF projections, balance sheet (net debt), share count
Output: DCFValuation → CFN-102 valuation display + sensitivity table
```
