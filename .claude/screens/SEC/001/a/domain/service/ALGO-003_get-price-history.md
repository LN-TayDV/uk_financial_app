# ALGO-003 — getPriceHistory

**Service:** SecurityService
**File:** domain/service/ALGO-003_get-price-history.md
**Screen:** SEC-001, SEC-002
**Source:** fn-formula.md BC-6 (Price history)

---

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| securityId | string | route param | required |
| fromDate | string | date range picker | required, ISO date |
| toDate | string | date range picker | required, ISO date |
| interval | 'daily' \| 'weekly' \| 'monthly' | interval toggle | default 'daily' |

## Output

```typescript
interface PriceHistoryResponse {
    securityId: string;
    interval: 'daily' | 'weekly' | 'monthly';
    fromDate: string;
    toDate: string;
    prices: {
        date: string;             // ISO date
        open: number;
        high: number;
        low: number;
        close: number;
        volume: number;
        adjustedClose: number;   // dividend/split-adjusted
    }[];
    summary: {
        periodReturn: number;     // (endPrice / startPrice - 1) × 100
        volatility: number;       // StdDev(dailyReturns) × √252 × 100
        maxPrice: number;
        minPrice: number;
        avgVolume: number;
        avgPrice: number;
        tradingDays: number;
    };
    benchmarkComparison: {
        indexCode: string;
        periodReturn: number;
    } | null;
}
```

## Algorithm

```
FUNCTION getPriceHistory(input: GetPriceHistoryInput): PriceHistoryResponse

1. VALIDATE date range:
   1a. IF fromDate > toDate
         THEN RETURN error: "fromDate must be before or equal to toDate"
   1b. IF date range > 10 years
         THEN RETURN error: "Date range cannot exceed 10 years"

2. LOAD OHLCV data from PriceHistoryRepository:
   2a. WHERE securityId = input.securityId
     AND date >= input.fromDate
     AND date <= input.toDate
   2b. ORDER BY date ASC
   2c. IF NO DATA for date range
         THEN RETURN error: "No price data available for this security in the selected range"

3. ADJUST for corporate actions:
   3a. FOR each bar:
         adjustedClose = close adjusted for dividends and splits
   3b. adjustedClose is used for return calculations; raw close for price display

4. RESAMPLE if interval != 'daily':
   4a. IF interval = 'weekly'
         THEN GROUP by ISO week: open = first open, high = MAX(high), low = MIN(low), close = last close, volume = SUM(volume)
   4b. IF interval = 'monthly'
         THEN GROUP by month: open = first open, high = MAX(high), low = MIN(low), close = last close, volume = SUM(volume)

5. COMPUTE summary statistics:
   5a. tradingDays = COUNT(prices)
   5b. periodReturn = (lastPrice.adjustedClose / firstPrice.adjustedClose - 1) × 100
   5c. maxPrice = MAX(high across all bars)
   5d. minPrice = MIN(low across all bars)
   5e. avgPrice = MEAN(close across all bars)
   5f. avgVolume = SUM(volume) / tradingDays
   5g. COMPUTE volatility:
         - Compute daily returns = LN(close[i] / close[i-1]) for each i
         - volatility = StdDev(dailyReturns) × √252 × 100

6. LOAD benchmark index for comparison:
   6a. Fetch benchmark (e.g., VNIndex for HOSE) price history for same date range
   6b. Compute benchmark periodReturn
   6c. benchmarkComparison = { indexCode, periodReturn }
   6d. IF benchmark data unavailable THEN benchmarkComparison = null

7. RETURN PriceHistoryResponse
```

## Edge Cases

| Case | Handling |
|---|---|
| Insufficient data (< 2 data points) | Return error: "Insufficient data for analysis" |
| Missing days (holidays) | Include as null in chart; skip in volatility calculation |
| Security delisted mid-range | Only return data up to delisting date; note in response |
| Date range too wide | Reject if > 10 years |
| fromDate > toDate | Reject with validation error |
| No data for security | Return error with empty prices array |
| Corporate action mid-range | adjustedClose accounts for splits/dividends |
| Benchmark data unavailable | benchmarkComparison = null, no error |

## Invariants

```
INV-001: prices is always sorted by date ASC
INV-002: adjustedClose accounts for all corporate actions since base date
INV-003: volatility is annualized (× √252) regardless of interval
INV-004: avgPrice = SUM(close) / tradingDays (always)
INV-005: maxPrice >= minPrice (always)
INV-006: For weekly/monthly: open <= high, low <= close, high >= low (always)
```
