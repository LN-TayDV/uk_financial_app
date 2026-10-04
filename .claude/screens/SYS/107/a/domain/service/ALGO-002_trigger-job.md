# ALGO-002 — triggerJob

**Service:** SchedulerService
**File:** domain/service/ALGO-002_trigger-job.md
**Screen:** SYS-107

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| jobId | string | form | required, must exist, must be triggerable |
| parameters | Record<string, unknown> \| null | form | optional |

## Output

```typescript
interface TriggerResult {
    jobId: string;
    triggeredAt: string;         // ISO timestamp
    runId: string;               // UUID of the triggered run instance
    estimatedDuration: number;    // estimated ms (from historical avg or default)
}
```

## Algorithm

```
FUNCTION triggerJob(input: { jobId, parameters? }): TriggerResult

1. VALIDATE input.jobId:
   1a. IF jobId is null/empty
         THEN throw ValidationError("jobId is required")

2. VALIDATE job exists:
   2a. SELECT id, name, status, schedule, avg_duration
         FROM scheduled_jobs WHERE id = input.jobId
   2b. IF NOT FOUND
         THEN throw EntityNotFoundError("ScheduledJob", input.jobId)

3. VALIDATE job is triggerable:
   3a. IF job.status = 'RUNNING'
         THEN throw ValidationError("Job is already running")
   3b. IF job.status = 'DISABLED'
         THEN throw ValidationError("Job is disabled")
   3c. Jobs that can be triggered: status ∈ {SCHEDULED, COMPLETED, FAILED}

4. ESTIMATE duration:
   4a. SELECT AVG(duration_ms) FROM job_runs
         WHERE job_id = input.jobId AND status = 'COMPLETED'
         ORDER BY started_at DESC LIMIT 10
   4b. IF avgDuration EXISTS → estimatedDuration = avgDuration
         ELSE → estimatedDuration = job.avg_duration (from job table)
         ELSE → estimatedDuration = 300000  (5 min default)

5. ENQUEUE job:
   5a. runId = UUID()
   5b. INSERT INTO job_runs (
           id, job_id, parameters_json, started_at, status
         ) VALUES (
           runId, input.jobId, JSON(input.parameters), NOW(), 'QUEUED'
         )
   5c. Add to job queue (async worker picks up)

6. UPDATE job status:
   6a. UPDATE scheduled_jobs SET status = 'RUNNING' WHERE id = input.jobId

7. PUBLISH domain event:
   7a. Publish JobTriggered(jobId, runId, triggeredAt, parameters)

8. RETURN TriggerResult {
         jobId: input.jobId,
         triggeredAt: NOW().toISOString(),
         runId,
         estimatedDuration
     }
```

## Edge Cases

| Case | Handling |
|---|---|
| Job already RUNNING | ValidationError — cannot trigger while running |
| Job DISABLED | ValidationError |
| Job not found | EntityNotFoundError |
| No historical runs for estimation | Use default 5 min (300000ms) |
| Parameters = null | Valid — no parameters passed to job |
| Parameters with invalid JSON | ValidationError at enqueue |

## Invariants

```
INV-001: runId is a new UUID (unique per run)
INV-002: triggeredAt = NOW() at trigger time
INV-003: estimatedDuration > 0 (milliseconds)
INV-004: Only one run per job can be RUNNING at a time
INV-005: Triggered job → status becomes RUNNING immediately
INV-006: Parameters are passed through as-is to the job worker
```

## Data Lineage

```
Input:  SYS-107 job trigger form
Source: scheduled_jobs, job_runs tables
Output: TriggerResult → SYS-107 confirmation
Event:  JobTriggered → job queue + audit log
```
