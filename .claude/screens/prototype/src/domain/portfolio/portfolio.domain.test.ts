/**
 * Tests for PFL Bounded Context — Portfolio Domain Model
 *
 * Tests Domain Model per KB_DOMAIN_REDESIGN.md §2.1
 * Evidence: VERIFIED (direct from books), DERIVED, FINANCIAL_REFERENCE
 */

import { describe, it, expect } from 'vitest';
import {
  Money,
  Weight,
  ReturnSeries,
  Position,
  Portfolio,
  PortfolioOptimization,
  PortfolioDomainService,
  EVIDENCE_LABELS,
  PORTFOLIO_EVIDENCE,
  isActivePortfolio,
  isDraftPortfolio,
  getPositionsAsHoldings,
  createPortfolioEvent,
} from './portfolio.domain';

// ============================================================================
// VALUE OBJECT TESTS
// ============================================================================

describe('Money Value Object', () => {
  it('creates Money with valid amount and currency', () => {
    const money = new Money(1000000, 'VND');
    expect(money.amount).toBe(1000000);
    expect(money.currency).toBe('VND');
  });

  it('throws on invalid currency', () => {
    expect(() => new Money(100, 'US')).toThrow('Money.currency must be ISO 4217');
    expect(() => new Money(100, 'USDollar')).toThrow('Money.currency must be ISO 4217');
  });

  it('throws on non-finite amount', () => {
    expect(() => new Money(NaN, 'VND')).toThrow('Money.amount must be a finite number');
    expect(() => new Money(Infinity, 'VND')).toThrow('Money.amount must be a finite number');
  });

  it('adds Money with same currency', () => {
    const a = new Money(100, 'VND');
    const b = new Money(200, 'VND');
    expect(a.add(b).amount).toBe(300);
  });

  it('throws on currency mismatch for add', () => {
    const a = new Money(100, 'VND');
    const b = new Money(200, 'USD');
    expect(() => a.add(b)).toThrow('Currency mismatch');
  });

  it('subtracts Money with same currency', () => {
    const a = new Money(500, 'VND');
    const b = new Money(200, 'VND');
    expect(a.subtract(b).amount).toBe(300);
  });

  it('multiplies Money by factor', () => {
    const a = new Money(100, 'VND');
    expect(a.multiply(2.5).amount).toBe(250);
  });

  it('divides Money by divisor', () => {
    const a = new Money(100, 'VND');
    expect(a.divide(4).amount).toBe(25);
  });

  it('throws on divide by zero', () => {
    const a = new Money(100, 'VND');
    expect(() => a.divide(0)).toThrow('Division by zero');
  });

  it('checks positive/negative/zero', () => {
    expect(new Money(100, 'VND').isPositive()).toBe(true);
    expect(new Money(-50, 'VND').isNegative()).toBe(true);
    expect(new Money(0, 'VND').isZero()).toBe(true);
  });

  it('equals compares amount and currency', () => {
    expect(new Money(100, 'VND').equals(new Money(100, 'VND'))).toBe(true);
    expect(new Money(100, 'VND').equals(new Money(100, 'USD'))).toBe(false);
    expect(new Money(100, 'VND').equals(new Money(200, 'VND'))).toBe(false);
  });

  it('static zero factory', () => {
    const zero = Money.zero('USD');
    expect(zero.amount).toBe(0);
    expect(zero.currency).toBe('USD');
  });
});

describe('Weight Value Object', () => {
  it('creates Weight with valid value 0-1', () => {
    const w = new Weight(0.5);
    expect(w.value).toBe(0.5);
  });

  it('throws on value < 0', () => {
    expect(() => new Weight(-0.1)).toThrow('Weight must be between 0 and 1');
  });

  it('throws on value > 1', () => {
    expect(() => new Weight(1.1)).toThrow('Weight must be between 0 and 1');
  });

  it('fromPercent converts percentage to 0-1', () => {
    expect(Weight.fromPercent(50).value).toBe(0.5);
    expect(Weight.fromPercent(100).value).toBe(1);
    expect(Weight.fromPercent(0).value).toBe(0);
  });

  it('toPercent converts back', () => {
    expect(new Weight(0.25).toPercent()).toBe(25);
  });

  it('equals compares value', () => {
    expect(new Weight(0.5).equals(new Weight(0.5))).toBe(true);
    expect(new Weight(0.5).equals(new Weight(0.3))).toBe(false);
  });
});

