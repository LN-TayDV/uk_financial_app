# ANL-001 — Domain Design

## Bounded Context: Analytics

## Aggregates

### PortfolioAnalytics (Aggregate Root)

```typescript
interface PortfolioAnalytics {
  portfolioId: string;
  performance: PerformanceMetrics;
  allocation: AllocationMetrics;
  risk: RiskMetrics;
  
  // Methods
  calculatePerformance(period: Period): PerformanceMetrics;
  calculateAllocation(): AllocationMetrics;
  calculateRisk(): RiskMetrics;
}
```

### PerformanceMetrics Value Object

```typescript
interface PerformanceMetrics {
  totalReturn: number;
  ytdReturn: number;
  year1Return: number;
  year3Return: number;
  alpha: number;
  beta: number;
  sharpeRatio: number;
  maxDrawdown: number;
}
```

### AllocationMetrics Value Object

```typescript
interface AllocationMetrics {
  bySector: AllocationItem[];
  byAssetClass: AllocationItem[];
  bySecurity: AllocationItem[];
  totalValue: number;
}

interface AllocationItem {
  category: string;
  value: number;
  percentage: number;
  targetPercentage: number;
  drift: number;
}
```

### RiskMetrics Value Object

```typescript
interface RiskMetrics {
  volatility: number;
  beta: number;
  sharpeRatio: number;
  maxDrawdown: number;
  var: number; // Value at Risk
  cvar: number; // Conditional VaR
}
```

## Domain Services

```typescript
class AnalyticsService {
  getPerformance(portfolioId: string, period: Period): PerformanceMetrics;
  getAllocation(portfolioId: string): AllocationMetrics;
  getRiskMetrics(portfolioId: string): RiskMetrics;
  comparePortfolios(portfolioIds: string[]): ComparisonReport;
}
```
