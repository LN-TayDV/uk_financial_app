# ALGO-001 — calculateFCFFSensitivity

**Service:** FCFFService
**File:** domain/service/ALGO-001_calculate-fcff-sensitivity.md
**Screen:** CFN-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| periodId | string | period selector | required |
| variables | 'revenueGrowth' \| 'margins' \| 'capex' \| 'workingCapital' | variable selector | required |
| ranges | { variable: string, low: number, base: number, high: number }[] | sliders | required |

## Output

```typescript
interface SensitivityResult {
    baseCase: number;               // base FCFF value (VND)
    scenarios: ScenarioRow[];      // all combinations of variable ranges
    tornadoData: TornadoItem[];   // ranked by impact on FCFF
    keyDrivers: string[];        // VN language description of key drivers
}

interface ScenarioRow {
    variableValues: Record<string, number>;
    fcff: number;
}

interface TornadoItem {
    Variable: string;
    impact: number;               // VND change from base case
    low: number;
    high: number;
}
```

## Algorithm

```
FUNCTION calculateFCFFSensitivity(input: {
    companyId, periodId, variables, ranges
}): SensitivityResult

1. VALIDATE inputs:
   1a. companyId, periodId, variables, ranges required
   1b. variables ∈ {revenueGrowth, margins, capex, workingCapital}
   1c. For each range: low <= base <= high

2. LOAD base FCFF:
   2a. Compute base FCFF for periodId:
         FCFF = EBIT × (1 - tax_rate) + Depreciation - CapEx - ΔNWC
   2b. baseCase = computed FCFF value

3. RUN one-at-a-time sensitivity (tornado):
   3a. For each variable in ranges:
         i.   Set variable to 'low' value, all others to 'base'
         ii.  Compute FCFF with low value → fcff_low
         iii. Set variable to 'high' value, all others to 'base'
         iv.  Compute FCFF with high value → fcff_high
         v.   impact = max(|fcff_low - baseCase|, |fcff_high - baseCase|)
         vi.  tornadoData.push({ variable, impact, low: fcff_low, high: fcff_high })
   3b. Sort tornadoData by impact DESC

4. RUN full factorial scenario matrix:
   4a. Generate all combinations of low/base/high for all variables
   4b. Total scenarios = 3^n where n = number of variables
   4c. For each scenario:
         i.   Set all variable values per combination
         ii.  Compute FCFF
         iii. scenarios.push({ variableValues, fcff })

5. IDENTIFY key drivers:
   5a. Sort tornadoData by impact DESC
   5b. Take top 3 variables as key drivers
   5c. Generate VN language description:
         i.   "Tăng trưởng doanh thu là yếu tố ảnh hưởng lớn nhất đến FCFE."
         ii.  "Biên lợi nhuận là yếu tố quan trọng thứ hai."
         iii. "Chi phí vốn (CapEx) có tác động đáng kể."

6. RETURN SensitivityResult { baseCase, scenarios, tornadoData, keyDrivers }
```

## Edge Cases

| Case | Handling |
|---|---|
| Variables produce same FCFF | impact = 0, still shown in tornado |
| Very small impact (< 0.01%) | Group into "Other" category |
| All variables at base | scenarios includes base case |
| N > 4 variables | Limit to 4 most impactful for performance |

## Invariants

```
INV-001: baseCase = FCFF computed with all base values
INV-002: tornadoData sorted by impact DESC
INV-003: keyDrivers = top 3 variables by impact
INV-004: scenarios includes base case (all base values)
```

## Data Lineage

```
Input:  CFN-102 sensitivity sliders
Source: BCTC (FCFF inputs), scenario parameters
Output: SensitivityResult → CFN-102 tornado chart + scenario matrix
```