describe('ReturnSeries Value Object', () => {
  it('creates empty ReturnSeries', () => {
    const rs = ReturnSeries.empty();
    expect(rs.length).toBe(0);
  });

  it('calculates average return', () => {
    const rs = new ReturnSeries([
      { date: '2024-01-01', return: 0.02 },
      { date: '2024-02-01', return: 0.03 },
      { date: '2024-03-01', return: -0.01 },
    ]);
    expect(rs.averageReturn()).toBeCloseTo(0.01333, 4);
  });

  it('returns 0 for empty series average', () => {
    expect(ReturnSeries.empty().averageReturn()).toBe(0);
  });

  it('calculates standard deviation', () => {
    const rs = new ReturnSeries([
      { date: '2024-01-01', return: 0.02 },
      { date: '2024-02-01', return: 0.04 },
      { date: '2024-03-01', return: 0.00 },
    ]);
    // mean = 0.02, variance = ((0)^2 + (0.02)^2 + (-0.02)^2) / 2 = 0.0004, std = 0.02
    expect(rs.standardDeviation()).toBeCloseTo(0.02, 4);
  });

  it('returns 0 for < 2 data points std dev', () => {
    expect(new ReturnSeries([{ date: '2024-01-01', return: 0.02 }]).standardDeviation()).toBe(0);
  });

  it('calculates covariance', () => {
    const rs1 = new ReturnSeries([
      { date: '2024-01-01', return: 0.02 },
      { date: '2024-02-01', return: 0.04 },
    ]);
    const rs2 = new ReturnSeries([
      { date: '2024-01-01', return: 0.01 },
      { date: '2024-02-01', return: 0.03 },
    ]);
    // mean1=0.03, mean2=0.02, cov = ((-0.01)*(-0.01) + (0.01)*(0.01)) / 1 = 0.0002
    expect(rs1.covariance(rs2)).toBeCloseTo(0.0002, 4);
  });
});

// ============================================================================
// DOMAIN EVENT TESTS
// ============================================================================

describe('Portfolio Domain Events', () => {
  it('creates PortfolioCreated event', () => {
    const event = createPortfolioEvent('PortfolioCreated', 'portfolio-1', { name: 'My Portfolio' });
    expect(event.eventType).toBe('PortfolioCreated');
    expect(event.aggregateId).toBe('portfolio-1');
    expect(event.payload.name).toBe('My Portfolio');
    expect(event.timestamp).toBeDefined();
    expect(event.eventId).toBeDefined();
  });

  it('creates PositionAdded event', () => {
    const event = createPortfolioEvent('PositionAdded', 'portfolio-1', { positionId: 'pos-1', securityId: 'SEC-1' });
    expect(event.eventType).toBe('PositionAdded');
    expect(event.payload.positionId).toBe('pos-1');
  });

  it('creates PortfolioRebalanced event', () => {
    const event = createPortfolioEvent('PortfolioRebalanced', 'portfolio-1', { targetWeights: { 'SEC-1': 0.6 } });
    expect(event.eventType).toBe('PortfolioRebalanced');
  });

  it('creates OptimizationCompleted event', () => {
    const event = createPortfolioEvent('OptimizationCompleted', 'portfolio-1', { optimizationId: 'opt-1' });
    expect(event.eventType).toBe('OptimizationCompleted');
  });
});

// ============================================================================
// POSITION ENTITY TESTS
// ============================================================================

