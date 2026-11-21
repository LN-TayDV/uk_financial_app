# ANL-002 — Domain Design

> Bounded Context: Portfolio Rebalancing
> Sub-domain: Portfolio Performance & Risk Analysis (Supporting)
> Parent: ANL-001 (Analytics Drill-Down)
> Child: None
> Business Logic Pattern: Domain Model
> Architecture: Layered
> Screen Items Traceability: 38 items (cf. §6.1)
> Trace: fn-formula.md §1 (Alpha, Beta) · §6 (Drift, Threshold)

---

## Section 1 — Bounded Context & Sub-domain

**Bounded Context:** Portfolio Rebalancing

**Sub-domain:** Portfolio Performance & Risk Analysis (Supporting)

**Role in System:** ANL-002 provides a self-contained rebalancing workflow that reads portfolio state from ANL-001 and produces actionable trade proposals. It does not own the portfolio entity itself; it operates on top of it.

**Ubiquitous Language (key terms):**

| Term | Definition |
|---|---|
| Target Allocation | Tỷ trọng mục tiêu theo sector / asset class / security |
| Actual Allocation | Tỷ trọng thực tế hiện tại của danh mục |
| Drift | `actual_percent − target_percent` |
| Threshold | Ngưỡng drift tối đa cho phép (không sinh trade) |
| Rebalance | Tái cân bằng danh mục về target allocation |

**Metrics definitions (fn-formula.md §1, §6):**

- Alpha = `R_p − (R_f + β × ERP)` — excess return vs CAPM benchmark
- Beta = `Cov(R_p, R_m) / Var(R_m)` — portfolio sensitivity to market
- Drift = `actual_pct − target_pct`; threshold default = 5%
- Fee = `trade_value × fee_rate` (0.3% per fn-formula §6)

---

## Section 2 — Domain Events

Three events govern the rebalance lifecycle:

```typescript
// Raised when drift analysis completes and trades are proposed
interface RebalanceAnalysisCompleted {
  eventType: 'RebalanceAnalysisCompleted';
  analysisId: string;
  portfolioId: string;
  maxDrift: number;
  tradesProposed: number;
  timestamp: Date;
}

// Raised when all proposed trades are executed
interface RebalanceExecuted {
  eventType: 'RebalanceExecuted';
  portfolioId: string;
  tradesExecuted: number;
  totalValue: number;
  totalFee: number;
  timestamp: Date;
}

// Raised when portfolio target allocation is updated
interface TargetAllocationUpdated {
  eventType: 'TargetAllocationUpdated';
  portfolioId: string;
  allocations: AllocationItem[];
  timestamp: Date;
}
```

**Event flow:** `TargetAllocationUpdated` → triggers re-analysis → `RebalanceAnalysisCompleted` → user confirms → `RebalanceExecuted`.

---

## Section 3 — Core Domain Concepts

**Parent context (ANL-001):** ANL-001 exposes `PortfolioMetrics` (Alpha, Beta, Sharpe, IR) and `HoldingsDetail`. ANL-002 consumes the holdings snapshot to compute actual allocation.

**Key domain concepts in this BC:**

1. **Target Allocation** — the desired portfolio composition. Owned by the investor; immutable during an analysis but can be updated between sessions.
2. **Actual Allocation** — computed from current holdings and market prices at analysis time. Reflects realized returns, dividends, and cash flows since last rebalance.
3. **Drift** — the gap between actual and target. Positive drift = overweight (sell signal); negative = underweight (buy signal).
4. **Rebalance Analysis** — a snapshot of the comparison plus generated trade proposals at a point in time.
5. **Proposed Trade** — a single security-level instruction (buy or sell) derived from a drift item.

---

## Section 4 — Value Objects

