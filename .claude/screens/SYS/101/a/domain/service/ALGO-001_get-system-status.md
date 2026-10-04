# ALGO-001 — getSystemStatus

**Service:** SystemService
**File:** domain/service/ALGO-001_get-system-status.md
**Screen:** SYS-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| (none) | - | - | - |

## Output

```typescript
interface SystemStatus {
    services: ServiceStatus[];
    overall: {
        status: 'HEALTHY' | 'DEGRADED' | 'DOWN';
        score: number;               // 0-100
        healthyCount: number;
        degradedCount: number;
        downCount: number;
    };
    alerts: SystemAlert[];
}

interface ServiceStatus {
    name: string;
    status: 'UP' | 'DOWN' | 'DEGRADED';
    uptime: number;                 // percentage
    lastChecked: string;           // ISO timestamp
    errorCount: number;
    avgLatency: number;            // milliseconds
}

interface SystemAlert {
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
    service: string;
    message: string;
    timestamp: string;
}
```

## Algorithm

```
FUNCTION getSystemStatus(): SystemStatus

1. DEFINE monitored services:
   [Database, Cache, MessageQueue, ReportService, PriceFeed, DataImportService]

2. FOR each service:
   2a. PERFORM health check (ping/connect)
   2b. IF check succeeds:
         status = 'UP'
         errorCount = 0 (last 1h)
         avgLatency = measured latency
   2c. IF check times out (>5s):
         status = 'DOWN'
         errorCount += 1
   2d. IF check succeeds but high latency (>2s):
         status = 'DEGRADED'
   2e. uptime = computeUptime(service, last 30 days)
   2f. lastChecked = NOW()

3. AGGREGATE overall:
   3a. healthyCount = COUNT(services WHERE status = 'UP')
   3b. degradedCount = COUNT(services WHERE status = 'DEGRADED')
   3c. downCount = COUNT(services WHERE status = 'DOWN')
   3d. score = (healthyCount * 100 + degradedCount * 50) / totalServices
   3e. IF downCount > 0              → overall.status = 'DOWN'
   3f. ELSE IF degradedCount > 0       → overall.status = 'DEGRADED'
   3g. ELSE                           → overall.status = 'HEALTHY'

4. LOAD alerts (last 24h):
   4a. Query alert store WHERE timestamp >= NOW() - 24h
   4b. Filter to WARNING and CRITICAL
   4c. Sort by timestamp DESC

5. RETURN SystemStatus
```

## Edge Cases

| Case | Handling |
|---|---|
| Health check times out | status = 'DOWN', errorCount += 1 |
| No alerts in 24h | alerts = [] |
| All services UP | score = 100, status = 'HEALTHY' |
| Unknown service | Skip |

## Invariants

```
INV-001: score = (healthyCount * 100 + degradedCount * 50) / totalServices
INV-002: healthyCount + degradedCount + downCount = totalServices
INV-003: overall.status derived from service statuses
```

## Data Lineage

```
Input:  SYS-101 → (none)
Source: Health check endpoints + monitoring store
Output: SystemStatus → SYS-101 status dashboard
```
