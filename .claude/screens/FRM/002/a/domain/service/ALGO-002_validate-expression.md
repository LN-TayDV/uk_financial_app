# ALGO-002 — validateExpression

**Service:** FormulaManagementService
**File:** domain/service/ALGO-002_validate-expression.md
**Screen:** FRM-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| expression | string | editor | required |
| variables | string[] | variable refs in expression | required |

## Output

```typescript
interface ValidationResult {
    isValid: boolean;
    tokens: Token[];
    errors: ValidationError[];
    warnings: ValidationWarning[];
    calculatedVariables: Record<string, number>;  // resolved constant variables
}

interface Token {
    type: 'NUMBER' | 'VARIABLE' | 'OPERATOR' | 'FUNCTION' | 'LPAREN' | 'RPAREN';
    value: string;
    position: number;
}

interface ValidationError {
    code: string;
    message: string;
    position: number;
    length: number;
}
```

## Algorithm

```
FUNCTION validateExpression(input: {
    expression: string, variables: string[]
}): ValidationResult

1. TOKENIZE expression:
   1a. Use lexer to split expression into tokens
   1b. Token types:
         NUMBER: digits, optionally with decimal point
         VARIABLE: [A-Z][A-Z0-9_]* matching FRM-101 catalog
         OPERATOR: +, -, *, /, ^, %
         FUNCTION: SUM, AVG, IF, MIN, MAX, ABS, SQRT, POWER, ROUND
         LPAREN, RPAREN: ( )
   1c. Track position for each token
   1d. Store tokens in array

2. VALIDATE syntax (parse to AST):
   2a. Build parse tree from tokens using recursive descent parser
   2b. Check balanced parentheses
   2c. Check binary operators have both operands
   2d. Check function calls have correct number of arguments
   2e. For each syntax error → errors.push({ code, message, position })

3. VALIDATE variable references:
   3a. FOR each VARIABLE token:
         i.   Check if variable exists in FRM-101 catalog
         ii.  IF not in catalog AND not in input.variables:
               → errors.push("Undefined variable: ${token.value}")
   3b. Check for circular references:
         i.   Build dependency graph
         ii.  Run cycle detection algorithm
         iii. IF cycle found → errors.push("Circular reference detected")

4. VALIDATE function arguments:
   4a. IF(func, cond, true_val, false_val):
         i.   Must have exactly 3 arguments
         ii.  First arg must be comparison (operator)
   4b. SUM, AVG, MIN, MAX:
         i.   Must have at least 1 argument
         ii.   Arguments can be numbers or variable references
   4c. ROUND(x, d):
         i.   Must have 2 arguments
         ii.   Second argument must be integer

5. CHECK for division by zero (constant folding):
   5a. Attempt to evaluate constant sub-expressions
   5b. IF division by zero detected:
         → errors.push({ code: "DIV_ZERO", message: "Division by zero" })

6. RESOLVE constant variables:
   6a. FOR each VARIABLE token:
         i.   IF variable has a constant value in the scope:
               → Add to calculatedVariables
   6b. Attempt constant folding: evaluate sub-expressions with known values
   6c. If result is a number → add to calculatedVariables

7. GENERATE warnings:
   7a. IF expression contains no variables (all constants):
         → warnings.push("Expression is constant — will always return the same value")
   7b. IF variable is declared but not used:
         → warnings.push("Variable ${name} declared but not used in expression")

8. DETERMINE isValid:
   8a. isValid = (errors.length = 0)

9. RETURN ValidationResult { isValid, tokens, errors, warnings, calculatedVariables }
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty expression | errors.push("Expression cannot be empty") |
| Unbalanced parentheses | errors.push("Unbalanced parentheses") |
| Undefined variable | errors.push("Undefined variable") |
| Division by zero | errors.push("Division by zero") |
| IF without 3 args | errors.push("IF requires exactly 3 arguments") |
| Circular reference | errors.push("Circular reference") |
| All constants | warning — formula always returns same value |

## Invariants

```
INV-001: isValid = (errors.length = 0)
INV-002: tokens is the complete token stream of the expression
INV-003: calculatedVariables contains only fully resolved constants
INV-004: Each error has position and length for highlighting in editor
```

## Data Lineage

```
Input:  FRM-002 formula editor (real-time validation on keystroke)
Source: FRM-101 variable catalog (variable validation)
Output: ValidationResult → FRM-002 editor (error underlines, warning highlights)
```
