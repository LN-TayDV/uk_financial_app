# PFL-001 — Domain Design

## Bounded Context: Portfolio Management

## Aggregates

### Portfolio (Aggregate Root)

```typescript
interface Portfolio {
  id: string;
  userId: string;
  name: string;
  description: string;
  currency: string; // VND, USD
  status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
  
  // Value Objects
  totalValue: Money;
  totalCost: Money;
  totalGainLoss: Money;
  
  // Methods
  addPosition(securityId: string, quantity: number, price: number): void;
  removePosition(securityId: string): void;
  calculatePerformance(): PerformanceMetrics;
}
```

### Position Entity

```typescript
interface Position {
  id: string;
  portfolioId: string;
  securityId: string;
  quantity: number;
  averageCost: number;
  currentPrice: number;
  marketValue: number;
  unrealizedGainLoss: number;
  unrealizedGainLossPercent: number;
}
```

## Value Objects

```typescript
interface Money {
  amount: number;
  currency: string;
}

interface PerformanceMetrics {
  totalReturn: number;
  dayReturn: number;
  weekReturn: number;
  monthReturn: number;
  yearReturn: number;
}
```

## Domain Services

```typescript
class PortfolioService {
  getPortfolios(): Portfolio[];
  getPortfolio(id: string): Portfolio;
  createPortfolio(data: CreatePortfolioDTO): Portfolio;
  updatePortfolio(id: string, data: UpdatePortfolioDTO): Portfolio;
  deletePortfolio(id: string): void;
  getPortfolioSummary(): PortfolioSummaryDTO;
}
```

## Events

```typescript
interface PortfolioCreated {
  eventType: 'PortfolioCreated';
  portfolioId: string;
  name: string;
  timestamp: Date;
}

interface PositionAdded {
  eventType: 'PositionAdded';
  portfolioId: string;
  securityId: string;
  quantity: number;
  price: number;
}
```