describe('Position Entity', () => {
  const avgCost = new Money(100, 'VND');
  const currPrice = new Money(120, 'VND');

  it('creates Position with valid params', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    expect(pos.positionId).toBe('pos-1');
    expect(pos.portfolioId).toBe('portfolio-1');
    expect(pos.securityId).toBe('SEC-1');
    expect(pos.quantity).toBe(100);
  });

  it('throws on negative quantity (Inv-P02)', () => {
    expect(() => new Position('pos-1', 'portfolio-1', 'SEC-1', -10, avgCost, currPrice))
      .toThrow('Position.quantity cannot be negative');
  });

  it('throws on currency mismatch between cost and price', () => {
    const usdCost = new Money(100, 'USD');
    expect(() => new Position('pos-1', 'portfolio-1', 'SEC-1', 100, usdCost, currPrice))
      .toThrow('averageCost and currentPrice must have same currency');
  });

  it('calculates marketValue = quantity * currentPrice', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    expect(pos.marketValue.amount).toBe(12000);
    expect(pos.marketValue.currency).toBe('VND');
  });

  it('calculates unrealizedPnL = marketValue - costBasis', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    // costBasis = 100 * 100 = 10000, marketValue = 100 * 120 = 12000, PnL = 2000
    expect(pos.unrealizedPnL.amount).toBe(2000);
  });

  it('updatePrice returns new Position with updated price', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    const originalUpdatedAt = pos.updatedAt;
    const newPrice = new Money(130, 'VND');
    const updated = pos.updatePrice(newPrice);
    expect(updated.currentPrice.amount).toBe(130);
    expect(updated.positionId).toBe(pos.positionId); // same identity
    expect(updated.updatedAt).toBeDefined();
    // updatedAt may be same millisecond, just ensure it's a valid ISO string
    expect(new Date(updated.updatedAt).getTime()).toBeGreaterThanOrEqual(new Date(originalUpdatedAt).getTime());
  });

  it('updatePrice throws on currency mismatch', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    const usdPrice = new Money(130, 'USD');
    expect(() => pos.updatePrice(usdPrice)).toThrow('Price currency must match position currency');
  });

  it('adjustQuantity increases quantity', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    const updated = pos.adjustQuantity(50);
    expect(updated.quantity).toBe(150);
  });

  it('adjustQuantity decreases quantity', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    const updated = pos.adjustQuantity(-30);
    expect(updated.quantity).toBe(70);
  });

  it('adjustQuantity throws on negative result', () => {
    const pos = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    expect(() => pos.adjustQuantity(-150)).toThrow('Cannot reduce quantity below zero');
  });

  it('equals compares positionId', () => {
    const pos1 = new Position('pos-1', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    const pos2 = new Position('pos-1', 'portfolio-1', 'SEC-1', 200, avgCost, currPrice);
    const pos3 = new Position('pos-2', 'portfolio-1', 'SEC-1', 100, avgCost, currPrice);
    expect(pos1.equals(pos2)).toBe(true);
    expect(pos1.equals(pos3)).toBe(false);
  });
});

// ============================================================================
// PORTFOLIO AGGREGATE ROOT TESTS
// ============================================================================

