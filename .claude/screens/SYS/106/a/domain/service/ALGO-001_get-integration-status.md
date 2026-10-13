# ALGO-001 — getIntegrationStatus

**Service:** IntegrationService
**File:** domain/service/ALGO-001_get-integration-status.md
**Screen:** SYS-106

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| integrationType | string \| null | filter dropdown | optional, must be valid type |

## Output

```typescript
interface IntegrationStatus {
    items: IntegrationItem[];
    overallHealthy: boolean;      // true if ALL items are HEALTHY
}

interface IntegrationItem {
    id: string;                   // integration identifier
    name: string;                 // display name
    type: string;                 // e.g. "OPEN_BANKING", "BROKER_FEED", "VAT_API"
    status: 'HEALTHY' | 'WARNING' | 'ERROR' | 'DISABLED';
    lastSync: string | null;      // ISO timestamp of last successful sync
    recordCount: number;          // number of records synced
    errorMessage: string | null;  // error details if status != HEALTHY
    config: Record<string, unknown>;  // non-sensitive config general-info
}
```

## Algorithm

```
FUNCTION getIntegrationStatus(input: { integrationType? }): IntegrationStatus

1. VALIDATE integrationType (if provided):
   1a. validTypes = ["OPEN_BANKING", "BROKER_FEED", "VAT_API", "AR_FEED", "AP_FEED"]
   1b. IF integrationType NOT IN validTypes
         THEN throw ValidationError("Unknown integration type")

2. LOAD integrations:
   2a. SELECT id, name, type, status, last_sync_at, record_count,
              error_message, config_json
         FROM integrations
         WHERE input.integrationType IS NULL
             OR type = input.integrationType
         ORDER BY name ASC
   2b. integrations = map to IntegrationItem[]

3. CHECK each integration endpoint:
   3a. FOR each item IN integrations:
         IF item.status = 'HEALTHY':
           i.   Ping the integration endpoint (lightweight health check)
           ii.  Measure latency (timeout = 5s)
           iii. IF ping fails → item.status = 'ERROR', item.errorMessage = "Health check failed"
         IF item.status = 'WARNING':
           i.   Check if warning condition still applies
           ii.  IF resolved → item.status = 'HEALTHY'

4. MEASURE latency:
   4a. Record response time in ms for each integration
   4b. IF latency > 5000ms AND status = HEALTHY → set status = 'WARNING'

5. COUNT synced records:
   5a. recordCount already maintained by sync job (updated on each sync)
   5b. If recordCount = 0 AND lastSync != null → status = WARNING (no records)

6. AGGREGATE health:
   6a. IF ALL items.status = 'HEALTHY'
         THEN overallHealthy = true
         ELSE overallHealthy = false

7. PARSE config:
   7a. config = JSON.parse(integration.config_json)
   7b. Strip sensitive fields (API tokens, credentials) before returning

8. RETURN IntegrationStatus { items, overallHealthy }
```

## Edge Cases

| Case | Handling |
|---|---|
| No integrations configured | items = [], overallHealthy = true |
| All integrations disabled | items all DISABLED, overallHealthy = false |
| Health check timeout | status = ERROR, errorMessage = "Health check timed out" |
| No records synced ever | recordCount = 0, if lastSync != null → WARNING |
| Config has sensitive fields | Strip before returning (never expose API keys in response) |
| Integration type filter returns nothing | items = [], overallHealthy = true |

## Invariants

```
INV-001: overallHealthy = (items.every(item => item.status = 'HEALTHY'))
INV-002: status ∈ {HEALTHY, WARNING, ERROR, DISABLED}
INV-003: errorMessage is null iff status = HEALTHY or DISABLED
INV-004: Sensitive config fields are stripped from the response
INV-005: recordCount ≥ 0
```

## Data Lineage

```
Input:  SYS-106 screen load / type filter
Source: integrations table + health check endpoints
Output: IntegrationStatus → SYS-106 display
```
