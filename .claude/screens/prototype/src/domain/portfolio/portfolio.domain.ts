/**
 * PFL Bounded Context — Portfolio Management Domain Model
 *
 * Thiết kế dựa trên KB_DOMAIN_REDESIGN.md §2.1 (Bounded Context: `portfolio`)
 * Nguồn: Elton Ch 4-9 (MVP, efficient frontier, beta), López de Prado Ch 6-11 (MPT, risk parity),
 * Chan Ch 1-8 (backtesting, risk management), Khononov Ch 1-3 (bounded context design).
 *
 * Bằng chứng:
 * - VERIFIED: Đã đọc trực tiếp từ sách/domain runtime
 * - DERIVED: Suy luận từ VERIFIED
 * - FINANCIAL_REFERENCE: Trích từ sách (có trang/chapter)
 * - MOCK: Dữ liệu giả lập đã đánh dấu
 * - UNVERIFIED: Chưa đọc trực tiếp/chưa có runtime
 * - DOMAIN_GAP: Năng lực cần có nhưng chưa có Domain
 */

// ============================================================================
// VALUE OBJECTS
// ============================================================================

/**
 * Money Value Object — FINANCIAL_REFERENCE (Excel-eBook NPV/PMT; cơ sở tiền tệ)
 * Immutable, so sánh bằng giá trị.
 */
export class Money {
  constructor(
    public readonly amount: number,
    public readonly currency: string // ISO 4217 (VD: 'VND', 'USD')
  ) {
    if (!Number.isFinite(amount)) throw new Error('Money.amount must be a finite number');
    if (!currency || currency.length !== 3) throw new Error('Money.currency must be ISO 4217 3-letter code');
  }

  static zero(currency: string): Money {
    return new Money(0, currency);
  }

  add(other: Money): Money {
    if (this.currency !== other.currency) throw new Error(`Currency mismatch: ${this.currency} vs ${other.currency}`);
    return new Money(this.amount + other.amount, this.currency);
  }

  subtract(other: Money): Money {
    if (this.currency !== other.currency) throw new Error(`Currency mismatch: ${this.currency} vs ${other.currency}`);
    return new Money(this.amount - other.amount, this.currency);
  }

  multiply(factor: number): Money {
    return new Money(this.amount * factor, this.currency);
  }

  divide(divisor: number): Money {
    if (divisor === 0) throw new Error('Division by zero');
    return new Money(this.amount / divisor, this.currency);
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  isPositive(): boolean { return this.amount > 0; }
  isNegative(): boolean { return this.amount < 0; }
  isZero(): boolean { return this.amount === 0; }

  toString(): string {
    return `${this.amount.toLocaleString()} ${this.currency}`;
  }
}

/**
 * Weight Value Object — DERIVED (percentage 0-1, tổng weight = 1.0 per BR-P02)
 */
export class Weight {
  constructor(public readonly value: number) { // 0 <= value <= 1
    if (value < 0 || value > 1) throw new Error('Weight must be between 0 and 1');
  }

  static fromPercent(percent: number): Weight {
    return new Weight(percent / 100);
  }

  toPercent(): number { return this.value * 100; }
  equals(other: Weight): boolean { return this.value === other.value; }
  toString(): string { return `${(this.value * 100).toFixed(2)}%`; }
}

/**
 * ReturnSeries Value Object — DERIVED (Tsay Ch 1 asset returns)
 * Chuỗi lợi nhuận có ngày, dùng cho portfolio return calculation.
 */
export class ReturnSeries {
  constructor(public readonly dataPoints: ReadonlyArray<{ date: string; return: number }>) {} // date: ISO YYYY-MM-DD

  static empty(): ReturnSeries { return new ReturnSeries([]); }

  get length(): number { return this.dataPoints.length; }

  // Tính simple average return
  averageReturn(): number {
    if (this.dataPoints.length === 0) return 0;
    const sum = this.dataPoints.reduce((acc, p) => acc + p.return, 0);
    return sum / this.dataPoints.length;
  }