describe('Portfolio Aggregate Root', () => {
  const createPortfolio = () => Portfolio.create(
    'user-1',
    'Test Portfolio',
    'VND',
    '2024-01-01',
    'benchmark-1'
  );

  it('creates Portfolio with DRAFT status', () => {
    const p = createPortfolio();
    expect(p.portfolioId).toBeDefined();
    expect(p.userId).toBe('user-1');
    expect(p.name).toBe('Test Portfolio');
    expect(p.baseCurrency).toBe('VND');
    expect(p.inceptionDate).toBe('2024-01-01');
    expect(p.status).toBe('DRAFT');
    expect(p.benchmarkId).toBe('benchmark-1');
    expect(p.positionCount).toBe(0);
  });

  it('emits PortfolioCreated event on create', () => {
    const p = createPortfolio();
    expect(p.domainEvents.length).toBe(1);
    expect(p.domainEvents[0].eventType).toBe('PortfolioCreated');
    expect(p.domainEvents[0].payload.name).toBe('Test Portfolio');
  });

  it('adds Position in DRAFT status', () => {
    const p = createPortfolio();
    const pos = p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    expect(p.positionCount).toBe(1);
    expect(pos.securityId).toBe('SEC-1');
    expect(pos.quantity).toBe(100);
  });

  it('emits PositionAdded event', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    const events = p.domainEvents.filter(e => e.eventType === 'PositionAdded');
    expect(events.length).toBe(1);
    expect(events[0].payload.securityId).toBe('SEC-1');
  });

  it('throws adding position with wrong currency', () => {
    const p = createPortfolio();
    expect(() => p.addPosition('SEC-1', 100, new Money(100, 'USD'), new Money(120, 'VND')))
      .toThrow('Position currency must match portfolio baseCurrency');
  });

  it('removes Position', () => {
    const p = createPortfolio();
    const pos = p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    const removed = p.removePosition(pos.positionId);
    expect(removed).toBe(true);
    expect(p.positionCount).toBe(0);
  });

  it('emits PositionRemoved event', () => {
    const p = createPortfolio();
    const pos = p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.removePosition(pos.positionId);
    const events = p.domainEvents.filter(e => e.eventType === 'PositionRemoved');
    expect(events.length).toBe(1);
  });

  it('returns false removing non-existent position', () => {
    const p = createPortfolio();
    expect(p.removePosition('non-existent')).toBe(false);
  });

  it('throws removing position from ARCHIVED portfolio', () => {
    const p = createPortfolio();
    const pos = p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    p.archive();
    expect(() => p.removePosition(pos.positionId)).toThrow('Cannot remove position from archived/closed portfolio');
  });

  it('activates DRAFT portfolio with positions', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    expect(p.status).toBe('ACTIVE');
  });

  it('throws activating portfolio without positions (BR-P01)', () => {
    const p = createPortfolio();
    expect(() => p.activate()).toThrow('BR-P01: Portfolio must have at least one position to activate');
  });

  it('throws activating non-DRAFT portfolio', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    expect(() => p.activate()).toThrow('Only DRAFT portfolio can be activated');
  });

  it('archives ACTIVE portfolio', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    p.archive();
    expect(p.status).toBe('ARCHIVED');
  });

  it('calculates totalMarketValue', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND')); // 12000
    p.addPosition('SEC-2', 50, new Money(200, 'VND'), new Money(250, 'VND'));  // 12500
    expect(p.totalMarketValue.amount).toBe(24500);
  });

  it('returns zero Money for empty portfolio', () => {
    const p = createPortfolio();
    expect(p.totalMarketValue.amount).toBe(0);
    expect(p.totalMarketValue.currency).toBe('VND');
  });

  it('validates invariants', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    const result = p.validateInvariant();
    expect(result.valid).toBe(true);
    expect(result.errors.length).toBe(0);
  });

  it('detects BR-P01 violation in validateInvariant', () => {
    const p = createPortfolio();
    p.status = 'ACTIVE'; // bypass activate() check
    const result = p.validateInvariant();
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('BR-P01'))).toBe(true);
  });

  it('detects Inv-P02 violation (negative quantity)', () => {
    const p = createPortfolio();
    const pos = p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    // Directly manipulate quantity to simulate corrupted state (bypassing constructor)
    pos.quantity = -10;
    const result = p.validateInvariant();
    expect(result.valid).toBe(false);
    expect(result.errors.some(e => e.includes('Inv-P02'))).toBe(true);
  });

  it('rebalances portfolio to target weights', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.addPosition('SEC-2', 100, new Money(100, 'VND'), new Money(100, 'VND'));
    p.activate();

    const prices = new Map<string, Money>([
      ['SEC-1', new Money(120, 'VND')],
      ['SEC-2', new Money(100, 'VND')],
    ]);
    const targetWeights = {
      'SEC-1': new Weight(0.6),
      'SEC-2': new Weight(0.4),
    };

    const updated = p.rebalance(targetWeights, prices);
    expect(updated.length).toBe(2);
  });

  it('throws rebalancing non-ACTIVE portfolio', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    const prices = new Map([['SEC-1', new Money(120, 'VND')]]);
    expect(() => p.rebalance({ 'SEC-1': new Weight(1) }, prices)).toThrow('Can only rebalance ACTIVE portfolio');
  });

  it('creates optimization', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();

    const opt = p.createOptimization('MEAN_VARIANCE', { maxWeight: 0.5 }, '2024-12-31');
    expect(opt.optimizationId).toBeDefined();
    expect(opt.portfolioId).toBe(p.portfolioId);
    expect(opt.method).toBe('MEAN_VARIANCE');
    expect(opt.status).toBe('PENDING');
  });

  it('throws creating optimization for non-ACTIVE portfolio (BR-P04)', () => {
    const p = createPortfolio();
    expect(() => p.createOptimization('MEAN_VARIANCE', {}, '2024-12-31')).toThrow('Optimization only for ACTIVE portfolio');
  });

  it('completes optimization', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    const opt = p.createOptimization('MEAN_VARIANCE', {}, '2024-12-31');
    p.completeOptimization(opt.optimizationId, { 'SEC-1': 1.0 });

    const completed = p.optimizations.find(o => o.optimizationId === opt.optimizationId);
    expect(completed?.status).toBe('COMPLETED');
    expect(completed?.resultWeights).toEqual({ 'SEC-1': 1.0 });
  });

  it('emits OptimizationCompleted event', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    const opt = p.createOptimization('MEAN_VARIANCE', {}, '2024-12-31');
    p.completeOptimization(opt.optimizationId, { 'SEC-1': 1.0 });

    const events = p.domainEvents.filter(e => e.eventType === 'OptimizationCompleted');
    expect(events.length).toBe(1);
  });

  it('records snapshot', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    const snap = p.recordSnapshot('2024-12-31', new Money(1000, 'VND'), 0.15, { volatility: 0.2, var95: 0.05 });
    expect(p.snapshots.length).toBe(1);
    expect(snap.totalValue.amount).toBe(12000);
    expect(snap.cash.amount).toBe(1000);
    expect(snap.invested.amount).toBe(11000);
  });

  it('emits PortfolioValueUpdated event on snapshot', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.recordSnapshot('2024-12-31', new Money(1000, 'VND'), 0.15, {});
    const events = p.domainEvents.filter(e => e.eventType === 'PortfolioValueUpdated');
    expect(events.length).toBe(1);
  });

  it('gets positions', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.addPosition('SEC-2', 50, new Money(200, 'VND'), new Money(250, 'VND'));
    const positions = p.getPositions();
    expect(positions.length).toBe(2);
  });

  it('gets performance from snapshots', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.recordSnapshot('2024-06-30', new Money(1000, 'VND'), 0.10, {});
    p.recordSnapshot('2024-12-31', new Money(1000, 'VND'), 0.15, {});
    const perf = p.getPerformance();
    expect(perf.snapshots.length).toBe(2);
    expect(perf.latestReturn).toBe(0.15);
  });

  it('gets efficient frontier from completed mean-variance optimizations', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    const opt1 = p.createOptimization('MEAN_VARIANCE', {}, '2024-12-31');
    p.completeOptimization(opt1.optimizationId, { 'SEC-1': 1.0 });
    const opt2 = p.createOptimization('RISK_PARITY', {}, '2024-12-31');
    p.completeOptimization(opt2.optimizationId, { 'SEC-1': 1.0 });

    const frontier = p.getEfficientFrontier();
    expect(frontier.length).toBe(1);
    expect(frontier[0].method).toBe('MEAN_VARIANCE');
  });

  it('gets risk decomposition from latest snapshot', () => {
    const p = createPortfolio();
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.recordSnapshot('2024-12-31', new Money(1000, 'VND'), 0.15, { systematicRisk: 0.02, unsystematicRisk: 0.01 });
    const risk = p.getRiskDecomposition();
    expect(risk).toEqual({ systematicRisk: 0.02, unsystematicRisk: 0.01 });
  });

  it('returns null risk decomposition if no snapshots', () => {
    const p = createPortfolio();
    expect(p.getRiskDecomposition()).toBeNull();
  });

  it('clears domain events', () => {
    const p = createPortfolio();
    expect(p.domainEvents.length).toBe(1);
    p.clearDomainEvents();
    expect(p.domainEvents.length).toBe(0);
  });

  it('increments version on state changes', () => {
    const p = createPortfolio();
    const v0 = p.version;
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    expect(p.version).toBe(v0 + 1);
    p.activate();
    expect(p.version).toBe(v0 + 2);
  });
});

