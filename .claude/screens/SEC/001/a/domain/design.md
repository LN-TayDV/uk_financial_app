# SEC-001 — Domain Design

> **Bounded Context**: Market Data (Supporting — Core Reference Data)
> **Sub-domain**: Security Master Data & Price Discovery
> **Parent screen**: PFL-001 (Portfolio Overview) or sidebar menu
> **Screen mapping**: PFL-001 / Menu → SEC-001 (security list) → SEC-002 (security detail)

---

## 1. Bounded Context & Sub-domain

| Field               | Value                                                                           |
|---------------------|---------------------------------------------------------------------------------|
| **Bounded Context** | Market Data (Supporting — Core Reference Data)                                   |
| **Sub-domain**      | Security Master Data & Price Discovery                                          |
| **Subdomain Type**  | Supporting                                                                     |
| **Business Logic Pattern** | Domain Model (Reference Data + Market Price)                           |
| **Architecture**    | Layered (FE Vue-TS + BE Django DDD)                                            |
| **Screen mapping**  | Menu → SEC-001 (security list) → SEC-002 (security detail)                    |
| **Key consumers**   | ORD domain (securityId FK), PFL domain (currentPrice for NAV), ANL domain      |

---

## 2. Domain Events

| Event                     | Description                                                    |
|---------------------------|----------------------------------------------------------------|
| `SecurityPriceUpdated`     | Price quote updated → dayChange, dayChangePercent recalculated  |
| `SecurityAddedToWatchlist`| User added security to personal watchlist                       |
| `SecurityRemovedFromWatchlist` | User removed security from watchlist                      |
| `SecuritySearchCompleted` | Search query resolved → result list returned                   |

---

## 3. Core Domain Concepts

| Concept                  | Description                                                  | Damodaran BC |
|-------------------------|--------------------------------------------------------------|-------------|
| **Security**            | Listed stock/bond/ETF/fund/derivative                         | BC-6       |
| **PriceHistory**        | OHLCV time series for a security                              | BC-6       |
| **Market Data**         | Current price, volume, change from SEC market feed            | BC-6       |
| **Exchange**            | Trading venue: HOSE / HNX / UPCOM                             | BC-6       |
| **Sector**             | Industry sector classification                                | BC-6       |
| **AssetClass**         | Asset type: STOCK/BOND/ETF/FUND/DERIVATIVE                   | BC-6       |
| **Watchlist**           | User's favorite securities                                   | —          |

---

## 4. Value Objects

### SecuritySymbolVO
```typescript
type SecuritySymbolVO = string;  // e.g. "VNM", "VCB"
```

### PriceQuoteVO
```typescript
interface PriceQuoteVO {
  securityId: string;
  price: number;            // current price
  dayChange: number;        // absolute change (BC-6)
  dayChangePercent: number; // % change (BC-6)
  volume: number;           // shares traded today
  marketCap: number;        // market capitalization
  source: string;           // exchange feed source
  timestamp: string;         // last update time
}
```

### ExchangeVO
```typescript
interface ExchangeVO {
  id: string;
  code: 'HOSE' | 'HNX' | 'UPCOM';
  name: string;
}
```

### SectorVO
```typescript
interface SectorVO {
  id: string;
  name: string;
}
```

### AssetClassVO
```typescript
type AssetClass = 'STOCK' | 'BOND' | 'ETF' | 'FUND' | 'DERIVATIVE';
```

### OHLCVBarVO
```typescript
interface OHLCVBarVO {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adjustedClose: number;
}
```

---

## 5. Entity & Aggregate Root

### Security (Aggregate Root)

> The Security aggregate is the master data record. Price data is a separate entity linked by securityId. Security is a reference entity consumed by ORD, PFL, ANL, and TAX domains.

```typescript
class Security {
  // Identity
  id: string;

  // Reference data (master)
  symbol: string;           // Ticker symbol: "VNM", "VCB"
  name: string;             // Full name: "Vinamilk", "Vietcombank"
  exchange: 'HOSE' | 'HNX' | 'UPCOM';
  sector: string;
  assetClass: AssetClass;

  // Market data (updated from price feed)
  currentPrice: number;
  dayChange: number;         // BC-6: absolute day change
  dayChangePercent: number;  // BC-6: % day change
  volume: number;
  marketCap: number;
  updatedAt: string;

  // Methods
  updatePrice(newPrice: number): void;  // Triggers SecurityPriceUpdated event
  getPriceHistory(from: string, to: string): PriceHistory[];
}
```