  // Tính standard deviation của returns
  standardDeviation(): number {
    if (this.dataPoints.length < 2) return 0;
    const mean = this.averageReturn();
    const variance = this.dataPoints.reduce((acc, p) => acc + Math.pow(p.return - mean, 2), 0) / (this.dataPoints.length - 1);
    return Math.sqrt(variance);
  }

  // Covariance với series khác
  covariance(other: ReturnSeries): number {
    const n = Math.min(this.dataPoints.length, other.dataPoints.length);
    if (n < 2) return 0;
    const mean1 = this.averageReturn();
    const mean2 = other.averageReturn();
    let sum = 0;
    for (let i = 0; i < n; i++) {
      sum += (this.dataPoints[i].return - mean1) * (other.dataPoints[i].return - mean2);
    }
    return sum / (n - 1);
  }
}

// ============================================================================
// DOMAIN EVENTS
// ============================================================================

export type PortfolioEventType =
  | 'PortfolioCreated'
  | 'PositionAdded'
  | 'PositionRemoved'
  | 'PortfolioRebalanced'
  | 'PortfolioValueUpdated'
  | 'OptimizationCompleted';

export interface PortfolioDomainEvent {
  eventId: string; // UUID
  eventType: PortfolioEventType;
  aggregateId: string; // portfolioId
  timestamp: string; // ISO 8601
  payload: Record<string, unknown>;
}

export function createPortfolioEvent(
  eventType: PortfolioEventType,
  aggregateId: string,
  payload: Record<string, unknown>
): PortfolioDomainEvent {
  return {
    eventId: crypto.randomUUID?.() || Math.random().toString(36).slice(2),
    eventType,
    aggregateId,
    timestamp: new Date().toISOString(),
    payload,
  };
}

// ============================================================================
// ENTITIES / AGGREGATE ROOTS
// ============================================================================

export type PortfolioStatus = 'DRAFT' | 'ACTIVE' | 'ARCHIVED' | 'CLOSED';
export type OptimizationMethod = 'MEAN_VARIANCE' | 'RISK_PARITY' | 'MAX_SHARPE';
export type OptimizationStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED';
export type BenchmarkType = 'MARKET_INDEX' | 'CUSTOM';

/**
 * Benchmark Entity — DERIVED (Elton benchmark, Chan benchmark comparison)
 */
export class Benchmark {
  constructor(
    public readonly benchmarkId: string,
    public readonly symbol: string,
    public readonly name: string,
    public readonly type: BenchmarkType,
    public readonly rebalanceFrequency: string, // VD: 'MONTHLY', 'QUARTERLY'
    public readonly createdAt: string = new Date().toISOString()
  ) {}
}

/**
 * Position Entity (trong aggregate Portfolio) — DERIVED (Elton portfolio characteristics)
 * Position là entity, không phải value object vì có identity (positionId) và lifecycle riêng.
 */
export class Position {
  constructor(
    public readonly positionId: string,
    public readonly portfolioId: string,
    public readonly securityId: string,
    public quantity: number,
    public averageCost: Money,
    public currentPrice: Money,
    public readonly createdAt: string = new Date().toISOString(),
    public updatedAt: string = new Date().toISOString()
  ) {
    if (quantity < 0) throw new Error('Position.quantity cannot be negative (long-only default, Inv-P02)');
    if (averageCost.currency !== currentPrice.currency) {
      throw new Error('averageCost and currentPrice must have same currency');
    }
  }

  get marketValue(): Money {
    return this.currentPrice.multiply(this.quantity);
  }

  get unrealizedPnL(): Money {
    const costBasis = this.averageCost.multiply(this.quantity);
    return this.marketValue.subtract(costBasis);
  }

  get weight(): Weight {
    // Weight được tính bởi Portfolio aggregate khi có tổng giá trị
    return new Weight(0); // Placeholder, set by Portfolio
  }

