# ALGO-002 — getReportTemplates

**Service:** ReportService
**File:** domain/service/ALGO-002_get-report-templates.md
**Screen:** DAT-006

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| category | string \| null | Category filter | optional |
| page | number | Pagination | default 1 |
| pageSize | number | Pagination | default 20 |

## Output

```typescript
interface TemplatesResult {
    templates: ReportTemplate[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

interface ReportTemplate {
    id: string;
    name: string;
    category: string;
    description: string;
    parameters: TemplateParameter[];
    lastUsedAt: string | null;
    usageCount: number;
}

interface TemplateParameter {
    name: string;
    type: 'string' | 'number' | 'date' | 'select' | 'boolean';
    required: boolean;
    defaultValue: unknown;
    options?: string[];             // for select type
}
```

## Algorithm

```
FUNCTION getReportTemplates(input: TemplatesRequest): TemplatesResult

1. QUERY template registry

2. APPLY filter:
   2a. IF input.category != null
         THEN keep templates WHERE category = input.category

3. COUNT total matching → total

4. SORT by lastUsedAt DESC (nulls last)

5. PAGINATE:
   5a. OFFSET = (page - 1) * pageSize
   5b. LIMIT = pageSize
   5c. Fetch templates

6. totalPages = CEIL(total / pageSize)

7. FOR each template:
   7a. LOAD usage stats: usageCount, lastUsedAt

8. RETURN TemplatesResult
```

## Edge Cases

| Case | Handling |
|---|---|
| category not found | Return empty result |
| page > totalPages | Return last page |
| No templates exist | templates = [], total = 0 |
| Template with no usage | lastUsedAt = null, usageCount = 0 |

## Invariants

```
INV-001: templates.length <= pageSize
INV-002: totalPages = CEIL(total / pageSize)
INV-003: Templates sorted by lastUsedAt DESC (nulls at end)
```

## Data Lineage

```
Input:  DAT-006 → category, page, pageSize
Source: Report template registry
Output: TemplatesResult → DAT-006 template list
```
