# ALGO-003 — calculateFormula

**Service:** FormulaService
**File:** domain/service/ALGO-003_calculate-formula.md
**Screen:** FRM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| formulaCode | string | FRM-001 / FRM-002 | required, exact formula code string |
| parameters | Record<string, number> | User input map | required; keys = variable codes, values = numeric |
| periodId | string | Period selector (optional) | optional, ISO period string |
| companyId | string | Company context (optional) | optional, UUID |

## Output

```typescript
interface FormulaCalculationResponse {
    formulaCode: string;               // Input formula code
    result: number;                    // Calculated result
    unit: string;                      // Result unit (e.g. "%", "lần", "tỷ VND")
    inputs: {
        code: string;                  // Variable code
        value: number;                 // Resolved value
        source: 'USER_INPUT' | 'BCTC' | 'MARKET_DATA' | 'DEFAULT';
        period: string | null;        // Period used (null for user input)
    }[];
    calculatedAt: string;             // ISO timestamp
    isValid: boolean;                  // true if calculation succeeded
    validationErrors: string[];        // List of errors (empty if isValid = true)
}
```

## Algorithm

```
FUNCTION calculateFormula(formulaCode, parameters, periodId, companyId): FormulaCalculationResponse

1. VALIDATE inputs:
   1a. IF formulaCode = null OR formulaCode = ''
         THEN return error: "formulaCode is required"
   1b. IF parameters = null OR parameters = {}
         THEN return error: "At least one parameter required"

2. LOAD formula definition:
   2a. Search formulaCatalog WHERE formula.code = formulaCode
   2b. IF not found
         THEN return error: "Formula not found: {formulaCode}"
   2c. IF formula.status = 'DEPRECATED'
         THEN warn but proceed (backward compatibility)
   2d. IF formula.status = 'DRAFT'
         THEN return error: "Cannot calculate DRAFT formula"

3. RESOLVE all variables:
   3a. FOR each requiredVar IN formula.variableCodes:
         3a1. IF requiredVar IN parameters
               THEN value = parameters[requiredVar]; source = 'USER_INPUT'
         3a2. ELSE IF requiredVar is system variable (e.g. LNST, DT)
               THEN IF periodId ≠ null AND companyId ≠ null
                     THEN LOAD from BCTC for period/company
                     ELSE value = null; mark as unresolved
         3a3. ELSE IF requiredVar has DEFAULT value in catalog
               THEN value = catalog.defaultValue; source = 'DEFAULT'
         3a4. ELSE
               THEN value = null; mark as unresolved

4. VALIDATE all required parameters:
   4a. unresolved = all requiredVar WHERE value = null
   4b. IF unresolved.length > 0
         THEN validationErrors = ["Missing required parameter(s): {unresolved.join(', ')}"]
              isValid = false; RETURN
   4c. FOR each parameter:
         IF typeof value ≠ 'number' OR isNaN(value)
           THEN validationErrors.push("Parameter '{code}' must be numeric")
   4d. IF validationErrors.length > 0
         THEN isValid = false; RETURN

5. SUBSTITUTE variables into expression:
   5a. LET expression = formula.expression
   5b. FOR each param IN parameters:
         // Replace variable token with numeric value
         // Use word-boundary regex to avoid partial replacements
         expression = expression.replaceAll(`\\b{param.code}\\b`, param.value)
   5c. // Handle implicit multiplication: "2X" → "2*X"
       expression = expandImplicitMultiplication(expression)

6. EVALUATE expression:
   6a. TRY:
         result = evaluateExpression(expression)
         // Uses safe expression evaluator (no eval; parses and computes)
   6b. CATCH divisionByZero:
         validationErrors.push("Division by zero in formula evaluation")
         isValid = false; RETURN
   6c. CATCH overflow:
         validationErrors.push("Numeric overflow; check input magnitudes")
         isValid = false; RETURN
   6d. CATCH parseError:
         validationErrors.push("Expression evaluation error: {detail}")
         isValid = false; RETURN
   6e. IF result is not finite (Infinity, -Infinity)
         THEN validationErrors.push("Result is infinite; check WACC vs growth rate")
         isValid = false; RETURN
   6f. IF result is NaN
         THEN validationErrors.push("Non-numeric result; check variable values")
         isValid = false; RETURN

7. FORMAT result:
   7a. unit = formulaCatalog.variables.findResultUnit(formula.code)
        // Fallback to '%' if no unit defined
   7b. Round to appropriate precision (4 decimal places for ratios; 2 for currency)

8. BUILD input lineage:
   8a. inputs = []   // array of {code, value, source, period}
   8b. FOR each resolved param:
         inputs.push({ code, value, source, period: periodId ?? null })

9. BUILD FormulaCalculationResponse:
   RETURN {
       formulaCode, result, unit, inputs,
       calculatedAt: NOW(),
       isValid: true,
       validationErrors: []
   }
```

## Edge Cases

| Case | Handling |
|---|---|
| Missing required parameter | validationErrors = ["Missing required parameter: {code}"]; isValid = false |
| Parameter type mismatch (non-numeric) | validationErrors = ["Parameter '{code}' must be numeric"]; isValid = false |
| Division by zero | validationErrors = ["Division by zero"]; isValid = false |
| Expression evaluation error | validationErrors = ["Evaluation error: {detail}"]; isValid = false |
| Non-numeric result (NaN) | validationErrors = ["Non-numeric result"]; isValid = false |
| Numeric overflow | validationErrors = ["Numeric overflow"]; isValid = false; RETURN |
| Division by zero edge case: 0/0 | NaN → caught by non-numeric check |
| DEPRECATED formula | Warn; still calculate; isValid = true; warn in response metadata |
| DRAFT formula | Error; isValid = false; do not calculate |
| periodId/companyId missing for system variables | Return missing param error |
| User provides extra parameters (not in formula) | Ignore extra params; warn in debug log |
| Very large result (> 1e15) | Warn "result may be unreliable"; isValid = true |

## Invariants

```
INV-001: isValid = true  iff validationErrors.length = 0
INV-002: When isValid = true, result is always a finite number
INV-003: inputs[i].code is always defined for every entry
INV-004: inputs.length = number of parameters provided by user
INV-005: No expression evaluation occurs if isValid = false (early return)
INV-006: Expression evaluator uses safe parser (AST), never raw eval()
INV-007: calculatedAt is always an ISO-8601 timestamp string
INV-008: DEPRECATED formula: calculation allowed (backward compat); DRAFT: blocked
```