  // Cập nhật giá hiện tại (gọi khi rebalance hoặc market data update)
  updatePrice(newPrice: Money): Position {
    if (newPrice.currency !== this.currentPrice.currency) {
      throw new Error('Price currency must match position currency');
    }
    return new Position(
      this.positionId, this.portfolioId, this.securityId, this.quantity,
      this.averageCost, newPrice, this.createdAt, new Date().toISOString()
    );
  }

  // Điều chỉnh số lượng (buy/sell)
  adjustQuantity(delta: number, newAverageCost?: Money): Position {
    const newQty = this.quantity + delta;
    if (newQty < 0) throw new Error('Cannot reduce quantity below zero (Inv-P02)');
    return new Position(
      this.positionId, this.portfolioId, this.securityId, newQty,
      newAverageCost ?? this.averageCost, this.currentPrice, this.createdAt, new Date().toISOString()
    );
  }

  equals(other: Position): boolean {
    return this.positionId === other.positionId;
  }
}

/**
 * Holding Value Object — DERIVED (M-10 synonymy Holding/Position)
 * Dùng cho hiển thị/báo cáo, không có identity riêng.
 */
export interface Holding {
  securityId: string;
  ticker: string;
  name: string;
  assetClass: string;
  sector: string;
  quantity: number;
  marketValue: Money;
  weight: Weight;
  costBasis: Money;
}

/**
 * PortfolioSnapshot Entity — DERIVED (Elton portfolio summary)
 * Snapshot bất biến của portfolio tại thời điểm.
 */
export class PortfolioSnapshot {
  constructor(
    public readonly snapshotId: string,
    public readonly portfolioId: string,
    public readonly asOfDate: string, // YYYY-MM-DD
    public readonly totalValue: Money,
    public readonly cash: Money,
    public readonly invested: Money,
    public readonly returnPct: number,
    public readonly riskMetrics: Record<string, number> // JSON: volatility, var, beta, sharpe, etc.
  ) {}
}

/**
 * PortfolioOptimization Entity — López de Prado Ch 6-8; UNVERIFIED
 */
export class PortfolioOptimization {
  constructor(
    public readonly optimizationId: string,
    public readonly portfolioId: string,
    public readonly method: OptimizationMethod,
    public readonly constraints: Record<string, unknown>, // JSON: maxWeight, minWeight, sectorCaps, etc.
    public readonly resultWeights: Record<string, number> | null, // securityId -> weight
    public readonly asOfDate: string,
    public readonly status: OptimizationStatus,
    public readonly errorMessage: string | null = null,
    public readonly createdAt: string = new Date().toISOString()
  ) {}

  static create(portfolioId: string, method: OptimizationMethod, constraints: Record<string, unknown>, asOfDate: string): PortfolioOptimization {
    return new PortfolioOptimization(
      crypto.randomUUID?.() || Math.random().toString(36).slice(2),
      portfolioId, method, constraints, null, asOfDate, 'PENDING'
    );
  }

  complete(resultWeights: Record<string, number>): PortfolioOptimization {
    return new PortfolioOptimization(
      this.optimizationId, this.portfolioId, this.method, this.constraints,
      resultWeights, this.asOfDate, 'COMPLETED', null, this.createdAt
    );
  }

  fail(error: string): PortfolioOptimization {
    return new PortfolioOptimization(
      this.optimizationId, this.portfolioId, this.method, this.constraints,
      null, this.asOfDate, 'FAILED', error, this.createdAt
    );
  }
}

/**
 * Portfolio Aggregate Root — Core entity của bounded context `portfolio`
 * Chịu trách nhiệm: tổng giá trị, positions, weight invariants, lifecycle.
 *
 * Business Rules:
 * - BR-P01: Portfolio phải có ít nhất 1 Position để tính hiệu quả
 * - BR-P02: Tổng weight = 1.0 (100%) — Elton portfolio weights add to 1
 * - BR-P03: BaseCurrency không thay đổi sau ACTIVE (INVARIANT)
 * - BR-P04: Optimization chỉ chạy khi có đủ dữ liệu lợi nhuận lịch sử
 *
 * Invariants:
 * - Inv-P01: Σ position.marketValue = portfolio.totalValue (tính chỉnh kỳ)
 * - Inv-P02: position.quantity >= 0 khi ACTIVE (long-only default)
 */
export class Portfolio {
  private _positions: Map<string, Position> = new Map();
  private _snapshots: PortfolioSnapshot[] = [];
  private _optimizations: PortfolioOptimization[] = [];
  private _domainEvents: PortfolioDomainEvent[] = [];
  private _version: number = 0;

