# ALGO-001 — searchFormulas

**Service:** FormulaService
**File:** domain/service/ALGO-001_search-formulas.md
**Screen:** FRM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| query | string | Search input field | optional, min 1 char if provided |
| category | 'RATIO' \| 'GROWTH' \| 'LEVERAGE' \| 'CASH_FLOW' \| 'CUSTOM' \| null | Category filter dropdown | optional |
| page | number | Pagination controls | default 1, >= 1 |
| pageSize | number | Pagination controls | default 20, range [1, 100] |

## Output

```typescript
interface FormulaSearchResponse {
    formulas: {
        id: string;               // Internal formula ID
        code: string;            // Formula code (e.g. "FRM.WACC.CAPM")
        name: string;             // Display name (e.g. "WACC")
        category: FormulaCategory;
        description: string;      // VN description
        variableCount: number;    // Number of input variables
        status: 'ACTIVE' | 'DEPRECATED' | 'DRAFT';
        version: string;          // e.g. "v2"
    }[];
    total: number;               // Total matching results
    page: number;                // Current page
    pageSize: number;            // Items per page
    totalPages: number;          // CEIL(total / pageSize)
    suggestions: string[];       // Suggested alternatives when no exact match
}
```

## Algorithm

```
FUNCTION searchFormulas(query, category, page, pageSize): FormulaSearchResponse

1. LOAD formulaCatalog FROM FormulaCatalog singleton (fn-formula.md #1-521)

2. NORMALIZE query:
   2a. IF query EXISTS AND query.length > 0
         THEN normalizedQuery = query.trim().toLowerCase()
         ELSE normalizedQuery = null

3. FILTER base results:
   3a. results = formulaCatalog.formulas
   3b. IF normalizedQuery ≠ null
         THEN filter: keep formula WHERE
               formula.name.toLowerCase()     contains normalizedQuery
               OR formula.code.toLowerCase()  contains normalizedQuery
               OR formula.description.toLowerCase() contains normalizedQuery
   3c. IF category ≠ null
         THEN filter: keep formula WHERE formula.category = category
   3d. // DEPRECATED formulas: include in results but mark (not filtered out)
   3e. // DRAFT formulas: include only if user has QTV role

4. COMPUTE relevance scoring:
   4a. IF normalizedQuery ≠ null
         THEN FOR each formula IN results:
               score = 0
               IF formula.code.toLowerCase() contains normalizedQuery
                 THEN score += 10   // exact code match
               IF formula.name.toLowerCase() startsWith normalizedQuery
                 THEN score += 8    // name prefix match
               IF formula.name.toLowerCase() contains normalizedQuery
                 THEN score += 5    // name contains match
               IF formula.description.toLowerCase() contains normalizedQuery
                 THEN score += 3    // description match
               IF formula.category = category
                 THEN score += 2    // category bonus
               formula._relevanceScore = score
         ELSE
               FOR each formula: formula._relevanceScore = 1

5. SORT results:
   5a. Sort descending by _relevanceScore
   5b. Secondary sort: by formula.name ASC
   5c. Tertiary sort: by formula.code ASC

6. PAGINATE:
   6a. totalPages = CEIL(results.length / pageSize)
   6b. page = MIN(MAX(page, 1), totalPages)   // clamp to valid range
   6c. formulas = results.slice((page-1) × pageSize, page × pageSize)

7. BUILD suggestions (for no-results or near-miss):
   7a. IF results.length = 0 AND normalizedQuery ≠ null
         THEN suggestions = findSimilarTerms(normalizedQuery, formulaCatalog)
               // Levenshtein distance on name/code; return top 5
         ELSE suggestions = []
   7b. IF results.length > 0 AND results.length < 5
         THEN add related categories as suggestions

8. BUILD FormulaSearchResponse:
   RETURN { formulas, total: results.length, page, pageSize, totalPages, suggestions }
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty query (null/blank) | Return all formulas (no text filter); paginate |
| No matches found | Return empty array; generate suggestions via Levenshtein |
| Query with special characters (`+`, `-`, `*`, `/`) | Escape in regex; treat as literal text |
| Category not found / invalid enum | Ignore filter; return all categories |
| page > totalPages | Clamp to last page (page = totalPages) |
| page < 1 | Clamp to 1 |
| pageSize = 0 or negative | Clamp to default 20 |
| pageSize > 100 | Clamp to 100 |
| DRAFT formula, non-QTV user | Filter out DRAFT formulas |
| Query matches DEPRECATED formula | Include in results; FE shows "deprecated" badge |
| All results filtered out by role | Return empty; show "No formulas match" |

## Invariants

```
INV-001: formulas.length <= pageSize  (always)
INV-002: totalPages = CEIL(total / pageSize)  (always)
INV-003: page ∈ [1, totalPages]  (always, after clamping)
INV-004: totalPages >= 0  (always)
INV-005: suggestions is empty when total > 0 AND query is blank
INV-006: If query is blank, all formulas are candidates (no text filter)
INV-007: DEPRECATED formulas are never filtered out by text search
```
