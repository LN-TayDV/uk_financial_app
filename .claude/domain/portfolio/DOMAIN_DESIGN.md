# PORTFOLIO Context - Domain Design

## 1. BOUNDED CONTEXT

**Context:** Portfolio Management
**Mô tả:** Quản lý danh mục đầu tư, target allocation, investment goals

---

## 2. AGGREGATES

### 2.1 Portfolio Aggregate (Aggregate Root)

```typescript
class Portfolio {
  id: string;
  userId: string;
  name: string;
  description: string;
  currency: string;
  status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
  
  // Value Objects
  totalValue: Money;
  totalCost: Money;
  totalGainLoss: Money;
  
  // Methods
  addPosition(securityId: string, quantity: Quantity, price: Money): void;
  removePosition(securityId: string): void;
  updateTargetAllocation(allocation: TargetAllocation): void;
  calculatePerformance(): PerformanceMetrics;
}
```

### 2.2 Position Entity

```typescript
class Position {
  id: string;
  portfolioId: string;
  securityId: string;
  
  quantity: Quantity;
  averageCost: Money;
  currentPrice: Money;
  marketValue: Money;
  unrealizedGainLoss: Money;
  unrealizedGainLossPercent: Percentage;
  
  // Methods
  updatePrice(newPrice: Money): void;
  addQuantity(quantity: Quantity, price: Money): void;
  reduceQuantity(quantity: Quantity): void;
}
```

### 2.3 TargetAllocation Aggregate

```typescript
class TargetAllocation {
  id: string;
  portfolioId: string;
  name: string;
  items: TargetAllocationItem[];
  
  // Methods
  setItem(securityId: string, percentage: Percentage): void;
  removeItem(securityId: string): void;
  validate(): boolean; // Total must equal 100%
  calculateDrift(currentAllocation: AllocationItem[]): DriftReport;
}

class TargetAllocationItem {
  securityId: string;
  percentage: Percentage;
  minPercentage: Percentage;
  maxPercentage: Percentage;
}
```

### 2.4 InvestmentGoal Entity

```typescript
class InvestmentGoal {
  id: string;
  portfolioId: string;
  name: string;
  targetAmount: Money;
  currentAmount: Money;
  targetDate: Date;
  monthlyContribution: Money;
  
  progress: Percentage;
  isOnTrack: boolean;
  
  // Methods
  calculateProgress(): Percentage;
  calculateRequiredMonthlyContribution(): Money;
  isOnTrackToReachGoal(): boolean;
}
```

---

## 3. VALUE OBJECTS

### 3.1 Money
```typescript
interface Money {
  amount: number;
  currency: string; // VND, USD, EUR
}
```

### 3.2 Quantity
```typescript
interface Quantity {
  value: number;
  unit: 'SHARES' | 'UNITS';
}
```

### 3.3 Percentage
```typescript
interface Percentage {
  value: number; // 0-100
}
```

### 3.4 DriftReport
```typescript
interface DriftReport {
  portfolioId: string;
  totalDrift: Percentage;
  items: DriftItem[];
  needsRebalancing: boolean;
  recommendedTrades: RecommendedTrade[];
}

interface DriftItem {
  securityId: string;
  currentPercentage: Percentage;
  targetPercentage: Percentage;
  drift: Percentage;
}
```

### 3.5 PerformanceMetrics
```typescript
interface PerformanceMetrics {
  totalReturn: Percentage;
  totalReturnAmount: Money;
  dayReturn: Percentage;
  dayReturnAmount: Money;
  weekReturn: Percentage;
  monthReturn: Percentage;
  yearReturn: Percentage;
  sinceInception: Percentage;
}
```

---

## 4. DOMAIN SERVICES

### 4.1 PortfolioService