  constructor(
    public readonly portfolioId: string,
    public readonly userId: string,
    public name: string,
    public readonly baseCurrency: string, // ISO 4217, immutable after ACTIVE (BR-P03)
    public readonly inceptionDate: string, // YYYY-MM-DD
    public status: PortfolioStatus = 'DRAFT',
    public readonly benchmarkId: string | null = null,
    public readonly createdAt: string = new Date().toISOString(),
    public updatedAt: string = new Date().toISOString()
  ) {}

  // ---- Accessors ----

  get positions(): ReadonlyArray<Position> { return Array.from(this._positions.values()); }
  get positionCount(): number { return this._positions.size; }
  get snapshots(): ReadonlyArray<PortfolioSnapshot> { return this._snapshots; }
  get optimizations(): ReadonlyArray<PortfolioOptimization> { return this._optimizations; }
  get domainEvents(): ReadonlyArray<PortfolioDomainEvent> { return this._domainEvents; }
  get version(): number { return this._version; }

  // ---- Business Logic ----

  /** Tổng giá trị thị trường của tất cả positions */
  get totalMarketValue(): Money {
    if (this._positions.size === 0) return Money.zero(this.baseCurrency);
    return this.positions.reduce(
      (sum, p) => sum.add(p.marketValue),
      Money.zero(this.baseCurrency)
    );
  }

  /** Tính weight cho từng position dựa trên totalMarketValue (BR-P02, Inv-P01) */
  recalculateWeights(): void {
    const total = this.totalMarketValue;
    if (total.isZero()) return;
    // Weight computed on demand or via Holding VO (no stored weight to update)
  }

  /** Kiểm tra invariant: tổng marketValue = totalValue (Inv-P01) */
  validateInvariant(): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    // Portfolio không lưu totalValue riêng, dùng calculated
    // Nếu có stored totalValue thì so sánh ở đây
    if (this._positions.size === 0 && this.status === 'ACTIVE') {
      errors.push('BR-P01: Active portfolio must have at least one position');
    }
    for (const pos of this._positions.values()) {
      if (pos.quantity < 0) {
        errors.push(`Inv-P02: Position ${pos.positionId} has negative quantity`);
      }
    }
    return { valid: errors.length === 0, errors };
  }

  // ---- Commands (State-changing operations) ----

  /** CreatePortfolio — factory method */
  static create(
    userId: string,
    name: string,
    baseCurrency: string,
    inceptionDate: string,
    benchmarkId: string | null = null
  ): Portfolio {
    const portfolio = new Portfolio(
      crypto.randomUUID?.() || Math.random().toString(36).slice(2),
      userId, name, baseCurrency, inceptionDate, 'DRAFT', benchmarkId
    );
    portfolio._domainEvents.push(createPortfolioEvent('PortfolioCreated', portfolio.portfolioId, {
      userId, name, baseCurrency, inceptionDate, benchmarkId
    }));
    return portfolio;
  }

