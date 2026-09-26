# SEC-001 — Domain Design

## Bounded Context: Securities Management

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
  
  currentPrice: Money;
  dayChange: Money;
  dayChangePercent: number;
  volume: number;
  marketCap: Money;
  
  // Methods
  updatePrice(newPrice: Money): void;
  getPriceHistory(from: Date, to: Date): PriceHistory[];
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

## Value Objects

```typescript
interface Money {
  amount: number;
  currency: string;
}

interface PriceQuote {
  securityId: string;
  price: Money;
  timestamp: Date;
  source: string;
}
```

## Domain Services

```typescript
class SecurityService {
  search(query: string, filters: SearchFilters): Security[];
  getSecurity(id: string): Security;
  getPriceHistory(id: string, period: Period): PriceHistory[];
  addToWatchlist(userId: string, securityId: string): void;
  removeFromWatchlist(userId: string, securityId: string): void;
}
```

## Events

```typescript
interface SecurityPriceUpdated {
  eventType: 'SecurityPriceUpdated';
  securityId: string;
  oldPrice: Money;
  newPrice: Money;
  timestamp: Date;
}
```
