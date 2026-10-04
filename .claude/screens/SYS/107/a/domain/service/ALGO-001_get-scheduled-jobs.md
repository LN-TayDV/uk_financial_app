# ALGO-001 — getScheduledJobs

**Service:** SchedulerService
**File:** domain/service/ALGO-001_get-scheduled-jobs.md
**Screen:** SYS-107

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| status | 'SCHEDULED' \| 'RUNNING' \| 'COMPLETED' \| 'FAILED' \| null | filter | optional |

## Output

```typescript
interface ScheduledJobs {
    items: ScheduledJobItem[];
    count: number;
}

interface ScheduledJobItem {
    id: string;                   // UUID
    name: string;                 // job name
    schedule: string;             // cron expression or manual
    lastRun: string | null;      // ISO timestamp
    nextRun: string | null;      // ISO timestamp (null for manual/run-once jobs)
    status: 'SCHEDULED' | 'RUNNING' | 'COMPLETED' | 'FAILED';
    avgDuration: number;          // average duration in milliseconds
    successRate: number;          // percentage 0-100
    lastError: string | null;     // error message from last failed run
}
```

## Algorithm

```
FUNCTION getScheduledJobs(input: { status? }): ScheduledJobs

1. LOAD scheduled jobs:
   1a. SELECT id, name, schedule, last_run_at, next_run_at,
              status, last_error, total_runs, successful_runs, total_duration
         FROM scheduled_jobs
         WHERE input.status IS NULL OR status = input.status
         ORDER BY next_run_at ASC NULLS LAST

2. COMPUTE aggregate metrics per job:
   2a. avgDuration = total_duration / total_runs  (if total_runs > 0)
   2b. successRate = (successful_runs / total_runs) × 100  (if total_runs > 0)
       NOTE: total_runs, successful_runs, total_duration maintained by the scheduler

3. FILTER by status (handled in SQL step 1a):
   3a. If input.status provided → WHERE status = input.status
   3b. If null → return all jobs

4. BUILD items list:
   4a. FOR each job IN results:
         Map to ScheduledJobItem with computed avgDuration and successRate

5. COMPUTE count:
   5a. count = items.length

6. RETURN ScheduledJobs { items, count }
```

## Edge Cases

| Case | Handling |
|---|---|
| Job never run (total_runs = 0) | avgDuration = 0, successRate = 0 |
| Job has only failures | successRate = 0, lastError = latest error |
| Job has only successes | successRate = 100, lastError = null |
| nextRun = null | Manual or run-once job — last in sort order |
| No jobs exist | items = [], count = 0 |
| Status filter returns nothing | items = [], count = 0 |

## Invariants

```
INV-001: successRate ∈ [0, 100]
INV-002: avgDuration ≥ 0 (milliseconds)
INV-003: status ∈ {SCHEDULED, RUNNING, COMPLETED, FAILED}
INV-004: nextRun = null implies schedule = 'MANUAL' or one-time
INV-005: count = items.length
INV-006: items sorted by nextRun ASC NULLS LAST (pending first, manual last)
```

## Data Lineage

```
Input:  SYS-107 screen load / status filter
Source: scheduled_jobs table (scheduler registry)
Output: ScheduledJobs → SYS-107 display
```