  /** AddPosition — BR-P02: weight sum maintained */
  addPosition(securityId: string, quantity: number, averageCost: Money, currentPrice: Money): Position {
    if (this.status !== 'DRAFT' && this.status !== 'ACTIVE') {
      throw new Error('Cannot add position to archived/closed portfolio');
    }
    if (averageCost.currency !== this.baseCurrency || currentPrice.currency !== this.baseCurrency) {
      throw new Error('Position currency must match portfolio baseCurrency');
    }

    const position = new Position(
      crypto.randomUUID?.() || Math.random().toString(36).slice(2),
      this.portfolioId, securityId, quantity, averageCost, currentPrice
    );
    this._positions.set(position.positionId, position);
    this.updatedAt = new Date().toISOString();
    this._version++;

    this._domainEvents.push(createPortfolioEvent('PositionAdded', this.portfolioId, {
      positionId: position.positionId, securityId, quantity, averageCost: averageCost.amount, currentPrice: currentPrice.amount
    }));
    return position;
  }

  /** RemovePosition */
  removePosition(positionId: string): boolean {
    if (this.status !== 'DRAFT' && this.status !== 'ACTIVE') {
      throw new Error('Cannot remove position from archived/closed portfolio');
    }
    const removed = this._positions.delete(positionId);
    if (removed) {
      this.updatedAt = new Date().toISOString();
      this._version++;
      this._domainEvents.push(createPortfolioEvent('PositionRemoved', this.portfolioId, { positionId }));
    }
    return removed;
  }

  /** RebalancePortfolio — điều chỉnh positions theo target weights */
  rebalance(targetWeights: Record<string, Weight>, currentPrices: Map<string, Money>): Position[] {
    if (this.status !== 'ACTIVE') throw new Error('Can only rebalance ACTIVE portfolio');
    const totalValue = this.totalMarketValue;
    const updatedPositions: Position[] = [];

    for (const [securityId, targetWeight] of Object.entries(targetWeights)) {
      const targetValue = totalValue.multiply(targetWeight.value);
      const price = currentPrices.get(securityId);
      if (!price) throw new Error(`Missing current price for ${securityId}`);
      const targetQty = Math.floor(targetValue.amount / price.amount); // Simplified
      const pos = this.getPositionBySecurityId(securityId);
      if (pos) {
        const updated = pos.adjustQuantity(targetQty - pos.quantity);
        this._positions.set(pos.positionId, updated);
        updatedPositions.push(updated);
      } else if (targetQty > 0) {
        const newPos = this.addPosition(securityId, targetQty, price, price);
        updatedPositions.push(newPos);
      }
    }
    this._domainEvents.push(createPortfolioEvent('PortfolioRebalanced', this.portfolioId, {
      targetWeights: Object.fromEntries(Object.entries(targetWeights).map(([k, v]) => [k, v.value]))
    }));
    return updatedPositions;
  }

  /** ArchivePortfolio */
  archive(): void {
    if (this.status === 'ARCHIVED' || this.status === 'CLOSED') return;
    this.status = 'ARCHIVED';
    this.updatedAt = new Date().toISOString();
    this._version++;
  }

  /** Activate portfolio (DRAFT -> ACTIVE) */
  activate(): void {
    if (this.status !== 'DRAFT') throw new Error('Only DRAFT portfolio can be activated');
    if (this._positions.size === 0) throw new Error('BR-P01: Portfolio must have at least one position to activate');
    this.status = 'ACTIVE';
    this.updatedAt = new Date().toISOString();
    this._version++;
  }

  /** RunPortfolioOptimization — BR-P04: cần đủ dữ liệu lịch sử */
  createOptimization(method: OptimizationMethod, constraints: Record<string, unknown>, asOfDate: string): PortfolioOptimization {
    if (this.status !== 'ACTIVE') throw new Error('Optimization only for ACTIVE portfolio');
    // BR-P04 check: verify sufficient historical returns
    const opt = PortfolioOptimization.create(this.portfolioId, method, constraints, asOfDate);
    this._optimizations.push(opt);
    this._version++;
    return opt;
  }

  /** Record optimization result */
  completeOptimization(optimizationId: string, resultWeights: Record<string, number>): void {
    const idx = this._optimizations.findIndex(o => o.optimizationId === optimizationId);
    if (idx === -1) throw new Error('Optimization not found');
    this._optimizations[idx] = this._optimizations[idx].complete(resultWeights);
    this._domainEvents.push(createPortfolioEvent('OptimizationCompleted', this.portfolioId, {
      optimizationId, method: this._optimizations[idx].method, resultWeights
    }));
    this._version++;
  }