### PriceHistory Entity

```typescript
class PriceHistory {
  id: string;
  securityId: string;       // FK → Security aggregate
  date: string;            // Trading date
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adjustedClose: number;   // For dividend/split-adjusted returns
}
```

### Watchlist Entity

```typescript
class Watchlist {
  id: string;
  userId: string;
  securityId: string;
  addedAt: string;
}
```

---

## 6. Business Rules & Invariants

| ID           | Rule                                                                         | Severity    |
|--------------|------------------------------------------------------------------------------|-------------|
| BR-SEC-001   | Security symbol must be unique within an exchange                              | CRITICAL    |
| BR-SEC-002   | dayChangePercent = (currentPrice - previousClose) / previousClose × 100       | CRITICAL    |
| BR-SEC-003   | currentPrice > 0 for listed securities                                       | WARNING     |
| BR-SEC-004   | PriceHistory adjustedClose accounts for dividends and splits                  | WARNING     |
| BR-SEC-005   | Watchlist: user can add same security only once                              | WARNING     |
| BR-SEC-006   | Market data is read-only on SEC-001 (no direct editing)                     | CRITICAL    |
| BR-SEC-007   | Price updates trigger SecurityPriceUpdated event → consumers notified         | WARNING     |
| BR-SEC-008   | Security search is case-insensitive                                          | WARNING     |
| BR-SEC-009   | Filter by exchange/sector/assetClass can be combined (AND logic)             | WARNING     |

---

## 7. Domain State

**Screen State Machine:**

| State      | Description                                      |
|------------|--------------------------------------------------|
| `INITIAL`  | Page loaded, no data fetched yet                 |
| `LOADING`  | API call in-flight (search or list load)         |
| `LOADED`   | Results displayed                                |
| `ERROR`    | API error occurred                              |
| `SEARCHING` | Search query in-flight                          |

---

## 8. Domain Service

```typescript
class SecurityService {
  /**
   * Search securities with optional filters
   * Returns SecurityAggregate[] matching query
   */
  search(query: string, filters: SecurityFilters): Security[];

  /**
   * Get single security by ID
   */
  getSecurity(securityId: string): Security;

  /**
   * Get price history for a security over a date range
   */
  getPriceHistory(securityId: string, from: string, to: string): PriceHistory[];

  /**
   * UC-SEC-001: Add security to user's watchlist
   */
  addToWatchlist(userId: string, securityId: string): Watchlist;

  /**
   * UC-SEC-002: Remove security from user's watchlist
   */
  removeFromWatchlist(userId: string, securityId: string): void;

  /**
   * Get exchanges for filter dropdown
   */
  getExchanges(): Exchange[];

  /**
   * Get sectors for filter dropdown
   */
  getSectors(): Sector[];
}

interface SecurityFilters {
  query?: string;
  exchange?: 'HOSE' | 'HNX' | 'UPCOM';
  sector?: string;
  assetClass?: AssetClass;
}
```

---

## 9. Data Lineage

```
External Market Feed (exchange API)
  └─ Price updates → SecurityAggregate.currentPrice
      └─ dayChange, dayChangePercent calculated

SEC-001: SecurityAggregate
  ├─ securityId → ORD-001: OrderAggregate (securityId FK)
  ├─ securityId → PFL-001: PortfolioAggregate (holdings currentPrice)
  ├─ securityId → ANL-001: PortfolioAnalytics (price history for returns)
  └─ securityId → TAX-001: TaxLotAggregate (market value calculation)

PriceHistory entity
  └─ Used for: Beta calculation, Alpha, Max Drawdown, Volatility (ANL-001)
```

---

## §6.1 Screen Item Traceability