// ============================================================================
// PORTFOLIO OPTIMIZATION ENTITY TESTS
// ============================================================================

describe('PortfolioOptimization Entity', () => {
  it('creates pending optimization', () => {
    const opt = PortfolioOptimization.create('portfolio-1', 'MEAN_VARIANCE', { maxWeight: 0.5 }, '2024-12-31');
    expect(opt.optimizationId).toBeDefined();
    expect(opt.status).toBe('PENDING');
    expect(opt.resultWeights).toBeNull();
    expect(opt.errorMessage).toBeNull();
  });

  it('completes optimization with result weights', () => {
    const opt = PortfolioOptimization.create('portfolio-1', 'MEAN_VARIANCE', {}, '2024-12-31');
    const completed = opt.complete({ 'SEC-1': 0.6, 'SEC-2': 0.4 });
    expect(completed.status).toBe('COMPLETED');
    expect(completed.resultWeights).toEqual({ 'SEC-1': 0.6, 'SEC-2': 0.4 });
  });

  it('fails optimization with error message', () => {
    const opt = PortfolioOptimization.create('portfolio-1', 'MEAN_VARIANCE', {}, '2024-12-31');
    const failed = opt.fail('Insufficient historical data');
    expect(failed.status).toBe('FAILED');
    expect(failed.errorMessage).toBe('Insufficient historical data');
  });
});

