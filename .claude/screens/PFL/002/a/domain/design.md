# PFL-002 — Domain Design

## Bounded Context: Portfolio Management

## Ubiquitous Language

| Term                 | Definition                        |
|----------------------|-----------------------------------|
| Portfolio            | Tập hợp các positions đầu tư      |
| Position             | Số lượng chứng khoán đang nắm giữ |
| Transaction          | Giao dịch mua/bán chứng khoán     |
| Cost Basis           | Giá mua trung bình                |
| Unrealized Gain/Loss | Lãi/lỗ chưa thực hiện             |
| Realized Gain/Loss   | Lãi/lỗ đã thực hiện               |

---

## Aggregates

### Portfolio (Aggregate Root)

```typescript
interface Portfolio {
  id: string;
  userId: string;
  name: string;
  description: string;
  currency: Currency;
  status: PortfolioStatus;
  
  // Value
  totalValue: Money;
  totalCost: Money;
  totalGainLoss: Money;
  totalGainLossPercent: number;
  
  // Performance
  performance: PerformanceMetrics;
  
  // Positions
  positions: Position[];
  
  // Methods
  addPosition(position: PositionInput): Position;
  removePosition(positionId: string): void;
  updatePosition(positionId: string, data: PositionUpdate): Position;
  
  // Calculations
  calculateTotalValue(): Money;
  calculateTotalGainLoss(): Money;
  calculateUnrealizedGainLoss(): Money;
}
```

### Position Entity

```typescript
interface Position {
  id: string;
  portfolioId: string;
  securityId: string;
  quantity: number;
  averageCost: number;      // Giá mua TB
  currentPrice: number;     // Giá hiện tại
  marketValue: number;     // Giá trị thị trường
  costBasis: number;      // Tổng giá mua
  unrealizedGainLoss: number;
  unrealizedGainLossPercent: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### Transaction Entity

```typescript
interface Transaction {
  id: string;
  portfolioId: string;
  securityId: string;
  orderId: string;
  type: TransactionType;
  quantity: number;
  price: number;
  amount: number;
  fee: number;
  status: TransactionStatus;
  executedAt: Date;
  createdAt: Date;
}
```

---

## Value Objects

```typescript
type Currency = 'VND' | 'USD';

type PortfolioStatus = 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';

type TransactionType = 'BUY' | 'SELL' | 'DIVIDEND' | 'FEE' | 'DEPOSIT' | 'WITHDRAW';

type TransactionStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';

interface Money {
  amount: number;
  currency: Currency;
}

interface PerformanceMetrics {
  totalReturn: number;
  totalReturnPercent: number;
  ytdReturn: number;
  ytdReturnPercent: number;
  year1Return: number;
  year1ReturnPercent: number;
  year3Return: number;
  year3ReturnPercent: number;
  alpha: number;
  beta: number;
  sharpeRatio: number;
  maxDrawdown: number;
}

interface PositionInput {
  securityId: string;
  quantity: number;
  price: number;
  executedAt?: Date;
}

interface PositionUpdate {
  quantity?: number;
  averageCost?: number;
}
```

---

## Domain Services

```typescript
class PortfolioService {
  // Portfolio CRUD
  getPortfolio(id: string): Portfolio;
  getPortfolios(userId: string): Portfolio[];
  createPortfolio(data: CreatePortfolioDTO): Portfolio;
  updatePortfolio(id: string, data: UpdatePortfolioDTO): Portfolio;
  deletePortfolio(id: string): void;
  
  // Portfolio Summary
  getPortfolioSummary(portfolioId: string): PortfolioSummaryDTO;
  getAllPortfoliosSummary(userId: string): PortfolioSummaryDTO;
  
  // Positions
  getPositions(portfolioId: string): Position[];
  addPosition(portfolioId: string, data: PositionInput): Position;
  updatePosition(portfolioId: string, positionId: string, data: PositionUpdate): Position;
  removePosition(portfolioId: string, positionId: string): void;
  
