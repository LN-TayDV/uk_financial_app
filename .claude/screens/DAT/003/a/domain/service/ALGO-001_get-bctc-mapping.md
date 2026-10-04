# ALGO-001 — getBCTCMapping

**Service:** BCTCMappingService
**File:** domain/service/ALGO-001_get-bctc-mapping.md
**Screen:** DAT-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Company selector | required |
| statementType | 'B01' \| 'B02' \| 'B03' \| 'B04' \| 'B05' | Statement type selector | required |
| periodId | string | Period selector | required |

## Output

```typescript
interface BCTCMappingResult {
    rows: BCTCMappingRow[];
    unmappedCount: number;
    totalLines: number;
    mappingCoverage: number;       // percentage
}

interface BCTCMappingRow {
    lineCode: string;              // BCTC line code (e.g. "01")
    lineName: string;               // Vietnamese line label
    glAccount: string | null;       // mapped GL account, null if unmapped
    amount: number;                 // reported amount
    currency: string;               // VND
    isMapped: boolean;
    mappingConfidence: number;      // 0-100
    mappingSource: 'AUTO' | 'MANUAL' | null;
}
```

## Algorithm

```
FUNCTION getBCTCMapping(input: BCTCMappingRequest): BCTCMappingResult

1. LOAD BCTC rows:
   1a. Query BCTC data for companyId, statementType, periodId
   1b. Get all line codes, line names, and amounts

2. totalLines = COUNT(BCTC rows)

3. LOAD GL account mapping:
   3a. Query mapping table WHERE companyId, statementType, periodId
   3b. Build map: lineCode → { glAccount, confidence, source }

4. FOR each BCTC row:
   4a. Check if lineCode exists in mapping map
   4b. isMapped = (mapping exists AND glAccount != null)
   4c. mappingConfidence = mapping.confidence if exists else 0
   4d. mappingSource = mapping.source if exists else null
   4e. glAccount = mapping.glAccount if exists else null

5. unmappedCount = COUNT(rows WHERE isMapped = false)
6. mappingCoverage = ((totalLines - unmappedCount) / totalLines) * 100

7. SORT rows by lineCode ASC

8. RETURN BCTCMappingResult
```

## Edge Cases

| Case | Handling |
|---|---|
| No BCTC data for period | rows = [], unmappedCount = 0, totalLines = 0 |
| All lines unmapped | unmappedCount = totalLines, mappingCoverage = 0 |
| Statement type not applicable | rows = [], totalLines = 0 |
| Duplicate mapping entries | Use most recent (latest updatedAt) |

## Invariants

```
INV-001: unmappedCount + mappedCount = totalLines
INV-002: mappingCoverage = 100 - (unmappedCount / totalLines) * 100
INV-003: rows is sorted by lineCode ASC
INV-004: For mapped rows: isMapped = true, glAccount != null, mappingConfidence > 0
INV-005: For unmapped rows: isMapped = false, glAccount = null, mappingConfidence = 0
```

## Data Lineage

```
Input:  DAT-003 → companyId, statementType, periodId
Source: BCTC table + GL account mapping table
Output: BCTCMappingResult → DAT-003 mapping grid
```