// ============================================================================
// PORTFOLIO DOMAIN SERVICE TESTS
// ============================================================================

describe('PortfolioDomainService', () => {
  describe('calculateExpectedReturn (F-03: Elton Ch 5 trang 66-67)', () => {
    it('calculates weighted average return', () => {
      const weights = new Map<string, Weight>([
        ['SEC-1', new Weight(0.6)],
        ['SEC-2', new Weight(0.4)],
      ]);
      const expectedReturns = new Map<string, number>([
        ['SEC-1', 0.12], // 12%
        ['SEC-2', 0.08], // 8%
      ]);
      // 0.6 * 0.12 + 0.4 * 0.08 = 0.072 + 0.032 = 0.104 (10.4%)
      expect(PortfolioDomainService.calculateExpectedReturn(weights, expectedReturns)).toBeCloseTo(0.104, 4);
    });

    it('returns 0 for empty weights', () => {
      expect(PortfolioDomainService.calculateExpectedReturn(new Map(), new Map())).toBe(0);
    });

    it('handles missing expected returns as 0', () => {
      const weights = new Map([['SEC-1', new Weight(1)]]);
      const expectedReturns = new Map<string, number>();
      expect(PortfolioDomainService.calculateExpectedReturn(weights, expectedReturns)).toBe(0);
    });
  });

  describe('calculatePortfolioVariance (F-04: Elton Ch 5 trang 66-67)', () => {
    it('calculates variance from covariance matrix', () => {
      const weights = new Map<string, Weight>([
        ['SEC-1', new Weight(0.5)],
        ['SEC-2', new Weight(0.5)],
      ]);
      const covMatrix = new Map<string, Map<string, number>>([
        ['SEC-1', new Map([['SEC-1', 0.04], ['SEC-2', 0.01]])],
        ['SEC-2', new Map([['SEC-1', 0.01], ['SEC-2', 0.09]])],
      ]);
      // 0.5^2 * 0.04 + 0.5^2 * 0.09 + 2 * 0.5 * 0.5 * 0.01
      // = 0.01 + 0.0225 + 0.005 = 0.0375
      expect(PortfolioDomainService.calculatePortfolioVariance(weights, covMatrix)).toBeCloseTo(0.0375, 4);
    });
  });

  describe('calculateCovariance (F-05: Elton Ch 5 trang 66-67)', () => {
    it('calculates covariance from correlation and std devs', () => {
      // ρ = 0.5, σ_A = 0.2, σ_B = 0.3 -> cov = 0.5 * 0.2 * 0.3 = 0.03
      expect(PortfolioDomainService.calculateCovariance(0.5, 0.2, 0.3)).toBeCloseTo(0.03, 4);
    });
  });

  describe('calculateSharpeRatio', () => {
    it('calculates Sharpe ratio', () => {
      // (0.12 - 0.02) / 0.15 = 0.6667
      expect(PortfolioDomainService.calculateSharpeRatio(0.12, 0.02, 0.15)).toBeCloseTo(0.6667, 3);
    });

    it('returns 0 for zero volatility', () => {
      expect(PortfolioDomainService.calculateSharpeRatio(0.12, 0.02, 0)).toBe(0);
    });
  });

  describe('generateEfficientFrontier', () => {
    it('returns empty array (UNVERIFIED - placeholder)', () => {
      const result = PortfolioDomainService.generateEfficientFrontier(
        new Map([['SEC-1', 0.1]]),
        new Map([['SEC-1', new Map([['SEC-1', 0.04]])]]),
        0.02
      );
      expect(result).toEqual([]);
    });
  });
});