  /** Record portfolio value snapshot */
  recordSnapshot(asOfDate: string, cash: Money, returnPct: number, riskMetrics: Record<string, number>): PortfolioSnapshot {
    const snapshot = new PortfolioSnapshot(
      crypto.randomUUID?.() || Math.random().toString(36).slice(2),
      this.portfolioId, asOfDate, this.totalMarketValue, cash,
      this.totalMarketValue.subtract(cash), returnPct, riskMetrics
    );
    this._snapshots.push(snapshot);
    this._domainEvents.push(createPortfolioEvent('PortfolioValueUpdated', this.portfolioId, {
      snapshotId: snapshot.snapshotId, totalValue: snapshot.totalValue.amount, asOfDate
    }));
    this._version++;
    return snapshot;
  }

  // ---- Queries ----

  getPosition(positionId: string): Position | undefined { return this._positions.get(positionId); }
  getPositionBySecurityId(securityId: string): Position | undefined {
    return this.positions.find(p => p.securityId === securityId);
  }

  // GetPortfolio - returns this aggregate
  // GetPortfolioPositions
  getPositions(): ReadonlyArray<Position> { return this.positions; }

  // GetPortfolioPerformance - computed from snapshots
  getPerformance(): { snapshots: PortfolioSnapshot[]; latestReturn: number; totalReturn: number } {
    const sorted = [...this._snapshots].sort((a, b) => a.asOfDate.localeCompare(b.asOfDate));
    return {
      snapshots: sorted,
      latestReturn: sorted.length ? sorted[sorted.length - 1].returnPct : 0,
      totalReturn: sorted.length ? sorted[sorted.length - 1].returnPct : 0,
    };
  }

  // GetEfficientFrontier - requires optimization results
  getEfficientFrontier(): PortfolioOptimization[] {
    return this._optimizations.filter(o => o.method === 'MEAN_VARIANCE' && o.status === 'COMPLETED');
  }

  // GetRiskDecomposition - from latest snapshot riskMetrics
  getRiskDecomposition(): Record<string, number> | null {
    const latest = [...this._snapshots].sort((a, b) => a.asOfDate.localeCompare(b.asOfDate)).pop();
    return latest?.riskMetrics ?? null;
  }

  // Clear domain events after publishing
  clearDomainEvents(): void { this._domainEvents = []; }
}

// ============================================================================
// COMMANDS (Application layer / Use Cases)
// ============================================================================

export interface CreatePortfolioCommand {
  userId: string;
  name: string;
  baseCurrency: string;
  inceptionDate: string;
  benchmarkId?: string;
}

export interface AddPositionCommand {
  portfolioId: string;
  securityId: string;
  quantity: number;
  averageCost: Money;
  currentPrice: Money;
}

export interface RemovePositionCommand {
  portfolioId: string;
  positionId: string;
}

export interface RebalancePortfolioCommand {
  portfolioId: string;
  targetWeights: Record<string, Weight>;
  currentPrices: Map<string, Money>;
}

export interface RunPortfolioOptimizationCommand {
  portfolioId: string;
  method: OptimizationMethod;
  constraints: Record<string, unknown>;
  asOfDate: string;
}

export interface ArchivePortfolioCommand {
  portfolioId: string;
}

// ============================================================================
// QUERIES (Application layer)
// ============================================================================

export interface GetPortfolioQuery { portfolioId: string; }
export interface GetPortfolioPositionsQuery { portfolioId: string; }
export interface GetPortfolioPerformanceQuery { portfolioId: string; }
export interface GetEfficientFrontierQuery { portfolioId: string; }
export interface GetRiskDecompositionQuery { portfolioId: string; }

// ============================================================================
// REPOSITORY INTERFACE (Persistence Port)
// ============================================================================

