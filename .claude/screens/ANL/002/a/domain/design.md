# ANL-002 — Domain Design

## Bounded Context: Portfolio Rebalancing

## Ubiquitous Language

| Term              | Definition                                |
|-------------------|-------------------------------------------|
| Target Allocation | Tỷ trọng mục tiêu theo sector/asset class |
| Actual Allocation | Tỷ trọng thực tế hiện tại                 |
| Drift             | Chênh lệch giữa actual và target          |
| Rebalance         | Tái cân bằng danh mục                     |
| Threshold         | Ngưỡng chênh lệch cho phép                |

---

## Aggregates

### TargetAllocation (Aggregate Root)

```typescript
interface TargetAllocation {
  id: string;
  portfolioId: string;
  allocations: AllocationItem[];
  threshold: number; // Drift threshold %
  updatedAt: Date;
}

interface AllocationItem {
  id: string;
  type: 'SECTOR' | 'ASSET_CLASS' | 'SECURITY';
  targetId: string;
  targetName: string;
  targetPercent: number;
}
```

### RebalanceAnalysis Entity

```typescript
interface RebalanceAnalysis {
  id: string;
  portfolioId: string;
  analysisDate: Date;
  
  // Allocations
  targetAllocation: AllocationItem[];
  actualAllocation: AllocationItem[];
  drifts: DriftItem[];
  
  // Trades
  proposedTrades: ProposedTrade[];
  
  // Summary
  maxDrift: number;
  tradesNeeded: number;
  estimatedFee: number;
  
  status: AnalysisStatus;
}

interface DriftItem {
  targetId: string;
  targetName: string;
  targetPercent: number;
  actualPercent: number;
  drift: number; // actual - target
  driftDirection: 'OVER' | 'UNDER' | 'ON_TARGET';
  tradeAction: 'BUY' | 'SELL' | 'HOLD';
  tradeAmount: number;
}

interface ProposedTrade {
  id: string;
  securityId: string;
  symbol: string;
  action: 'BUY' | 'SELL';
  quantity: number;
  estimatedPrice: number;
  estimatedValue: number;
  estimatedFee: number;
  reason: string;
}
```

---

## Value Objects

```typescript
interface RebalanceRequest {
  portfolioId: string;
  threshold?: number; // Default from settings
}

interface RebalanceSummary {
  maxDrift: number;
  maxDriftSector: string;
  tradesNeeded: number;
  totalBuyValue: number;
  totalSellValue: number;
  estimatedFee: number;
  executionMode: 'ALL_AT_ONCE' | 'GRADUAL';
}

interface RebalanceResult {
  analysisId: string;
  tradesCreated: string[]; // Order IDs
  summary: RebalanceSummary;
}
```

---

## Domain Services

```typescript
class RebalanceService {
  // Analysis
  analyzeRebalance(request: RebalanceRequest): RebalanceAnalysis;
  calculateDrift(portfolioId: string): DriftItem[];
  getTargetAllocation(portfolioId: string): TargetAllocation;
  
  // Trades
  generateRebalanceTrades(analysis: RebalanceAnalysis): ProposedTrade[];
  calculateTradeAmount(drift: DriftItem, totalValue: number): number;
  
  // Execution
  executeRebalance(analysisId: string): RebalanceResult;
  
  // Settings
  updateTargetAllocation(portfolioId: string, allocations: AllocationItem[]): TargetAllocation;
  setThreshold(portfolioId: string, threshold: number): void;
}

interface TradeCalculationParams {
  drift: number;
  threshold: number;
  totalValue: number;
  currentPrice: number;
  feeRate: number;
}
```

---

## Domain Events

```typescript
interface RebalanceAnalysisCompleted {
  eventType: 'RebalanceAnalysisCompleted';
  analysisId: string;
  portfolioId: string;
  maxDrift: number;
  tradesProposed: number;
  timestamp: Date;
}

interface RebalanceExecuted {
  eventType: 'RebalanceExecuted';
  portfolioId: string;
  tradesExecuted: number;
  totalValue: number;
  totalFee: number;
  timestamp: Date;
}

interface TargetAllocationUpdated {
  eventType: 'TargetAllocationUpdated';
  portfolioId: string;
  allocations: AllocationItem[];
  timestamp: Date;
}
```

---

## Business Rules

1. **Drift Calculation**
   ```
   drift = actual_percent - target_percent
   ```
    - Positive drift → overweight → SELL
    - Negative drift → underweight → BUY

2. **Trade Decision**
   ```
   if |drift| > threshold → trade_needed
   else → HOLD
   ```

3. **Trade Amount Calculation**
   ```
   drift_value = total_portfolio_value × (drift / 100)
   trade_amount = abs(drift_value)
   ```

4. **Fee Estimation**
   ```
   estimated_fee = trade_value × fee_rate (0.3%)
   ```

5. **Execution Options**
    - ALL_AT_ONCE: Execute all trades immediately
    - GRADUAL: Spread trades over time to minimize impact

6. **Constraints**
    - Min trade value: 100.000 VND
    - Max single trade: No limit
    - Threshold range: 1-20%

---

## API Contract

### Rebalance Endpoints

```typescript
// GET /api/portfolios/:id/rebalance?threshold=5
// Response: RebalanceAnalysis

// POST /api/portfolios/:id/rebalance
// Request: { trades: ProposedTrade[] }
// Response: RebalanceResult

// GET /api/portfolios/:id/target-allocation
// Response: TargetAllocation

// PUT /api/portfolios/:id/target-allocation
// Request: { allocations: AllocationItem[], threshold: number }
// Response: TargetAllocation
```

### Allocation Endpoints

```typescript
// GET /api/portfolios/:id/actual-allocation
// Response: AllocationItem[]

// GET /api/portfolios/:id/drift?threshold=5
// Response: DriftItem[]
```
