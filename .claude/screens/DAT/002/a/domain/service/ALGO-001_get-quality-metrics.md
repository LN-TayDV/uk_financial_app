# ALGO-001 — getQualityMetrics

**Service:** DataQualityService
**File:** domain/service/ALGO-001_get-quality-metrics.md
**Screen:** DAT-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | Company selector | required |
| periodId | string | Period selector | required |
| scope | 'FULL' \| 'PARTIAL' | Scope toggle | default 'FULL' |

## Output

```typescript
interface QualityMetrics {
    overallScore: number;           // 0-100
    byDimension: {
        completeness: number;      // 0-100
        consistency: number;       // 0-100
        timeliness: number;        // 0-100
        accuracy: number;          // 0-100
    };
    issues: QualityIssue[];
    trends: QualityTrend[];
}

interface QualityIssue {
    id: string;
    severity: 'CRITICAL' | 'WARNING' | 'INFO';
    field: string;
    table: string;
    description: string;
    rowCount: number;
    detectedAt: string;            // ISO timestamp
}

interface QualityTrend {
    dimension: string;
    scoreHistory: { date: string; score: number }[];
}
```

## Algorithm

```
FUNCTION getQualityMetrics(input: QualityMetricsRequest): QualityMetrics

1. LOAD quality rules for companyId + periodId

2. FOR each dimension:
   2a. COMPLETENESS: count NULL/missing fields / total fields
        score = (1 - nullRate) * 100
   2b. CONSISTENCY: check cross-field relationships and referential integrity
        score = PASS / total checks * 100
   2c. TIMELINESS: check data currency vs expected asOf
        score = freshness score based on age of data
   2d. ACCURACY: run validation rules (format, range, business constraints)
        score = valid / total records * 100

3. overallScore = WEIGHTED_AVG(completeness: 0.25, consistency: 0.30, timeliness: 0.20, accuracy: 0.25)

4. QUERY issue registry:
   4a. Filter: companyId, periodId
   4b. Sort: severity DESC, rowCount DESC

5. LOAD trend history (last 6 periods):
   5a. For each dimension, collect score per period

6. RETURN QualityMetrics
```

## Edge Cases

| Case | Handling |
|---|---|
| No data for period | overallScore = 0, all dimensions = 0, issues = [] |
| Scope = PARTIAL | Only validate top 5 tables by row count |
| New company (no history) | trends = [] for current period |
| All dimensions perfect | issues = [] |

## Invariants

```
INV-001: overallScore = 0.25*completeness + 0.30*consistency + 0.20*timeliness + 0.25*accuracy
INV-002: 0 <= byDimension.* <= 100
INV-003: 0 <= overallScore <= 100
INV-004: issues is sorted by severity DESC, then rowCount DESC
```

## Data Lineage

```
Input:  DAT-002 → companyId, periodId, scope
Source: Data quality rules table
Output: QualityMetrics → DAT-002 score cards + trend chart
```
