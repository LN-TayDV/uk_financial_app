# ALGO-002 — syncIntegration

**Service:** IntegrationService
**File:** domain/service/ALGO-002_sync-integration.md
**Screen:** SYS-106

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| integrationId | string | form / selection | required, must exist |
| mode | 'FULL' \| 'INCREMENTAL' | form | required |

## Output

```typescript
interface SyncResult {
    integrationId: string;
    recordsProcessed: number;     // number of records synced
    errors: SyncError[];          // individual record errors
    duration: number;             // duration in milliseconds
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
}

interface SyncError {
    recordId: string | null;
    message: string;
    timestamp: string;
}
```

## Algorithm

```
FUNCTION syncIntegration(input: { integrationId, mode }): SyncResult

1. VALIDATE input:
   1a. IF integrationId is null/empty
         THEN throw ValidationError("integrationId is required")
   1b. IF mode NOT IN {'FULL', 'INCREMENTAL'}
         THEN throw ValidationError("mode must be FULL or INCREMENTAL")

2. VALIDATE integration exists:
   2a. SELECT * FROM integrations WHERE id = input.integrationId
   2b. IF NOT FOUND
         THEN throw EntityNotFoundError("Integration", input.integrationId)
   2c. IF integration.status = 'DISABLED'
         THEN throw ValidationError("Integration is disabled")

3. START sync job:
   3a. startTime = NOW()
   3b. Create sync job record: id, integrationId, mode, startedAt, status='RUNNING'
   3c. Update integration status to 'SYNCING'

4. TRIGGER sync (mode-dependent):
   4a. IF mode = 'FULL':
         i.   Fetch all records from source (paginated, batch of 1000)
         ii.  Delete existing synced records for this integration
         iii. Insert new records
   4b. IF mode = 'INCREMENTAL':
         i.   Fetch records WHERE updated_at > lastSyncAt
         ii.  Upsert records (insert new, update changed)
         iii. Records with status = 'DELETED' in source → mark as deleted

5. TRACK progress:
   5a. recordsProcessed = 0
   5b. errors = []
   5c. FOR each batch:
         i.   Process batch
         ii.  IF error on individual record → add to errors[], continue
         iii. recordsProcessed += batch.count

6. LOG errors:
   6a. FOR each error IN errors:
         i.   Log to sync_job_errors table
         ii.  Log level = WARN for recoverable, ERROR for fatal

7. FINALIZE:
   7a. duration = NOW() - startTime (ms)
   7b. Update integration.last_sync_at = NOW()
   7c. Update integration.record_count = recordsProcessed
   7d. Determine status:
         i.   IF errors.length = 0 → status = 'SUCCESS'
         ii.  IF errors.length > 0 AND recordsProcessed > 0 → status = 'PARTIAL'
         iii. IF recordsProcessed = 0 AND errors.length > 0 → status = 'FAILED'
   7e. Update integration status:
         i.   IF status = 'SUCCESS' → status = 'HEALTHY'
         ii.  IF status = 'PARTIAL' → status = 'WARNING'
         iii. IF status = 'FAILED' → status = 'ERROR'
   7f. Update sync job record: completedAt, recordsProcessed, status

8. RETURN SyncResult { integrationId, recordsProcessed, errors, duration, status }
```

## Edge Cases

| Case | Handling |
|---|---|
| Integration not found | EntityNotFoundError |
| Integration disabled | ValidationError — cannot sync disabled integration |
| Source API unavailable | status = FAILED, errors = [connection error] |
| Partial batch failure | status = PARTIAL, process remaining batches |
| Full sync with 0 records | status = SUCCESS, recordsProcessed = 0 |
| Timeout (> 10 min) | Abort job, status = FAILED, log error |

## Invariants

```
INV-001: recordsProcessed ≥ 0
INV-002: duration = NOW() - startTime (milliseconds)
INV-003: status = 'SUCCESS' iff errors.length = 0
INV-004: status = 'FAILED' iff recordsProcessed = 0 AND errors.length > 0
INV-005: status = 'PARTIAL' iff recordsProcessed > 0 AND errors.length > 0
INV-006: integration.last_sync_at updated to NOW() on every sync
INV-007: mode = FULL → full refresh; mode = INCREMENTAL → delta only
```

## Data Lineage

```
Input:  SYS-106 sync trigger
Source: external integrations (banking APIs, broker feeds)
Output: SyncResult → SYS-106 progress / result
Side-effects: Updates integrations table, sync_job records, synced data
```