```typescript
// Request to trigger a rebalance analysis
interface RebalanceRequest {
  portfolioId: string;
  threshold?: number; // Default from settings (5%)
}

// Summary of the rebalance analysis
interface RebalanceSummary {
  maxDrift: number;
  maxDriftSector: string;
  tradesNeeded: number;
  totalBuyValue: number;
  totalSellValue: number;
  estimatedFee: number;
  executionMode: 'ALL_AT_ONCE' | 'GRADUAL';
}

// Result of executing a rebalance
interface RebalanceResult {
  analysisId: string;
  tradesCreated: string[]; // Order IDs
  summary: RebalanceSummary;
}

// Individual drift record per target bucket
interface DriftItem {
  targetId: string;
  targetName: string;
  targetPercent: number;
  actualPercent: number;
  drift: number;         // actual − target
  driftDirection: 'OVER' | 'UNDER' | 'ON_TARGET';
  tradeAction: 'BUY' | 'SELL' | 'HOLD';
  tradeAmount: number;    // absolute VND value
}

// Single proposed trade instruction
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

## Section 5 — Entity & Aggregate Root

### TargetAllocation (Aggregate Root)

The `TargetAllocation` AR is the consistency boundary. All changes to allocation items and the threshold are co-ordinated through this root.

```typescript
interface TargetAllocation {
  id: string;
  portfolioId: string;
  allocations: AllocationItem[];
  threshold: number; // Drift threshold %, range 1–20%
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

### RebalanceAnalysis (Entity)

`RebalanceAnalysis` is a snapshot entity — it is immutable once created and represents the state of the analysis at a point in time.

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
```

**AR invariants:**
- Sum of `allocation.targetPercent` across all `AllocationItem` must equal 100%.
- `threshold` must be in the range `[1, 20]`.

---

## Section 6 — Business Rules & Invariants

| # | Rule | Formula | Source |
|---|---|---|---|
| BR-1 | Drift direction | `drift = actual_percent − target_percent` | fn-formula §6 |
| BR-2 | Trade trigger | `|drift| > threshold → trade_needed` else `HOLD` | BR-1 |
| BR-3 | Trade amount | `drift_value = total_portfolio_value × (drift / 100)`; `trade_amount = abs(drift_value)` | fn-formula §6 |
| BR-4 | Fee estimation | `estimated_fee = trade_value × fee_rate` (fee_rate = 0.3%) | fn-formula §6 |
| BR-5 | Min trade value | `trade_amount ≥ 100,000 VND` else `HOLD` | Domain config |
| BR-6 | Threshold range | `1% ≤ threshold ≤ 20%` | Domain config |
| BR-7 | Allocation sum | `Σ targetPercent = 100%` | Invariant |

---

## Section 7 — Domain State Machine

The rebalance workflow progresses through the following states:

```
INITIAL ──(analyze)──► ANALYZING ──(proposals ready)──► TRADES_PROPOSED
                                                                            │
                                                                            ▼
      ◄──(cancel)──► EXECUTING ──(all filled)──► COMPLETED
                              │
                              └──(error)──► ERROR
```

| State | Description |
|---|---|
| `INITIAL` | Portfolio loaded; target allocation set. Awaiting user action. |
| `ANALYZING` | Drift calculation and trade generation in progress. |
| `TRADES_PROPOSED` | Analysis complete; trades displayed for user review. |
| `EXECUTING` | User confirmed; trades being submitted to order service. |
| `COMPLETED` | All trades filled; portfolio at target allocation. |
| `ERROR` | Analysis or execution failed; requires user intervention. |

**Valid transitions:** `INITIAL → ANALYZING`, `ANALYZING → TRADES_PROPOSED | ERROR`, `TRADES_PROPOSED → EXECUTING | INITIAL (cancel)`, `EXECUTING → COMPLETED | ERROR`.

---

## Section 8 — Domain Service

```typescript
interface TradeCalculationParams {
  drift: number;
  threshold: number;
  totalValue: number;
  currentPrice: number;
  feeRate: number;
}

class RebalanceService {
  // Analysis
  analyzeRebalance(request: RebalanceRequest): RebalanceAnalysis;
  calculateDrift(portfolioId: string): DriftItem[];
  getTargetAllocation(portfolioId: string): TargetAllocation;

  // Trade generation
  generateRebalanceTrades(analysis: RebalanceAnalysis): ProposedTrade[];
  calculateTradeAmount(drift: DriftItem, totalValue: number): number;

  // Execution
  executeRebalance(analysisId: string): RebalanceResult;

