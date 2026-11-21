# ALGO-001 — getMasterData

**Service:** MasterDataService
**File:** domain/service/ALGO-001_get-master-data.md
**Screen:** DAT-004

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| entityType | 'CUSTOMER' \| 'SUPPLIER' \| 'ACCOUNT' \| 'PRODUCT' | Entity type tabs | required |
| filters | record | Filter panel | optional, default {} |
| page | number | Pagination | default 1, min 1 |
| pageSize | number | Pagination | default 50, min 1, max 200 |

## Output

```typescript
interface MasterDataResult {
    items: MasterDataItem[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

interface MasterDataItem {
    id: string;
    code: string;
    name: string;
    status: 'ACTIVE' | 'INACTIVE';
    createdAt: string;
    updatedAt: string;
    metadata: Record<string, unknown>;   // type-specific fields
}
```

## Algorithm

```
FUNCTION getMasterData(input: MasterDataRequest): MasterDataResult

1. DETERMINE entity table based on entityType:
   CUSTOMER → customers
   SUPPLIER → suppliers
   ACCOUNT  → chart_of_accounts
   PRODUCT  → products

2. BUILD query:
   2a. SELECT * FROM entity table
   2b. WHERE status = 'ACTIVE' (unless filter includes inactive)

3. APPLY filters:
   3a. IF filters.code EXISTS    → add WHERE code LIKE '%filters.code%'
   3b. IF filters.name EXISTS    → add WHERE name LIKE '%filters.name%'
   3c. IF filters.status EXISTS   → add WHERE status = filters.status
   3d. FOR each additional filter → apply accordingly

4. COUNT total matching rows → total

5. PAGINATE:
   5a. OFFSET = (page - 1) * pageSize
   5b. LIMIT = pageSize
   5c. Fetch rows

6. totalPages = CEIL(total / pageSize)

7. RETURN MasterDataResult
```

## Edge Cases

| Case | Handling |
|---|---|
| entityType not recognized | Throw error: "Unknown entity type" |
| page > totalPages | Return last page |
| No matching records | items = [], total = 0 |
| pageSize > 200 | Cap at 200 |

## Invariants

```
INV-001: items.length <= pageSize
INV-002: totalPages = CEIL(total / pageSize)
INV-003: page >= 1
INV-004: pageSize >= 1 AND pageSize <= 200
```

## Data Lineage

```
Input:  DAT-004 → entityType, filters, page, pageSize
Source: Master data tables (customers, suppliers, chart_of_accounts, products)
Output: MasterDataResult → DAT-004 data grid
```
