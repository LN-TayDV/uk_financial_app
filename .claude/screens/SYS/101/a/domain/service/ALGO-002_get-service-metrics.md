# ALGO-002 — getServiceMetrics

**Service:** SystemService
**File:** domain/service/ALGO-002_get-service-metrics.md
**Screen:** SYS-101

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| serviceName | string | Service selector | required |
| fromDate | string | Date range from | required, ISO date |
| toDate | string | Date range to | required, ISO date |

## Output

```typescript
interface ServiceMetrics {
    name: string;
    requests: {
        count: number;
        successRate: number;          // percentage
        errorRate: number;           // percentage
        avgLatency: number;          // milliseconds
        p50Latency: number;
        p95Latency: number;
        p99Latency: number;
    };
    resources: ResourceMetrics;
    incidents: Incident[];
    timeSeries: MetricsTimeSeries[];
}

interface ResourceMetrics {
    cpu: number;                    // percentage 0-100
    memory: number;                 // percentage 0-100
    disk: number;                  // percentage 0-100
}

interface Incident {
    severity: 'INFO' | 'WARNING' | 'CRITICAL';
    message: string;
    timestamp: string;
}

interface MetricsTimeSeries {
    timestamp: string;
    requestsPerMin: number;
    errorRate: number;
    avgLatency: number;
}
```

## Algorithm

```
FUNCTION getServiceMetrics(input: ServiceMetricsRequest): ServiceMetrics

1. VALIDATE serviceName exists in registry

2. QUERY metrics store:
   2a. GET request logs WHERE serviceName AND timestamp BETWEEN fromDate AND toDate
   2b. GET resource snapshots same range

3. COMPUTE request metrics:
   3a. count = COUNT(logs)
   3b. successRate = COUNT(where status < 400) / count * 100
   3c. errorRate = COUNT(where status >= 400) / count * 100
   3d. avgLatency = MEAN(logs.latency)
   3e. p50Latency = PERCENTILE(logs.latency, 50)
   3f. p95Latency = PERCENTILE(logs.latency, 95)
   3g. p99Latency = PERCENTILE(logs.latency, 99)

4. COMPUTE current resource usage:
   4a. cpu = LATEST(resource.cpu)
   4b. memory = LATEST(resource.memory)
   4c. disk = LATEST(resource.disk)

5. LOAD incidents in range:
   5a. Query incident store WHERE serviceName AND timestamp BETWEEN fromDate AND toDate
   5b. Sort by timestamp DESC

6. BUILD time series (hourly buckets):
   6a. FOR each hour in [fromDate, toDate]:
         requestsPerMin = count in hour / 60
         errorRate = errors in hour / requests in hour * 100
         avgLatency = mean latency in hour

7. RETURN ServiceMetrics
```

## Edge Cases

| Case | Handling |
|---|---|
| No metrics data in range | Return zero values, empty timeSeries |
| Service unknown | Throw error: "Unknown service" |
| Very large date range (>90 days) | Cap at 90 days, warn user |
| p99 with <100 samples | Return p99 = max value |

## Invariants

```
INV-001: successRate + errorRate = 100
INV-002: timeSeries is sorted by timestamp ASC
INV-003: p50 <= p95 <= p99
```

## Data Lineage

```
Input:  SYS-101 → serviceName, fromDate, toDate
Source: Metrics store + monitoring agents
Output: ServiceMetrics → SYS-101 service detail view
```
