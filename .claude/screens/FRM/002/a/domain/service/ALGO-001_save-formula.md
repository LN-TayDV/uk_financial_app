# ALGO-001 — saveFormula

**Service:** FormulaManagementService
**File:** domain/service/ALGO-001_save-formula.md
**Screen:** FRM-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| formula | FormulaInput | form | required |

## Output

```typescript
interface SaveResult {
    formulaId: string;
    version: number;
    validated: boolean;
    errors: ValidationError[];
}

interface FormulaInput {
    id?: string;               // undefined for new formula
    code: string;             // unique identifier
    name: string;
    category: string;
    expression: string;
    variables: VariableRef[];
    description: string;
    status: 'DRAFT' | 'ACTIVE' | 'DEPRECATED';
}
```

## Algorithm

```
FUNCTION saveFormula(input: { formula: FormulaInput }): SaveResult

1. VALIDATE formula input:
   1a. code required, max 50 chars, alphanumeric + underscores
   1b. name required, max 200 chars
   1c. category required
   1d. expression required, non-empty

2. VALIDATE expression syntax:
   2a. CALL validateExpression(input.formula.expression, input.formula.variables)
   2b. IF validation errors exist → validated = false, return with errors

3. VALIDATE variable names:
   3a. FOR each variable IN formula.variables:
         i.   variable name must match pattern: [A-Z][A-Z0-9_]*
         ii.  variable must exist in FRM-101 variable catalog
         iii. IF not in catalog → add to errors
   3b. IF errors exist → validated = false, return

4. CHECK code uniqueness:
   4a. IF formula.id is undefined (new formula):
         i.   SELECT COUNT(*) FROM formulas WHERE code = input.code
         ii.  IF count > 0 → throw ValidationError("Formula code already exists")
   4b. IF formula.id is defined (update):
         i.   Verify existing formula exists
         ii.  Code cannot be changed for existing formulas

5. DETERMINE version:
   5a. IF formula.id is undefined → version = 1
   5b. IF formula.id is defined → version = existing_version + 1

6. SAVE formula:
   6a. BEGIN TRANSACTION
   6b. IF new formula:
         INSERT INTO formulas (
           id, code, name, category, expression, variables_json,
           description, status, version, created_at, updated_at
         ) VALUES (UUID(), code, name, category, expression,
           JSON(variables), description, status, version, NOW(), NOW())
   6c. IF update:
         UPDATE formulas SET
           name, category, expression, variables_json, description,
           status, version = version + 1, updated_at = NOW()
         WHERE id = formula.id
   6d. COMMIT TRANSACTION

7. PUBLISH domain event:
   7a. Publish FormulaSaved(formulaId, code, version)

8. RETURN SaveResult {
         formulaId: result.id,
         version: result.version,
         validated: true,
         errors: []
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| Expression has syntax errors | validated = false, errors returned, no save |
| Code already exists | ValidationError |
| Undefined variable | ValidationError |
| Update with changed code | ValidationError — code cannot change |
| Circular dependency | ValidationError from step 2 |

## Invariants

```
INV-001: version = 1 for new formulas
INV-002: version = existing_version + 1 for updates
INV-003: validated = true only if expression and variables pass all checks
INV-004: Save is atomic (transaction)
```

## Data Lineage

```
Input:  FRM-002 formula editor / save
Source: formula catalog (read), FRM-101 variable catalog (validate)
Output: SaveResult → FRM-002 confirmation + navigate to FRM-001
Event:  FormulaSaved → FRM-001 catalog refresh
```
