# ALGO-002 — getSecurityDetail

**Service:** SecurityService
**File:** domain/service/ALGO-002_get-security-detail.md
**Screen:** SEC-001, SEC-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| securityId | string | route param / row click | required, UUID format |

## Output

```typescript
interface SecurityDetailResponse {
    security: {
        id: string;
        symbol: string;
        name: string;
        exchange: 'HOSE' | 'HNX' | 'UPCOM';
        assetClass: AssetClass;
        sector: string;
        description: string;
        issuedShares: number;
        parValue: number;
        listingDate: string;       // ISO date
    };
    price: {
        current: number;
        dayChange: number;
        dayChangePercent: number;
        open: number;
        high: number;
        low: number;
        volume: number;
        marketCap: number;
        pe: number | null;
        beta: number | null;
        dividendYield: number | null;
        updatedAt: string;        // ISO 8601
    };
    companyInfo: {
        industry: string;
        headquarters: string;
        website: string | null;
        ceo: string | null;
        employees: number | null;
    };
}
```

## Algorithm

```
FUNCTION getSecurityDetail(input: GetSecurityDetailInput): SecurityDetailResponse

1. LOAD security master data from SecurityRepository:
   1a. WHERE id = input.securityId
   1b. IF NOT FOUND
         THEN RETURN error: "Security not found"

2. LOAD current price quote from market data feed:
   2a. WHERE securityId = input.securityId
   2b. Map to: current, dayChange, dayChangePercent, open, high, low, volume
   2c. IF no live quote
         THEN load most recent end-of-day quote

3. COMPUTE derived metrics:
   3a. marketCap = currentPrice × issuedShares
   3b. pe = currentPrice / earningsPerShare (fetch from SEC registry; null if N/A)
   3c. beta = LOAD from market data (1-year beta vs benchmark index)
   3d. dividendYield = (annualDividendPerShare / currentPrice) × 100 (null if no dividend)

4. LOAD company information from SEC registry:
   4a. Map: industry, headquarters, website, ceo, employees

5. VALIDATE listing status:
   5a. IF listingDate > TODAY AND exchange = 'HOSE'
         THEN ADD warning: "Security is new listing, limited price history"

6. RETURN SecurityDetailResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Security not found | Return error response |
| Delisted security | Return security data with delisted flag; price = last known |
| No market data | price fields = 0/null; include warning "Market data unavailable" |
| New listing (no history) | Return with warning; beta = null, pe = null |
| No earnings (PE = N/A) | pe = null (not 0) |
| No dividends | dividendYield = null |
| No company info | companyInfo fields = null |

## Invariants

```
INV-001: security.id = input.securityId (always)
INV-002: marketCap = currentPrice × issuedShares (always)
INV-003: dayChangePercent = (currentPrice - previousClose) / previousClose × 100
INV-004: high >= low >= 0 (always)
INV-005: high >= open >= low (always)
INV-006: pe = null if earnings = 0 or negative (not a meaningful ratio)
```
