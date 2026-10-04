# ALGO-002 — simulateScenario

**Service:** CashForecastService
**File:** domain/service/ALGO-002_simulate-scenario.md
**Screen:** CAS-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID format |
| scenarioParams | ScenarioParameters | form sliders | required |
| horizon | string | horizon selector | required |

## Output

```typescript
interface ScenarioResult {
    scenarioName: string;
    cashFlow: ScenarioPeriod[];
    netPosition: number[];        // cumulative balance per period
    sensitivity: SensitivityItem[];
    breakevenDate: string | null; // ISO date when balance returns positive after breach
}

interface ScenarioParameters {
    latePayments: number;          // % of AR delayed beyond terms (0-100)
    earlyCollections: number;      // % of AR collected earlier than terms (0-100)
    newDebt: number;              // new debt raised (VND)
    capex: number;               // additional capex (VND)
}

interface ScenarioPeriod {
    date: string;
    inflow: number;
    outflow: number;
    netFlow: number;
    balance: number;
}

interface SensitivityItem {
    variable: string;             // parameter name
    impact: number;               // VND change in min balance
    direction: 'POSITIVE' | 'NEGATIVE';
}
```

## Algorithm

```
FUNCTION simulateScenario(input: { companyId, scenarioParams, horizon }): ScenarioResult

1. VALIDATE inputs:
   1a. companyId required
   1b. scenarioParams required with all fields:
         latePayments ∈ [0, 100]
         earlyCollections ∈ [0, 100]
         newDebt >= 0
         capex >= 0
   1c. horizon ∈ {30D, 60D, 90D, 180D}

2. LOAD baseline forecast:
   2a. Load base forecast from ALGO-001 (BASE scenario) for the same horizon
   2b. This provides the starting cash flow pattern

3. APPLY scenario parameters to forecast model:

   3a. ADJUST inflows (AR collection):
         i.   effectiveInflow = baseInflow × (1 - latePayments/100 + earlyCollections/100)
         ii.  NOTE: latePayments reduces inflow, earlyCollections increases inflow
         iii. Cap at 100% early (cannot collect more than total AR)

   3b. ADJUST outflows (capex):
         i.   capexOverHorizon = capex / number_of_weeks_in_horizon
         ii.  Additional outflow per week = capexOverHorizon

   3c. ADJUST starting position (new debt):
         i.   newDebtAmount = scenarioParams.newDebt
         ii.  Apply at period 0 as additional inflow

4. RECOMPUTE cash flow with adjusted parameters:
   4a. Opening balance = base_forecast[0].balance + newDebtAmount
   4b. Recompute each period:
         inflow = adjusted_inflow
         outflow = base_outflow + capex_over_period
         netFlow = inflow - outflow
         balance = previous_balance + netFlow
   4c. Store in cashFlow[]

5. COMPUTE net position:
   5a. netPosition = cashFlow.map(p => p.balance)

6. IDENTIFY sensitivity drivers:
   6a. Test each parameter independently:
         i.   +10% latePayments → measure impact on minimum balance
         ii.  -10% latePayments → measure impact
         iii. +10% newDebt → measure impact
         iv.  +10% capex → measure impact
   6b. sensitivity = ranked by absolute impact on minimum balance

7. FIND breakeven date:
   7a. Find all periods where balance < threshold (breach periods)
   7b. Find first period AFTER the first breach where balance >= threshold
   7c. breakevenDate = that period's date (null if never recovers)

8. DETERMINE scenario name from params:
   8a. IF latePayments > 50 AND newDebt > 0 → "Rủi ro cao"
   8b. IF earlyCollections > 30 → "Lạc quan"
   8c. ELSE → "Tùy chỉnh"

9. RETURN ScenarioResult { scenarioName, cashFlow, netPosition, sensitivity, breakevenDate }
```

## Edge Cases

| Case | Handling |
|---|---|
| earlyCollections > 100% | Cap at 100% — cannot collect more than total AR |
| latePayments + earlyCollections = 0 | Same as BASE scenario |
| No AR data | inflow stays at base, warn user |
| Balance never recovers | breakevenDate = null |
| New debt = 0 | No adjustment to opening balance |
| Capex = 0 | No additional outflows |

## Invariants

```
INV-001: cashFlow[i].netFlow = cashFlow[i].inflow - cashFlow[i].outflow
INV-002: cashFlow[i].balance = cashFlow[i-1].balance + cashFlow[i].netFlow (for i > 0)
INV-003: sensitivity sorted by |impact| descending
INV-004: breakevenDate = null OR breakevenDate is AFTER first breach date
INV-005: scenarioParams are all non-negative
```

## Data Lineage

```
Input:  CAS-002 scenario sliders form
Source: ALGO-001 baseline forecast + scenarioParams
Output: ScenarioResult → CAS-002 chart + sensitivity analysis
```
