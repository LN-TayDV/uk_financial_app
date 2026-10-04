# ALGO-001 — getSecuritiesOverview

**Service:** SecurityService
**File:** domain/service/ALGO-001_get-securities-overview.md
**Screen:** SEC-002

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| exchange | 'HOSE' \| 'HNX' \| 'UPCOM' \| null | Exchange filter | optional |
| sector | string \| null | Sector filter | optional |
| page | number | Pagination | default 1 |
| pageSize | number | Pagination | default 50 |

## Output

```typescript
interface SecuritiesOverview {
    items: SecurityItem[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    topMovers: {
        gainers: SecurityItem[];
        losers: SecurityItem[];
    };
}

interface SecurityItem {
    id: string;
    symbol: string;
    name: string;
    currentPrice: number;
    dayChange: number;
    dayChangePercent: number;
    volume: number;
    marketCap: number;
    pe: number | null;
    dividendYield: number;
    sector: string;
    exchange: string;
}
```

## Algorithm

```
FUNCTION getSecuritiesOverview(input: SecuritiesOverviewRequest): SecuritiesOverview

1. BUILD query:
   1a. SELECT * FROM securities
   1b. IF input.exchange != null
         THEN AND exchange = input.exchange
   1c. IF input.sector != null
         THEN AND sector = input.sector

2. COUNT total → total

3. PAGINATE:
   3a. OFFSET = (page - 1) * pageSize
   3b. LIMIT = pageSize
   3c. Sort by marketCap DESC

4. totalPages = CEIL(total / pageSize)

5. LOAD top movers (unfiltered, top 5 each):
   5a. gainers: sort by dayChangePercent DESC, limit 5
   5b. losers: sort by dayChangePercent ASC, limit 5
   5c. Filter by exchange if input.exchange is set

6. RETURN SecuritiesOverview
```

## Edge Cases

| Case | Handling |
|---|---|
| No securities found | items = [], total = 0, topMovers empty |
| Exchange not recognized | Throw error |
| P/E not available | pe = null |
| No volume data | volume = 0 |

## Invariants

```
INV-001: items.length <= pageSize
INV-002: totalPages = CEIL(total / pageSize)
INV-003: topMovers.gainers.length <= 5
INV-004: topMovers.losers.length <= 5
```

## Data Lineage

```
Input:  SEC-002 → exchange, sector, page, pageSize
Source: Securities master table
Output: SecuritiesOverview → SEC-002 securities list + top movers
```
