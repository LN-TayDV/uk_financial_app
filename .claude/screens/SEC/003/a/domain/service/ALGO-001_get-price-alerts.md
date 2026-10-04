# ALGO-001 — getPriceAlerts

**Service:** AlertService
**File:** domain/service/ALGO-001_get-price-alerts.md
**Screen:** SEC-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | Auth session | required |
| status | 'ACTIVE' \| 'TRIGGERED' \| 'DISMISSED' \| null | Status filter | optional |

## Output

```typescript
interface PriceAlerts {
    items: PriceAlert[];
    count: number;
    countByStatus: {
        ACTIVE: number;
        TRIGGERED: number;
        DISMISSED: number;
    };
}

interface PriceAlert {
    id: string;
    securityId: string;
    symbol: string;
    alertType: 'ABOVE' | 'BELOW' | 'CHANGE_PCT';
    targetValue: number;
    currentPrice: number;
    conditionMet: boolean;
    status: 'ACTIVE' | 'TRIGGERED' | 'DISMISSED';
    createdAt: string;             // ISO timestamp
    triggeredAt: string | null;
}
```

## Algorithm

```
FUNCTION getPriceAlerts(input: PriceAlertsRequest): PriceAlerts

1. QUERY alert registry WHERE userId = input.userId

2. APPLY filter:
   2a. IF input.status != null
         THEN keep alerts WHERE status = input.status

3. COUNT all alerts by status:
   3a. ACTIVE = COUNT(where status = 'ACTIVE')
   3b. TRIGGERED = COUNT(where status = 'TRIGGERED')
   3c. DISMISSED = COUNT(where status = 'DISMISSED')

4. FOR each active alert:
   4a. Load current price from SEC service
   4b. EVALUATE condition:
         IF alertType = 'ABOVE'   → conditionMet = (currentPrice >= targetValue)
         IF alertType = 'BELOW'   → conditionMet = (currentPrice <= targetValue)
         IF alertType = 'CHANGE_PCT' → conditionMet = (ABS(dayChangePercent) >= targetValue)
   4c. IF conditionMet AND status = 'ACTIVE'
         THEN UPDATE status = 'TRIGGERED', triggeredAt = NOW()

5. SORT items:
   5a. ACTIVE alerts first
   5b. Then by createdAt DESC

6. RETURN PriceAlerts
```

## Edge Cases

| Case | Handling |
|---|---|
| No alerts for user | items = [], count = 0, counts all 0 |
| Security price not available | currentPrice = null, conditionMet = false |
| Alert expired (past expiresAt) | Exclude from results |
| Multiple alerts for same security | Return all |

## Invariants

```
INV-001: count = items.length
INV-002: countByStatus.ACTIVE + countByStatus.TRIGGERED + countByStatus.DISMISSED = total all-time
INV-003: ACTIVE alerts have conditionMet re-evaluated each call
```

## Data Lineage

```
Input:  SEC-003 → userId, status
Source: Price alert registry + SEC price feed
Output: PriceAlerts → SEC-003 alert list
```