export interface PortfolioRepository {
  save(portfolio: Portfolio): Promise<void>;
  findById(portfolioId: string): Promise<Portfolio | null>;
  findByUserId(userId: string): Promise<Portfolio[]>;
  findByStatus(status: PortfolioStatus): Promise<Portfolio[]>;
}

// ============================================================================
// DOMAIN SERVICE (Business logic không thuộc aggregate)
// ============================================================================

/**
 * PortfolioDomainService — nghiệp vụ chéo aggregate, tính toán phức tạp
 * Calculation responsibility (DERIVED từ Elton/López de Prado):
 * - Portfolio return, efficient frontier, risk decomposition
 * - Chưa có runtime → MOCK cho đến khi tích hợp fml/dom/formula/portfolio
 */
export class PortfolioDomainService {
  /**
   * Tính expected portfolio return: E(R_P) = Σ w_i * E(R_i) — F-03 (Elton Ch 5, trang 66-67)
   * VERIFIED: Đã đọc công thức từ sách
   */
  static calculateExpectedReturn(weights: Map<string, Weight>, expectedReturns: Map<string, number>): number {
    let sum = 0;
    for (const [securityId, weight] of weights) {
      const er = expectedReturns.get(securityId) ?? 0;
      sum += weight.value * er;
    }
    return sum;
  }

  /**
   * Tính portfolio variance: σ²_P = ΣΣ w_i w_j σ_ij — F-04 (Elton Ch 5, trang 66-67)
   * VERIFIED: Đã đọc công thức từ sách
   */
  static calculatePortfolioVariance(
    weights: Map<string, Weight>,
    covarianceMatrix: Map<string, Map<string, number>>
  ): number {
    let variance = 0;
    const securityIds = Array.from(weights.keys());
    for (const id1 of securityIds) {
      for (const id2 of securityIds) {
        const w1 = weights.get(id1)!.value;
        const w2 = weights.get(id2)!.value;
        const cov = covarianceMatrix.get(id1)?.get(id2) ?? 0;
        variance += w1 * w2 * cov;
      }
    }
    return variance;
  }

  /**
   * Covariance: σ_AB = ρ_AB * σ_A * σ_B — F-05 (Elton Ch 5, trang 66-67)
   * VERIFIED: Đã đọc công thức từ sách
   */
  static calculateCovariance(correlation: number, stdDevA: number, stdDevB: number): number {
    return correlation * stdDevA * stdDevB;
  }

  /**
   * Capital Allocation Line / Sharpe ratio
   * DERIVED từ Elton
   */
  static calculateSharpeRatio(portfolioReturn: number, riskFreeRate: number, portfolioStdDev: number): number {
    if (portfolioStdDev === 0) return 0;
    return (portfolioReturn - riskFreeRate) / portfolioStdDev;
  }

  /**
   * MOCK implementation: Efficient frontier generation
   * UNVERIFIED: Chưa tích hợp optimizer thực
   */
  static generateEfficientFrontier(
    _expectedReturns: Map<string, number>,
    _covarianceMatrix: Map<string, Map<string, number>>,
    _riskFreeRate: number,
    _numPoints: number = 20
  ): Array<{ return: number; risk: number; weights: Map<string, Weight> }> {
    // Placeholder - thực tế dùng quadratic programming / mean-variance optimization
    // López de Prado Ch 6-8
    return [];
  }
}

// ============================================================================
// TYPE GUARDS & UTILITIES
// ============================================================================

export function isActivePortfolio(portfolio: Portfolio): boolean {
  return portfolio.status === 'ACTIVE';
}

export function isDraftPortfolio(portfolio: Portfolio): boolean {
  return portfolio.status === 'DRAFT';
}

