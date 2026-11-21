# ALGO-002 — syncMasterData

**Service:** MasterDataService
**File:** domain/service/ALGO-002_sync-master-data.md
**Screen:** DAT-004

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| entityType | string | Entity type selector | required |
| sourceId | string | Source record selector | required |
| targetId | string | Target record selector | required |

## Output

```typescript
interface SyncResult {
    recordsUpdated: number;
    discrepancies: SyncDiscrepancy[];
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
    errors: string[];
}

interface SyncDiscrepancy {
    field: string;
    sourceValue: string | number | null;
    targetValue: string | number | null;
    resolved: boolean;
}
```

## Algorithm

```
FUNCTION syncMasterData(input: SyncMasterDataRequest): SyncResult

1. recordsUpdated = 0
2. discrepancies = []
3. errors = []

4. LOAD source record WHERE id = input.sourceId
   LOAD target record WHERE id = input.targetId

5. IF source not found OR target not found:
   5a. errors += "Source or target record not found"
   5b. RETURN with status = 'FAILED'

6. DETERMINE fields to sync based on entityType:
   CUSTOMER → name, taxId, address, phone, email, contactPerson
   SUPPLIER → name, taxId, address, phone, email, contactPerson
   ACCOUNT  → name, type, parentAccount, isActive
   PRODUCT  → name, sku, unit, price, category

7. FOR each field IN fieldsToSync:
   7a. IF source[field] != target[field]
         THEN discrepancies += { field, sourceValue, targetValue, resolved: false }
         THEN target[field] = source[field]
         THEN recordsUpdated += 1

8. SAVE target record

9. DETERMINE status:
   9a. IF errors.length > 0          → 'FAILED'
   9b. IF discrepancies.length > 0    → 'PARTIAL'
   9c. ELSE                          → 'SUCCESS'

10. RETURN SyncResult
```

## Edge Cases

| Case | Handling |
|---|---|
| Source and target identical | recordsUpdated = 0, status = 'SUCCESS', discrepancies = [] |
| Sync fails on save | status = 'FAILED', errors logged |
| Partial update (some fields locked) | recordsUpdated < totalFields, status = 'PARTIAL' |
| entityType not recognized | Return error: "Unknown entity type" |

## Invariants

```
INV-001: recordsUpdated = COUNT(discrepancies)
INV-002: status != 'SUCCESS' IFF discrepancies.length > 0 OR errors.length > 0
INV-003: discrepancies[].resolved = false on return (UI resolves)
```

## Data Lineage

```
Input:  DAT-004 → entityType, sourceId, targetId
Source: Master data tables
Output: SyncResult → DAT-004 sync preview + confirmation
```
