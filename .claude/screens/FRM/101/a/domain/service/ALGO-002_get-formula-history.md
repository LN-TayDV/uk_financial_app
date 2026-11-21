# ALGO-002 — getFormulaHistory

**Service:** FormulaCatalogService
**File:** domain/service/ALGO-002_get-formula-history.md
**Screen:** FRM-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| formulaCode | string | URL param / selection | required |

## Output

```typescript
interface FormulaHistory {
    items: HistoryItem[];
    currentVersion: number;
}

interface HistoryItem {
    version: number;
    expression: string;
    changedBy: string;
    changedAt: string;            // ISO timestamp
    changeReason: string | null;
}
```

## Algorithm

```
FUNCTION getFormulaHistory(input: { formulaCode: string }): FormulaHistory

1. VALIDATE input:
   1a. formulaCode required

2. LOOKUP formula:
   2a. SELECT id, version FROM formulas WHERE code = input.formulaCode
   2b. IF NOT FOUND → throw EntityNotFoundError("Formula", input.formulaCode)

3. LOAD version history:
   3a. SELECT * FROM formula_history
         WHERE formula_id = formula.id
         ORDER BY version DESC
   3b. historyItems = map to HistoryItem[]

4. ADD current version to history:
   4a. Load current formula expression
   4b. Add to historyItems as the first entry (version = currentVersion)

5. RETURN FormulaHistory {
         items: historyItems (reverse chronological, newest first),
         currentVersion
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| Formula not found | EntityNotFoundError |
| No version history | items = [current version only] |
| changeReason = null | Display "No reason provided" in UI |

## Invariants

```
INV-001: items[0].version = currentVersion (most recent)
INV-002: items sorted by version DESC (newest first)
INV-003: All items belong to the same formula
```

## Data Lineage

```
Input:  FRM-101 formula history viewer
Source: formulas table, formula_history table
Output: FormulaHistory → FRM-101 history table + diff viewer
```
