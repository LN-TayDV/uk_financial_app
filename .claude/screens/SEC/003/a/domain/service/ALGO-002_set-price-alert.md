# ALGO-002 — setPriceAlert

**Service:** AlertService
**File:** domain/service/ALGO-002_set-price-alert.md
**Screen:** SEC-003

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| userId | string | Auth session | required |
| securityId | string | Security selector | required |
| alertType | 'ABOVE' \| 'BELOW' \| 'CHANGE_PCT' | Alert type selector | required |
| targetValue | number | Target input | required, > 0 |
| expiresAt | string \| null | Expiration picker | optional, ISO timestamp, must be future |

## Output

```typescript
interface PriceAlert {
    id: string;
    securityId: string;
    symbol: string;
    alertType: 'ABOVE' | 'BELOW' | 'CHANGE_PCT';
    targetValue: number;
    currentPrice: number;
    status: 'ACTIVE' | 'TRIGGERED' | 'DISMISSED' | 'EXPIRED';
    createdAt: string;             // ISO timestamp
    expiresAt: string | null;
}
```

## Algorithm

```
FUNCTION setPriceAlert(input: SetPriceAlertRequest): PriceAlert

1. VALIDATE securityId:
   1a. Load security from SEC service
   1b. IF not found → Throw error: "Security not found"

2. VALIDATE targetValue:
   2a. IF alertType = 'ABOVE'
         THEN targetValue > currentPrice required
   2b. IF alertType = 'BELOW'
         THEN targetValue < currentPrice required
   2c. IF alertType = 'CHANGE_PCT'
         THEN 0 < targetValue <= 100 (percentage)

3. VALIDATE expiresAt:
   3a. IF expiresAt != null AND expiresAt <= NOW()
         THEN Throw error: "Expiration must be in the future"

4. CHECK alert limit:
   4a. Count active alerts for userId
   4b. IF count >= 50 → Throw error: "Maximum alerts limit reached"

5. CREATE alert:
   5a. id = UUID()
   5b. status = 'ACTIVE'
   5c. createdAt = NOW()
   5d. INSERT INTO alert registry

6. EVALUATE condition immediately:
   6a. currentPrice = SEC.getPrice(securityId)
   6b. IF condition already met (e.g., price already above target)
         THEN status = 'TRIGGERED', triggeredAt = NOW()

7. RETURN PriceAlert
```

## Edge Cases

| Case | Handling |
|---|---|
| Duplicate alert (same security + type + target) | Allow (user may want multiple) |
| Security delisted | Throw error |
| Alert limit exceeded | Throw error |
| Immediate trigger on creation | Set status = 'TRIGGERED' immediately |

## Invariants

```
INV-001: status is one of ACTIVE, TRIGGERED, DISMISSED, EXPIRED
INV-002: expiresAt = null OR expiresAt > NOW()
INV-003: alertType = 'ABOVE' implies targetValue > currentPrice
INV-004: alertType = 'BELOW' implies targetValue < currentPrice
```

## Data Lineage

```
Input:  SEC-003 → userId, securityId, alertType, targetValue, expiresAt
Source: SEC security lookup
Output: PriceAlert → SEC-003 alert confirmation
```
