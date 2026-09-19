# DOMAIN_DESIGN.md — Domain Model Design (DDD)

**Project:** Portfolio Management Application
**Version:** 1.0
**Date:** 2026-09-02

---

## Table of Contents

1. [Overview](#1-overview)
2. [Bounded Contexts](#2-bounded-contexts)
3. [Aggregates](#3-aggregates)
4. [Value Objects](#4-value-objects)
5. [Domain Services](#5-domain-services)
6. [Domain Events](#6-domain-events)
7. [Repositories](#7-repositories)
8. [Domain Commands & Queries](#8-domain-commands--queries)

---

## 1. Overview

### 1.1 Domain Design Principles

Domain-Driven Design (DDD) giúp tổ chức codebase theo nghiệp vụ thực tế thay vì theo cấu trúc database. Trong phần này, chúng ta thiết kế:

- **Bounded Contexts**: Ranh giới nghiệp vụ rõ ràng
- **Aggregates**: Nhóm các entity liên quan với transaction boundary
- **Value Objects**: Đối tượng bất biến mô tả đặc điểm
- **Domain Services**: Logic nghiệp vụ phức tạp
- **Domain Events**: Sự kiện phản ánh thay đổi trạng thái
- **Repositories**: Pattern truy xuất dữ liệu

### 1.2 Domain vs Entity

| Aspect | Entity | Domain Model |
|--------|--------|-------------|
| **Tính chất** | Data storage | Business logic |
| **Identity** | Có ID (UUID) | Có thể không có ID |
| **Mutability** | Có thể thay đổi | Value Objects bất biến |
| **Focus** | Persistence | Business behavior |
| **Location** | Database | Application Core |

---

## 2. Bounded Contexts

### 2.1 Context Map Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          BOUNDED CONTEXTS                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐    │
│  │   IDENTITY &     │     │    PORTFOLIO     │     │    TRADING       │    │
│  │    ACCESS        │────▶│    MANAGEMENT    │────▶│    EXECUTION     │    │
│  │                  │     │                  │     │                  │    │
│  │ • Authentication│     │ • Portfolios     │     │ • Order Placement│    │
│  │ • Authorization │     │ • Positions      │     │ • Executions     │    │
│  │ • User Profile  │     │ • Allocations    │     │ • Market Data    │    │
│  │ • Sessions      │     │ • Rebalancing    │     │ • Price Updates  │    │
│  └──────────────────┘     └──────────────────┘     └──────────────────┘    │
│           │                       │                       │                   │
│           │                       │                       │                   │
│           ▼                       ▼                       ▼                   │
│  ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐    │
│  │    ACCOUNTING    │     │      AI &        │     │    REPORTING     │    │
│  │                  │◀────│    INSIGHTS     │────▶│                  │    │
│  │ • Cash Accounts  │     │                  │     │ • Dashboards     │    │
│  │ • Transactions   │     │ • Insights      │     │ • Reports        │    │
│  │ • Cash Flows     │     │ • Anomalies     │     │ • Analytics      │    │
│  │ • Dividends      │     │ • Recommendations│     │ • Charts         │    │
│  └──────────────────┘     └──────────────────┘     └──────────────────┘    │
│           │                       │                       │                   │
│           │                       │                       │                   │
│           ▼                       ▼                       ▼                   │
│  ┌──────────────────┐     ┌──────────────────┐     ┌──────────────────┐    │
│  │    TAX &         │     │   AUTOMATION     │     │   DOCUMENT &     │    │
│  │    COMPLIANCE    │     │                  │     │   WORKFLOW       │    │
│  │                  │     │ • Auto-invest    │     │                  │    │
│  │ • Tax Lots       │     │ • DRIP          │     │ • Documents      │    │
│  │ • Capital Gains  │     │ • Alerts        │     │ • Approvals      │    │
│  │ • KYC/AML        │     │ • Scheduled Jobs│     │ • Notifications  │    │
│  │ • Consent        │     │                 │     │                  │    │
│  └──────────────────┘     └──────────────────┘     └──────────────────┘    │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 2.2 Context Descriptions

#### 2.2.1 Identity & Access Context

**Miêu tả**: Quản lý người dùng, xác thực, và phân quyền

**Ubiquitous Language**:
- User, Account, Session, Device
- Authentication, Authorization, Permission, Role
- Login, Logout, MFA, Password

**Public API**:
```typescript
interface IdentityContext {
  // Commands
  registerUser(cmd: RegisterUserCommand): Promise<UserId>;
  authenticate(cmd: AuthenticateCommand): Promise<AuthToken>;
  authorizePermission(cmd: AuthorizeCommand): Promise<boolean>;
  
  // Queries
  getUser(query: GetUserQuery): Promise<User>;
  getUserPermissions(query: GetPermissionsQuery): Promise<Permission[]>;
}
```

#### 2.2.2 Portfolio Management Context

**Miêu tả**: Quản lý danh mục đầu tư, vị thế, và phân bổ tài sản

**Ubiquitous Language**:
- Portfolio, Position, Holding, Allocation
- Target Allocation, Drift, Rebalancing
- Cost Basis, Unrealized Gain/Loss

**Public API**:
```typescript
interface PortfolioContext {
  // Commands
  createPortfolio(cmd: CreatePortfolioCommand): Promise<PortfolioId>;
  addPosition(cmd: AddPositionCommand): Promise<PositionId>;
  updateTargetAllocation(cmd: UpdateAllocationCommand): Promise<void>;
  
  // Queries
  getPortfolio(query: GetPortfolioQuery): Promise<Portfolio>;
  getPositions(query: GetPositionsQuery): Promise<Position[]>;
  calculateDrift(query: CalculateDriftQuery): Promise<DriftReport>;
}
```

#### 2.2.3 Trading Execution Context

**Miêu tả**: Xử lý giao dịch, đặt lệnh, và cập nhật giá

**Ubiquitous Language**:
- Order, Trade, Execution, Fill
- Market Order, Limit Order, Stop Order
- Price, Quote, Bid, Ask

**Public API**:
```typescript
interface TradingContext {
  // Commands
  placeOrder(cmd: PlaceOrderCommand): Promise<OrderId>;
  cancelOrder(cmd: CancelOrderCommand): Promise<void>;
  executeTrade(cmd: ExecuteTradeCommand): Promise<ExecutionId>;
  
  // Queries
  getOrder(query: GetOrderQuery): Promise<Order>;
  getMarketPrice(query: GetPriceQuery): Promise<Price>;
}
```

#### 2.2.4 Accounting Context

**Miêu tả**: Quản lý tài khoản tiền, giao dịch tiền, và cổ tức

**Ubiquitous Language**:
- Cash Account, Bank Account, Broker Account
- Transaction, Cash Flow, Deposit, Withdrawal
- Dividend, Interest, Fee

**Public API**:
```typescript
interface AccountingContext {
  // Commands
  recordDeposit(cmd: RecordDepositCommand): Promise<TransactionId>;
  recordWithdrawal(cmd: RecordWithdrawalCommand): Promise<TransactionId>;
  recordDividend(cmd: RecordDividendCommand): Promise<DividendId>;
  
  // Queries
  getAccountBalance(query: GetBalanceQuery): Promise<Money>;
  getTransactions(query: GetTransactionsQuery): Promise<Transaction[]>;
}
```

#### 2.2.5 AI & Insights Context

**Miêu tả**: Phân tích AI, insights, và khuyến nghị

**Ubiquitous Language**:
- Insight, Recommendation, Anomaly, Opportunity
- Confidence, Relevance, Risk Score
- Pattern Detection, Trend Analysis

**Public API**:
```typescript
interface InsightsContext {
  // Commands
  generateInsights(cmd: GenerateInsightsCommand): Promise<Insight[]>;
  createRecommendation(cmd: CreateRecommendationCommand): Promise<RecommendationId>;
  
  // Queries
  getInsights(query: GetInsightsQuery): Promise<Insight[]>;
  getRecommendations(query: GetRecommendationsQuery): Promise<Recommendation[]>;
}
```

#### 2.2.6 Tax & Compliance Context

**Miêu tả**: Tối ưu thuế, tuân thủ quy định, KYC

**Ubiquitous Language**:
- Tax Lot, Capital Gain/Loss, Harvest
- Wash Sale, Cost Basis Method
- KYC, AML, Consent

**Public API**:
```typescript
interface ComplianceContext {
  // Commands
  harvestLoss(cmd: HarvestLossCommand): Promise<HarvestId>;
  trackWashSale(cmd: TrackWashSaleCommand): Promise<void>;
  updateConsent(cmd: UpdateConsentCommand): Promise<void>;
  
  // Queries
  getCapitalGains(query: GetGainsQuery): Promise<CapitalGainsSummary>;
  getTaxLots(query: GetTaxLotsQuery): Promise<TaxLot[]>;
}
```

---

## 3. Aggregates

### 3.1 Aggregate Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              AGGREGATES                                      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  AGGREGATE ROOT         │  CHILD ENTITIES           │  BOUNDED CONTEXT      │
│  ──────────────────────┼───────────────────────────┼─────────────────────  │
│  Portfolio              │  Position, Allocation     │  Portfolio Management │
│  Position               │  PositionLot             │  Portfolio Management │
│  Security               │  SecurityPrice, Attr     │  Trading              │
│  Order                  │  TradeExecution           │  Trading              │
│  Account                │  CashFlow                 │  Accounting           │
│  User                   │  Session, Device         │  Identity & Access    │
│  Alert                  │  -                        │  AI & Insights        │
│  RebalancePlan          │  RebalanceExecution       │  Automation          │
│  AutoInvestPlan         │  AutoInvestExecution      │  Automation          │
│  TaxLot                 │  WashSaleTracking         │  Tax & Compliance     │
│  Document               │  DocumentShare           │  Document & Workflow │
│  ApprovalRequest        │  -                        │  Document & Workflow │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Portfolio Aggregate

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// AGGREGATE: Portfolio
// Bounded Context: Portfolio Management
// ═══════════════════════════════════════════════════════════════════════════

class Portfolio implements AggregateRoot {
  // ─── Identity ───────────────────────────────────────────────────────────
  readonly id: PortfolioId;
  readonly userId: UserId;
  
  // ─── State ──────────────────────────────────────────────────────────────
  private _name: PortfolioName;
  private _description: PortfolioDescription | null;
  private _currency: CurrencyCode;
  private _status: PortfolioStatus;
  private _positions: Map<SecurityId, Position> = new Map();
  private _targetAllocation: TargetAllocation | null;
  private _createdAt: DateTime;
  private _updatedAt: DateTime;
  
  // ─── Constructor ─────────────────────────────────────────────────────────
  constructor(props: PortfolioProps) {
    this.id = new PortfolioId(props.id);
    this.userId = new UserId(props.userId);
    this._name = new PortfolioName(props.name);
    this._description = props.description ? new PortfolioDescription(props.description) : null;
    this._currency = new CurrencyCode(props.currency);
    this._status = PortfolioStatus.Active;
    this._createdAt = DateTime.now();
    this._updatedAt = DateTime.now();
  }
  
  // ─── Business Methods ─────────────────────────────────────────────────────
  
  /**
   * Thêm một vị thế mới vào portfolio
   */
  addPosition(
    securityId: SecurityId,
    quantity: Quantity,
    price: Money,
    transactionId: TransactionId
  ): Position {
    // Business Rule: Không cho phép duplicate position cho cùng security
    if (this._positions.has(securityId)) {
      throw new BusinessRuleViolation(
        'Position already exists for this security. Use updatePosition instead.'
      );
    }
    
    // Business Rule: Số lượng phải > 0
    if (!quantity.isPositive()) {
      throw new BusinessRuleViolation('Quantity must be positive.');
    }
    
    const position = Position.create({
      portfolioId: this.id,
      securityId,
      quantity,
      averageCost: price,
      transactionId,
    });
    
    this._positions.set(securityId, position);
    this._updatedAt = DateTime.now();
    
    // Emit Domain Event
    this.addDomainEvent(new PositionAddedEvent({
      portfolioId: this.id,
      positionId: position.id,
      securityId,
      quantity,
      price,
    }));
    
    return position;
  }
  
  /**
   * Cập nhật vị thế hiện có
   */
  updatePosition(
    securityId: SecurityId,
    adjustment: PositionAdjustment
  ): void {
    const position = this._positions.get(securityId);
    if (!position) {
      throw new EntityNotFoundException(`Position not found for security: ${securityId}`);
    }
    
    position.adjust(adjustment);
    this._updatedAt = DateTime.now();
    
    this.addDomainEvent(new PositionUpdatedEvent({
      portfolioId: this.id,
      positionId: position.id,
      adjustment,
    }));
  }
  
  /**
   * Đóng vị thế (bán toàn bộ)
   */
  closePosition(
    securityId: SecurityId,
    price: Money,
    transactionId: TransactionId
  ): void {
    const position = this._positions.get(securityId);
    if (!position) {
      throw new EntityNotFoundException(`Position not found for security: ${securityId}`);
    }
    
    const closedLot = position.close(price, transactionId);
    this._positions.delete(securityId);
    this._updatedAt = DateTime.now();
    
    this.addDomainEvent(new PositionClosedEvent({
      portfolioId: this.id,
      positionId: position.id,
      securityId,
      closingPrice: price,
      realizedGainLoss: closedLot.realizedGainLoss,
    }));
  }
  
  /**
   * Đặt target allocation cho portfolio
   */
  setTargetAllocation(allocation: TargetAllocation): void {
    // Business Rule: Tổng phân bổ phải = 100%
    if (!allocation.isValid()) {
      throw new BusinessRuleViolation(
        'Target allocation must sum to 100%.'
      );
    }
    
    this._targetAllocation = allocation;
    this._updatedAt = DateTime.now();
    
    this.addDomainEvent(new TargetAllocationSetEvent({
      portfolioId: this.id,
      allocation: allocation.toDTO(),
    }));
  }
  
  /**
   * Tính drift hiện tại so với target allocation
   */
  calculateDrift(): DriftReport {
    if (!this._targetAllocation) {
      throw new BusinessRuleViolation('No target allocation set for this portfolio.');
    }
    
    const totalValue = this.calculateTotalValue();
    const currentAllocations = this.getCurrentAllocations();
    
    return DriftReport.calculate(
      this._targetAllocation,
      currentAllocations,
      totalValue
    );
  }
  
  /**
   * Tính tổng giá trị portfolio theo giá hiện tại
   */
  calculateTotalValue(): Money {
    let total = Money.zero(this._currency);
    
    for (const position of this._positions.values()) {
      total = total.add(position.getCurrentValue());
    }
    
    return total;
  }
  
  // ─── Query Methods ────────────────────────────────────────────────────────
  
  getPositions(): Position[] {
    return Array.from(this._positions.values());
  }
  
  getPosition(securityId: SecurityId): Position | undefined {
    return this._positions.get(securityId);
  }
  
  getCurrentAllocations(): AllocationMap {
    const totalValue = this.calculateTotalValue();
    const allocations = new Map<SecurityId, Percentage>();
    
    for (const [securityId, position] of this._positions) {
      const value = position.getCurrentValue();
      const percentage = value.divide(totalValue).toPercentage();
      allocations.set(securityId, percentage);
    }
    
    return allocations;
  }
  
  // ─── Domain Events ────────────────────────────────────────────────────────
  private _domainEvents: DomainEvent[] = [];
  
  addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }
  
  pullDomainEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }
}

// ─── Value Objects ─────────────────────────────────────────────────────────

class PortfolioName extends ValueObject<string> {
  constructor(value: string) {
    if (value.length < 1 || value.length > 100) {
      throw new ValueObjectViolation('Portfolio name must be 1-100 characters.');
    }
    super(value.trim());
  }
}

class PortfolioStatus extends Enumeration {
  static Active = new PortfolioStatus('ACTIVE');
  static Closed = new PortfolioStatus('CLOSED');
  static Archived = new PortfolioStatus('ARCHIVED');
  static Pending = new PortfolioStatus('PENDING');
}

class DriftReport extends ValueObject {
  constructor(
    public readonly targetAllocation: TargetAllocation,
    public readonly actualAllocation: AllocationMap,
    public readonly totalValue: Money,
    public readonly drifts: Map<SecurityId, DriftInfo>,
    public readonly maxDrift: Percentage,
    public readonly isRebalancingNeeded: boolean
  ) {
    super();
  }
  
  static calculate(
    target: TargetAllocation,
    actual: AllocationMap,
    totalValue: Money
  ): DriftReport {
    const drifts = new Map<SecurityId, DriftInfo>();
    let maxDrift = Percentage.zero();
    
    for (const item of target.items) {
      const actualPercentage = actual.get(item.securityId) || Percentage.zero();
      const drift = actualPercentage.subtract(item.percentage);
      
      drifts.set(item.securityId, new DriftInfo({
        securityId: item.securityId,
        target: item.percentage,
        actual: actualPercentage,
        drift,
        valueImpact: Money.fromPercentage(totalValue, drift),
      }));
      
      if (drift.abs().greaterThan(maxDrift)) {
        maxDrift = drift.abs();
      }
    }
    
    // Rebalancing needed if max drift > 5%
    const threshold = Percentage.fromDecimal(0.05);
    const isNeeded = maxDrift.greaterThan(threshold);
    
    return new DriftReport(target, actual, totalValue, drifts, maxDrift, isNeeded);
  }
}

// ─── Domain Events ─────────────────────────────────────────────────────────

class PositionAddedEvent extends DomainEvent {
  constructor(
    public readonly portfolioId: PortfolioId,
    public readonly positionId: PositionId,
    public readonly securityId: SecurityId,
    public readonly quantity: Quantity,
    public readonly price: Money
  ) {
    super('PositionAdded', DateTime.now());
  }
}

class PositionUpdatedEvent extends DomainEvent {
  constructor(
    public readonly portfolioId: PortfolioId,
    public readonly positionId: PositionId,
    public readonly adjustment: PositionAdjustment
  ) {
    super('PositionUpdated', DateTime.now());
  }
}

class PositionClosedEvent extends DomainEvent {
  constructor(
    public readonly portfolioId: PortfolioId,
    public readonly positionId: PositionId,
    public readonly securityId: SecurityId,
    public readonly closingPrice: Money,
    public readonly realizedGainLoss: Money
  ) {
    super('PositionClosed', DateTime.now());
  }
}

class TargetAllocationSetEvent extends DomainEvent {
  constructor(
    public readonly portfolioId: PortfolioId,
    public readonly allocation: TargetAllocationDTO
  ) {
    super('TargetAllocationSet', DateTime.now());
  }
}
```

### 3.3 Position Aggregate

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// AGGREGATE: Position
// Bounded Context: Portfolio Management
// ═══════════════════════════════════════════════════════════════════════════

class Position implements AggregateRoot {
  // ─── Identity ───────────────────────────────────────────────────────────
  readonly id: PositionId;
  readonly portfolioId: PortfolioId;
  readonly securityId: SecurityId;
  
  // ─── State ──────────────────────────────────────────────────────────────
  private _quantity: Quantity;
  private _averageCost: Money;
  private _lots: PositionLot[] = [];
  private _status: PositionStatus;
  private _createdAt: DateTime;
  private _updatedAt: DateTime;
  
  // ─── Constructor ─────────────────────────────────────────────────────────
  private constructor(props: PositionProps) {
    this.id = new PositionId(props.id);
    this.portfolioId = new PortfolioId(props.portfolioId);
    this.securityId = new SecurityId(props.securityId);
    this._quantity = new Quantity(props.quantity);
    this._averageCost = props.averageCost;
    this._status = PositionStatus.Open;
    this._createdAt = DateTime.now();
    this._updatedAt = DateTime.now();
    
    // Create initial lot
    const lot = PositionLot.create({
      positionId: this.id,
      quantity: this._quantity,
      costBasis: props.averageCost,
      acquisitionDate: DateTime.now(),
      transactionId: props.transactionId,
    });
    this._lots.push(lot);
  }
  
  // ─── Factory Method ───────────────────────────────────────────────────────
  static create(props: CreatePositionProps): Position {
    return new Position(props);
  }
  
  // ─── Business Methods ─────────────────────────────────────────────────────
  
  /**
   * Thêm vào vị thế (mua thêm)
   */
  addShares(
    quantity: Quantity,
    price: Money,
    transactionId: TransactionId
  ): void {
    // Tính weighted average cost
    const existingValue = this._averageCost.multiply(this._quantity);
    const newValue = price.multiply(quantity);
    const totalValue = existingValue.add(newValue);
    const totalQuantity = this._quantity.add(quantity);
    
    this._averageCost = totalValue.divide(totalQuantity);
    this._quantity = totalQuantity;
    this._updatedAt = DateTime.now();
    
    // Create new lot
    const lot = PositionLot.create({
      positionId: this.id,
      quantity,
      costBasis: price,
      acquisitionDate: DateTime.now(),
      transactionId,
    });
    this._lots.push(lot);
  }
  
  /**
   * Giảm vị thế (bán)
   */
  removeShares(
    quantity: Quantity,
    price: Money,
    transactionId: TransactionId,
    costBasisMethod: CostBasisMethod = CostBasisMethod.FIFO
  ): { 
    lotsSold: PositionLot[]; 
    realizedGainLoss: Money;
    remainingQuantity: Quantity;
  } {
    // Business Rule: Không thể bán nhiều hơn sở hữu
    if (quantity.greaterThan(this._quantity)) {
      throw new BusinessRuleViolation(
        `Cannot sell ${quantity.value} shares. Only ${this._quantity.value} available.`
      );
    }
    
    // Business Rule: Chỉ bán từ lots đã settle
    const availableLots = this._lots.filter(lot => lot.isSettled());
    
    // Chọn lots theo phương pháp cost basis
    const { lotsToSell, remainingQty } = this.selectLotsForSale(
      availableLots,
      quantity,
      costBasisMethod
    );
    
    // Tính realized gain/loss
    let totalCostBasis = Money.zero(this._averageCost.currency);
    for (const lot of lotsToSell) {
      totalCostBasis = totalCostBasis.add(lot.calculateCostBasis());
      lot.sell(quantity, price, transactionId);
    }
    
    const proceeds = price.multiply(quantity);
    const realizedGainLoss = proceeds.subtract(totalCostBasis);
    
    // Cập nhật quantity
    this._quantity = this._quantity.subtract(quantity);
    this._updatedAt = DateTime.now();
    
    // Xóa lots đã hết
    this._lots = this._lots.filter(lot => lot.hasRemaining());
    
    return {
      lotsSold: lotsToSell,
      realizedGainLoss,
      remainingQuantity: this._quantity,
    };
  }
  
  /**
   * Chọn lots để bán dựa trên phương pháp cost basis
   */
  private selectLotsForSale(
    availableLots: PositionLot[],
    quantity: Quantity,
    method: CostBasisMethod
  ): { lotsToSell: PositionLot[]; remainingQty: Quantity } {
    
    const lotsToSell: PositionLot[] = [];
    let remainingQty = quantity;
    let sortedLots: PositionLot[];
    
    switch (method) {
      case CostBasisMethod.FIFO:
        // First In, First Out - bán lot cũ nhất trước
        sortedLots = [...availableLots].sort(
          (a, b) => a.acquisitionDate.valueOf() - b.acquisitionDate.valueOf()
        );
        break;
        
      case CostBasisMethod.LIFO:
        // Last In, First Out - bán lot mới nhất trước
        sortedLots = [...availableLots].sort(
          (a, b) => b.acquisitionDate.valueOf() - a.acquisitionDate.valueOf()
        );
        break;
        
      case CostBasisMethod.HIFO:
        // Highest In, First Out - bán giá cao nhất trước
        sortedLots = [...availableLots].sort(
          (a, b) => b.costBasis.value - a.costBasis.value
        );
        break;
        
      case CostBasisMethod.MINTAX:
        // Minimum Tax - ưu tiên bán lot có loss trước
        sortedLots = [...availableLots].sort((a, b) => {
          const gainA = a.unrealizedGainLoss.value;
          const gainB = b.unrealizedGainLoss.value;
          return gainA - gainB; // Loss (negative) first
        });
        break;
        
      default:
        sortedLots = [...availableLots].sort(
          (a, b) => a.acquisitionDate.valueOf() - b.acquisitionDate.valueOf()
        );
    }
    
    for (const lot of sortedLots) {
      if (remainingQty.isZero()) break;
      
      const qtyToTake = remainingQty.min(lot.quantity);
      lotsToSell.push(lot);
      remainingQty = remainingQty.subtract(qtyToTake);
    }
    
    return { lotsToSell, remainingQty };
  }
  
  /**
   * Đóng position hoàn toàn
   */
  close(closingPrice: Money, transactionId: TransactionId): ClosedLot {
    const result = this.removeShares(
      this._quantity,
      closingPrice,
      transactionId,
      CostBasisMethod.FIFO
    );
    
    this._status = PositionStatus.Closed;
    this._updatedAt = DateTime.now();
    
    return new ClosedLot({
      positionId: this.id,
      securityId: this.securityId,
      finalQuantity: this._quantity,
      closingPrice,
      totalRealizedGainLoss: result.realizedGainLoss,
    });
  }
  
  /**
   * Tính unrealized gain/loss
   */
  calculateUnrealizedGainLoss(currentPrice: Money): Money {
    const currentValue = currentPrice.multiply(this._quantity);
    const costBasis = this._averageCost.multiply(this._quantity);
    return currentValue.subtract(costBasis);
  }
  
  /**
   * Tính current value
   */
  getCurrentValue(currentPrice: Money): Money {
    return currentPrice.multiply(this._quantity);
  }
  
  // ─── Query Methods ────────────────────────────────────────────────────────
  
  getQuantity(): Quantity {
    return this._quantity;
  }
  
  getAverageCost(): Money {
    return this._averageCost;
  }
  
  getLots(): PositionLot[] {
    return [...this._lots];
  }
  
  getCostBasisMethod(method: CostBasisMethod): Money {
    const { lotsToSell } = this.selectLotsForSale(
      this._lots.filter(l => l.isSettled()),
      this._quantity,
      method
    );
    
    let totalCost = Money.zero(this._averageCost.currency);
    for (const lot of lotsToSell) {
      totalCost = totalCost.add(lot.costBasis.multiply(lot.quantity));
    }
    return totalCost;
  }
  
  // ─── Domain Events ────────────────────────────────────────────────────────
  private _domainEvents: DomainEvent[] = [];
  
  addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }
  
  pullDomainEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }
}

// ─── Position Lot Entity ────────────────────────────────────────────────────

class PositionLot implements Entity {
  readonly id: LotId;
  readonly positionId: PositionId;
  readonly transactionId: TransactionId;
  
  private _quantity: Quantity;
  private _remainingQuantity: Quantity;
  private _costBasis: Money;
  private _acquisitionDate: DateTime;
  private _settlementDate: DateTime;
  private _status: LotStatus;
  private _sellTransactionId: TransactionId | null = null;
  private _sellDate: DateTime | null = null;
  private _realizedGainLoss: Money | null = null;
  
  constructor(props: LotProps) {
    this.id = new LotId(props.id || generateUUID());
    this.positionId = props.positionId;
    this.transactionId = props.transactionId;
    this._quantity = props.quantity;
    this._remainingQuantity = props.quantity;
    this._costBasis = props.costBasis;
    this._acquisitionDate = props.acquisitionDate;
    this._settlementDate = props.acquisitionDate.addDays(2); // T+2
    this._status = LotStatus.Pending;
  }
  
  static create(props: CreateLotProps): PositionLot {
    return new PositionLot(props);
  }
  
  isSettled(): boolean {
    return this._status !== LotStatus.Pending && 
           DateTime.now().isAfterOrEqual(this._settlementDate);
  }
  
  hasRemaining(): boolean {
    return this._remainingQuantity.isPositive();
  }
  
  sell(quantity: Quantity, price: Money, transactionId: TransactionId): void {
    if (quantity.greaterThan(this._remainingQuantity)) {
      throw new BusinessRuleViolation('Cannot sell more than remaining quantity.');
    }
    
    this._remainingQuantity = this._remainingQuantity.subtract(quantity);
    this._sellTransactionId = transactionId;
    this._sellDate = DateTime.now();
    
    const costBasisForSale = this._costBasis.multiply(quantity);
    const proceeds = price.multiply(quantity);
    this._realizedGainLoss = proceeds.subtract(costBasisForSale);
    
    if (this._remainingQuantity.isZero()) {
      this._status = LotStatus.Closed;
    } else {
      this._status = LotStatus.Partial;
    }
  }
  
  calculateCostBasis(): Money {
    const soldQuantity = this._quantity.subtract(this._remainingQuantity);
    return this._costBasis.multiply(soldQuantity);
  }
  
  get unrealizedGainLoss(): Money {
    if (!this.hasRemaining()) {
      return Money.zero(this._costBasis.currency);
    }
    // Unrealized gain is calculated with current market price externally
    return this._costBasis; // Placeholder
  }
  
  get isLongTerm(): boolean {
    const oneYearAgo = DateTime.now().subtractYears(1);
    return this._acquisitionDate.isBeforeOrEqual(oneYearAgo);
  }
}

// ─── Enumerations ───────────────────────────────────────────────────────────

class PositionStatus extends Enumeration {
  static Open = new PositionStatus('OPEN');
  static Closed = new PositionStatus('CLOSED');
  static Suspended = new PositionStatus('SUSPENDED');
}

class LotStatus extends Enumeration {
  static Pending = new LotStatus('PENDING');
  static Open = new LotStatus('OPEN');
  static Partial = new LotStatus('PARTIAL');
  static Closed = new LotStatus('CLOSED');
}

class CostBasisMethod extends Enumeration {
  static FIFO = new CostBasisMethod('FIFO');
  static LIFO = new CostBasisMethod('LIFO');
  static HIFO = new CostBasisMethod('HIFO');
  static MINTAX = new CostBasisMethod('MINTAX');
  static SPECIFIC_ID = new CostBasisMethod('SPECIFIC_ID');
}
```

### 3.4 Order Aggregate

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// AGGREGATE: Order
// Bounded Context: Trading Execution
// ═══════════════════════════════════════════════════════════════════════════

class Order implements AggregateRoot {
  // ─── Identity ───────────────────────────────────────────────────────────
  readonly id: OrderId;
  readonly portfolioId: PortfolioId;
  readonly accountId: AccountId;
  readonly userId: UserId;
  
  // ─── State ──────────────────────────────────────────────────────────────
  private _securityId: SecurityId;
  private _orderSide: OrderSide;
  private _orderType: OrderType;
  private _quantity: Quantity;
  private _filledQuantity: Quantity;
  private _price: Money | null;        // For limit orders
  private _stopPrice: Money | null;    // For stop orders
  private _status: OrderStatus;
  private _timeInForce: TimeInForce;
  private _executions: TradeExecution[] = [];
  private _createdAt: DateTime;
  private _updatedAt: DateTime;
  private _expiresAt: DateTime | null;
  private _domainEvents: DomainEvent[] = [];
  
  // ─── Constructor ─────────────────────────────────────────────────────────
  private constructor(props: OrderProps) {
    this.id = new OrderId(props.id || generateUUID());
    this.portfolioId = props.portfolioId;
    this.accountId = props.accountId;
    this.userId = props.userId;
    this._securityId = props.securityId;
    this._orderSide = props.orderSide;
    this._orderType = props.orderType;
    this._quantity = props.quantity;
    this._filledQuantity = Quantity.zero();
    this._price = props.price || null;
    this._stopPrice = props.stopPrice || null;
    this._status = OrderStatus.Pending;
    this._timeInForce = props.timeInForce;
    this._createdAt = DateTime.now();
    this._updatedAt = DateTime.now();
    this._expiresAt = this.calculateExpiry();
  }
  
  // ─── Factory Methods ─────────────────────────────────────────────────────
  
  static createMarketOrder(props: CreateOrderProps): Order {
    const order = new Order({
      ...props,
      orderType: OrderType.Market,
      price: null,
    });
    
    order.addDomainEvent(new OrderCreatedEvent(order.toDTO()));
    return order;
  }
  
  static createLimitOrder(props: CreateOrderProps): Order {
    if (!props.price) {
      throw new BusinessRuleViolation('Limit order requires a price.');
    }
    
    const order = new Order({
      ...props,
      orderType: OrderType.Limit,
    });
    
    order.addDomainEvent(new OrderCreatedEvent(order.toDTO()));
    return order;
  }
  
  static createStopOrder(props: CreateOrderProps): Order {
    if (!props.stopPrice) {
      throw new BusinessRuleViolation('Stop order requires a stop price.');
    }
    
    const order = new Order({
      ...props,
      orderType: OrderType.Stop,
    });
    
    order.addDomainEvent(new OrderCreatedEvent(order.toDTO()));
    return order;
  }
  
  // ─── Business Methods ─────────────────────────────────────────────────────
  
  /**
   * Kiểm tra xem order có thể thực thi với giá hiện tại không
   */
  canExecute(currentPrice: Money): boolean {
    if (this._status !== OrderStatus.Pending &&
        this._status !== OrderStatus.PartiallyFilled) {
      return false;
    }
    
    if (this.isExpired()) {
      return false;
    }
    
    switch (this._orderType) {
      case OrderType.Market:
        return true;
        
      case OrderType.Limit:
        if (this._orderSide === OrderSide.Buy) {
          // Mua limit: thực thi nếu giá <= limit price
          return currentPrice.value <= (this._price?.value || Infinity);
        } else {
          // Bán limit: thực thi nếu giá >= limit price
          return currentPrice.value >= (this._price?.value || 0);
        }
        
      case OrderType.Stop:
        if (this._orderSide === OrderSide.Buy) {
          // Mua stop: thực thi khi giá >= stop price
          return currentPrice.value >= (this._stopPrice?.value || Infinity);
        } else {
          // Bán stop: thực thi khi giá <= stop price
          return currentPrice.value <= (this._stopPrice?.value || 0);
        }
        
      default:
        return false;
    }
  }
  
  /**
   * Thực thi một phần hoặc toàn bộ order
   */
  execute(execution: TradeExecution): void {
    // Business Rule: Không thể thực thi order đã hủy
    if (this._status === OrderStatus.Cancelled) {
      throw new BusinessRuleViolation('Cannot execute a cancelled order.');
    }
    
    // Business Rule: Không thể thực thi quá quantity
    const newFilled = this._filledQuantity.add(execution.quantity);
    if (newFilled.greaterThan(this._quantity)) {
      throw new BusinessRuleViolation(
        `Execution quantity ${execution.quantity.value} exceeds remaining ` +
        `${this._quantity.subtract(this._filledQuantity).value} shares.`
      );
    }
    
    this._executions.push(execution);
    this._filledQuantity = newFilled;
    this._updatedAt = DateTime.now();
    
    // Kiểm tra nếu đã fill đủ
    if (this._filledQuantity.equals(this._quantity)) {
      this._status = OrderStatus.Filled;
      this.addDomainEvent(new OrderFilledEvent(this.toDTO()));
    } else {
      this._status = OrderStatus.PartiallyFilled;
      this.addDomainEvent(new OrderPartiallyFilledEvent(
        this.id,
        this._filledQuantity,
        this._quantity
      ));
    }
    
    this.addDomainEvent(new TradeExecutedEvent(execution.toDTO()));
  }
  
  /**
   * Hủy order
   */
  cancel(reason: string): void {
    // Business Rule: Không thể hủy order đã filled hoàn toàn
    if (this._status === OrderStatus.Filled) {
      throw new BusinessRuleViolation('Cannot cancel a filled order.');
    }
    
    this._status = OrderStatus.Cancelled;
    this._updatedAt = DateTime.now();
    
    this.addDomainEvent(new OrderCancelledEvent({
      orderId: this.id,
      reason,
      filledQuantity: this._filledQuantity,
    }));
  }
  
  /**
   * Kiểm tra order đã hết hạn chưa
   */
  isExpired(): boolean {
    if (this._expiresAt && DateTime.now().isAfter(this._expiresAt)) {
      this._status = OrderStatus.Expired;
      return true;
    }
    return false;
  }
  
  /**
   * Tính remaining quantity
   */
  getRemainingQuantity(): Quantity {
    return this._quantity.subtract(this._filledQuantity);
  }
  
  /**
   * Tính average fill price
   */
  getAverageFillPrice(): Money | null {
    if (this._executions.length === 0) {
      return null;
    }
    
    let totalValue = Money.zero(this._executions[0].price.currency);
    let totalQuantity = Quantity.zero();
    
    for (const exec of this._executions) {
      totalValue = totalValue.add(exec.price.multiply(exec.quantity));
      totalQuantity = totalQuantity.add(exec.quantity);
    }
    
    return totalValue.divide(totalQuantity);
  }
  
  // ─── Domain Events ────────────────────────────────────────────────────────
  
  addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }
  
  pullDomainEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }
  
  // ─── Private Helpers ─────────────────────────────────────────────────────
  
  private calculateExpiry(): DateTime | null {
    switch (this._timeInForce) {
      case TimeInForce.Day:
        // Hết hạn cuối ngày giao dịch
        return DateTime.now().endOfDay();
      case TimeInForce.GTC:
        // Good Till Cancelled - 90 ngày
        return DateTime.now().addDays(90);
      case TimeInForce.IOC:
        // Immediate or Cancel - không có expiry riêng
        return null;
      case TimeInForce.FOK:
        // Fill or Kill - không có expiry riêng
        return null;
      default:
        return DateTime.now().endOfDay();
    }
  }
}

// ─── Trade Execution Entity ─────────────────────────────────────────────────

class TradeExecution implements Entity {
  readonly id: ExecutionId;
  readonly orderId: OrderId;
  
  private _quantity: Quantity;
  private _price: Money;
  private _commission: Money;
  private _exchangeFee: Money;
  private _timestamp: DateTime;
  private _exchangeExecutionId: string;
  
  constructor(props: ExecutionProps) {
    this.id = new ExecutionId(props.id || generateUUID());
    this.orderId = props.orderId;
    this._quantity = props.quantity;
    this._price = props.price;
    this._commission = props.commission;
    this._exchangeFee = props.exchangeFee;
    this._timestamp = props.timestamp;
    this._exchangeExecutionId = props.exchangeExecutionId;
  }
  
  get totalCost(): Money {
    return this._price.multiply(this._quantity)
      .add(this._commission)
      .add(this._exchangeFee);
  }
  
  toDTO(): ExecutionDTO {
    return {
      id: this.id.value,
      orderId: this.orderId.value,
      quantity: this._quantity.value,
      price: this._price.value,
      commission: this._commission.value,
      exchangeFee: this._exchangeFee.value,
      totalCost: this.totalCost.value,
      timestamp: this._timestamp.toISO(),
      exchangeExecutionId: this._exchangeExecutionId,
    };
  }
}

// ─── Enumerations ───────────────────────────────────────────────────────────

class OrderSide extends Enumeration {
  static Buy = new OrderSide('BUY');
  static Sell = new OrderSide('SELL');
}

class OrderType extends Enumeration {
  static Market = new OrderType('MARKET');
  static Limit = new OrderType('LIMIT');
  static Stop = new OrderType('STOP');
  static StopLimit = new OrderType('STOP_LIMIT');
}

class OrderStatus extends Enumeration {
  static Pending = new OrderStatus('PENDING');
  static Submitted = new OrderStatus('SUBMITTED');
  static PartiallyFilled = new OrderStatus('PARTIALLY_FILLED');
  static Filled = new OrderStatus('FILLED');
  static Cancelled = new OrderStatus('CANCELLED');
  static Rejected = new OrderStatus('REJECTED');
  static Expired = new OrderStatus('EXPIRED');
}

class TimeInForce extends Enumeration {
  static Day = new TimeInForce('DAY');
  static GTC = new TimeInForce('GTC');  // Good Till Cancelled
  static IOC = new TimeInForce('IOC');  // Immediate or Cancel
  static FOK = new TimeInForce('FOK');  // Fill or Kill
}
```

### 3.5 Tax Lot Aggregate

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// AGGREGATE: TaxLot
// Bounded Context: Tax & Compliance
// ═══════════════════════════════════════════════════════════════════════════

class TaxLot implements AggregateRoot {
  // ─── Identity ───────────────────────────────────────────────────────────
  readonly id: TaxLotId;
  readonly positionLotId: LotId;
  readonly portfolioId: PortfolioId;
  readonly securityId: SecurityId;
  
  // ─── State ──────────────────────────────────────────────────────────────
  private _acquisitionDate: DateTime;
  private _quantity: Quantity;
  private _costBasis: Money;
  private _holdingPeriodDays: number;
  private _isLongTerm: boolean;
  private _sales: TaxLotSale[] = [];
  private _washSaleAdjustments: WashSaleAdjustment[] = [];
  private _status: TaxLotStatus;
  
  // ─── Constructor ─────────────────────────────────────────────────────────
  constructor(props: TaxLotProps) {
    this.id = new TaxLotId(props.id || generateUUID());
    this.positionLotId = props.positionLotId;
    this.portfolioId = props.portfolioId;
    this.securityId = props.securityId;
    this._acquisitionDate = props.acquisitionDate;
    this._quantity = props.quantity;
    this._costBasis = props.costBasis;
    this._holdingPeriodDays = 0;
    this._isLongTerm = false;
    this._status = TaxLotStatus.Open;
  }
  
  // ─── Business Methods ─────────────────────────────────────────────────────
  
  /**
   * Cập nhật holding period và kiểm tra long-term status
   */
  updateHoldingPeriod(currentDate: DateTime = DateTime.now()): void {
    this._holdingPeriodDays = this._acquisitionDate.daysUntil(currentDate);
    this._isLongTerm = this._holdingPeriodDays >= 365;
  }
  
  /**
   * Ghi nhận một lần bán từ lot này
   */
  recordSale(
    saleTransactionId: TransactionId,
    quantity: Quantity,
    proceeds: Money,
    saleDate: DateTime
  ): TaxLotSale {
    // Business Rule: Không thể bán nhiều hơn sở hữu
    const soldQuantity = this.getTotalSoldQuantity().add(quantity);
    if (soldQuantity.greaterThan(this._quantity)) {
      throw new BusinessRuleViolation('Sale quantity exceeds lot quantity.');
    }
    
    const costBasisForSale = this._costBasis.multiply(quantity);
    const grossGainLoss = proceeds.subtract(costBasisForSale);
    
    // Áp dụng wash sale adjustment nếu có
    const washSaleAdj = this.calculateWashSaleAdjustment(grossGainLoss);
    const adjustedGainLoss = grossGainLoss.add(washSaleAdj.adjustment);
    
    const sale = new TaxLotSale({
      id: generateUUID(),
      taxLotId: this.id,
      transactionId: saleTransactionId,
      quantity,
      proceeds,
      costBasis: costBasisForSale,
      grossGainLoss,
      washSaleAdjustment: washSaleAdj,
      adjustedGainLoss,
      saleDate,
      isLongTerm: this._isLongTerm,
    });
    
    this._sales.push(sale);
    
    // Cập nhật status nếu đã bán hết
    if (this.getRemainingQuantity().isZero()) {
      this._status = TaxLotStatus.Closed;
    }
    
    return sale;
  }
  
  /**
   * Tính toán wash sale adjustment
   */
  private calculateWashSaleAdjustment(
    gainLoss: Money
  ): { adjustment: Money; disallowedLoss: Money; deferredLoss: Money } {
    let totalDisallowed = Money.zero(gainLoss.currency);
    let totalDeferred = Money.zero(gainLoss.currency);
    
    // Chỉ áp dụng wash sale nếu là khoản lỗ
    if (gainLoss.isNegative()) {
      const lossAmount = gainLoss.abs();
      
      for (const adj of this._washSaleAdjustments) {
        if (adj.isActive()) {
          totalDisallowed = totalDisallowed.add(
            lossAmount.multiply(adj.replacementRatio)
          );
          totalDeferred = totalDeferred.add(
            lossAmount.multiply(adj.replacementRatio)
          );
        }
      }
    }
    
    return {
      adjustment: totalDisallowed.negate(), // Negate vì disallowed = giảm loss
      disallowedLoss: totalDisallowed,
      deferredLoss: totalDeferred,
    };
  }
  
  /**
   * Thêm wash sale tracking
   */
  addWashSaleAdjustment(adjustment: WashSaleAdjustment): void {
    this._washSaleAdjustments.push(adjustment);
  }
  
  /**
   * Tính tổng quantity đã bán
   */
  getTotalSoldQuantity(): Quantity {
    let total = Quantity.zero();
    for (const sale of this._sales) {
      total = total.add(sale.quantity);
    }
    return total;
  }
  
  /**
   * Lấy remaining quantity
   */
  getRemainingQuantity(): Quantity {
    return this._quantity.subtract(this.getTotalSoldQuantity());
  }
  
  /**
   * Tính unrealized gain/loss
   */
  calculateUnrealizedGainLoss(currentPrice: Money): Money {
    const currentValue = currentPrice.multiply(this.getRemainingQuantity());
    const costBasis = this._costBasis.multiply(this.getRemainingQuantity());
    return currentValue.subtract(costBasis);
  }
  
  // ─── Query Methods ────────────────────────────────────────────────────────
  
  getSales(): TaxLotSale[] {
    return [...this._sales];
  }
  
  getWashSaleAdjustments(): WashSaleAdjustment[] {
    return [...this._washSaleAdjustments];
  }
  
  getSummary(): TaxLotSummary {
    const remainingQty = this.getRemainingQuantity();
    const soldQty = this.getTotalSoldQuantity();
    
    let totalRealizedGain = Money.zero(this._costBasis.currency);
    let totalRealizedLoss = Money.zero(this._costBasis.currency);
    let stGain = Money.zero(this._costBasis.currency);
    let stLoss = Money.zero(this._costBasis.currency);
    let ltGain = Money.zero(this._costBasis.currency);
    let ltLoss = Money.zero(this._costBasis.currency);
    
    for (const sale of this._sales) {
      const adjGainLoss = sale.adjustedGainLoss;
      if (adjGainLoss.isPositive()) {
        totalRealizedGain = totalRealizedGain.add(adjGainLoss);
        if (sale.isLongTerm) {
          ltGain = ltGain.add(adjGainLoss);
        } else {
          stGain = stGain.add(adjGainLoss);
        }
      } else {
        totalRealizedLoss = totalRealizedLoss.add(adjGainLoss.abs());
        if (sale.isLongTerm) {
          ltLoss = ltLoss.add(adjGainLoss.abs());
        } else {
          stLoss = stLoss.add(adjGainLoss.abs());
        }
      }
    }
    
    return {
      lotId: this.id,
      securityId: this.securityId,
      acquisitionDate: this._acquisitionDate,
      originalQuantity: this._quantity,
      remainingQuantity: remainingQty,
      soldQuantity: soldQty,
      costBasis: this._costBasis,
      holdingPeriodDays: this._holdingPeriodDays,
      isLongTerm: this._isLongTerm,
      realizedGain: totalRealizedGain,
      realizedLoss: totalRealizedLoss,
      shortTermGain: stGain,
      shortTermLoss: stLoss,
      longTermGain: ltGain,
      longTermLoss: ltLoss,
      washSaleDeferred: this._washSaleAdjustments.reduce(
        (sum, adj) => sum.add(adj.deferredLoss), 
        Money.zero(this._costBasis.currency)
      ),
    };
  }
}

// ─── Tax Lot Sale Value Object ──────────────────────────────────────────────

class TaxLotSale implements Entity {
  readonly id: string;
  readonly taxLotId: TaxLotId;
  readonly transactionId: TransactionId;
  
  constructor(props: TaxLotSaleProps) {
    this.id = props.id;
    this.taxLotId = props.taxLotId;
    this.transactionId = props.transactionId;
    this.quantity = props.quantity;
    this.proceeds = props.proceeds;
    this.costBasis = props.costBasis;
    this.grossGainLoss = props.grossGainLoss;
    this.washSaleAdjustment = props.washSaleAdjustment;
    this.adjustedGainLoss = props.adjustedGainLoss;
    this.saleDate = props.saleDate;
    this.isLongTerm = props.isLongTerm;
  }
  
  readonly quantity: Quantity;
  readonly proceeds: Money;
  readonly costBasis: Money;
  readonly grossGainLoss: Money;
  readonly washSaleAdjustment: WashSaleAdjustment;
  readonly adjustedGainLoss: Money;
  readonly saleDate: DateTime;
  readonly isLongTerm: boolean;
}

// ─── Wash Sale Adjustment Value Object ──────────────────────────────────────

class WashSaleAdjustment extends ValueObject {
  constructor(
    public readonly saleTransactionId: TransactionId,
    public readonly replacementSecurityId: SecurityId,
    public readonly replacementTransactionId: TransactionId,
    public readonly saleDate: DateTime,
    public readonly replacementDate: DateTime,
    public readonly replacementRatio: Decimal,
    public readonly disallowedLoss: Money,
    public readonly deferredLoss: Money,
    public readonly windowEndDate: DateTime
  ) {
    super();
  }
  
  /**
   * Kiểm tra xem adjustment còn active không
   */
  isActive(): boolean {
    const now = DateTime.now();
    return now.isBefore(this.windowEndDate);
  }
  
  /**
   * Lấy số ngày còn lại trong wash sale period
   */
  getDaysRemaining(): number {
    const now = DateTime.now();
    if (now.isAfter(this.windowEndDate)) {
      return 0;
    }
    return now.daysUntil(this.windowEndDate);
  }
}

// ─── Tax Lot Status ─────────────────────────────────────────────────────────

class TaxLotStatus extends Enumeration {
  static Open = new TaxLotStatus('OPEN');
  static PartiallySold = new TaxLotStatus('PARTIALLY_SOLD');
  static Closed = new TaxLotStatus('CLOSED');
  static WashSaleRestricted = new TaxLotStatus('WASH_SALE_RESTRICTED');
}
```

### 3.6 Alert Aggregate

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// AGGREGATE: Alert
// Bounded Context: AI & Insights
// ═══════════════════════════════════════════════════════════════════════════

class Alert implements AggregateRoot {
  // ─── Identity ───────────────────────────────────────────────────────────
  readonly id: AlertId;
  readonly userId: UserId;
  readonly portfolioId: PortfolioId | null;
  
  // ─── State ──────────────────────────────────────────────────────────────
  private _alertType: AlertType;
  private _title: string;
  private _message: string;
  private _severity: AlertSeverity;
  private _status: AlertStatus;
  private _conditions: AlertCondition[];
  private _triggeredAt: DateTime | null;
  private _triggerValue: any;
  private _acknowledgedAt: DateTime | null;
  private _acknowledgedBy: UserId | null;
  private _actionTaken: string | null;
  private _domainEvents: DomainEvent[] = [];
  
  // ─── Constructor ─────────────────────────────────────────────────────────
  constructor(props: AlertProps) {
    this.id = new AlertId(props.id || generateUUID());
    this.userId = props.userId;
    this.portfolioId = props.portfolioId || null;
    this._alertType = props.alertType;
    this._title = props.title;
    this._message = props.message;
    this._severity = props.severity;
    this._status = AlertStatus.Pending;
    this._conditions = props.conditions;
  }
  
  // ─── Factory Methods ─────────────────────────────────────────────────────
  
  static createPriceAlert(props: CreatePriceAlertProps): Alert {
    return new Alert({
      ...props,
      alertType: AlertType.Price,
      conditions: [
        new AlertCondition({
          type: 'PRICE',
          operator: props.operator,
          targetValue: props.targetPrice,
          securityId: props.securityId,
        }),
      ],
    });
  }
  
  static createPortfolioValueAlert(props: CreatePortfolioValueAlertProps): Alert {
    return new Alert({
      ...props,
      alertType: AlertType.PortfolioValue,
      conditions: [
        new AlertCondition({
          type: 'PORTFOLIO_VALUE',
          operator: props.operator,
          targetValue: props.targetValue,
        }),
      ],
    });
  }
  
  static createDriftAlert(props: CreateDriftAlertProps): Alert {
    return new Alert({
      ...props,
      alertType: AlertType.Drift,
      conditions: [
        new AlertCondition({
          type: 'DRIFT',
          operator: 'ABOVE',
          targetValue: props.driftThreshold,
        }),
      ],
    });
  }
  
  // ─── Business Methods ─────────────────────────────────────────────────────
  
  /**
   * Kiểm tra xem alert có nên trigger không
   */
  checkConditions(metrics: AlertMetrics): boolean {
    for (const condition of this._conditions) {
      if (!condition.evaluate(metrics)) {
        return false;
      }
    }
    return true;
  }
  
  /**
   * Trigger alert
   */
  trigger(triggerValue: any, metrics: AlertMetrics): void {
    if (this._status === AlertStatus.Triggered ||
        this._status === AlertStatus.Acknowledged) {
      return; // Alert đã trigger rồi
    }
    
    this._triggeredAt = DateTime.now();
    this._triggerValue = triggerValue;
    this._status = AlertStatus.Triggered;
    
    // Update message với giá trị thực tế
    this._message = this.formatMessage(metrics);
    
    this.addDomainEvent(new AlertTriggeredEvent({
      alertId: this.id,
      alertType: this._alertType,
      severity: this._severity,
      title: this._title,
      message: this._message,
      triggeredAt: this._triggeredAt,
      triggerValue,
    }));
  }
  
  /**
   * Acknowledge alert
   */
  acknowledge(userId: UserId, notes?: string): void {
    if (this._status !== AlertStatus.Triggered) {
      throw new BusinessRuleViolation('Can only acknowledge triggered alerts.');
    }
    
    this._acknowledgedAt = DateTime.now();
    this._acknowledgedBy = userId;
    this._status = AlertStatus.Acknowledged;
    
    this.addDomainEvent(new AlertAcknowledgedEvent({
      alertId: this.id,
      acknowledgedBy: userId,
      acknowledgedAt: this._acknowledgedAt,
      notes,
    }));
  }
  
  /**
   * Đánh dấu đã xử lý alert
   */
  resolve(actionTaken: string): void {
    this._actionTaken = actionTaken;
    this._status = AlertStatus.Resolved;
    
    this.addDomainEvent(new AlertResolvedEvent({
      alertId: this.id,
      actionTaken,
      resolvedAt: DateTime.now(),
    }));
  }
  
  /**
   * Dismiss alert (bỏ qua)
   */
  dismiss(reason: string): void {
    this._actionTaken = `Dismissed: ${reason}`;
    this._status = AlertStatus.Dismissed;
    
    this.addDomainEvent(new AlertDismissedEvent({
      alertId: this.id,
      reason,
      dismissedAt: DateTime.now(),
    }));
  }
  
  // ─── Domain Events ────────────────────────────────────────────────────────
  
  addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }
  
  pullDomainEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }
  
  // ─── Private Helpers ─────────────────────────────────────────────────────
  
  private formatMessage(metrics: AlertMetrics): string {
    let message = this._message;
    
    // Thay thế placeholders với giá trị thực
    message = message.replace('{value}', String(metrics.currentValue));
    message = message.replace('{threshold}', String(this._conditions[0]?.targetValue));
    
    if (metrics.securityId) {
      message = message.replace('{security}', metrics.securityName || 'Security');
    }
    
    return message;
  }
}

// ─── Alert Condition Value Object ───────────────────────────────────────────

class AlertCondition extends ValueObject {
  constructor(props: AlertConditionProps) {
    super();
    this.type = props.type;
    this.operator = props.operator;
    this.targetValue = props.targetValue;
    this.securityId = props.securityId || null;
    this.percentageChange = props.percentageChange || null;
  }
  
  readonly type: 'PRICE' | 'PORTFOLIO_VALUE' | 'DRIFT' | 'PERCENTAGE' | 'DATE';
  readonly operator: 'ABOVE' | 'BELOW' | 'CROSSES_ABOVE' | 'CROSSES_BELOW' | 'EQUALS';
  readonly targetValue: Decimal;
  readonly securityId: SecurityId | null;
  readonly percentageChange: Decimal | null;
  
  evaluate(metrics: AlertMetrics): boolean {
    const currentValue = metrics.currentValue;
    
    switch (this.operator) {
      case 'ABOVE':
        return currentValue > this.targetValue;
      case 'BELOW':
        return currentValue < this.targetValue;
      case 'EQUALS':
        return Math.abs(currentValue - this.targetValue) < 0.0001;
      case 'CROSSES_ABOVE':
        return metrics.previousValue <= this.targetValue && 
               currentValue > this.targetValue;
      case 'CROSSES_BELOW':
        return metrics.previousValue >= this.targetValue && 
               currentValue < this.targetValue;
      default:
        return false;
    }
  }
}

// ─── Enumerations ───────────────────────────────────────────────────────────

class AlertType extends Enumeration {
  static Price = new AlertType('PRICE');
  static PortfolioValue = new AlertType('PORTFOLIO_VALUE');
  static Drift = new AlertType('DRIFT');
  static Dividend = new AlertType('DIVIDEND');
  static News = new AlertType('NEWS');
  static Risk = new AlertType('RISK');
  static Custom = new AlertType('CUSTOM');
}

class AlertSeverity extends Enumeration {
  static Info = new AlertSeverity('INFO');
  static Warning = new AlertSeverity('WARNING');
  static Alert = new AlertSeverity('ALERT');
  static Critical = new AlertSeverity('CRITICAL');
}

class AlertStatus extends Enumeration {
  static Pending = new AlertStatus('PENDING');
  static Triggered = new AlertStatus('TRIGGERED');
  static Acknowledged = new AlertStatus('ACKNOWLEDGED');
  static Resolved = new AlertStatus('RESOLVED');
  static Dismissed = new AlertStatus('DISMISSED');
}
```

---

## 4. Value Objects

### 4.1 Money Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: Money
// ═══════════════════════════════════════════════════════════════════════════

class Money extends ValueObject {
  constructor(
    public readonly amount: Decimal,
    public readonly currency: CurrencyCode
  ) {
    super();
  }
  
  // ─── Factory Methods ─────────────────────────────────────────────────────
  
  static zero(currency: CurrencyCode): Money {
    return new Money(Decimal.zero(), currency);
  }
  
  static fromNumber(amount: number, currency: CurrencyCode): Money {
    return new Money(Decimal.fromNumber(amount), currency);
  }
  
  static fromDecimal(amount: Decimal, currency: CurrencyCode): Money {
    return new Money(amount, currency);
  }
  
  // ─── Arithmetic Operations ─────────────────────────────────────────────────
  
  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.amount.add(other.amount), this.currency);
  }
  
  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(this.amount.subtract(other.amount), this.currency);
  }
  
  multiply(factor: Decimal | number): Money {
    const factorDecimal = Decimal.isInstance(factor) 
      ? factor 
      : Decimal.fromNumber(factor);
    return new Money(this.amount.multiply(factorDecimal), this.currency);
  }
  
  divide(divisor: Decimal | number): Money {
    const divisorDecimal = Decimal.isInstance(divisor) 
      ? divisor 
      : Decimal.fromNumber(divisor);
    return new Money(this.amount.divide(divisorDecimal), this.currency);
  }
  
  // ─── Comparison Operations ────────────────────────────────────────────────
  
  equals(other: Money): boolean {
    return this.currency.equals(other.currency) && 
           this.amount.equals(other.amount);
  }
  
  greaterThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.amount.greaterThan(other.amount);
  }
  
  lessThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.amount.lessThan(other.amount);
  }
  
  isPositive(): boolean {
    return this.amount.greaterThan(Decimal.zero());
  }
  
  isNegative(): boolean {
    return this.amount.lessThan(Decimal.zero());
  }
  
  isZero(): boolean {
    return this.amount.isZero();
  }
  
  // ─── Helper Methods ───────────────────────────────────────────────────────
  
  negate(): Money {
    return new Money(this.amount.negate(), this.currency);
  }
  
  abs(): Money {
    return new Money(this.amount.abs(), this.currency);
  }
  
  toPercentage(): Percentage {
    // Giả định base là 100
    return Percentage.fromDecimal(this.amount.divide(Decimal.fromNumber(100)));
  }
  
  format(locale: string = 'vi-VN'): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: this.currency.value,
    }).format(this.amount.toNumber());
  }
  
  // ─── Private Helpers ─────────────────────────────────────────────────────
  
  private assertSameCurrency(other: Money): void {
    if (!this.currency.equals(other.currency)) {
      throw new BusinessRuleViolation(
        `Cannot operate on different currencies: ${this.currency.value} and ${other.currency.value}`
      );
    }
  }
  
  protected getEqualityComponents(): any[] {
    return [this.amount, this.currency];
  }
}
```

### 4.2 Quantity Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: Quantity
// ═══════════════════════════════════════════════════════════════════════════

class Quantity extends ValueObject {
  constructor(public readonly value: Decimal) {
    super();
    if (value.lessThan(Decimal.zero())) {
      throw new ValueObjectViolation('Quantity cannot be negative.');
    }
  }
  
  // ─── Factory Methods ─────────────────────────────────────────────────────
  
  static zero(): Quantity {
    return new Quantity(Decimal.zero());
  }
  
  static fromNumber(value: number): Quantity {
    return new Quantity(Decimal.fromNumber(value));
  }
  
  // ─── Arithmetic Operations ─────────────────────────────────────────────────
  
  add(other: Quantity): Quantity {
    return new Quantity(this.value.add(other.value));
  }
  
  subtract(other: Quantity): Quantity {
    const result = this.value.subtract(other.value);
    if (result.lessThan(Decimal.zero())) {
      throw new ValueObjectViolation('Quantity cannot be negative after subtraction.');
    }
    return new Quantity(result);
  }
  
  multiply(factor: Decimal | number): Quantity {
    const factorDecimal = Decimal.isInstance(factor) 
      ? factor 
      : Decimal.fromNumber(factor);
    return new Quantity(this.value.multiply(factorDecimal));
  }
  
  divide(divisor: Decimal | number): Quantity {
    const divisorDecimal = Decimal.isInstance(divisor) 
      ? divisor 
      : Decimal.fromNumber(divisor);
    return new Quantity(this.value.divide(divisorDecimal));
  }
  
  // ─── Comparison Operations ────────────────────────────────────────────────
  
  equals(other: Quantity): boolean {
    return this.value.equals(other.value);
  }
  
  greaterThan(other: Quantity): boolean {
    return this.value.greaterThan(other.value);
  }
  
  lessThan(other: Quantity): boolean {
    return this.value.lessThan(other.value);
  }
  
  isZero(): boolean {
    return this.value.isZero();
  }
  
  isPositive(): boolean {
    return this.value.greaterThan(Decimal.zero());
  }
  
  min(other: Quantity): Quantity {
    return this.lessThan(other) ? this : other;
  }
  
  // ─── Conversion ──────────────────────────────────────────────────────────
  
  toNumber(): number {
    return this.value.toNumber();
  }
  
  toDecimal(): Decimal {
    return this.value;
  }
  
  protected getEqualityComponents(): any[] {
    return [this.value];
  }
}
```

### 4.3 Percentage Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: Percentage
// ═══════════════════════════════════════════════════════════════════════════

class Percentage extends ValueObject {
  constructor(public readonly value: Decimal) {
    super();
  }
  
  // ─── Factory Methods ─────────────────────────────────────────────────────
  
  static zero(): Percentage {
    return new Percentage(Decimal.zero());
  }
  
  static fromDecimal(value: Decimal): Percentage {
    return new Percentage(value);
  }
  
  static fromNumber(value: number): Percentage {
    return new Percentage(Decimal.fromNumber(value));
  }
  
  static fromPercent(value: number): Percentage {
    return new Percentage(Decimal.fromNumber(value / 100));
  }
  
  // ─── Operations ──────────────────────────────────────────────────────────
  
  add(other: Percentage): Percentage {
    return new Percentage(this.value.add(other.value));
  }
  
  subtract(other: Percentage): Percentage {
    return new Percentage(this.value.subtract(other.value));
  }
  
  multiply(factor: Decimal | number): Percentage {
    const factorDecimal = Decimal.isInstance(factor) 
      ? factor 
      : Decimal.fromNumber(factor);
    return new Percentage(this.value.multiply(factorDecimal));
  }
  
  divide(divisor: Decimal | number): Percentage {
    const divisorDecimal = Decimal.isInstance(divisor) 
      ? divisor 
      : Decimal.fromNumber(divisor);
    return new Percentage(this.value.divide(divisorDecimal));
  }
  
  // ─── Comparison ──────────────────────────────────────────────────────────
  
  equals(other: Percentage): boolean {
    return this.value.equals(other.value);
  }
  
  greaterThan(other: Percentage): boolean {
    return this.value.greaterThan(other.value);
  }
  
  lessThan(other: Percentage): boolean {
    return this.value.lessThan(other.value);
  }
  
  greaterThanOrEqual(other: Percentage): boolean {
    return this.value.greaterThanOrEqual(other.value);
  }
  
  lessThanOrEqual(other: Percentage): boolean {
    return this.value.lessThanOrEqual(other.value);
  }
  
  // ─── Helpers ─────────────────────────────────────────────────────────────
  
  abs(): Percentage {
    return new Percentage(this.value.abs());
  }
  
  negate(): Percentage {
    return new Percentage(this.value.negate());
  }
  
  isZero(): boolean {
    return this.value.isZero();
  }
  
  isPositive(): boolean {
    return this.value.greaterThan(Decimal.zero());
  }
  
  isNegative(): boolean {
    return this.value.lessThan(Decimal.zero());
  }
  
  toPercent(): number {
    return this.value.multiply(Decimal.fromNumber(100)).toNumber();
  }
  
  toDecimal(): Decimal {
    return this.value;
  }
  
  format(decimals: number = 2): string {
    return `${(this.toPercent()).toFixed(decimals)}%`;
  }
  
  protected getEqualityComponents(): any[] {
    return [this.value];
  }
}
```

### 4.4 DateRange Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: DateRange
// ═══════════════════════════════════════════════════════════════════════════

class DateRange extends ValueObject {
  constructor(
    public readonly startDate: DateTime,
    public readonly endDate: DateTime
  ) {
    super();
    if (startDate.isAfter(endDate)) {
      throw new ValueObjectViolation('Start date must be before or equal to end date.');
    }
  }
  
  // ─── Factory Methods ─────────────────────────────────────────────────────
  
  static fromDays(days: number): DateRange {
    const endDate = DateTime.now();
    const startDate = endDate.subtractDays(days);
    return new DateRange(startDate, endDate);
  }
  
  static fromMonths(months: number): DateRange {
    const endDate = DateTime.now();
    const startDate = endDate.subtractMonths(months);
    return new DateRange(startDate, endDate);
  }
  
  static fromYears(years: number): DateRange {
    const endDate = DateTime.now();
    const startDate = endDate.subtractYears(years);
    return new DateRange(startDate, endDate);
  }
  
  static currentYear(): DateRange {
    const now = DateTime.now();
    const startDate = DateTime.fromDate(now.getFullYear(), 1, 1);
    const endDate = DateTime.fromDate(now.getFullYear(), 12, 31);
    return new DateRange(startDate, endDate);
  }
  
  static currentQuarter(): DateRange {
    const now = DateTime.now();
    const quarter = Math.ceil((now.getMonth() + 1) / 3);
    const startMonth = (quarter - 1) * 3 + 1;
    const startDate = DateTime.fromDate(now.getFullYear(), startMonth, 1);
    const endMonth = startMonth + 2;
    const endDate = DateTime.fromDate(
      now.getFullYear(), 
      endMonth, 
      new Date(now.getFullYear(), endMonth, 0).getDate()
    );
    return new DateRange(startDate, endDate);
  }
  
  // ─── Methods ─────────────────────────────────────────────────────────────
  
  contains(date: DateTime): boolean {
    return (date.isAfterOrEqual(this.startDate) || date.equals(this.startDate)) &&
           (date.isBeforeOrEqual(this.endDate) || date.equals(this.endDate));
  }
  
  overlaps(other: DateRange): boolean {
    return this.startDate.isBeforeOrEqual(other.endDate) &&
           this.endDate.isAfterOrEqual(other.startDate);
  }
  
  getDurationInDays(): number {
    return this.startDate.daysUntil(this.endDate);
  }
  
  getDurationInMonths(): number {
    return this.startDate.monthsUntil(this.endDate);
  }
  
  splitByMonths(): DateRange[] {
    const ranges: DateRange[] = [];
    let currentStart = this.startDate;
    
    while (currentStart.isBefore(this.endDate)) {
      const nextMonth = currentStart.addMonths(1);
      const currentEnd = nextMonth.isAfter(this.endDate) 
        ? this.endDate 
        : nextMonth.subtractDays(1);
      
      ranges.push(new DateRange(currentStart, currentEnd));
      currentStart = nextMonth;
    }
    
    return ranges;
  }
  
  equals(other: DateRange): boolean {
    return this.startDate.equals(other.startDate) && 
           this.endDate.equals(other.endDate);
  }
  
  protected getEqualityComponents(): any[] {
    return [this.startDate, this.endDate];
  }
}
```

### 4.5 Address Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: Address
// ═══════════════════════════════════════════════════════════════════════════

class Address extends ValueObject {
  constructor(
    public readonly street: string,
    public readonly city: string,
    public readonly state: string,
    public readonly postalCode: string,
    public readonly country: CountryCode
  ) {
    super();
  }
  
  static create(props: AddressProps): Address {
    return new Address(
      props.street?.trim() || '',
      props.city?.trim() || '',
      props.state?.trim() || '',
      props.postalCode?.trim() || '',
      new CountryCode(props.country)
    );
  }
  
  format(): string {
    const lines = [
      this.street,
      `${this.city}, ${this.state} ${this.postalCode}`,
      this.country.value,
    ].filter(line => line.trim().length > 0);
    
    return lines.join('\n');
  }
  
  get shortFormat(): string {
    return `${this.city}, ${this.state}, ${this.country.value}`;
  }
  
  equals(other: Address): boolean {
    return this.street === other.street &&
           this.city === other.city &&
           this.state === other.state &&
           this.postalCode === other.postalCode &&
           this.country.equals(other.country);
  }
  
  protected getEqualityComponents(): any[] {
    return [this.street, this.city, this.state, this.postalCode, this.country];
  }
}
```

### 4.6 Email Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: Email
// ═══════════════════════════════════════════════════════════════════════════

class Email extends ValueObject {
  private readonly _value: string;
  
  constructor(email: string) {
    super();
    const normalized = email.toLowerCase().trim();
    
    if (!Email.isValid(normalized)) {
      throw new ValueObjectViolation(`Invalid email address: ${email}`);
    }
    
    this._value = normalized;
  }
  
  static isValid(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }
  
  get value(): string {
    return this._value;
  }
  
  get localPart(): string {
    return this._value.split('@')[0];
  }
  
  get domain(): string {
    return this._value.split('@')[1];
  }
  
  protected getEqualityComponents(): any[] {
    return [this._value];
  }
}
```

### 4.7 PhoneNumber Value Object

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// VALUE OBJECT: PhoneNumber
// ═══════════════════════════════════════════════════════════════════════════

class PhoneNumber extends ValueObject {
  private readonly _countryCode: string;
  private readonly _number: string;
  private readonly _formatted: string;
  
  constructor(
    countryCode: string,
    number: string,
    format: PhoneFormat = PhoneFormat.E164
  ) {
    super();
    
    // Normalize number (remove spaces, dashes, parentheses)
    const normalized = number.replace(/[\s\-\(\)]/g, '');
    
    // Add country code if not present
    const fullNumber = normalized.startsWith('+') 
      ? normalized 
      : `${countryCode}${normalized}`;
    
    if (!PhoneNumber.isValid(fullNumber)) {
      throw new ValueObjectViolation(`Invalid phone number: ${number}`);
    }
    
    this._countryCode = countryCode;
    this._number = normalized.replace(/^\+/, '');
    this._formatted = PhoneNumber.format(fullNumber, format);
  }
  
  static isValid(number: string): boolean {
    // Basic E.164 validation
    const e164Regex = /^\+[1-9]\d{6,14}$/;
    return e164Regex.test(number);
  }
  
  static format(number: string, format: PhoneFormat): string {
    switch (format) {
      case PhoneFormat.E164:
        return number;
      case PhoneFormat.INTERNATIONAL:
        return number; // Same as E164
      case PhoneFormat.NATIONAL:
        // Remove country code for national format
        return number.replace(/^\+\d{1,3}/, '');
      default:
        return number;
    }
  }
  
  toString(): string {
    return this._formatted;
  }
  
  protected getEqualityComponents(): any[] {
    return [this._countryCode, this._number];
  }
}

enum PhoneFormat {
  E164 = 'E164',
  INTERNATIONAL = 'INTERNATIONAL',
  NATIONAL = 'NATIONAL',
}
```

---

## 5. Domain Services

### 5.1 PortfolioRebalancingService

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// DOMAIN SERVICE: Portfolio Rebalancing
// ═══════════════════════════════════════════════════════════════════════════

class PortfolioRebalancingService {
  
  /**
   * Tính toán các giao dịch cần thiết để rebalance portfolio
   */
  calculateRebalanceTrades(
    portfolio: Portfolio,
    targetAllocation: TargetAllocation,
    options: RebalanceOptions = {}
  ): RebalanceTrade[] {
    const {
      minTradeValue = Money.fromNumber(100000, portfolio.getCurrency()),
      considerTaxImpact = false,
      maxTaxImpact = null,
      cashBuffer = Percentage.fromPercent(5),
      method = RebalanceMethod.FULL,
    } = options;
    
    const trades: RebalanceTrade[] = [];
    const totalValue = portfolio.calculateTotalValue();
    const currentAllocations = portfolio.getCurrentAllocations();
    
    // Tính cash buffer amount
    const cashBufferAmount = Money.fromPercentage(totalValue, cashBuffer);
    const investableValue = totalValue.subtract(cashBufferAmount);
    
    // Tính drift cho mỗi category
    for (const targetItem of targetAllocation.items) {
      const currentPercentage = currentAllocations.get(targetItem.securityId) || 
        Percentage.zero();
      const drift = currentPercentage.subtract(targetItem.percentage);
      
      // Bỏ qua nếu drift nhỏ hơn threshold
      if (drift.abs().lessThan(Percentage.fromPercent(1))) {
        continue;
      }
      
      // Tính giá trị cần trade
      let targetValue = Money.fromPercentage(investableValue, targetItem.percentage);
      
      // Trừ đi existing position value
      const currentPosition = portfolio.getPosition(targetItem.securityId);
      if (currentPosition) {
        const currentValue = currentPosition.getCurrentValue();
        
        if (drift.isPositive()) {
          // Đang overweight - cần bán
          const sellValue = Money.fromPercentage(totalValue, drift);
          const actualSellValue = sellValue.greaterThan(currentValue) 
            ? currentValue 
            : sellValue;
          
          if (actualSellValue.greaterThanOrEqual(minTradeValue)) {
            trades.push({
              action: 'SELL',
              securityId: targetItem.securityId,
              targetValue: actualSellValue,
              currentValue,
              targetPercentage: targetItem.percentage,
              currentPercentage,
              drift,
            });
          }
        } else {
          // Đang underweight - cần mua
          const buyValue = Money.fromPercentage(investableValue, drift.abs());
          
          // Kiểm tra buy value với min trade
          if (buyValue.greaterThanOrEqual(minTradeValue)) {
            // Tính số lượng cổ phiếu cần mua
            const currentPrice = this.getCurrentPrice(targetItem.securityId);
            const sharesToBuy = buyValue.divide(currentPrice);
            
            trades.push({
              action: 'BUY',
              securityId: targetItem.securityId,
              targetValue: buyValue,
              sharesToBuy,
              currentValue,
              targetPercentage: targetItem.percentage,
              currentPercentage,
              drift,
            });
          }
        }
      } else {
        // Không có position hiện tại - cần mua mới
        if (targetItem.percentage.greaterThan(Percentage.zero())) {
          const buyValue = Money.fromPercentage(investableValue, targetItem.percentage);
          
          if (buyValue.greaterThanOrEqual(minTradeValue)) {
            const currentPrice = this.getCurrentPrice(targetItem.securityId);
            const sharesToBuy = buyValue.divide(currentPrice);
            
            trades.push({
              action: 'BUY',
              securityId: targetItem.securityId,
              targetValue: buyValue,
              sharesToBuy,
              currentValue: Money.zero(portfolio.getCurrency()),
              targetPercentage: targetItem.percentage,
              currentPercentage: Percentage.zero(),
              drift: targetItem.percentage,
            });
          }
        }
      }
    }
    
    // Sắp xếp trades: bán trước, mua sau
    trades.sort((a, b) => {
      if (a.action === 'SELL' && b.action === 'BUY') return -1;
      if (a.action === 'BUY' && b.action === 'SELL') return 1;
      return 0;
    });
    
    return trades;
  }
  
  /**
   * Kiểm tra xem có cần rebalance không
   */
  needsRebalancing(
    portfolio: Portfolio,
    targetAllocation: TargetAllocation,
    driftThreshold: Percentage = Percentage.fromPercent(5)
  ): boolean {
    const driftReport = portfolio.calculateDrift();
    return driftReport.maxDrift.greaterThan(driftThreshold);
  }
  
  /**
   * Tạo rebalance plan
   */
  createRebalancePlan(
    portfolio: Portfolio,
    options: RebalanceOptions = {}
  ): RebalancePlan {
    const targetAllocation = portfolio.getTargetAllocation();
    if (!targetAllocation) {
      throw new BusinessRuleViolation('Portfolio has no target allocation.');
    }
    
    const trades = this.calculateRebalanceTrades(portfolio, targetAllocation, options);
    
    let totalBuyValue = Money.zero(portfolio.getCurrency());
    let totalSellValue = Money.zero(portfolio.getCurrency());
    
    for (const trade of trades) {
      if (trade.action === 'BUY') {
        totalBuyValue = totalBuyValue.add(trade.targetValue);
      } else {
        totalSellValue = totalSellValue.add(trade.targetValue);
      }
    }
    
    return {
      portfolioId: portfolio.id,
      createdAt: DateTime.now(),
      trades,
      totalBuyValue,
      totalSellValue,
      netCashFlow: totalSellValue.subtract(totalBuyValue),
      estimatedTaxImpact: this.estimateTaxImpact(trades),
    };
  }
  
  private getCurrentPrice(securityId: SecurityId): Money {
    // Placeholder - sẽ get từ SecurityPriceService
    throw new NotImplementedException('Get price from SecurityPriceService');
  }
  
  private estimateTaxImpact(trades: RebalanceTrade[]): Money {
    // Placeholder - sẽ calculate dựa trên lots
    return Money.zero(trades[0]?.targetValue.currency || new CurrencyCode('VND'));
  }
}

interface RebalanceOptions {
  minTradeValue?: Money;
  considerTaxImpact?: boolean;
  maxTaxImpact?: Money | null;
  cashBuffer?: Percentage;
  method?: RebalanceMethod;
}

interface RebalanceTrade {
  action: 'BUY' | 'SELL';
  securityId: SecurityId;
  targetValue: Money;
  sharesToBuy?: Quantity;
  currentValue: Money;
  targetPercentage: Percentage;
  currentPercentage: Percentage;
  drift: Percentage;
}

interface RebalancePlan {
  portfolioId: PortfolioId;
  createdAt: DateTime;
  trades: RebalanceTrade[];
  totalBuyValue: Money;
  totalSellValue: Money;
  netCashFlow: Money;
  estimatedTaxImpact: Money;
}

enum RebalanceMethod {
  FULL = 'FULL',
  PARTIAL = 'PARTIAL',
  NEW_MONEY_ONLY = 'NEW_MONEY_ONLY',
}
```

### 5.2 TaxLotService

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// DOMAIN SERVICE: Tax Lot Management
// ═══════════════════════════════════════════════════════════════════════════

class TaxLotService {
  
  /**
   * Ghi nhận bán và tính capital gain/loss
   */
  recordSale(
    portfolioId: PortfolioId,
    securityId: SecurityId,
    quantity: Quantity,
    proceeds: Money,
    saleDate: DateTime,
    costBasisMethod: CostBasisMethod = CostBasisMethod.FIFO
  ): SaleRecord {
    const lots = this.getOpenLots(portfolioId, securityId);
    
    if (lots.length === 0) {
      throw new BusinessRuleViolation('No open lots found for this security.');
    }
    
    // Sắp xếp lots theo cost basis method
    const sortedLots = this.sortLotsByMethod(lots, costBasisMethod);
    
    // Phân bổ số lượng bán cho các lots
    let remainingToSell = quantity;
    const saleLots: TaxLotSale[] = [];
    let totalCostBasis = Money.zero(proceeds.currency);
    
    for (const lot of sortedLots) {
      if (remainingToSell.isZero()) break;
      
      const qtyFromLot = remainingToSell.min(lot.getRemainingQuantity());
      const costBasisForQty = lot.costBasis.multiply(qtyFromLot);
      
      totalCostBasis = totalCostBasis.add(costBasisForQty);
      remainingToSell = remainingToSell.subtract(qtyFromLot);
      
      // Ghi nhận sale cho lot
      const lotSale = lot.recordSale(
        generateUUID(), // transactionId - sẽ được set sau
        qtyFromLot,
        proceeds.divide(quantity).multiply(qtyFromLot), // Tỷ lệ proceeds
        saleDate
      );
      
      saleLots.push(lotSale);
    }
    
    if (!remainingToSell.isZero()) {
      throw new BusinessRuleViolation(
        `Cannot sell ${quantity.value} shares. Only ${quantity.subtract(remainingToSell).value} available.`
      );
    }
    
    // Tính gain/loss
    const grossGainLoss = proceeds.subtract(totalCostBasis);
    
    // Kiểm tra và áp dụng wash sale rules
    const washSaleAdj = this.checkWashSale(saleLots, grossGainLoss, saleDate);
    const adjustedGainLoss = grossGainLoss.add(washSaleAdj.totalAdjustment);
    
    return {
      lotsSold: saleLots,
      quantitySold: quantity,
      proceeds,
      costBasis: totalCostBasis,
      grossGainLoss,
      washSaleAdjustment: washSaleAdj,
      adjustedGainLoss,
      shortTermGainLoss: this.separateByHoldingPeriod(saleLots, 'SHORT_TERM'),
      longTermGainLoss: this.separateByHoldingPeriod(saleLots, 'LONG_TERM'),
    };
  }
  
  /**
   * Kiểm tra wash sale rules
   */
  private checkWashSale(
    saleLots: TaxLotSale[],
    gainLoss: Money,
    saleDate: DateTime
  ): WashSaleResult {
    if (gainLoss.isPositive()) {
      // Lợi nhuận - không có wash sale
      return {
        hasWashSale: false,
        totalAdjustment: Money.zero(gainLoss.currency),
        disallowedLoss: Money.zero(gainLoss.currency),
        deferredLoss: Money.zero(gainLoss.currency),
        affectedLots: [],
      };
    }
    
    const loss = gainLoss.abs();
    
    // Kiểm tra 30-day window trước và sau sale
    const windowStart = saleDate.subtractDays(30);
    const windowEnd = saleDate.addDays(30);
    
    // Tìm replacement purchases trong wash sale period
    const replacementPurchases = this.findReplacementPurchases(
      saleLots[0].securityId,
      windowStart,
      windowEnd,
      saleDate
    );
    
    if (replacementPurchases.length === 0) {
      return {
        hasWashSale: false,
        totalAdjustment: Money.zero(gainLoss.currency),
        disallowedLoss: Money.zero(gainLoss.currency),
        deferredLoss: Money.zero(gainLoss.currency),
        affectedLots: [],
      };
    }
    
    // Tính disallowed loss
    let totalDisallowed = Money.zero(loss.currency);
    let totalDeferred = Money.zero(loss.currency);
    const affectedLots: AffectedWashSaleLot[] = [];
    
    for (const purchase of replacementPurchases) {
      // Tính ratio của replacement
      const ratio = purchase.quantity.divide(purchase.quantity.add(loss));
      const disallowed = loss.multiply(ratio);
      const deferred = loss.multiply(ratio);
      
      totalDisallowed = totalDisallowed.add(disallowed);
      totalDeferred = totalDeferred.add(deferred);
      
      affectedLots.push({
        purchaseTransactionId: purchase.transactionId,
        replacementRatio: ratio,
        disallowedLoss: disallowed,
        deferredLoss: deferred,
        windowEndDate: purchase.date.addDays(30),
      });
    }
    
    return {
      hasWashSale: true,
      totalAdjustment: totalDisallowed.negate(),
      disallowedLoss: totalDisallowed,
      deferredLoss: totalDeferred,
      affectedLots,
    };
  }
  
  /**
   * Tính capital gains summary cho một kỳ
   */
  calculateCapitalGainsSummary(
    portfolioId: PortfolioId,
    taxYear: number
  ): CapitalGainsSummary {
    const startDate = DateTime.fromDate(taxYear, 1, 1);
    const endDate = DateTime.fromDate(taxYear, 12, 31);
    
    const sales = this.getSalesInPeriod(portfolioId, startDate, endDate);
    
    let stGains = Money.zero(new CurrencyCode('VND'));
    let stLosses = Money.zero(new CurrencyCode('VND'));
    let ltGains = Money.zero(new CurrencyCode('VND'));
    let ltLosses = Money.zero(new CurrencyCode('VND'));
    
    for (const sale of sales) {
      if (sale.isLongTerm) {
        if (sale.adjustedGainLoss.isPositive()) {
          ltGains = ltGains.add(sale.adjustedGainLoss);
        } else {
          ltLosses = ltLosses.add(sale.adjustedGainLoss.abs());
        }
      } else {
        if (sale.adjustedGainLoss.isPositive()) {
          stGains = stGains.add(sale.adjustedGainLoss);
        } else {
          stLosses = stLosses.add(sale.adjustedGainLoss.abs());
        }
      }
    }
    
    const netST = stGains.subtract(stLosses);
    const netLT = ltGains.subtract(ltLosses);
    const netGainLoss = netST.add(netLT);
    
    return {
      taxYear,
      shortTerm: {
        gains: stGains,
        losses: stLosses,
        net: netST,
        transactionCount: sales.filter(s => !s.isLongTerm).length,
      },
      longTerm: {
        gains: ltGains,
        losses: ltLosses,
        net: netLT,
        transactionCount: sales.filter(s => s.isLongTerm).length,
      },
      totalGains: stGains.add(ltGains),
      totalLosses: stLosses.add(ltLosses),
      netGainLoss,
      carryforwardLoss: netGainLoss.isNegative() ? netGainLoss.abs() : Money.zero(netGainLoss.currency),
    };
  }
  
  /**
   * Xác định lots tối ưu cho tax-loss harvesting
   */
  identifyHarvestingOpportunities(
    portfolioId: PortfolioId,
    minLoss: Money
  ): HarvestingOpportunity[] {
    const opportunities: HarvestingOpportunity[] = [];
    const openLots = this.getAllOpenLots(portfolioId);
    const currentPrices = this.getCurrentPrices(
      openLots.map(lot => lot.securityId)
    );
    
    for (const lot of openLots) {
      const currentPrice = currentPrices.get(lot.securityId);
      if (!currentPrice) continue;
      
      const unrealizedGainLoss = lot.calculateUnrealizedGainLoss(currentPrice);
      
      // Chỉ xem xét lots có unrealized loss
      if (unrealizedGainLoss.isNegative() && 
          unrealizedGainLoss.abs().greaterThanOrEqual(minLoss)) {
        
        opportunities.push({
          lotId: lot.id,
          securityId: lot.securityId,
          quantity: lot.getRemainingQuantity(),
          costBasis: lot.costBasis,
          currentPrice,
          unrealizedLoss: unrealizedGainLoss.abs(),
          isLongTerm: lot.isLongTerm,
          estimatedTaxSavings: this.estimateTaxSavings(unrealizedGainLoss.abs()),
          replacementSecurities: this.findReplacementSecurities(lot.securityId),
          washSaleRisk: this.assessWashSaleRisk(lot),
          urgency: this.calculateUrgency(lot, unrealizedGainLoss.abs()),
        });
      }
    }
    
    // Sắp xếp theo tax savings (giảm dần)
    return opportunities.sort((a, b) => 
      b.estimatedTaxSavings.compare(a.estimatedTaxSavings)
    );
  }
  
  private sortLotsByMethod(
    lots: TaxLot[],
    method: CostBasisMethod
  ): TaxLot[] {
    return [...lots].sort((a, b) => {
      switch (method) {
        case CostBasisMethod.FIFO:
          return a.acquisitionDate.valueOf() - b.acquisitionDate.valueOf();
        case CostBasisMethod.LIFO:
          return b.acquisitionDate.valueOf() - a.acquisitionDate.valueOf();
        case CostBasisMethod.HIFO:
          return b.costBasis.value - a.costBasis.value;
        case CostBasisMethod.MINTAX:
          // Sort by unrealized gain (loss first)
          return 0; // Need current price for this
        default:
          return a.acquisitionDate.valueOf() - b.acquisitionDate.valueOf();
      }
    });
  }
  
  private separateByHoldingPeriod(
    sales: TaxLotSale[],
    period: 'SHORT_TERM' | 'LONG_TERM'
  ): Money {
    return sales
      .filter(sale => 
        (period === 'SHORT_TERM' && !sale.isLongTerm) ||
        (period === 'LONG_TERM' && sale.isLongTerm)
      )
      .reduce(
        (sum, sale) => sum.add(sale.adjustedGainLoss), 
        Money.zero(sales[0]?.adjustedGainLoss.currency || new CurrencyCode('VND'))
      );
  }
  
  // Placeholder methods - sẽ được inject từ infrastructure
  private getOpenLots(portfolioId: PortfolioId, securityId: SecurityId): TaxLot[] {
    throw new NotImplementedException();
  }
  
  private getAllOpenLots(portfolioId: PortfolioId): TaxLot[] {
    throw new NotImplementedException();
  }
  
  private findReplacementPurchases(
    securityId: SecurityId,
    startDate: DateTime,
    endDate: DateTime,
    excludeDate: DateTime
  ): ReplacementPurchase[] {
    throw new NotImplementedException();
  }
  
  private getSalesInPeriod(
    portfolioId: PortfolioId,
    startDate: DateTime,
    endDate: DateTime
  ): TaxLotSale[] {
    throw new NotImplementedException();
  }
  
  private getCurrentPrices(securityIds: SecurityId[]): Map<SecurityId, Money> {
    throw new NotImplementedException();
  }
  
  private estimateTaxSavings(loss: Money): Money {
    // Giả định tax rate 20%
    const taxRate = Decimal.fromNumber(0.20);
    return loss.multiply(taxRate);
  }
  
  private findReplacementSecurities(securityId: SecurityId): SecurityId[] {
    throw new NotImplementedException();
  }
  
  private assessWashSaleRisk(lot: TaxLot): WashSaleRisk {
    throw new NotImplementedException();
  }
  
  private calculateUrgency(lot: TaxLot, loss: Money): 'LOW' | 'MEDIUM' | 'HIGH' {
    // Nếu lot sắp thành long-term (> 300 days), urgency cao
    if (lot.holdingPeriodDays > 300 && lot.holdingPeriodDays < 365) {
      return 'HIGH';
    }
    // Loss lớn hơn 1M VND
    if (loss.greaterThan(Money.fromNumber(1000000, new CurrencyCode('VND')))) {
      return 'HIGH';
    }
    if (loss.greaterThan(Money.fromNumber(100000, new CurrencyCode('VND')))) {
      return 'MEDIUM';
    }
    return 'LOW';
  }
}

interface SaleRecord {
  lotsSold: TaxLotSale[];
  quantitySold: Quantity;
  proceeds: Money;
  costBasis: Money;
  grossGainLoss: Money;
  washSaleAdjustment: WashSaleResult;
  adjustedGainLoss: Money;
  shortTermGainLoss: Money;
  longTermGainLoss: Money;
}

interface WashSaleResult {
  hasWashSale: boolean;
  totalAdjustment: Money;
  disallowedLoss: Money;
  deferredLoss: Money;
  affectedLots: AffectedWashSaleLot[];
}

interface AffectedWashSaleLot {
  purchaseTransactionId: TransactionId;
  replacementRatio: Decimal;
  disallowedLoss: Money;
  deferredLoss: Money;
  windowEndDate: DateTime;
}

interface CapitalGainsSummary {
  taxYear: number;
  shortTerm: PeriodSummary;
  longTerm: PeriodSummary;
  totalGains: Money;
  totalLosses: Money;
  netGainLoss: Money;
  carryforwardLoss: Money;
}

interface PeriodSummary {
  gains: Money;
  losses: Money;
  net: Money;
  transactionCount: number;
}

interface HarvestingOpportunity {
  lotId: TaxLotId;
  securityId: SecurityId;
  quantity: Quantity;
  costBasis: Money;
  currentPrice: Money;
  unrealizedLoss: Money;
  isLongTerm: boolean;
  estimatedTaxSavings: Money;
  replacementSecurities: SecurityId[];
  washSaleRisk: WashSaleRisk;
  urgency: 'LOW' | 'MEDIUM' | 'HIGH';
}

interface ReplacementPurchase {
  transactionId: TransactionId;
  date: DateTime;
  quantity: Quantity;
}

type WashSaleRisk = 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH';
```

### 5.3 PerformanceCalculationService

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// DOMAIN SERVICE: Performance Calculation
// ═══════════════════════════════════════════════════════════════════════════

class PerformanceCalculationService {
  
  /**
   * Tính tổng return cho portfolio
   */
  calculateTotalReturn(
    portfolio: Portfolio,
    startValue: Money,
    endValue: Money,
    netContributions: Money
  ): PortfolioReturn {
    const absoluteReturn = endValue.subtract(startValue);
    const timeWeightedReturn = this.calculateTimeWeightedReturn(portfolio);
    const moneyWeightedReturn = this.calculateMoneyWeightedReturn(portfolio);
    
    return {
      absoluteReturn,
      absoluteReturnPercent: startValue.isZero() 
        ? Percentage.zero() 
        : Percentage.fromDecimal(absoluteReturn.divide(startValue)),
      timeWeightedReturn,
      moneyWeightedReturn,
      netContributions,
      cumulativeReturn: absoluteReturn.subtract(netContributions),
    };
  }
  
  /**
   * Tính return theo từng kỳ (daily, monthly, yearly)
   */
  calculatePeriodicReturns(
    valuations: Valuation[],
    period: ReturnPeriod
  ): PeriodicReturn[] {
    const returns: PeriodicReturn[] = [];
    
    for (let i = 1; i < valuations.length; i++) {
      const prevValuation = valuations[i - 1];
      const currValuation = valuations[i];
      
      const periodReturn = currValuation.value.subtract(prevValuation.value);
      const periodReturnPercent = prevValuation.value.isZero()
        ? Percentage.zero()
        : Percentage.fromDecimal(periodReturn.divide(prevValuation.value));
      
      returns.push({
        period,
        startDate: prevValuation.date,
        endDate: currValuation.date,
        startValue: prevValuation.value,
        endValue: currValuation.value,
        absoluteReturn: periodReturn,
        returnPercent: periodReturnPercent,
      });
    }
    
    return returns;
  }
  
  /**
   * Tính annualized return
   */
  calculate annualizedReturn(
    totalReturn: Percentage,
    years: number
  ): Percentage {
    if (years <= 0) {
      return Percentage.zero();
    }
    
    // CAGR = (1 + total_return)^(1/years) - 1
    const onePlusReturn = Decimal.fromNumber(1).add(totalReturn.toDecimal());
    const annualized = Decimal.pow(onePlusReturn, Decimal.fromNumber(1 / years));
    
    return Percentage.fromDecimal(annualized.subtract(Decimal.fromNumber(1)));
  }
  
  /**
   * Tính Sharpe Ratio
   */
  calculateSharpeRatio(
    returns: Percentage[],
    riskFreeRate: Percentage,
    periodsPerYear: number = 252
  ): Decimal {
    if (returns.length === 0) {
      return Decimal.zero();
    }
    
    // Tính average return
    const avgReturn = returns.reduce(
      (sum, r) => sum.add(r.toDecimal()),
      Decimal.zero()
    ).divide(Decimal.fromNumber(returns.length));
    
    // Tính standard deviation
    const squaredDiffs = returns.map(r => {
      const diff = r.toDecimal().subtract(avgReturn);
      return diff.multiply(diff);
    });
    
    const variance = squaredDiffs.reduce(
      (sum, sd) => sum.add(sd),
      Decimal.zero()
    ).divide(Decimal.fromNumber(returns.length));
    
    const stdDev = Decimal.sqrt(variance);
    
    // Annualize
    const annualizedReturn = avgReturn.multiply(Decimal.fromNumber(periodsPerYear));
    const annualizedStdDev = stdDev.multiply(
      Decimal.sqrt(Decimal.fromNumber(periodsPerYear))
    );
    
    // Sharpe Ratio = (Return - Risk Free Rate) / Std Dev
    const riskFreeDecimal = riskFreeRate.toDecimal();
    const excessReturn = annualizedReturn.subtract(riskFreeDecimal);
    
    if (annualizedStdDev.isZero()) {
      return Decimal.zero();
    }
    
    return excessReturn.divide(annualizedStdDev);
  }
  
  /**
   * Tính maximum drawdown
   */
  calculateMaxDrawdown(valuations: Valuation[]): DrawdownInfo {
    let maxValue = Decimal.zero();
    let maxDrawdown = Decimal.zero();
    let maxDrawdownPercent = Percentage.zero();
    let peakDate: DateTime | null = null;
    let troughDate: DateTime | null = null;
    let currentPeak = Decimal.zero();
    
    for (const valuation of valuations) {
      if (valuation.value.greaterThan(currentPeak)) {
        currentPeak = valuation.value;
      }
      
      const drawdown = currentPeak.subtract(valuation.value);
      const drawdownPercent = currentPeak.isZero()
        ? Percentage.zero()
        : Percentage.fromDecimal(drawdown.divide(currentPeak));
      
      if (drawdown.greaterThan(maxDrawdown)) {
        maxDrawdown = drawdown;
        maxDrawdownPercent = drawdownPercent;
        maxValue = valuation.value;
        troughDate = valuation.date;
      }
    }
    
    return {
      maxDrawdown,
      maxDrawdownPercent,
      peakValue: currentPeak,
      troughValue: maxValue,
      peakDate,
      troughDate,
    };
  }
  
  /**
   * Tính beta với benchmark
   */
  calculateBeta(
    portfolioReturns: Percentage[],
    benchmarkReturns: Percentage[]
  ): Decimal {
    if (portfolioReturns.length !== benchmarkReturns.length || 
        portfolioReturns.length === 0) {
      return Decimal.zero();
    }
    
    const n = portfolioReturns.length;
    
    // Tính means
    const portfolioMean = portfolioReturns.reduce(
      (sum, r) => sum.add(r.toDecimal()),
      Decimal.zero()
    ).divide(Decimal.fromNumber(n));
    
    const benchmarkMean = benchmarkReturns.reduce(
      (sum, r) => sum.add(r.toDecimal()),
      Decimal.zero()
    ).divide(Decimal.fromNumber(n));
    
    // Tính covariance và variance
    let covariance = Decimal.zero();
    let benchmarkVariance = Decimal.zero();
    
    for (let i = 0; i < n; i++) {
      const portfolioDiff = portfolioReturns[i].toDecimal().subtract(portfolioMean);
      const benchmarkDiff = benchmarkReturns[i].toDecimal().subtract(benchmarkMean);
      
      covariance = covariance.add(portfolioDiff.multiply(benchmarkDiff));
      benchmarkVariance = benchmarkVariance.add(benchmarkDiff.multiply(benchmarkDiff));
    }
    
    covariance = covariance.divide(Decimal.fromNumber(n));
    benchmarkVariance = benchmarkVariance.divide(Decimal.fromNumber(n));
    
    if (benchmarkVariance.isZero()) {
      return Decimal.zero();
    }
    
    return covariance.divide(benchmarkVariance);
  }
  
  /**
   * Tính alpha (excess return over benchmark)
   */
  calculateAlpha(
    portfolioReturn: Percentage,
    benchmarkReturn: Percentage,
    beta: Decimal,
    riskFreeRate: Percentage
  ): Percentage {
    // Alpha = Portfolio Return - (Risk Free Rate + Beta * (Benchmark Return - Risk Free Rate))
    const rf = riskFreeRate.toDecimal();
    const rp = portfolioReturn.toDecimal();
    const rb = benchmarkReturn.toDecimal();
    
    const expectedReturn = rf.add(beta.multiply(rb.subtract(rf)));
    const alpha = rp.subtract(expectedReturn);
    
    return Percentage.fromDecimal(alpha);
  }
  
  // Private helper methods
  
  private calculateTimeWeightedReturn(portfolio: Portfolio): Percentage {
    // Placeholder - cần tính based on cash flows
    return Percentage.zero();
  }
  
  private calculateMoneyWeightedReturn(portfolio: Portfolio): Percentage {
    // Placeholder - IRR calculation
    return Percentage.zero();
  }
}

interface PortfolioReturn {
  absoluteReturn: Money;
  absoluteReturnPercent: Percentage;
  timeWeightedReturn: Percentage;
  moneyWeightedReturn: Percentage;
  netContributions: Money;
  cumulativeReturn: Money;
}

interface PeriodicReturn {
  period: ReturnPeriod;
  startDate: DateTime;
  endDate: DateTime;
  startValue: Money;
  endValue: Money;
  absoluteReturn: Money;
  returnPercent: Percentage;
}

interface DrawdownInfo {
  maxDrawdown: Money;
  maxDrawdownPercent: Percentage;
  peakValue: Money;
  troughValue: Money;
  peakDate: DateTime | null;
  troughDate: DateTime | null;
}

interface Valuation {
  date: DateTime;
  value: Money;
}

type ReturnPeriod = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'QUARTERLY' | 'YEARLY';
```

---

## 6. Domain Events

### 6.1 Event Structure

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// DOMAIN EVENT BASE
// ═══════════════════════════════════════════════════════════════════════════

abstract class DomainEvent {
  constructor(
    public readonly eventType: string,
    public readonly occurredAt: DateTime,
    public readonly eventId: string = generateUUID()
  ) {}
  
  abstract getAggregateId(): string;
  
  toDTO(): DomainEventDTO {
    return {
      eventId: this.eventId,
      eventType: this.eventType,
      occurredAt: this.occurredAt.toISO(),
      payload: this.getPayload(),
    };
  }
  
  protected abstract getPayload(): Record<string, any>;
}

interface DomainEventDTO {
  eventId: string;
  eventType: string;
  occurredAt: string;
  payload: Record<string, any>;
}
```

### 6.2 Event Definitions

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// PORTFOLIO EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class PortfolioCreatedEvent extends DomainEvent {
  constructor(
    public readonly portfolioId: PortfolioId,
    public readonly userId: UserId,
    public readonly name: string,
    public readonly currency: CurrencyCode
  ) {
    super('PortfolioCreated', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.portfolioId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      portfolioId: this.portfolioId.value,
      userId: this.userId.value,
      name: this.name,
      currency: this.currency.value,
    };
  }
}

class PortfolioClosedEvent extends DomainEvent {
  constructor(
    public readonly portfolioId: PortfolioId,
    public readonly closedAt: DateTime,
    public readonly reason: string
  ) {
    super('PortfolioClosed', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.portfolioId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      portfolioId: this.portfolioId.value,
      closedAt: this.closedAt.toISO(),
      reason: this.reason,
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// POSITION EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class PositionOpenedEvent extends DomainEvent {
  constructor(
    public readonly positionId: PositionId,
    public readonly portfolioId: PortfolioId,
    public readonly securityId: SecurityId,
    public readonly quantity: Quantity,
    public readonly price: Money
  ) {
    super('PositionOpened', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.positionId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      positionId: this.positionId.value,
      portfolioId: this.portfolioId.value,
      securityId: this.securityId.value,
      quantity: this.quantity.value,
      price: this.price.value,
    };
  }
}

class PositionClosedEvent extends DomainEvent {
  constructor(
    public readonly positionId: PositionId,
    public readonly portfolioId: PortfolioId,
    public readonly securityId: SecurityId,
    public readonly quantity: Quantity,
    public readonly closingPrice: Money,
    public readonly realizedGainLoss: Money
  ) {
    super('PositionClosed', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.positionId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      positionId: this.positionId.value,
      portfolioId: this.portfolioId.value,
      securityId: this.securityId.value,
      quantity: this.quantity.value,
      closingPrice: this.closingPrice.value,
      realizedGainLoss: this.realizedGainLoss.value,
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// ORDER EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class OrderPlacedEvent extends DomainEvent {
  constructor(
    public readonly orderId: OrderId,
    public readonly portfolioId: PortfolioId,
    public readonly securityId: SecurityId,
    public readonly side: OrderSide,
    public readonly orderType: OrderType,
    public readonly quantity: Quantity,
    public readonly price: Money | null,
    public readonly userId: UserId
  ) {
    super('OrderPlaced', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.orderId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      orderId: this.orderId.value,
      portfolioId: this.portfolioId.value,
      securityId: this.securityId.value,
      side: this.side.value,
      orderType: this.orderType.value,
      quantity: this.quantity.value,
      price: this.price?.value,
      userId: this.userId.value,
    };
  }
}

class OrderFilledEvent extends DomainEvent {
  constructor(
    public readonly orderId: OrderId,
    public readonly portfolioId: PortfolioId,
    public readonly securityId: SecurityId,
    public readonly side: OrderSide,
    public readonly filledQuantity: Quantity,
    public readonly averagePrice: Money,
    public readonly totalValue: Money,
    public readonly commission: Money
  ) {
    super('OrderFilled', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.orderId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      orderId: this.orderId.value,
      portfolioId: this.portfolioId.value,
      securityId: this.securityId.value,
      side: this.side.value,
      filledQuantity: this.filledQuantity.value,
      averagePrice: this.averagePrice.value,
      totalValue: this.totalValue.value,
      commission: this.commission.value,
    };
  }
}

class OrderCancelledEvent extends DomainEvent {
  constructor(
    public readonly orderId: OrderId,
    public readonly cancelledAt: DateTime,
    public readonly reason: string,
    public readonly filledQuantity: Quantity
  ) {
    super('OrderCancelled', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.orderId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      orderId: this.orderId.value,
      cancelledAt: this.cancelledAt.toISO(),
      reason: this.reason,
      filledQuantity: this.filledQuantity.value,
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// DIVIDEND EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class DividendReceivedEvent extends DomainEvent {
  constructor(
    public readonly dividendId: DividendId,
    public readonly portfolioId: PortfolioId,
    public readonly securityId: SecurityId,
    public readonly amount: Money,
    public readonly currency: CurrencyCode,
    public readonly payDate: DateTime
  ) {
    super('DividendReceived', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.dividendId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      dividendId: this.dividendId.value,
      portfolioId: this.portfolioId.value,
      securityId: this.securityId.value,
      amount: this.amount.value,
      currency: this.currency.value,
      payDate: this.payDate.toISO(),
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// TAX EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class CapitalGainRealizedEvent extends DomainEvent {
  constructor(
    public readonly saleTransactionId: TransactionId,
    public readonly portfolioId: PortfolioId,
    public readonly securityId: SecurityId,
    public readonly quantity: Quantity,
    public readonly proceeds: Money,
    public readonly costBasis: Money,
    public readonly gainLoss: Money,
    public readonly isLongTerm: boolean,
    public readonly taxYear: number
  ) {
    super('CapitalGainRealized', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.saleTransactionId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      saleTransactionId: this.saleTransactionId.value,
      portfolioId: this.portfolioId.value,
      securityId: this.securityId.value,
      quantity: this.quantity.value,
      proceeds: this.proceeds.value,
      costBasis: this.costBasis.value,
      gainLoss: this.gainLoss.value,
      isLongTerm: this.isLongTerm,
      taxYear: this.taxYear,
    };
  }
}

class WashSaleDetectedEvent extends DomainEvent {
  constructor(
    public readonly saleTransactionId: TransactionId,
    public readonly replacementTransactionId: TransactionId,
    public readonly securityId: SecurityId,
    public readonly disallowedLoss: Money,
    public readonly windowEndDate: DateTime
  ) {
    super('WashSaleDetected', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.saleTransactionId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      saleTransactionId: this.saleTransactionId.value,
      replacementTransactionId: this.replacementTransactionId.value,
      securityId: this.securityId.value,
      disallowedLoss: this.disallowedLoss.value,
      windowEndDate: this.windowEndDate.toISO(),
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// REBALANCE EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class RebalanceTriggeredEvent extends DomainEvent {
  constructor(
    public readonly rebalancePlanId: string,
    public readonly portfolioId: PortfolioId,
    public readonly triggerType: 'SCHEDULED' | 'THRESHOLD' | 'MANUAL',
    public readonly currentDrift: Percentage,
    public readonly threshold: Percentage
  ) {
    super('RebalanceTriggered', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.rebalancePlanId;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      rebalancePlanId: this.rebalancePlanId,
      portfolioId: this.portfolioId.value,
      triggerType: this.triggerType,
      currentDrift: this.currentDrift.toPercent(),
      threshold: this.threshold.toPercent(),
    };
  }
}

class RebalanceCompletedEvent extends DomainEvent {
  constructor(
    public readonly rebalancePlanId: string,
    public readonly portfolioId: PortfolioId,
    public readonly tradesExecuted: number,
    public readonly totalBuyValue: Money,
    public readonly totalSellValue: Money,
    public readonly newDrift: Percentage,
    public readonly estimatedTaxImpact: Money
  ) {
    super('RebalanceCompleted', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.rebalancePlanId;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      rebalancePlanId: this.rebalancePlanId,
      portfolioId: this.portfolioId.value,
      tradesExecuted: this.tradesExecuted,
      totalBuyValue: this.totalBuyValue.value,
      totalSellValue: this.totalSellValue.value,
      newDrift: this.newDrift.toPercent(),
      estimatedTaxImpact: this.estimatedTaxImpact.value,
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// ALERT EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class AlertTriggeredEvent extends DomainEvent {
  constructor(
    public readonly alertId: AlertId,
    public readonly alertType: AlertType,
    public readonly severity: AlertSeverity,
    public readonly title: string,
    public readonly message: string,
    public readonly triggeredAt: DateTime,
    public readonly triggerValue: any
  ) {
    super('AlertTriggered', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.alertId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      alertId: this.alertId.value,
      alertType: this.alertType.value,
      severity: this.severity.value,
      title: this.title,
      message: this.message,
      triggeredAt: this.triggeredAt.toISO(),
      triggerValue: this.triggerValue,
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════
// USER EVENTS
// ═══════════════════════════════════════════════════════════════════════════

class UserRegisteredEvent extends DomainEvent {
  constructor(
    public readonly userId: UserId,
    public readonly email: Email,
    public readonly registeredAt: DateTime
  ) {
    super('UserRegistered', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.userId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      userId: this.userId.value,
      email: this.email.value,
      registeredAt: this.registeredAt.toISO(),
    };
  }
}

class UserLoggedInEvent extends DomainEvent {
  constructor(
    public readonly userId: UserId,
    public readonly sessionId: string,
    public readonly ipAddress: string,
    public readonly userAgent: string
  ) {
    super('UserLoggedIn', DateTime.now());
  }
  
  getAggregateId(): string {
    return this.userId.value;
  }
  
  protected getPayload(): Record<string, any> {
    return {
      userId: this.userId.value,
      sessionId: this.sessionId,
      ipAddress: this.ipAddress,
      userAgent: this.userAgent,
    };
  }
}
```

---

## 7. Repositories

### 7.1 Repository Interfaces

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// REPOSITORY INTERFACES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Base repository interface
 */
interface Repository<TAggregate, TId> {
  findById(id: TId): Promise<TAggregate | null>;
  findAll(options?: FindOptions): Promise<TAggregate[]>;
  save(aggregate: TAggregate): Promise<void>;
  delete(id: TId): Promise<void>;
  exists(id: TId): Promise<boolean>;
}

/**
 * Repository with additional query capabilities
 */
interface QueryableRepository<TAggregate, TId, TQuery> extends Repository<TAggregate, TId> {
  findBy(query: TQuery): Promise<TAggregate[]>;
  findOneBy(query: TQuery): Promise<TAggregate | null>;
}

/**
 * Repository with aggregate-specific operations
 */
interface PortfolioRepository extends Repository<Portfolio, PortfolioId> {
  findByUserId(userId: UserId): Promise<Portfolio[]>;
  findByStatus(userId: UserId, status: PortfolioStatus): Promise<Portfolio[]>;
  findWithPositions(portfolioId: PortfolioId): Promise<Portfolio | null>;
  findByTargetAllocation(targetAllocationId: TargetAllocationId): Promise<Portfolio[]>;
}

interface PositionRepository extends Repository<Position, PositionId> {
  findByPortfolioId(portfolioId: PortfolioId): Promise<Position[]>;
  findBySecurityId(portfolioId: PortfolioId, securityId: SecurityId): Promise<Position | null>;
  findOpenPositions(portfolioId: PortfolioId): Promise<Position[]>;
  findByTransactionId(transactionId: TransactionId): Promise<Position | null>;
}

interface OrderRepository extends Repository<Order, OrderId> {
  findByPortfolioId(portfolioId: PortfolioId): Promise<Order[]>;
  findByStatus(status: OrderStatus): Promise<Order[]>;
  findPendingOrders(): Promise<Order[]>;
  findByDateRange(startDate: DateTime, endDate: DateTime): Promise<Order[]>;
  findBySecurityId(securityId: SecurityId): Promise<Order[]>;
}

interface TaxLotRepository extends Repository<TaxLot, TaxLotId> {
  findByPortfolioId(portfolioId: PortfolioId): Promise<TaxLot[]>;
  findBySecurityId(portfolioId: PortfolioId, securityId: SecurityId): Promise<TaxLot[]>;
  findOpenLots(portfolioId: PortfolioId, securityId: SecurityId): Promise<TaxLot[]>;
  findByTransactionId(transactionId: TransactionId): Promise<TaxLot[]>;
  findByTaxYear(portfolioId: PortfolioId, taxYear: number): Promise<TaxLot[]>;
}

interface SecurityRepository extends Repository<Security, SecurityId> {
  findBySymbol(symbol: string): Promise<Security | null>;
  findByType(type: SecurityType): Promise<Security[]>;
  findByExchange(exchangeCode: string): Promise<Security[]>;
  searchByName(query: string, limit?: number): Promise<Security[]>;
  findByIds(ids: SecurityId[]): Promise<Security[]>;
}

interface AlertRepository extends Repository<Alert, AlertId> {
  findByUserId(userId: UserId): Promise<Alert[]>;
  findByType(userId: UserId, type: AlertType): Promise<Alert[]>;
  findTriggered(): Promise<Alert[]>;
  findByPortfolioId(portfolioId: PortfolioId): Promise<Alert[]>;
  findPendingAlerts(): Promise<Alert[]>;
}
```

### 7.2 Repository Implementation Pattern

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// REPOSITORY IMPLEMENTATION EXAMPLE: Portfolio Repository
// ═══════════════════════════════════════════════════════════════════════════

class PortfolioRepositoryImpl implements PortfolioRepository {
  private readonly entityManager: EntityManager;
  private readonly eventBus: EventBus;
  
  constructor(
    entityManager: EntityManager,
    eventBus: EventBus
  ) {
    this.entityManager = entityManager;
    this.eventBus = eventBus;
  }
  
  async findById(id: PortfolioId): Promise<Portfolio | null> {
    const entity = await this.entityManager.findOne(PortfolioEntity, {
      where: { id: id.value },
    });
    
    if (!entity) {
      return null;
    }
    
    return this.mapToDomain(entity);
  }
  
  async findByUserId(userId: UserId): Promise<Portfolio[]> {
    const entities = await this.entityManager.find(PortfolioEntity, {
      where: { userId: userId.value },
      order: { createdAt: 'DESC' },
    });
    
    return Promise.all(entities.map(e => this.mapToDomain(e)));
  }
  
  async findByStatus(userId: UserId, status: PortfolioStatus): Promise<Portfolio[]> {
    const entities = await this.entityManager.find(PortfolioEntity, {
      where: {
        userId: userId.value,
        status: status.value,
      },
      order: { createdAt: 'DESC' },
    });
    
    return Promise.all(entities.map(e => this.mapToDomain(e)));
  }
  
  async findWithPositions(portfolioId: PortfolioId): Promise<Portfolio | null> {
    const entity = await this.entityManager.findOne(PortfolioEntity, {
      where: { id: portfolioId.value },
      relations: ['positions', 'positions.lots'],
    });
    
    if (!entity) {
      return null;
    }
    
    return this.mapToDomain(entity, { loadPositions: true });
  }
  
  async save(portfolio: Portfolio): Promise<void> {
    const entity = this.mapToEntity(portfolio);
    
    await this.entityManager.transaction(async (tx) => {
      await tx.save(PortfolioEntity, entity);
      
      // Publish domain events
      const events = portfolio.pullDomainEvents();
      for (const event of events) {
        await this.eventBus.publish(event);
      }
    });
  }
  
  async delete(id: PortfolioId): Promise<void> {
    await this.entityManager.delete(PortfolioEntity, { id: id.value });
  }
  
  async exists(id: PortfolioId): Promise<boolean> {
    const count = await this.entityManager.count(PortfolioEntity, {
      where: { id: id.value },
    });
    return count > 0;
  }
  
  // ─── Mapping Methods ──────────────────────────────────────────────────────
  
  private async mapToDomain(
    entity: PortfolioEntity,
    options?: { loadPositions?: boolean }
  ): Promise<Portfolio> {
    const portfolio = new Portfolio({
      id: entity.id,
      userId: entity.userId,
      name: entity.name,
      description: entity.description,
      currency: entity.currency,
      status: entity.status,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
    
    // Load positions if needed
    if (options?.loadPositions && entity.positions) {
      for (const positionEntity of entity.positions) {
        const position = await this.mapPositionToDomain(positionEntity);
        portfolio.addPosition(position);
      }
    }
    
    // Load target allocation if exists
    if (entity.targetAllocation) {
      portfolio.setTargetAllocation(
        this.mapTargetAllocationToDomain(entity.targetAllocation)
      );
    }
    
    return portfolio;
  }
  
  private async mapPositionToDomain(entity: PositionEntity): Promise<Position> {
    const position = Position.create({
      id: entity.id,
      portfolioId: entity.portfolioId,
      securityId: entity.securityId,
      quantity: entity.quantity,
      averageCost: entity.averageCost,
      transactionId: entity.transactionId,
    });
    
    // Load lots
    if (entity.lots) {
      for (const lotEntity of entity.lots) {
        position.addLot(PositionLot.create({
          id: lotEntity.id,
          positionId: position.id,
          quantity: lotEntity.quantity,
          costBasis: lotEntity.costBasis,
          acquisitionDate: lotEntity.acquisitionDate,
          transactionId: lotEntity.transactionId,
        }));
      }
    }
    
    return position;
  }
  
  private mapTargetAllocationToDomain(entity: TargetAllocationEntity): TargetAllocation {
    return TargetAllocation.create({
      id: entity.id,
      portfolioId: entity.portfolioId,
      name: entity.name,
      items: entity.items.map(item => ({
        securityId: item.securityId,
        percentage: item.percentage,
      })),
    });
  }
  
  private mapToEntity(portfolio: Portfolio): PortfolioEntity {
    const entity = new PortfolioEntity();
    
    entity.id = portfolio.id.value;
    entity.userId = portfolio.userId.value;
    entity.name = portfolio.name;
    entity.description = portfolio.description;
    entity.currency = portfolio.currency.value;
    entity.status = portfolio.status.value;
    entity.createdAt = portfolio.createdAt;
    entity.updatedAt = portfolio.updatedAt;
    
    // Map positions
    entity.positions = portfolio.getPositions().map(p => {
      const posEntity = new PositionEntity();
      posEntity.id = p.id.value;
      posEntity.portfolioId = p.portfolioId.value;
      posEntity.securityId = p.securityId.value;
      posEntity.quantity = p.quantity.value;
      posEntity.averageCost = p.averageCost.value;
      return posEntity;
    });
    
    return entity;
  }
}
```

---

## 8. Domain Commands & Queries

### 8.1 Command/Query Pattern

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// COMMAND & QUERY HANDLERS
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Base Command Handler
 */
abstract class CommandHandler<C extends Command, R = void> {
  abstract handle(command: C): Promise<R>;
}

/**
 * Base Query Handler
 */
abstract class QueryHandler<Q extends Query, R> {
  abstract handle(query: Q): Promise<R>;
}

// ─── Commands ────────────────────────────────────────────────────────────────

// Create Portfolio Command
interface CreatePortfolioCommand {
  readonly userId: string;
  readonly name: string;
  readonly description?: string;
  readonly currency: string;
  readonly targetAllocation?: {
    name: string;
    items: { securityId: string; percentage: number }[];
  };
}

class CreatePortfolioCommandHandler 
  implements CommandHandler<CreatePortfolioCommand, PortfolioId> {
  
  constructor(
    private readonly portfolioRepository: PortfolioRepository,
    private readonly securityRepository: SecurityRepository,
    private readonly eventBus: EventBus
  ) {}
  
  async handle(command: CreatePortfolioCommand): Promise<PortfolioId> {
    // Validate user exists
    // Validate currency is supported
    // Validate target allocation if provided
    
    // Create portfolio
    const portfolio = Portfolio.create({
      userId: new UserId(command.userId),
      name: command.name,
      description: command.description,
      currency: new CurrencyCode(command.currency),
    });
    
    // Set target allocation if provided
    if (command.targetAllocation) {
      const allocation = TargetAllocation.create({
        portfolioId: portfolio.id,
        name: command.targetAllocation.name,
        items: command.targetAllocation.items.map(item => ({
          securityId: new SecurityId(item.securityId),
          percentage: Percentage.fromPercent(item.percentage),
        })),
      });
      portfolio.setTargetAllocation(allocation);
    }
    
    // Save
    await this.portfolioRepository.save(portfolio);
    
    // Publish events
    const events = portfolio.pullDomainEvents();
    for (const event of events) {
      await this.eventBus.publish(event);
    }
    
    return portfolio.id;
  }
}

// Place Order Command
interface PlaceOrderCommand {
  readonly userId: string;
  readonly portfolioId: string;
  readonly accountId: string;
  readonly securityId: string;
  readonly side: 'BUY' | 'SELL';
  readonly orderType: 'MARKET' | 'LIMIT' | 'STOP';
  readonly quantity: number;
  readonly price?: number;
  readonly stopPrice?: number;
  readonly timeInForce: 'DAY' | 'GTC' | 'IOC' | 'FOK';
}

class PlaceOrderCommandHandler 
  implements CommandHandler<PlaceOrderCommand, OrderId> {
  
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly portfolioRepository: PortfolioRepository,
    private readonly securityRepository: SecurityRepository,
    private readonly accountRepository: AccountRepository,
    private readonly marketDataService: MarketDataService,
    private readonly eventBus: EventBus
  ) {}
  
  async handle(command: PlaceOrderCommand): Promise<OrderId> {
    // 1. Validate portfolio ownership
    const portfolio = await this.portfolioRepository.findById(
      new PortfolioId(command.portfolioId)
    );
    
    if (!portfolio || portfolio.userId.value !== command.userId) {
      throw new UnauthorizedException('Portfolio not found or access denied');
    }
    
    // 2. Validate security exists
    const security = await this.securityRepository.findById(
      new SecurityId(command.securityId)
    );
    
    if (!security) {
      throw new ValidationException('Security not found');
    }
    
    // 3. Validate account
    const account = await this.accountRepository.findById(
      new AccountId(command.accountId)
    );
    
    if (!account || account.userId.value !== command.userId) {
      throw new ValidationException('Account not found');
    }
    
    // 4. Validate order parameters
    if (command.orderType === 'LIMIT' && !command.price) {
      throw new ValidationException('Limit order requires price');
    }
    
    if (command.orderType === 'STOP' && !command.stopPrice) {
      throw new ValidationException('Stop order requires stop price');
    }
    
    // 5. Check sufficient funds (for BUY orders)
    if (command.side === 'BUY') {
      const price = command.price 
        ? Money.fromNumber(command.price, security.currency)
        : await this.marketDataService.getLatestPrice(security.id);
      
      const orderValue = price.multiply(Quantity.fromNumber(command.quantity));
      const availableBalance = account.getAvailableBalance();
      
      if (orderValue.greaterThan(availableBalance)) {
        throw new InsufficientFundsException(
          `Insufficient funds. Required: ${orderValue.format()}, Available: ${availableBalance.format()}`
        );
      }
    }
    
    // 6. Check sufficient holdings (for SELL orders)
    if (command.side === 'SELL') {
      const position = portfolio.getPosition(new SecurityId(command.securityId));
      
      if (!position || position.quantity.value < command.quantity) {
        throw new ValidationException('Insufficient holdings');
      }
    }
    
    // 7. Create order
    let order: Order;
    const quantity = Quantity.fromNumber(command.quantity);
    const currency = security.currency;
    
    switch (command.orderType) {
      case 'MARKET':
        order = Order.createMarketOrder({
          portfolioId: new PortfolioId(command.portfolioId),
          accountId: new AccountId(command.accountId),
          userId: new UserId(command.userId),
          securityId: new SecurityId(command.securityId),
          orderSide: OrderSide.Buy, // Will be set below
          quantity,
          timeInForce: TimeInForce[command.timeInForce],
        });
        break;
        
      case 'LIMIT':
        order = Order.createLimitOrder({
          portfolioId: new PortfolioId(command.portfolioId),
          accountId: new AccountId(command.accountId),
          userId: new UserId(command.userId),
          securityId: new SecurityId(command.securityId),
          orderSide: command.side === 'BUY' ? OrderSide.Buy : OrderSide.Sell,
          quantity,
          price: Money.fromNumber(command.price!, currency),
          timeInForce: TimeInForce[command.timeInForce],
        });
        break;
        
      case 'STOP':
        order = Order.createStopOrder({
          portfolioId: new PortfolioId(command.portfolioId),
          accountId: new AccountId(command.accountId),
          userId: new UserId(command.userId),
          securityId: new SecurityId(command.securityId),
          orderSide: command.side === 'BUY' ? OrderSide.Buy : OrderSide.Sell,
          quantity,
          stopPrice: Money.fromNumber(command.stopPrice!, currency),
          timeInForce: TimeInForce[command.timeInForce],
        });
        break;
    }
    
    // 8. Save order
    await this.orderRepository.save(order);
    
    // 9. Publish events
    const events = order.pullDomainEvents();
    for (const event of events) {
      await this.eventBus.publish(event);
    }
    
    return order.id;
  }
}

// ─── Queries ─────────────────────────────────────────────────────────────────

// Get Portfolio Summary Query
interface GetPortfolioSummaryQuery {
  readonly portfolioId: string;
  readonly userId: string;
}

interface PortfolioSummaryDTO {
  readonly id: string;
  readonly name: string;
  readonly currency: string;
  readonly status: string;
  readonly totalValue: {
    amount: number;
    currency: string;
    formatted: string;
  };
  readonly totalCost: {
    amount: number;
    currency: string;
    formatted: string;
  };
  readonly unrealizedGainLoss: {
    amount: number;
    percentage: number;
    formatted: string;
  };
  readonly dayChange: {
    amount: number;
    percentage: number;
    formatted: string;
  };
  readonly positions: PositionSummaryDTO[];
  readonly targetAllocation?: TargetAllocationDTO;
  readonly drift?: {
    maxDrift: number;
    isRebalancingNeeded: boolean;
  };
  readonly performance: {
    ytd: number;
    oneYear: number;
    threeYear: number;
    sinceInception: number;
  };
}

class GetPortfolioSummaryQueryHandler 
  implements QueryHandler<GetPortfolioSummaryQuery, PortfolioSummaryDTO> {
  
  constructor(
    private readonly portfolioRepository: PortfolioRepository,
    private readonly securityPriceService: SecurityPriceService,
    private readonly performanceService: PerformanceCalculationService
  ) {}
  
  async handle(query: GetPortfolioSummaryQuery): Promise<PortfolioSummaryDTO> {
    const portfolio = await this.portfolioRepository.findWithPositions(
      new PortfolioId(query.portfolioId)
    );
    
    if (!portfolio || portfolio.userId.value !== query.userId) {
      throw new NotFoundException('Portfolio not found');
    }
    
    // Get current prices for all positions
    const positions = portfolio.getPositions();
    const securityIds = positions.map(p => p.securityId);
    const currentPrices = await this.securityPriceService.getLatestPrices(securityIds);
    
    // Calculate totals
    let totalValue = Money.zero(portfolio.currency);
    let totalCost = Money.zero(portfolio.currency);
    const positionSummaries: PositionSummaryDTO[] = [];
    
    for (const position of positions) {
      const currentPrice = currentPrices.get(position.securityId);
      const positionValue = position.getCurrentValue(currentPrice);
      const positionCost = position.averageCost.multiply(position.quantity);
      
      totalValue = totalValue.add(positionValue);
      totalCost = totalCost.add(positionCost);
      
      positionSummaries.push({
        id: position.id.value,
        securityId: position.securityId.value,
        securityName: 'Security', // Would get from security entity
        quantity: position.quantity.value,
        averageCost: position.averageCost.value,
        currentPrice: currentPrice?.value || 0,
        currentValue: positionValue.value,
        unrealizedGainLoss: positionValue.subtract(positionCost).value,
        unrealizedGainLossPercent: positionCost.isZero() 
          ? 0 
          : (positionValue.subtract(positionCost)).divide(positionCost).value * 100,
        weight: 0, // Calculate after we have total value
      });
    }
    
    // Calculate weights
    for (const summary of positionSummaries) {
      summary.weight = totalValue.isZero() 
        ? 0 
        : (summary.currentValue / totalValue.value) * 100;
    }
    
    // Calculate unrealized gain/loss
    const unrealizedGainLoss = totalValue.subtract(totalCost);
    const unrealizedGainLossPercent = totalCost.isZero() 
      ? Percentage.zero()
      : Percentage.fromDecimal(unrealizedGainLoss.divide(totalCost));
    
    // Calculate drift if target allocation exists
    const targetAllocation = portfolio.getTargetAllocation();
    let drift = undefined;
    
    if (targetAllocation) {
      const driftReport = portfolio.calculateDrift();
      drift = {
        maxDrift: driftReport.maxDrift.toPercent(),
        isRebalancingNeeded: driftReport.isRebalancingNeeded,
      };
    }
    
    // Get performance metrics
    const performance = await this.performanceService.getPerformanceMetrics(
      portfolio.id
    );
    
    return {
      id: portfolio.id.value,
      name: portfolio.name,
      currency: portfolio.currency.value,
      status: portfolio.status.value,
      totalValue: {
        amount: totalValue.value,
        currency: totalValue.currency.value,
        formatted: totalValue.format(),
      },
      totalCost: {
        amount: totalCost.value,
        currency: totalCost.currency.value,
        formatted: totalCost.format(),
      },
      unrealizedGainLoss: {
        amount: unrealizedGainLoss.value,
        percentage: unrealizedGainLossPercent.toPercent(),
        formatted: unrealizedGainLoss.format(),
      },
      dayChange: {
        amount: 0, // Would calculate from previous day
        percentage: 0,
        formatted: '0đ',
      },
      positions: positionSummaries,
      targetAllocation: targetAllocation ? {
        id: targetAllocation.id.value,
        name: targetAllocation.name,
        items: targetAllocation.items.map(item => ({
          securityId: item.securityId.value,
          targetPercentage: item.percentage.toPercent(),
        })),
      } : undefined,
      drift,
      performance,
    };
  }
}

// Get Tax Lots Query
interface GetTaxLotsQuery {
  readonly portfolioId: string;
  readonly userId: string;
  readonly securityId?: string;
  readonly status?: 'OPEN' | 'PARTIALLY_SOLD' | 'CLOSED';
  readonly isLongTerm?: boolean;
}

interface TaxLotDTO {
  readonly id: string;
  readonly securityId: string;
  readonly acquisitionDate: string;
  readonly quantity: number;
  readonly remainingQuantity: number;
  readonly costBasis: {
    total: number;
    perShare: number;
  };
  readonly holdingPeriodDays: number;
  readonly isLongTerm: boolean;
  readonly unrealizedGainLoss: {
    amount: number;
    percentage: number;
    isGain: boolean;
  };
  readonly sales: {
    date: string;
    quantity: number;
    proceeds: number;
    gainLoss: number;
    isLongTerm: boolean;
  }[];
}

class GetTaxLotsQueryHandler 
  implements QueryHandler<GetTaxLotsQuery, TaxLotDTO[]> {
  
  constructor(
    private readonly taxLotRepository: TaxLotRepository,
    private readonly securityPriceService: SecurityPriceService
  ) {}
  
  async handle(query: GetTaxLotsQuery): Promise<TaxLotDTO[]> {
    // Verify portfolio ownership
    // Build query conditions
    
    let lots: TaxLot[];
    
    if (query.securityId) {
      lots = await this.taxLotRepository.findBySecurityId(
        new PortfolioId(query.portfolioId),
        new SecurityId(query.securityId)
      );
    } else {
      lots = await this.taxLotRepository.findByPortfolioId(
        new PortfolioId(query.portfolioId)
      );
    }
    
    // Filter by status
    if (query.status) {
      lots = lots.filter(lot => lot.status.value === query.status);
    }
    
    // Filter by holding period
    if (query.isLongTerm !== undefined) {
      lots = lots.filter(lot => lot.isLongTerm === query.isLongTerm);
    }
    
    // Get current prices
    const securityIds = [...new Set(lots.map(l => l.securityId))];
    const currentPrices = await this.securityPriceService.getLatestPrices(securityIds);
    
    // Map to DTOs
    return lots.map(lot => {
      const currentPrice = currentPrices.get(lot.securityId);
      const unrealized = lot.calculateUnrealizedGainLoss(currentPrice!);
      
      return {
        id: lot.id.value,
        securityId: lot.securityId.value,
        acquisitionDate: lot.acquisitionDate.toISOString(),
        quantity: lot.quantity.value,
        remainingQuantity: lot.getRemainingQuantity().value,
        costBasis: {
          total: lot.costBasis.multiply(lot.quantity).value,
          perShare: lot.costBasis.value,
        },
        holdingPeriodDays: lot.holdingPeriodDays,
        isLongTerm: lot.isLongTerm,
        unrealizedGainLoss: {
          amount: unrealized.value,
          percentage: lot.costBasis.multiply(lot.getRemainingQuantity()).isZero()
            ? 0
            : unrealized.divide(
                lot.costBasis.multiply(lot.getRemainingQuantity())
              ).value * 100,
          isGain: unrealized.isPositive(),
        },
        sales: lot.getSales().map(sale => ({
          date: sale.saleDate.toISOString(),
          quantity: sale.quantity.value,
          proceeds: sale.proceeds.value,
          gainLoss: sale.adjustedGainLoss.value,
          isLongTerm: sale.isLongTerm,
        })),
      };
    });
  }
}
```

---

## Appendix A: Base Classes

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// BASE CLASSES
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Base class for all domain entities
 */
abstract class Entity {
  abstract readonly id: any;
  
  equals(other: Entity): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    
    if (this.constructor !== other.constructor) {
      return false;
    }
    
    return this.id.equals(other.id);
  }
  
  toString(): string {
    return `${this.constructor.name} [id=${this.id}]`;
  }
}

/**
 * Base class for aggregate roots
 */
abstract class AggregateRoot extends Entity {
  private _domainEvents: DomainEvent[] = [];
  
  addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }
  
  pullDomainEvents(): DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }
  
  clearDomainEvents(): void {
    this._domainEvents = [];
  }
}

/**
 * Base class for value objects
 */
abstract class ValueObject<T> {
  constructor(protected readonly _value: T) {
    this.validate();
  }
  
  get value(): T {
    return this._value;
  }
  
  protected validate(): void {
    // Override in subclasses for validation
  }
  
  equals(other: ValueObject<T>): boolean {
    if (other === null || other === undefined) {
      return false;
    }
    
    if (this.constructor !== other.constructor) {
      return false;
    }
    
    return this.getEqualityComponents().every((component, index) => {
      const otherComponent = other.getEqualityComponents()[index];
      return this.equalsValue(component, otherComponent);
    });
  }
  
  protected abstract getEqualityComponents(): any[];
  
  private equalsValue(a: any, b: any): boolean {
    if (a === b) return true;
    if (a === null || b === null) return false;
    if (typeof a.equals === 'function') {
      return a.equals(b);
    }
    return a === b;
  }
}

/**
 * Base class for enumerations
 */
class Enumeration {
  protected constructor(public readonly value: string) {
    if (new.target === Enumeration) {
      throw new Error('Cannot instantiate Enumeration directly');
    }
  }
  
  equals(other: Enumeration): boolean {
    return this.value === other.value;
  }
  
  toString(): string {
    return this.value;
  }
  
  static getValues<T extends Enumeration>(ctor: new (v: string) => T): T[] {
    return Object.keys(ctor.prototype)
      .filter(key => ctor.prototype[key] instanceof ctor)
      .map(key => ctor.prototype[key]);
  }
}

/**
 * Generic ID wrapper
 */
abstract class EntityId<T = string> {
  constructor(public readonly value: T) {
    if (!value) {
      throw new Error('ID cannot be null or empty');
    }
  }
  
  equals(other: EntityId<T>): boolean {
    return this.value === other.value;
  }
}

// Concrete ID types
class PortfolioId extends EntityId {}
class PositionId extends EntityId {}
class OrderId extends EntityId {}
class SecurityId extends EntityId {}
class UserId extends EntityId {}
class TransactionId extends EntityId {}
class LotId extends EntityId {}
class TaxLotId extends EntityId {}
class AlertId extends EntityId {}
class AccountId extends EntityId {}

// Value ID types
class CurrencyCode extends ValueObject<string> {
  constructor(value: string) {
    super(value.toUpperCase());
  }
}

class CountryCode extends ValueObject<string> {
  constructor(value: string) {
    super(value.toUpperCase());
  }
}
```

---

## Appendix B: Exception Types

```typescript
// ═══════════════════════════════════════════════════════════════════════════
// DOMAIN EXCEPTIONS
// ═══════════════════════════════════════════════════════════════════════════

class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
  }
}

class BusinessRuleViolation extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'BusinessRuleViolation';
  }
}

class ValueObjectViolation extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'ValueObjectViolation';
  }
}

class EntityNotFoundException extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'EntityNotFoundException';
  }
}

class AggregateNotFoundException extends EntityNotFoundException {
  constructor(aggregateType: string, id: string) {
    super(`${aggregateType} with id ${id} not found`);
    this.name = 'AggregateNotFoundException';
  }
}

class InvalidStateTransitionException extends DomainException {
  constructor(entity: string, currentState: string, attemptedAction: string) {
    super(
      `Cannot perform '${attemptedAction}' on ${entity} in state '${currentState}'`
    );
    this.name = 'InvalidStateTransitionException';
  }
}

class ConcurrencyException extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'ConcurrencyException';
  }
}
```

---

**Document End - DOMAIN_DESIGN.md**

*This completes the Domain Model Design following DDD principles.*
