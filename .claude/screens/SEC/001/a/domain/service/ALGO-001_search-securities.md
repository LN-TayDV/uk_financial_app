# ALGO-001 — searchSecurities

**Service:** SecurityService
**File:** domain/service/ALGO-001_search-securities.md
**Screen:** SEC-001
**Source:** fn-formula.md BC-6

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| query | string | searchBox input | optional, min 1 char if provided |
| exchange | 'HOSE' \| 'HNX' \| 'UPCOM' \| null | exchangeFilter select | optional |
| assetClass | 'STOCK' \| 'BOND' \| 'ETF' \| 'FUND' \| 'DERIVATIVE' \| null | assetClassFilter select | optional |
| sector | string \| null | sectorFilter select | optional |
| page | number | pagination | default 1, min 1 |
| pageSize | number | pagination | default 20, min 1, max 100 |

## Output

```typescript
interface SecuritySearchResponse {
    securities: {
        id: string;
        symbol: string;
        name: string;
        exchange: 'HOSE' | 'HNX' | 'UPCOM';
        assetClass: AssetClass;
        sector: string;
        currentPrice: number;
        dayChange: number;
        dayChangePercent: number;
        volume: number;
        marketCap: number;
    }[];
    total: number;
    suggestions: {
        symbol: string;
        name: string;
    }[];
}
```

## Algorithm

```
FUNCTION searchSecurities(input: SearchSecuritiesInput): SecuritySearchResponse

1. NORMALIZE query:
   1a. query = TRIM(input.query)
   1b. query = UPPERCASE(query)
   1c. IF query = ''
         THEN searchMode = 'LIST_ALL'
         ELSE searchMode = 'SEARCH'

2. LOAD securities from SecurityRepository:
   2a. IF searchMode = 'SEARCH'
         THEN MATCH by:
               - symbol STARTS WITH query (exact prefix, highest relevance)
               - OR symbol CONTAINS query (partial, medium relevance)
               - OR name ILIKE '%query%' (fuzzy match, lower relevance)
         THEN ORDER BY relevance (symbol exact > symbol partial > name match)
   2b. IF searchMode = 'LIST_ALL'
         THEN RETURN all securities, ORDER BY symbol ASC

3. APPLY filters (AND logic):
   3a. IF input.exchange IS NOT NULL
         THEN keep securities WHERE exchange = input.exchange
   3b. IF input.assetClass IS NOT NULL
         THEN keep securities WHERE assetClass = input.assetClass
   3c. IF input.sector IS NOT NULL
         THEN keep securities WHERE sector = input.sector

4. LOAD current price for each security:
   4a. Fetch PriceQuoteVO from market data feed
   4b. Map to: currentPrice, dayChange, dayChangePercent, volume, marketCap

5. PAGINATE:
   5a. total = COUNT(filtered securities)
   5b. page = MIN(input.page, CEIL(total / pageSize))
   5c. securities = filtered.slice((page-1)*pageSize, page*pageSize)

6. GENERATE suggestions (only when results = 0):
   6a. Load top 5 most-traded securities by volume (fallback suggestions)
   6b. suggestions = top 5 securities with: symbol, name

7. RETURN SecuritySearchResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Empty query | Return all securities (LIST_ALL mode), paginated |
| No matches | securities = [], suggestions = top 5 by volume |
| Exchange not found | Return empty list, suggestions = [] |
| No market data for security | currentPrice = 0, dayChange = 0, dayChangePercent = 0 |
| Very long query (>50 chars) | Truncate to 50 chars before search |
| All filters applied, no match | Return empty, suggestions = top 5 by volume |
| page beyond range | Return last available page |
| Unicode/special chars in query | Normalize, remove special chars, proceed |

## Invariants

```
INV-001: search is case-insensitive (always)
INV-002: symbol prefix match ranks higher than name match
INV-003: pagination.total reflects filtered count, not full dataset
INV-004: suggestions is empty when results > 0
INV-005: all filters use AND logic (every filter must match)
INV-006: marketCap = currentPrice × issuedShares (always)
```