  // Transactions
  getTransactions(portfolioId: string, filters?: TransactionFilters): Transaction[];
  
  // Performance
  getPerformance(portfolioId: string): PerformanceMetrics;
}

interface CreatePortfolioDTO {
  name: string;
  description?: string;
  currency: Currency;
}

interface UpdatePortfolioDTO {
  name?: string;
  description?: string;
  currency?: Currency;
  status?: PortfolioStatus;
}

interface PortfolioSummaryDTO {
  totalValue: Money;
  totalCost: Money;
  totalGainLoss: Money;
  totalGainLossPercent: number;
  portfolioCount: number;
  pendingOrderCount: number;
}

interface TransactionFilters {
  type?: TransactionType;
  securityId?: string;
  fromDate?: Date;
  toDate?: Date;
  status?: TransactionStatus;
}
```

---

## Domain Events

```typescript
interface PortfolioCreated {
  eventType: 'PortfolioCreated';
  portfolioId: string;
  name: string;
  currency: Currency;
  timestamp: Date;
}

interface PositionAdded {
  eventType: 'PositionAdded';
  portfolioId: string;
  positionId: string;
  securityId: string;
  quantity: number;
  price: number;
  timestamp: Date;
}

interface PositionUpdated {
  eventType: 'PositionUpdated';
  portfolioId: string;
  positionId: string;
  oldQuantity: number;
  newQuantity: number;
  timestamp: Date;
}

interface PositionRemoved {
  eventType: 'PositionRemoved';
  portfolioId: string;
  positionId: string;
  securityId: string;
  timestamp: Date;
}

interface TransactionExecuted {
  eventType: 'TransactionExecuted';
  portfolioId: string;
  transactionId: string;
  type: TransactionType;
  securityId: string;
  quantity: number;
  price: number;
  timestamp: Date;
}
```

---

## Business Rules

1. **Portfolio Validation**
    - Name: required, max 255 chars
    - Currency: VND or USD
    - Status: default ACTIVE

2. **Position Validation**
    - Quantity: > 0
    - Price: > 0
    - Security: must exist

3. **Position Calculations**
    - `marketValue = quantity * currentPrice`
    - `costBasis = quantity * averageCost`
    - `unrealizedGainLoss = marketValue - costBasis`
    - `unrealizedGainLossPercent = (unrealizedGainLoss / costBasis) * 100`

4. **Portfolio Calculations**
    - `totalValue = Σ(positions.marketValue)`
    - `totalCost = Σ(positions.costBasis)`
    - `totalGainLoss = totalValue - totalCost`
    - `totalGainLossPercent = (totalGainLoss / totalCost) * 100`

---

## API Contract

### Portfolio Endpoints

```typescript
// GET /api/portfolios
// Response: Portfolio[]

// GET /api/portfolios/:id
// Response: Portfolio

// POST /api/portfolios
// Request: CreatePortfolioDTO
// Response: Portfolio

// PUT /api/portfolios/:id
// Request: UpdatePortfolioDTO
// Response: Portfolio

// DELETE /api/portfolios/:id
// Response: void

// GET /api/portfolios/summary
// Response: PortfolioSummaryDTO
```

### Position Endpoints

```typescript
// GET /api/portfolios/:portfolioId/positions
// Response: Position[]

// POST /api/portfolios/:portfolioId/positions
// Request: PositionInput
// Response: Position

// PUT /api/portfolios/:portfolioId/positions/:positionId
// Request: PositionUpdate
// Response: Position

// DELETE /api/portfolios/:portfolioId/positions/:positionId
// Response: void
```

### Transaction Endpoints

```typescript
// GET /api/portfolios/:portfolioId/transactions
// Query: TransactionFilters
// Response: Transaction[]
```

### Performance Endpoints

```typescript
// GET /api/portfolios/:portfolioId/performance
// Response: PerformanceMetrics
```
