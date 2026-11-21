# ALGO-002 — getFormulaDependencies

**Service:** FormulaBatchService
**File:** domain/service/ALGO-002_get-formula-dependencies.md
**Screen:** FRM-102

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| formulaCode | string | URL param / selection | required |

## Output

```typescript
interface Dependencies {
    formulaCode: string;
    dependsOn: DependencyItem[];
    dependedOnBy: DependencyItem[];
    dependencyDepth: number;        // longest path length
}

interface DependencyItem {
    code: string;
    name: string;
    variables: string[];        // which variables from this formula are used
}
```

## Algorithm

```
FUNCTION getFormulaDependencies(input: { formulaCode: string }): Dependencies

1. VALIDATE input:
   1a. formulaCode required

2. LOOKUP formula:
   2a. SELECT * FROM formulas WHERE code = input.formulaCode
   2b. IF NOT FOUND → throw EntityNotFoundError("Formula", input.formulaCode)

3. PARSE expression for references:
   3a. Tokenize expression (reuse lexer from ALGO-002)
   3b. FOR each VARIABLE token:
         i.   Check if it references another formula (prefix pattern: FRM.XXX)
         ii.  OR check if variable itself is a CALCULATED variable pointing to another formula
   3c. dependsOnRaw = set of referenced formula codes

4. BUILD dependsOn list:
   4a. FOR each referencedCode IN dependsOnRaw:
         i.   Load formula details
         ii.  Load which variables from this formula are used
         iii. dependsOn.push({ code: referencedCode, name, variables })
   4b. Sort by code ASC

5. FIND formulas that depend on this formula (reverse lookup):
   5a. SELECT f.code, f.name FROM formulas f
         WHERE f.expression LIKE '%FRM.' + input.formulaCode + '%'
            OR f.variables_json LIKE '%' + input.formulaCode + '%'
   5b. FOR each formula:
         i.   Determine which variables from this formula are used
         ii.  dependedOnBy.push({ code, name, variables })
   5c. Sort by code ASC

6. COMPUTE dependency depth:
   6a. Build dependency graph: all formulas and their dependsOn edges
   6b. Run DFS from input.formulaCode following dependsOn edges
   6c. dependencyDepth = longest path length (in edges)
   6d. Depth 0 = no dependencies, Depth 1 = directly depends on 1, etc.

7. RETURN Dependencies { formulaCode, dependsOn, dependedOnBy, dependencyDepth }
```

## Edge Cases

| Case | Handling |
|---|---|
| Formula not found | EntityNotFoundError |
| No dependencies | dependsOn = [], dependencyDepth = 0 |
| No dependents | dependedOnBy = [] |
| Circular reference | Detected by cycle detection — show warning |
| Very deep dependency (> 10) | Show warning about complexity |

## Invariants

```
INV-001: dependsOn contains all formulas directly referenced in expression
INV-002: dependedOnBy contains all formulas that reference this formula
INV-003: dependencyDepth = longest path from this formula to its dependencies
INV-004: Circular references: A → B → A → depth = Infinity, show warning
```

## Data Lineage

```
Input:  FRM-102 dependency viewer
Source: formulas table (expression + variables), formula_dependencies
Output: Dependencies → FRM-102 dependency tree + depth indicator
```
