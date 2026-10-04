# ALGO-001 — getFormulaCatalog

**Service:** FormulaCatalogService
**File:** domain/service/ALGO-001_get-formula-catalog.md
**Screen:** FRM-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| category | string \| null | filter | optional |
| page | number | pagination | default 1 |
| pageSize | number | pagination | default 20, max 100 |
| sortBy | string | sort selector | default 'name' |

## Output

```typescript
interface FormulaCatalogResult {
    items: FormulaCatalogItem[];
    total: number;
    categories: string[];
}

interface FormulaCatalogItem {
    id: string;
    code: string;
    name: string;
    category: string;
    variableCount: number;
    usageCount: number;
    lastUsedAt: string | null;
}
```

## Algorithm

```
FUNCTION getFormulaCatalog(input: {
    category?, page?, pageSize?, sortBy?
}): FormulaCatalogResult

1. SET defaults:
   1a. page = page ?? 1
   1b. pageSize = pageSize ?? 20 (max 100)
   1c. sortBy = sortBy ?? 'name'
   1d. category = input.category

2. BUILD query:
   2a. SELECT f.*, COUNT(fr.formula_id) as usage_count
         FROM formulas f
         LEFT JOIN formula_runs fr ON f.id = fr.formula_id
         WHERE f.status != 'DEPRECATED'
           AND (category IS NULL OR f.category = input.category)
         GROUP BY f.id

3. SORT results:
   3a. sortBy options: 'name', 'code', 'created_at', 'usage_count', 'last_used_at'
   3b. ORDER BY sortBy ASC/DESC

4. PAGINATE:
   4a. offset = (page - 1) × pageSize
   4b. LIMIT pageSize OFFSET offset

5. COMPUTE variable count:
   5a. Parse expression to extract variable names
   5b. variableCount = count of unique variables in expression

6. LOAD last used timestamp:
   6a. SELECT MAX(fr.run_at) as last_used_at
         FROM formula_runs fr
         WHERE fr.formula_id = formula.id

7. GET all categories:
   7a. SELECT DISTINCT category FROM formulas WHERE status != 'DEPRECATED'
   7b. categories = sorted unique categories

8. RETURN FormulaCatalogResult { items, total, categories }
```

## Edge Cases

| Case | Handling |
|---|---|
| No formulas | items = [], total = 0, categories = [] |
| category filter returns nothing | items = [], total = 0 |
| page > totalPages | Return last page |
| Sort field is null | Default to sortBy = 'name' |

## Invariants

```
INV-001: total = count of all formulas matching filter
INV-002: items = paginated slice of sorted results
INV-003: categories contains all unique non-deprecated categories
INV-004: variableCount parsed from expression (not from stored field)
```

## Data Lineage

```
Input:  FRM-101 screen load / filter
Source: formulas table, formula_runs (usage tracking)
Output: FormulaCatalogResult → FRM-101 catalog table + filters
```
