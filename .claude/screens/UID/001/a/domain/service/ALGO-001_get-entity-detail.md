# ALGO-001 — getEntityDetail

**Service:** AnalyticsIntelligenceService
**File:** domain/service/ALGO-001_get-entity-detail.md
**Screen:** UID-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| entityId | string | KPI card click | required |
| periodId | string \| null | current period context | optional |
| companyId | string \| null | company selector | optional |

## Output

```typescript
interface EntityDetailResponse {
    entity: {
        id: string;
        name: string;
        type: string;              // e.g., "KPI", "Metric", "Component"
        description: string;
        parentId: string | null;
    };
    dataPoints: {
        id: string;
        label: string;
        value: number;
        unit: string;             // e.g., "VND", "%", "times"
        formulaRef: string | null; // e.g., "FRM-ROE-001"
        source: string;           // e.g., "BCTC", "MarketData", "Manual"
        period: string;
        line: string;              // BCTC line reference, if applicable
    }[];
    relatedEntities: {
        id: string;
        name: string;
        type: string;
        relationship: string;
    }[];
    calculatedAt: string;         // ISO 8601 timestamp
    validationWarnings: string[];
}
```

## Algorithm

```
FUNCTION getEntityDetail(input: GetEntityDetailInput): EntityDetailResponse

1. LOAD entity metadata from domain registry:
   1a. WHERE id = input.entityId
   1b. IF NOT FOUND
         THEN RETURN error: "Entity not found"
   1c. Map to: id, name, type, description, parentId

2. LOAD data points from source systems:
   2a. FOR each data point defined in entity:
       - IF source = 'BCTC'
         THEN LOAD from financial statements (CFN domain)
       - IF source = 'MarketData'
         THEN LOAD from SEC domain (market prices, volumes)
       - IF source = 'Manual'
         THEN LOAD from user input repository
   2b. MAP period context:
       - IF input.periodId IS NOT NULL
         THEN FETCH data for periodId
         ELSE USE default current period
   2c. MAP company context:
       - IF input.companyId IS NOT NULL
         THEN FILTER data for companyId

3. RESOLVE formula references:
   3a. FOR each dataPoint WHERE formulaRef IS NOT NULL
         THEN LOAD formula from Formula Catalog (FRM domain)
         THEN VALIDATE all required inputs are present
         THEN EXECUTE formula to compute value if not pre-computed

4. BUILD lineage tree:
   4a. LOAD parent entity recursively to build full ancestry
   4b. LOAD child entities that reference this entity
   4c. MAP related entities with relationship type ('uses', 'derived_from', 'component_of')

5. VALIDATE data completeness:
   5a. FOR each dataPoint:
         IF value IS NULL OR undefined
           THEN ADD validationWarning: "Missing value for {label}"
   5b. CHECK for stale data (data date > 30 days old)
         THEN ADD validationWarning: "Data may be stale"

6. FORMAT output:
   6a. Format values with appropriate precision
   6b. Add unit suffixes
   6c. Set calculatedAt = NOW

7. RETURN EntityDetailResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Entity not found | Return error response |
| No data for period | dataPoints = [], validationWarnings = ["No data for selected period"] |
| Partial data (some data points missing) | Include available dataPoints; add warnings for missing |
| Formula reference not found | value = null; add warning "Formula not found: {formulaRef}" |
| Circular formula reference | Detect cycle; return error "Circular reference detected" |
| Company not found | Return error response |
| Stale data (>30 days old) | Include with warning "Data may be stale" |
| No related entities | relatedEntities = [] |

## Invariants

```
INV-001: entity.id = input.entityId (always)
INV-002: calculatedAt is timestamp of algorithm execution (always)
INV-003: dataPoints contains all defined inputs for the entity
INV-004: All dataPoint values are formatted with correct precision and unit
INV-005: Formula resolution is deterministic (same inputs → same output)
```
