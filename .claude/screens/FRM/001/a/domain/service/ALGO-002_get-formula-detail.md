# ALGO-002 — getFormulaDetail

**Service:** FormulaService
**File:** domain/service/ALGO-002_get-formula-detail.md
**Screen:** FRM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| formulaCode | string | FRM-001 card click / FRM-002 URL | required, exact formula code string |

## Output

```typescript
interface FormulaDetailResponse {
    formula: {
        id: string;                    // Internal UUID
        code: string;                  // Formula code (e.g. "FRM.WACC.CAPM")
        name: string;                  // Display name
        category: FormulaCategory;      // RATIO | GROWTH | LEVERAGE | CASH_FLOW | CUSTOM
        expression: string;           // Expression string (e.g. "(E/V)*Re + (D/V)*Rd*(1-T)")
        description: string;          // VN description
        variables: {
            code: string;              // Variable code (e.g. "E", "V", "Re")
            name: string;              // VN name (e.g. "Giá trị vốn chủ sở hữu")
            unit: string;              // Unit (e.g. "tỷ VND", "%", "lần")
            source: string;            // Data source (e.g. "BCTC.B01", "MarketData")
        }[];
        version: string;               // Current version (e.g. "v2")
        status: 'ACTIVE' | 'DEPRECATED' | 'DRAFT';
        createdAt: string;             // ISO timestamp
        updatedAt: string;             // ISO timestamp
        auditTrail: {
            changedBy: string;         // User name or system
            changedAt: string;         // ISO timestamp
            changeType: 'CREATE' | 'UPDATE' | 'DEPRECATE';
            previousValue: string;     // Previous expression/name (if UPDATE)
            newValue: string;          // New expression/name
        }[];
    };
}
```

## Algorithm

```
FUNCTION getFormulaDetail(formulaCode): FormulaDetailResponse

1. VALIDATE formulaCode:
   1a. IF formulaCode = null OR formulaCode = ''
         THEN error: "formulaCode is required"
   1b. Normalize: trim whitespace

2. LOAD formula FROM FormulaCatalog:
   2a. Search formulaCatalog.formulas WHERE formula.code = formulaCode
   2b. IF not found
         THEN error: "Formula not found: {formulaCode}"
   2c. LET formula = matched formula

3. PARSE expression string:
   3a. LET expression = formula.bieuThuc
   3b. Extract variable tokens from expression:
         // Split on operators: +, -, *, /, (, ), =, ^, whitespace
         tokens = tokenize(expression)
         variablesInExpr = UNIQUE(tokens ∩ formula.variableCodes)
   3c. FOR each variable IN variablesInExpr:
         LOOK UP variableDefinition FROM formulaCatalog.variables
         WHERE variableDefinition.code = variable.code
         IF not found
           THEN warn: "Variable {code} in expression has no definition"

4. BUILD variable list with full definitions:
   4a. FOR each varCode IN formula.variableCodes:
         LET varDef = formulaCatalog.variables.find(v => v.code = varCode)
         IF varDef EXISTS
           THEN variables.push({
                   code: varDef.code,
                   name: varDef.tenBienSo,
                   unit: varDef.donVi,
                   source: varDef.nguonDuLieu
                 })
           ELSE variables.push({
                   code: varCode,
                   name: 'Unknown variable',
                   unit: null,
                   source: 'UNDEFINED'
                 })

5. LOAD version history:
   5a. IF formula.phienBanHistory EXISTS
         THEN version = formula.phienBanHistory.current
         ELSE version = formula.phienBan
   5b. version = "v{integer}"

6. LOAD audit trail:
   6a. IF formula.auditTrail EXISTS
         THEN auditTrail = formula.auditTrail
         ELSE auditTrail = []  // no history recorded

7. BUILD FormulaDetailResponse:
   RETURN { formula: { id, code, name, category, expression, description,
                        variables, version, status, createdAt, updatedAt,
                        auditTrail } }
```

## Edge Cases

| Case | Handling |
|---|---|
| Formula code not found | Error: "Formula not found: {formulaCode}"; HTTP 404 |
| Deprecated formula | Include in response; FE shows deprecation warning banner |
| Draft formula | Include in response; FE shows "draft" badge; warn if user lacks QTV |
| Expression parse error | Error: "Invalid expression format"; show raw expression with error highlight |
| Variable missing from catalog | Include variable with name='Unknown variable'; warn in response metadata |
| Audit trail empty | Return empty array []; this is normal for v1 formulas |
| Duplicate variable codes in formula | Deduplicate during parse; warn |
| Very long expression (>1000 chars) | Truncate display on FE; show full on hover/expand |
| Circular variable dependency | Not applicable at detail level; check at calculate time |

## Invariants

```
INV-001: variables.length = formula.variableCodes.length  (after dedup)
INV-002: variables[i].code is always defined (never null)
INV-003: If formula exists, response.formula.code = input.formulaCode
INV-004: version follows pattern "v{integer}" (e.g. "v1", "v2")
INV-005: status ∈ {'ACTIVE', 'DEPRECATED', 'DRAFT'}  (always)
INV-006: auditTrail entries are in chronological order (oldest first)
INV-007: For ACTIVE formula: all variables have non-null definitions
```

## Data Lineage

```
Input:  FRM-001 card click → formulaCode; FRM-002 URL param → formulaCode
Source: FormulaCatalog (fn-formula.md #1-521), formula.auditTrail
Output: FormulaDetailResponse → FRM-001 detail panel, FRM-002 editor (prefill)
```
