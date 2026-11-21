# ALGO-001 — runFormulaBatch

**Service:** FormulaBatchService
**File:** domain/service/ALGO-001_run-formula-batch.md
**Screen:** FRM-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| requests | BatchRequest[] | form | required, max 100 formulas |

## Output

```typescript
interface BatchResult {
    results: FormulaResult[];
    totalDuration: number;        // ms
    successCount: number;
    failureCount: number;
}

interface FormulaResult {
    formulaCode: string;
    result: number | null;
    isValid: boolean;
    errors: string[];
    duration: number;              // ms for this formula
}
```

## Algorithm

```
FUNCTION runFormulaBatch(input: { requests: BatchRequest[] }): BatchResult

1. VALIDATE inputs:
   1a. requests required, max 100
   1b. FOR each request:
         i.   formulaCode required
         ii.  parameters required (Record<string, number>)
         iii. periodId optional

2. VALIDATE formulas exist:
   2a. Load all formulas referenced in requests
   2b. FOR each unknown formulaCode → mark as failure

3. EXECUTE each formula:
   3a. Start total timer
   3b. FOR each request IN requests:
         i.   startFormulaTimer
         ii.  Load formula expression from catalog
         iii. Parse expression to AST (use lexer/parser from ALGO-002)
         iv.  Validate: syntax check, variable check (ALGO-002)
         v.   IF validation fails:
               → result = null, isValid = false, errors = validation messages
         vi.  ELSE:
               → Substitute variable values from parameters
               → Execute AST
               → IF runtime error (e.g., sqrt negative):
                   → result = null, isValid = false, errors = [error message]
               → ELSE:
                   → result = computed value, isValid = true, errors = []
         vii. duration = endFormulaTimer
         viii. results.push({ formulaCode, result, isValid, errors, duration })

4. AGGREGATE results:
   4a. totalDuration = end total timer
   4b. successCount = COUNT(results WHERE isValid = true)
   4c. failureCount = COUNT(results WHERE isValid = false)

5. RETURN BatchResult { results, totalDuration, successCount, failureCount }
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty requests array | ValidationError |
| > 100 requests | ValidationError — batch size limit |
| Formula not found | Mark as failure, continue with others |
| Runtime error (sqrt negative) | isValid = false, result = null |
| All formulas succeed | successCount = total, failureCount = 0 |
| All formulas fail | successCount = 0, failureCount = total |

## Invariants

```
INV-001: successCount + failureCount = requests.length
INV-002: result is non-null iff isValid = true
INV-003: totalDuration = SUM(results.duration) + overhead
INV-004: Each formula executes independently
```

## Data Lineage

```
Input:  FRM-102 batch runner / formula test form
Source: FRM-001 formula catalog, FRM-101 variable catalog
Output: BatchResult → FRM-102 results table + summary
```