> **Screen**: SEC-001 — Tìm kiếm chứng khoán
> **Screen Type**: S1 Reference | **Density**: D1 | **Anchor**: searchResultsTable
> **Screen Role**: main | **Pattern**: PATTERN-007 (List Table + Filter Bar)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Tìm kiếm chứng khoán | — | — | Static | — | — |
| 2 | searchBox | INPUT | SearchQuery — tìm kiếm mã/tên CK | Query param: q | UC-ORD-004 | LOADED | Enter → search | — |
| 3 | searchBtn | COMMAND | SearchCommand — thực hiện tìm kiếm | — | UC-SEC-001 | LOADED | Click → execute search | — |
| 4 | exchangeFilter | FILTER | Security.exchange — lọc theo sàn | Query param: exchange | UC-SEC-001 | LOADED | Change → filter | — |
| 5 | sectorFilter | FILTER | Security.sector — lọc theo ngành | Query param: sector | UC-SEC-001 | LOADED | Change → filter | — |
| 6 | assetClassFilter | FILTER | Security.assetClass — lọc theo loại | Query param: assetClass | UC-SEC-001 | LOADED | Change → filter | — |
| 7 | resultsTable | TABLE | Security master list | SecurityDTO[] | UC-SEC-001 | LOADING/LOADED | — | — |
| 8 | colSymbol | TABLE-COL | SecuritySymbolVO — mã CK | SecurityDTO.symbol | UC-SEC-001 | LOADED | — | BC-6 |
| 9 | colName | TABLE-COL | Security.name — tên | SecurityDTO.name | UC-SEC-001 | LOADED | — | BC-6 |
| 10 | colExchange | TABLE-COL | ExchangeVO — sàn | SecurityDTO.exchange | UC-SEC-001 | LOADED | — | BC-6 |
| 11 | colPrice | TABLE-COL | PriceQuoteVO — giá hiện tại | SecurityDTO.currentPrice | UC-SEC-001 | LOADED | — | BC-6 |
| 12 | colDayChange | TABLE-COL | PriceQuoteVO — thay đổi % | SecurityDTO.dayChangePercent | UC-SEC-001 | LOADED | Color-coded +/- | BC-6 |
| 13 | colVolume | TABLE-COL | PriceQuoteVO — khối lượng GD | SecurityDTO.volume | UC-SEC-001 | LOADED | — | BC-6 |
| 14 | watchlistBtn | COMMAND | AddToWatchlist command — thêm vào watchlist | — | UC-SEC-001 | LOADED | Click → add to watchlist | — |
| 15 | watchlistBtnFilled | COMMAND | RemoveFromWatchlist command — bỏ khỏi watchlist | — | UC-SEC-002 | LOADED | Click → remove | — |
| 16 | securityRow | TABLE-ROW | Security aggregate — dòng CK | SecurityDTO | UC-SEC-001 | LOADED | Click → SEC-002 detail | BC-6 |
| 17 | loadingSkeleton | FEEDBACK | Skeleton rows | — | UC-SEC-001 | LOADING | — | — |
| 18 | emptyState | FEEDBACK | EmptyDataVO — không tìm thấy | — | UC-SEC-001 | LOADED | — | — |
| 19 | errorState | FEEDBACK | ErrorMessageVO — lỗi API | — | UC-SEC-001 | ERROR | — + retry | — |
| 20 | retryBtn | COMMAND | RetryCommand — thử lại | — | UC-SEC-001 | ERROR | Click → retry | — |

**Total: 20 screen items. Target: >= 15. Status: PASS.**

---

## 10. Service Algorithm Index

| ALGO-ID | Service Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-SEC-001 | search | query, filters | Security[] | domain/service/ALGO-SEC-001_search-securities.md |
| ALGO-SEC-002 | getSecurity | securityId | Security | domain/service/ALGO-SEC-002_get-security.md |
| ALGO-SEC-003 | getPriceHistory | securityId, from, to | PriceHistory[] | domain/service/ALGO-SEC-003_get-price-history.md |
| ALGO-SEC-004 | addToWatchlist | userId, securityId | Watchlist | domain/service/ALGO-SEC-004_add-to-watchlist.md |
| ALGO-SEC-005 | removeFromWatchlist | userId, securityId | void | domain/service/ALGO-SEC-005_remove-from-watchlist.md |