  // Allocation management
  updateTargetAllocation(portfolioId: string, allocations: AllocationItem[]): TargetAllocation;
  setThreshold(portfolioId: string, threshold: number): void;
}
```

**Service responsibilities:**
- `analyzeRebalance`: fetches holdings from ANL-001, computes actual allocation, runs drift, generates trades.
- `generateRebalanceTrades`: iterates `drift[]`, applies BR-2, BR-3, BR-5, and emits `ProposedTrade`.
- `executeRebalance`: submits each `ProposedTrade` to the order service and returns `RebalanceResult`.

---

## Section 9 — Data Lineage

```
ANL-001 (Portfolio Metrics)
  └── Portfolio holdings snapshot ──► ANL-002 (Rebalance)
                                          │
                                          ├── TargetAllocation (user-defined, persisted)
                                          ├── Actual Allocation (computed from holdings × price)
                                          ├── Drift (computed, BR-1)
                                          ├── Proposed Trades (generated, BR-2..BR-5)
                                          └── RebalanceResult (executed orders)
```

**Upstream dependencies:**
- ANL-001: holdings data, market prices, portfolio total value.
- System config: `fee_rate` (0.3%), `min_trade_value` (100,000 VND), `threshold_default` (5%).

**No downstream BCs.** ANL-002 is a leaf in the analysis chain.

---

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | ANL-001 | PortfolioAnalytics, Holdings, DriftItem | — | — |
| Same | ANL-002 | RebalanceAnalysis, ProposedTrade | PortfolioAnalytics | — |
| Downstream | — | — | — | — |

## §6.3 I18N Key Coverage

> **Convention (verified against `i18n/vi.json` + `i18n/en.json`):** flat registry, prefix `ANL002_`, numeric suffix `_{N}` — NOT `anl_002_` snake_case.

| Range | Content | Count |
|---|---|---|
| `ANL002_1`–`ANL002_9` | title, portfolio label/options, 5 KPI labels | 9 |
| `ANL002_10`–`ANL002_17` | allocation table columns + status badges | 8 |
| `ANL002_18`–`ANL002_28` | trade table columns (action, symbol, qty, price, amount, fee, reason, security name) | 11 |
| `ANL002_29`–`ANL002_31` | command buttons (cancel, update target, execute) | 3 |
| `ANL002_32`–`ANL002_36` | empty/success/retry messages | 5 |
| `ANL002_37`–`ANL002_40` | section titles, diff value, confirm execution | 4 |
| `ANL002_41`–`ANL002_47` | stepper labels (3 steps + 3 labels) + done | 7 |
| **Total** | | **47 keys** |

---

## §36B Canonical Checklist

| # | Checklist Item | Status |
|---|---|---|
| 1 | Bounded Context — Portfolio Rebalancing | PASS |
| 2 | Sub-domain — Portfolio Performance & Risk Analysis, Supporting | PASS |
| 3 | Business Logic Pattern — Domain Model | PASS |
| 4 | Entity & Aggregate Root — TargetAllocation (AR), RebalanceAnalysis (Entity) | PASS |
| 5 | Value Objects — RebalanceRequest, RebalanceSummary, DriftItem, ProposedTrade | PASS |
| 6 | Domain Services — RebalanceService (analyze, generate, execute) | PASS |
| 7 | Domain Events — RebalanceAnalysisCompleted, RebalanceExecuted, TargetAllocationUpdated | PASS |
| 8 | Business Rules — BR-1 through BR-7 (drift, trade trigger, fee, allocation sum) | PASS |
| 9 | Domain State — State machine (INITIAL/ANALYZING/TRADES_PROPOSED/EXECUTING/COMPLETED/ERROR) | PASS |
| 10 | Data Lineage — ANL-001 → ANL-002 (holdings snapshot → drift → trades) | PASS |
| 11 | Screen Traceability — §6.1 with 38 items | PASS |
| 12 | Algorithm Index — §10 with ALGO-ANL-006 through ALGO-ANL-009 | PASS |
| 13 | I18N — 49 keys `ANL002_N`, vi/en parity, matches i18n/*.json | PASS |

---

## Section 10 — Service Algorithm Index & Screen Traceability

### Algorithm Index

| ALGO ID | Name | Description | Business Rules |
|---|---|---|---|
| ALGO-ANL-006 | Drift Calculation | `drift = actual_pct − target_pct` per sector/asset | BR-1 |
| ALGO-ANL-007 | Trade Signal Decision | `|drift| > threshold → BUY/SELL else HOLD` | BR-2 |
| ALGO-ANL-008 | Trade Sizing | `trade_amount = abs(total_value × drift/100)` | BR-3, BR-5 |
| ALGO-ANL-009 | Fee Estimation | `fee = trade_value × 0.003` | BR-4 |

Trace: `fn-formula.md §6` (risk & drift metrics).

### Screen Items Traceability

ANL-002 is a simpler screen than ANL-001. Estimated 20–25 screen items:

| # | Screen Item | Domain Concept |
|---|---|---|
| 1 | Page header: portfolio name | Domain context |
| 2 | Target allocation table — sector column | `AllocationItem.targetName` |
| 3 | Target allocation table — target % column | `AllocationItem.targetPercent` |
| 4 | Target allocation table — actual % column | `actualAllocation` |
| 5 | Target allocation table — drift % column | `DriftItem.drift` |
| 6 | Drift threshold indicator (visual badge) | `TargetAllocation.threshold` |
| 7 | Analyze button | triggers `RebalanceService.analyzeRebalance` |
| 8 | Apply button (rebalance) | triggers `RebalanceService.executeRebalance` |
| 9 | Cancel button | resets state to `INITIAL` |
| 10 | Lock / unlock toggle (allocation editing) | guards `TargetAllocation` mutation |
| 11 | Status indicator (INITIAL / ANALYZING / TRADES_PROPOSED / EXECUTING / COMPLETED / ERROR) | Domain State Machine §7 |
| 12 | Summary card — max drift | `RebalanceAnalysis.maxDrift` |
| 13 | Summary card — trades needed count | `RebalanceAnalysis.tradesNeeded` |
| 14 | Summary card — estimated fee | `RebalanceAnalysis.estimatedFee` |
| 15 | Proposed trades table — symbol | `ProposedTrade.symbol` |
| 16 | Proposed trades table — action (BUY/SELL) | `ProposedTrade.action` |
| 17 | Proposed trades table — quantity | `ProposedTrade.quantity` |
| 18 | Proposed trades table — estimated value (VND) | `ProposedTrade.estimatedValue` |
| 19 | Proposed trades table — estimated fee | `ProposedTrade.estimatedFee` |
| 20 | Threshold input field (editable) | `TargetAllocation.threshold`, BR-6 |
| 21 | Execution mode toggle (All-at-once / Gradual) | `RebalanceSummary.executionMode` |
| 22 | Drift direction badge (OVER/UNDER/ON_TARGET) | `DriftItem.driftDirection` |
| 23 | Proposed trades table — reason column | `ProposedTrade.reason` |
| 24 | Total buy value summary | `RebalanceSummary.totalBuyValue` |
| 25 | Total sell value summary | `RebalanceSummary.totalSellValue` |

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

---

## §6.1 Screen Item Traceability

> §6.1 screen item traceability — ≥30 rows required.

| # | Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | headerTitle | display | Portfolio Rebalance Context | RebalanceVM.portfolio.name | UC-ANL-006 | LOADED |
| 2 | portfolioSelector | select | Portfolio Aggregate | RebalanceVM.portfolio.id | UC-ANL-006 | LOADED | change → reload |
| 3 | driftCardCurrentDE | KPI | DriftSummaryVO.currentDE | DriftSummaryVO.currentDE.displayPct | UC-ANL-006 | LOADED |
| 4 | driftCardTargetDE | KPI | DriftSummaryVO.targetDE | DriftSummaryVO.targetDE.displayPct | UC-ANL-006 | LOADED |
| 5 | driftCardMaxDrift | KPI | DriftSummaryVO.maxDriftPct | DriftSummaryVO.maxDriftPct.displayPct | UC-ANL-006 | LOADED |
| 6 | driftCardTradesNeeded | KPI | DriftSummaryVO.tradesNeeded | DriftSummaryVO.tradesNeeded | UC-ANL-006 | LOADED |
| 7 | driftCardTotalEstFee | KPI | DriftSummaryVO.totalEstFee | DriftSummaryVO.totalEstFee.display | UC-ANL-006 | LOADED |
| 8 | allocationComparisonTable | table | AllocationComparisonDTO[] | RebalanceVM.allocations | UC-ANL-006 | LOADED |
| 9 | colSector | table-col | Sector entity | AllocationComparisonDTO.sectorName | UC-ANL-006 | LOADED |
| 10 | colCurrentPct | table-col | Actual Allocation | AllocationComparisonDTO.currentPct | UC-ANL-006 | LOADED |
| 11 | colTargetPct | table-col | Target Allocation | AllocationComparisonDTO.targetPct | UC-ANL-006 | LOADED |
| 12 | colDiffPct | table-col | DriftItem.drift | AllocationComparisonDTO.diffPct | UC-ANL-006 | LOADED |
| 13 | colDiffAmount | table-col | Drift value in VND | AllocationComparisonDTO.diffAmount.display | UC-ANL-006 | LOADED |
| 14 | colStatus | badge | DriftStatus enum | AllocationComparisonDTO.status | UC-ANL-006 | LOADED |
| 15 | statusBadgeOver | badge | DriftStatus.over | DriftStatus.over | UC-ANL-006 | LOADED |
| 16 | statusBadgeUnder | badge | DriftStatus.under | DriftStatus.under | UC-ANL-006 | LOADED |
| 17 | statusBadgeOK | badge | DriftStatus.ok | DriftStatus.ok | UC-ANL-006 | LOADED |
| 18 | proposedTradesTable | table | ProposedTradeDTO[] | RebalanceVM.proposedTrades | UC-ANL-006 | LOADED |
| 19 | tradeColAction | table-col | TradeAction enum | ProposedTradeDTO.action | UC-ANL-006 | LOADED |
| 20 | tradeColSymbol | table-col | Security entity | ProposedTradeDTO.symbol | UC-ANL-006 | LOADED |
| 21 | tradeColSecurityName | table-col | Security entity | ProposedTradeDTO.securityName | UC-ANL-006 | LOADED |
| 22 | tradeColSector | table-col | Sector entity | ProposedTradeDTO.sectorName | UC-ANL-006 | LOADED |
| 23 | tradeColQty | table-col | Trade sizing calc | ProposedTradeDTO.qty | UC-ANL-006 | LOADED |
| 24 | tradeColPrice | table-col | Market price | ProposedTradeDTO.price.display | UC-ANL-006 | LOADED |
| 25 | tradeColAmount | table-col | Trade amount calc | ProposedTradeDTO.amount.display | UC-ANL-006 | LOADED |
| 26 | tradeColEstFee | table-col | Fee estimation | ProposedTradeDTO.estFee.display | UC-ANL-006 | LOADED |
| 27 | tradeColReason | table-col | Drift reason | ProposedTradeDTO.reason | UC-ANL-006 | LOADED |
| 28 | cancelBtn | button | Navigation command | — | UC-ANL-006 | * | click |
| 29 | updateTargetBtn | button | TargetAllocation AR | — | UC-ANL-007 | LOADED | click → modal |
| 30 | executeBtn | button | Rebalance command | ExecuteRebalanceRequest | UC-ANL-008 | LOADED | click → submit |
| 31 | loadingSkeletonDrift | skeleton | Loading state | — | UC-ANL-006 | LOADING |
| 32 | loadingSkeletonTables | skeleton | Loading state | — | UC-ANL-006 | LOADING |
| 33 | emptyStateBalanced | empty | Balanced portfolio | allocations = [] | UC-ANL-006 | LOADED |
| 34 | emptyStateNoHoldings | empty | Empty portfolio | holdings = [] | UC-ANL-006 | LOADED |
| 35 | errorStateBanner | error | API error | — | UC-ANL-006 | ERROR |
| 36 | retryBtn | button | Retry command | — | UC-ANL-006 | ERROR | click → retry |
| 37 | successBanner | toast | Execution result | ExecuteRebalanceResponse.message | UC-ANL-008 | TRADED |
| 38 | doneBtn | button | Navigation command | — | UC-ANL-008 | TRADED | click → ANL-001 |

**Total: 38 items. Target: ≥30. Status: PASS.**