// ============================================================================
// UTILITY FUNCTION TESTS
// ============================================================================

describe('Portfolio Utility Functions', () => {
  const p = Portfolio.create('user-1', 'Test', 'VND', '2024-01-01');

  it('isDraftPortfolio returns true for DRAFT', () => {
    expect(isDraftPortfolio(p)).toBe(true);
  });

  it('isActivePortfolio returns false for DRAFT', () => {
    expect(isActivePortfolio(p)).toBe(false);
  });

  it('isActivePortfolio returns true for ACTIVE', () => {
    p.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    p.activate();
    expect(isActivePortfolio(p)).toBe(true);
    expect(isDraftPortfolio(p)).toBe(false);
  });

  it('getPositionsAsHoldings maps positions to holdings with security info', () => {
    const p2 = Portfolio.create('user-1', 'Test2', 'VND', '2024-01-01');
    p2.addPosition('SEC-1', 100, new Money(100, 'VND'), new Money(120, 'VND'));
    const securityInfo = new Map([
      ['SEC-1', { ticker: 'VCB', name: 'Vietcombank', assetClass: 'EQUITY', sector: 'BANKING' }],
    ]);
    const holdings = getPositionsAsHoldings(p2, securityInfo);
    expect(holdings.length).toBe(1);
    expect(holdings[0].ticker).toBe('VCB');
    expect(holdings[0].securityId).toBe('SEC-1');
    expect(holdings[0].quantity).toBe(100);
    expect(holdings[0].marketValue.amount).toBe(12000);
  });
});

// ============================================================================
// EVIDENCE LABEL TESTS
// ============================================================================

describe('Evidence Labels', () => {
  it('EVIDENCE_LABELS contains all required labels', () => {
    expect(EVIDENCE_LABELS).toContain('FINANCIAL_REFERENCE');
    expect(EVIDENCE_LABELS).toContain('DERIVED');
    expect(EVIDENCE_LABELS).toContain('VERIFIED');
    expect(EVIDENCE_LABELS).toContain('MOCK');
    expect(EVIDENCE_LABELS).toContain('UNVERIFIED');
    expect(EVIDENCE_LABELS).toContain('DOMAIN_GAP');
  });

  it('PORTFOLIO_EVIDENCE has expected formula codes', () => {
    expect(PORTFOLIO_EVIDENCE.expectedReturn.formulaCode).toBe('F-03');
    expect(PORTFOLIO_EVIDENCE.portfolioVariance.formulaCode).toBe('F-04');
    expect(PORTFOLIO_EVIDENCE.covariance.formulaCode).toBe('F-05');
    expect(PORTFOLIO_EVIDENCE.sharpeRatio.label).toBe('DERIVED');
    expect(PORTFOLIO_EVIDENCE.efficientFrontier.label).toBe('UNVERIFIED');
    expect(PORTFOLIO_EVIDENCE.riskDecomposition.label).toBe('VERIFIED');
  });

  it('PORTFOLIO_EVIDENCE entries have required fields', () => {
    for (const [, evidence] of Object.entries(PORTFOLIO_EVIDENCE)) {
      expect(evidence.formulaCode).toBeDefined();
      expect(evidence.label).toBeDefined();
      expect(evidence.source).toBeDefined();
      expect(evidence.period).toBeDefined();
      expect(evidence.unit).toBeDefined();
      expect(evidence.method).toBeDefined();
      expect(evidence.status).toBeDefined();
    }
  });
});