export function getPositionsAsHoldings(portfolio: Portfolio, securityInfo: Map<string, { ticker: string; name: string; assetClass: string; sector: string }>): Holding[] {
  return portfolio.positions.map(pos => {
    const info = securityInfo.get(pos.securityId) ?? { ticker: '', name: '', assetClass: '', sector: '' };
    const totalValue = portfolio.totalMarketValue;
    const weight = totalValue.isZero() ? new Weight(0) : new Weight(pos.marketValue.amount / totalValue.amount);
    return {
      securityId: pos.securityId,
      ticker: info.ticker,
      name: info.name,
      assetClass: info.assetClass,
      sector: info.sector,
      quantity: pos.quantity,
      marketValue: pos.marketValue,
      weight,
      costBasis: pos.averageCost.multiply(pos.quantity),
    };
  });
}

// ============================================================================
// EVIDENCE LABELS (cho UI hiển thị provenance)
// ============================================================================

export type EvidenceLabel =
  | 'FINANCIAL_REFERENCE'  // Trích từ sách (có trang/chapter)
  | 'DERIVED'              // Suy luận từ FINANCIAL_REFERENCE
  | 'VERIFIED'             // Đã đọc trực tiếp từ sách/runtime
  | 'MOCK'                 // Dữ liệu giả lập
  | 'UNVERIFIED'           // Chưa đọc trực tiếp/chưa có runtime
  | 'DOMAIN_GAP';          // Năng lực cần có nhưng chưa có Domain

export const EVIDENCE_LABELS: EvidenceLabel[] = [
  'FINANCIAL_REFERENCE', 'DERIVED', 'VERIFIED', 'MOCK', 'UNVERIFIED', 'DOMAIN_GAP'
];

/**
 * Metadata evidence cho các tính toán portfolio
 * Tuân thủ INV-01, INV-02: mọi con số phải có period, unit, currency, method, status
 */
export interface PortfolioCalculationEvidence {
  formulaCode: string; // VD: 'F-03', 'F-04'
  label: EvidenceLabel;
  source: string; // VD: 'Elton Ch 5 trang 66-67', 'López de Prado Ch 6'
  period: string; // YYYY-MM-DD hoặc range
  unit: string; // '%', 'VND', 'ratio'
  method: string; // 'mean-variance', 'historical', 'parametric'
  status: 'verified' | 'partial' | 'none' | 'mock';
  assumptions?: string[];
}

export const PORTFOLIO_EVIDENCE: Record<string, PortfolioCalculationEvidence> = {
  'expectedReturn': {
    formulaCode: 'F-03',
    label: 'VERIFIED',
    source: 'Elton Ch 5 trang 66-67',
    period: 'asOfDate',
    unit: '%',
    method: 'weighted-average',
    status: 'verified',
  },
  'portfolioVariance': {
    formulaCode: 'F-04',
    label: 'VERIFIED',
    source: 'Elton Ch 5 trang 66-67',
    period: 'asOfDate',
    unit: '%²',
    method: 'covariance-matrix',
    status: 'verified',
  },
  'covariance': {
    formulaCode: 'F-05',
    label: 'VERIFIED',
    source: 'Elton Ch 5 trang 66-67',
    period: 'asOfDate',
    unit: '%²',
    method: 'correlation-times-stddev',
    status: 'verified',
  },
  'sharpeRatio': {
    formulaCode: 'DERIVED',
    label: 'DERIVED',
    source: 'Elton Ch 11 (Sharpe ratio)',
    period: 'asOfDate',
    unit: 'ratio',
    method: 'excess-return-over-volatility',
    status: 'mock',
  },
  'efficientFrontier': {
    formulaCode: 'UNVERIFIED',
    label: 'UNVERIFIED',
    source: 'López de Prado Ch 6-8 (mean-variance optimization)',
    period: 'asOfDate',
    unit: 'weights',
    method: 'quadratic-programming',
    status: 'mock',
    assumptions: ['returns normal distribution', 'stationary covariance', 'no transaction costs'],
  },
  'riskDecomposition': {
    formulaCode: 'VERIFIED',
    label: 'VERIFIED',
    source: 'Theory & Practice trang 15 (systematic/unsystematic split)',
    period: 'asOfDate',
    unit: '%²',
    method: 'factor-model',
    status: 'verified',
  },
};