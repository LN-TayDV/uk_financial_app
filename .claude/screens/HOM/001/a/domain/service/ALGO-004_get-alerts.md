# ALGO-004 — getAlerts

**Service:** HomeDecisionService
**File:** domain/service/ALGO-004_get-alerts.md
**Screen:** HOM-001

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| periodId | string | HOM-001 period selector | required, format "YYYY-QN" |
| companyId | string | Current user session | required, UUID format |

## Output

```typescript
interface AlertsResponse {
    alerts: Array<{
        id: string;
        severity: 'critical' | 'warn' | 'info';
        title: string;
        detail: string;
        targetScreen: string;
        actionLabel: string;
    }>;
}
```

## Algorithm

```
FUNCTION getAlerts(input: AlertsRequest): AlertsResponse

1. INITIALIZE alerts[] as empty array
2. SET alertIdCounter = 0

3. EVALUATE BR-HOM-001 (Cash shortfall — CRITICAL):
   3a. cashPos = CF_DATA.getCashPosition(periodId, companyId)
   3b. IF cashPos.liquidityAmount < cashPos.safetyThreshold:
         shortfall = cashPos.safetyThreshold - cashPos.liquidityAmount
         breachDate = GET breachDate(periodId, companyId)
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "critical",
           title = "Thiếu hụt tiền mặt",
           detail = "Shortfall {shortfall}tại ngày {breachDate}",
           targetScreen = "CF-002",
           actionLabel = "Xử lý shortfall"
         }

4. EVALUATE BR-HOM-005 (Covenant headroom — CRITICAL):
   4a. ratios = CFO_DATA.getFinancialRatios(periodId, companyId)
   4b. IF ratios.headroom < 10:
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "critical",
           title = "Headroom covenant thấp nghiêm trọng",
           detail = "Headroom {h}% < 10%. Cảnh báo vi phạm.",
           targetScreen = "CFO-002",
           actionLabel = "Kiểm tra covenant"
         }
   4c. ELSE IF ratios.headroom < 25:
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "warn",
           title = "Headroom covenant giảm",
           detail = "Headroom {h}% < 25%. Cần theo dõi.",
           targetScreen = "CFO-002",
           actionLabel = "Xem chi tiết"
         }

5. EVALUATE BR-HOM-002 (DSO — WARNING):
   5a. IF ratios.dso > 25:
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "warn",
           title = "PT quá hạn cao",
           detail = "DSO {dso} ngày > 25 ngày. Thu hồi nợ.",
           targetScreen = "APAR-001",
           actionLabel = "Xem AR aging"
         }
   5b. ELSE IF ratios.dso > 20:
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "info",
           title = "DSO gần ngưỡng",
           detail = "DSO {dso} ngày, target <= 20 ngày",
           targetScreen = "APAR-001",
           actionLabel = "Xem chi tiết"
         }

6. EVALUATE BR-HOM-007 (Data freshness — INFO):
   6a. lastUpdate = GET lastDataUpdateDate(periodId, companyId)
   6b. age = today - lastUpdate
   6c. IF age > 3 days:
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "info",
           title = "Dữ liệu có thể cũ",
           detail = "Dữ liệu cập nhật {age} ngày trước",
           targetScreen = "CFO-001",
           actionLabel = "Cập nhật dữ liệu"
         }

7. EVALUATE BR-HOM-008 (Certification — CRITICAL):
   7a. certStatus = GET CertificationStatus(periodId, companyId)
   7b. IF certStatus != 'certified':
         alerts[] += {
           id = "alert-{++alertIdCounter}",
           severity = "critical",
           title = "Kỳ chưa được chứng thực",
           detail = "Không thể ra quyết định trên dữ liệu chưa chứng thực",
           targetScreen = "HOM-001",
           actionLabel = "Chứng thực kỳ"
         }

8. MERGE multiple violations of same type:
   8a. GROUP alerts[] BY title
   8b. FOR each group WITH count > 1:
         alert.title = "{title} ({count} vi phạm)"
   8c. Keep single alert entry per type

9. SORT alerts by severity:
   CRITICAL first, then WARN, then INFO
   WITHIN same severity, sort by id ascending

10. RETURN AlertsResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| No violations | alerts = [] empty array, screen shows "Khong co canh bao" |
| Multiple violations of same type | Merge into single alert with count suffix |
| Both BR-HOM-005 critical and warn triggered | Only critical alert shown (more severe) |
| Data freshness = 0 days (today) | No freshness alert |
| Cash shortfall + certification missing | Both critical alerts shown |
| Headroom = exactly 25% | No warning (boundary: < 25 triggers warning) |

## Invariants

```
INV-001: alerts sorted by severity: CRITICAL before WARN before INFO
INV-002: alerts[i].id is unique within the response
INV-003: All alerts have a targetScreen that exists in screen registry
INV-004: alerts.length >= 0 (can be empty)
```

## Data Lineage

```
Input:  HOM-001 → periodId, companyId
Source: CF-002 → cash position, shortfall, breach date
        CFO-001 → financial ratios (dso, headroom)
        Certification domain → cert status
Output: AlertsResponse → HOM-001 Decision Alerts panel
```
