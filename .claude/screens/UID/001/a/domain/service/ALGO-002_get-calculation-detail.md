# ALGO-002 — getCalculationDetail

**Service:** AnalyticsIntelligenceService
**File:** domain/service/ALGO-002_get-calculation-detail.md
**Screen:** UID-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| calculationId | string | KPI calculation click | required |
| params | Record<string, number \| string> | context params | optional |

## Output

```typescript
interface CalculationDetailResponse {
    calculation: {
        id: string;
        name: string;
        category: string;          // e.g., "Profitability", "Liquidity"
        formula: string;          // human-readable formula string
    };
    inputs: {
        name: string;
        value: number | null;
        source: string;
        period: string | null;
        formulaRef: string | null;
        isComputed: boolean;
    }[];
    intermediateSteps: {
        order: number;
        description: string;
        formula: string;
        values: Record<string, number>;
        result: number;
    }[];
    result: number;
    unit: string;
    precision: number;
    lineage: {
        steps: {
            order: number;
            description: string;
            formula: string;
            values: Record<string, number>;
            result: number;
        }[];
        sources: {
            id: string;
            name: string;
            type: string;
        }[];
    };
    calculatedAt: string;         // ISO 8601 timestamp
    validationWarnings: string[];
}
```

## Algorithm

```
FUNCTION getCalculationDetail(input: GetCalculationDetailInput): CalculationDetailResponse

1. LOAD calculation definition:
   1a. WHERE id = input.calculationId
   1b. IF NOT FOUND
         THEN RETURN error: "Calculation not found"
   1c. Map to: id, name, category, formula string

2. BUILD input map:
   2a. FOR each parameter defined in calculation:
       - IF input.params contains value
           THEN use input.params value (override)
       - ELSE IF value is in BCTC (financial statements)
           THEN FETCH from CFN domain using period context
       - ELSE IF value is from market data
           THEN FETCH from SEC domain
       - ELSE value = null
   2b. MARK isComputed = true if value was derived from formula, false if raw

3. EXECUTE calculation step-by-step:
   3a. PARSE formula into execution steps
   3b. FOR each step:
       - step.order = sequence number
       - step.description = human-readable description
       - step.formula = formula expression for this step
       - step.values = { inputName: value } map
       - EXECUTE step.formula with step.values
       - step.result = computed value
       - ADD to intermediateSteps[]

4. VALIDATE intermediate results:
   4a. FOR each intermediateStep.result:
       - IF isNaN(result) OR isInfinity(result)
         THEN ADD validationWarning: "Intermediate result is invalid at step {order}"
       - IF result is unreasonably large (> 1e15)
         THEN ADD validationWarning: "Result may be erroneous (unusually large)"

5. COMPUTE final result:
   5a. result = last intermediateStep.result
   5b. APPLY precision formatting (e.g., 2 decimal places for %, 0 for VND)
   5c. unit = lookup from calculation definition
   5d. precision = lookup from calculation definition

6. BUILD lineage sources:
   6a. FOR each input.source:
       - ADD to sources[] with: id, name, type
   6b. DEDUPLICATE sources

7. FORMAT final response:
   7a. calculatedAt = NOW
   7b. lineage.steps = intermediateSteps (copy)
   7c. Add validation warnings if any

8. RETURN CalculationDetailResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Calculation not found | Return error response |
| Missing required param | value = null; validationWarning = "Missing required parameter: {name}" |
| Intermediate step failure | Stop execution; return partial results with warning |
| Result NaN | validationWarning; result = null in output |
| Result Infinity | validationWarning; result = null in output |
| Circular dependency in steps | Detect cycle; return error "Circular dependency in calculation steps" |
| No params provided | Use all default values from BCTC/market data |
| Very large result | validationWarning about potentially erroneous value |

## Invariants

```
INV-001: intermediateSteps[i].result feeds into intermediateSteps[i+1].inputs
INV-002: result = intermediateSteps[last].result (always)
INV-003: All intermediate steps are recorded (audit trail)
INV-004: validationWarnings is empty iff all results are valid numbers
INV-005: calculatedAt is timestamp of algorithm execution (always)
INV-006: lineage.sources contains all unique data sources used
```