```typescript
class PortfolioService {
  // CRUD
  createPortfolio(data: CreatePortfolioDTO): Portfolio;
  getPortfolio(id: string): Portfolio;
  updatePortfolio(id: string, data: UpdatePortfolioDTO): Portfolio;
  deletePortfolio(id: string): void;
  
  // Portfolio Operations
  getPortfolioSummary(id: string): PortfolioSummaryDTO;
  getPortfolioPerformance(id: string, period: Period): PerformanceMetrics;
  getPortfolioPositions(id: string): Position[];
  getPortfolioHoldings(id: string): HoldingsDTO;
}
```

### 4.2 RebalancingService

```typescript
class RebalancingService {
  calculateDrift(portfolioId: string): DriftReport;
  generateRebalanceTrades(portfolioId: string): RecommendedTrade[];
  executeRebalance(portfolioId: string, trades: Trade[]): RebalanceResult;
}
```

### 4.3 TargetAllocationService

```typescript
class TargetAllocationService {
  createTargetAllocation(portfolioId: string, data: CreateAllocationDTO): TargetAllocation;
  updateTargetAllocation(id: string, items: AllocationItemDTO[]): TargetAllocation;
  getTargetAllocation(portfolioId: string): TargetAllocation;
  validateAllocation(items: AllocationItem[]): ValidationResult;
}
```

---

## 5. DOMAIN EVENTS

```typescript
// PortfolioCreated
interface PortfolioCreated {
  eventType: 'PortfolioCreated';
  portfolioId: string;
  name: string;
  userId: string;
  timestamp: Date;
}

// PositionAdded
interface PositionAdded {
  eventType: 'PositionAdded';
  portfolioId: string;
  securityId: string;
  quantity: Quantity;
  price: Money;
  timestamp: Date;
}

// PositionRemoved
interface PositionRemoved {
  eventType: 'PositionRemoved';
  portfolioId: string;
  securityId: string;
  timestamp: Date;
}

// TargetAllocationUpdated
interface TargetAllocationUpdated {
  eventType: 'TargetAllocationUpdated';
  portfolioId: string;
  allocationId: string;
  timestamp: Date;
}

// RebalanceExecuted
interface RebalanceExecuted {
  eventType: 'RebalanceExecuted';
  portfolioId: string;
  trades: Trade[];
  timestamp: Date;
}
```

---

## 6. ENTITIES LIÊN QUAN

| Entity | Table | Mô Tả |
|--------|-------|--------|
| portfolio | portfolio | Core portfolio |
| target_allocation | target_allocation | Target allocation |
| target_allocation_entry | target_allocation | Allocation items |
| portfolio_cost_settings | portfolio_cost_settings | Cost basis method |
| portfolio_benchmark | portfolio_benchmark | Benchmark tracking |
| investment_goal | investment_goal | Investment goals |
| position | position | Current positions |

---

## 7. SCREENS

| Screen | Tabs | Mô Tả |
|--------|-------|--------|
| PFL001a | **MÀN CHA** | Portfolio List |
| PFL001b | Summary Tab | Portfolio summary |
| PFL001c | Allocation Tab | Target allocation |
| PFL002a | **MÀN CHA** (Modal) | Create Portfolio |
| PFL002b | Form Tab | Portfolio form |

---

## 8. I18N KEYS

```
PFL001      = "Danh mục đầu tư"
PFL001_1    = "Danh sách"
PFL001_1_1  = "Tên"
PFL001_1_2  = "Giá trị"
PFL001_1_3  = "Lãi/Lỗ"
PFL001_1_4  = "Hành động"

PFL002      = "Tạo danh mục"
PFL002_1    = "Tên danh mục"
PFL002_2    = "Mô tả"
PFL002_3    = "Tiền tệ"
PFL002_4    = "Tạo"
PFL002_5    = "Hủy"

ENUM.CURRENCY.VND     = "Việt Nam Đồng"
ENUM.CURRENCY.USD     = "US Dollar"
ENUM.PORTFOLIO_STATUS.ACTIVE    = "Hoạt động"
ENUM.PORTFOLIO_STATUS.INACTIVE  = "Không hoạt động"
```
