# SEC-002 — Domain Design

## Bounded Context: Securities Management

## Ubiquitous Language

| Term             | Definition                              |
|------------------|-----------------------------------------|
| Security         | Chứng khoán (cổ phiếu, trái phiếu, ETF) |
| Quote            | Báo giá real-time                       |
| Price History    | Lịch sử giá                             |
| Statistics       | Các chỉ số tài chính                    |
| Corporate Action | Sự kiện doanh nghiệp (cổ tức, split)    |
| Watchlist        | Danh sách theo dõi                      |

---

## Aggregates

### Security (Aggregate Root)

```typescript
interface Security {
  id: string;
  symbol: string;
  name: string;
  exchangeId: string;
  sectorId: string;
  assetClassId: string;
  
  // Price
  currentPrice: Money;
  dayChange: Money;
  dayChangePercent: number;
  open: Money;
  high: Money;
  low: Money;
  previousClose: Money;
  
  // Volume
  volume: number;
  avgVolume: number;
  
  // Market Data
  marketCap: Money;
  enterpriseValue: Money;
  
  // Valuation
  pe: number;
  pb: number;
  ps: number;
  eps: number;
  evEbitda: number;
  
  // Statistics
  beta: number;
  week52High: Money;
  week52Low: Money;
  
  // Dividends
  dividendYield: number;
  annualDividend: Money;
  payoutRatio: number;
  exDividendDate: Date;
  
  // Trading
  bid: Money;
  ask: Money;
  bidSize: number;
  askSize: number;
  
  // Methods
  updatePrice(quote: Quote): void;
  getPriceHistory(period: Period): PriceHistory[];
  getStatistics(): SecurityStatistics;
}
```

### PriceHistory Entity

```typescript
interface PriceHistory {
  id: string;
  securityId: string;
  date: Date;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adjustedClose: number;
}
```

### CorporateAction Entity

```typescript
interface CorporateAction {
  id: string;
  securityId: string;
  type: CorporateActionType;
  effectiveDate: Date;
  recordDate: Date;
  paymentDate: Date;
  amount: Money;
  description: string;
}

type CorporateActionType = 'DIVIDEND' | 'STOCK_SPLIT' | 'RIGHTS_ISSUE' | 'MERGER' | 'SPINOFF';
```

---

## Value Objects

```typescript
interface Money {
  amount: number;
  currency: Currency;
}

interface Quote {
  symbol: string;
  price: number;
  bid: number;
  ask: number;
  volume: number;
  timestamp: Date;
}

interface SecurityStatistics {
  // Valuation
  pe: number;
  pb: number;
  ps: number;
  eps: number;
  evEbitda: number;
  marketCap: Money;
  enterpriseValue: Money;
  
  // Profitability
  profitMargin: number;
  operatingMargin: number;
  roe: number;
  roa: number;
  roic: number;
  
  // Financial Health
  debtEquity: number;
  currentRatio: number;
  quickRatio: number;
  totalDebt: Money;
  totalCash: Money;
  totalAssets: Money;
  
  // Trading
  beta: number;
  week52High: Money;
  week52Low: Money;
  avgVolume: number;
}

interface Watchlist {
  id: string;
  userId: string;
  name: string;
  securities: string[];
  createdAt: Date;
  updatedAt: Date;
}

type Currency = 'VND' | 'USD';
type AssetClass = 'STOCK' | 'ETF' | 'BOND' | 'FUND';
```

---

## Domain Services

```typescript
class SecurityService {
  // Search & Get
  search(query: string, filters: SecurityFilters): Security[];
  getSecurity(symbol: string): Security;
  getSecurities(symbols: string[]): Security[];
  
  // Price History
  getPriceHistory(symbol: string, period: Period): PriceHistory[];
  getIntradayData(symbol: string, date: Date): PriceHistory[];
  
  // Statistics
  getStatistics(symbol: string): SecurityStatistics;
  getValuationMetrics(symbol: string): ValuationMetrics;
  getProfitabilityMetrics(symbol: string): ProfitabilityMetrics;
  getFinancialHealth(symbol: string): FinancialHealth;
  
  // Corporate Actions
  getCorporateActions(symbol: string): CorporateAction[];
  
  // Watchlist
  getWatchlists(userId: string): Watchlist[];
  addToWatchlist(userId: string, watchlistId: string, symbol: string): void;
  removeFromWatchlist(userId: string, watchlistId: string, symbol: string): void;
}

interface SecurityFilters {
  query?: string;
  exchange?: string;
  sector?: string;
  assetClass?: AssetClass;
  minPrice?: number;
  maxPrice?: number;
  minMarketCap?: number;
}

interface ValuationMetrics {
  pe: number;
  pb: number;
  ps: number;
  eps: number;
  evEbitda: number;
  marketCap: Money;
  enterpriseValue: Money;
}

interface ProfitabilityMetrics {
  profitMargin: number;
  operatingMargin: number;
  roe: number;
  roa: number;
  roic: number;
}

interface FinancialHealth {
  debtEquity: number;
  currentRatio: number;
  quickRatio: number;
  totalDebt: Money;
  totalCash: Money;
  totalAssets: Money;
}

type Period = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL';
```

---

## Domain Events

```typescript
interface SecurityPriceUpdated {
  eventType: 'SecurityPriceUpdated';
  symbol: string;
  oldPrice: Money;
  newPrice: Money;
  timestamp: Date;
}

interface WatchlistSecurityAdded {
  eventType: 'WatchlistSecurityAdded';
  watchlistId: string;
  symbol: string;
  timestamp: Date;
}

interface WatchlistSecurityRemoved {
  eventType: 'WatchlistSecurityRemoved';
  watchlistId: string;
  symbol: string;
  timestamp: Date;
}
```

---

## Business Rules

1. **Price Validation**
    - Price must be > 0
    - Bid < Ask
    - High >= Low

2. **Volume Validation**
    - Volume >= 0
    - Avg Volume calculated from last 30 days

3. **Statistics Validation**
    - P/E: only for profitable companies (EPS > 0)
    - Market Cap = shares outstanding * price

4. **Watchlist Validation**
    - Max 50 securities per watchlist
    - Duplicate symbols not allowed

---

## API Contract

### Security Endpoints

```typescript
// GET /api/securities?q=&exchange=&sector=
// Response: Security[]

// GET /api/securities/:symbol
// Response: Security

// GET /api/securities/:symbol/price-history?period=1M&interval=D
// Response: PriceHistory[]

// GET /api/securities/:symbol/statistics
// Response: SecurityStatistics

// GET /api/securities/:symbol/valuation
// Response: ValuationMetrics

// GET /api/securities/:symbol/profitability
// Response: ProfitabilityMetrics

// GET /api/securities/:symbol/financial-health
// Response: FinancialHealth

// GET /api/securities/:symbol/corporate-actions
// Response: CorporateAction[]
```

### Watchlist Endpoints

```typescript
// GET /api/watchlists
// Response: Watchlist[]

// POST /api/watchlists
// Request: { name: string }
// Response: Watchlist

// PUT /api/watchlists/:id
// Response: Watchlist

// DELETE /api/watchlists/:id
// Response: void

// POST /api/watchlists/:id/securities
// Request: { symbol: string }
// Response: void

// DELETE /api/watchlists/:id/securities/:symbol
// Response: void
```
