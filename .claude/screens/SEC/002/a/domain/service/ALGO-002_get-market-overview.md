# ALGO-002 — getMarketOverview

**Service:** SecurityService
**File:** domain/service/ALGO-002_get-market-overview.md
**Screen:** SEC-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| exchange | string | Exchange selector | required, one of 'HOSE', 'HNX', 'UPCOM' |

## Output

```typescript
interface MarketOverview {
    exchange: string;
    indexValue: number;
    indexChange: number;
    indexChangePercent: number;
    topSectors: SectorPerformance[];
    marketCapTotal: number;
    turnoverValue: number;
    advancers: number;
    decliners: number;
    breadth: number;               // advancers - decliners
    lastUpdated: string;            // ISO timestamp
}

interface SectorPerformance {
    sector: string;
    changePercent: number;
    marketCap: number;
}
```

## Algorithm

```
FUNCTION getMarketOverview(input: MarketOverviewRequest): MarketOverview

1. LOAD index data for exchange:
   1a. Get current index value
   1b. Get previous close index value
   1c. indexChange = current - previousClose
   1d. indexChangePercent = (indexChange / previousClose) * 100

2. LOAD sector performance:
   2a. Group all securities by sector
   2b. For each sector:
         changePercent = weighted average of sector security changes
         marketCap = sum of sector security marketCaps
   2c. Sort by changePercent DESC
   2d. Keep top 5 sectors

3. COMPUTE marketCapTotal = SUM(all securities marketCap for exchange)

4. COMPUTE turnoverValue = SUM(all securities currentPrice * volume)

5. COMPUTE breadth:
   5a. advancers = COUNT(securities WHERE dayChangePercent > 0)
   5b. decliners = COUNT(securities WHERE dayChangePercent < 0)
   5c. breadth = advancers - decliners

6. lastUpdated = NOW()

7. RETURN MarketOverview
```

## Edge Cases

| Case | Handling |
|---|---|
| Exchange has no securities | indexValue = 0, all counts = 0 |
| Index data not available | Throw error: "Index data unavailable" |
| All securities unchanged | advancers = 0, decliners = 0, breadth = 0 |
| Market cap overflow | Use BigDecimal |

## Invariants

```
INV-001: breadth = advancers - decliners
INV-002: advancers + decliners <= total securities on exchange
INV-003: indexChange = indexValue - previousClose
INV-004: topSectors is sorted by changePercent DESC
```

## Data Lineage

```
Input:  SEC-002 → exchange
Source: Index data, securities master
Output: MarketOverview → SEC-002 market summary bar
```
