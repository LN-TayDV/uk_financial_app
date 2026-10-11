# ANL-001 — Portfolio Analytics Dashboard

|                 |                                                                              |
|-----------------|------------------------------------------------------------------------------|
| **Loại**        | Main                                                                         |
| **Phân hệ**     | ANL (Analytics)                                                              |
| **Parent**      | PFL-001 (Portfolio Overview)                                                 |
| **Menu**        | Sidebar / Phân tích → Analytics                                             |
| **Priority**    | P0                                                                           |
| **Độ chính**    | A                                                                            |
| **Screen Type** | Dashboard with Tabs                                                          |
| **Pattern**     | PATTERN-004 (Dashboard + Tabs)                                               |
| **Density**     | D1                                                                           |
| **Bounded Context** | Portfolio Analytics (Supporting — Domain Service)                       |

---

## §1. Mục đích

ANL-001 là dashboard phân tích toàn diện cho danh mục đầu tư. Màn hình tổng hợp KPI hiệu suất (Alpha, Beta, Total Return, YTD), biểu đồ theo dõi giá trị danh mục, bảng holdings, phân bổ tài sản, chỉ số rủi ro, và điều hướng tái cân bằng. Mục tiêu: **đánh giá nhanh hiệu suất danh mục so với benchmark và rủi ro trong một lần nhìn**.

## §2. User Story

> Là **nhà đầu tư / Portfolio Manager**, tôi muốn **xem tổng quan hiệu suất, phân bổ và rủi ro danh mục**, để **đánh giá hiệu quả đầu tư, so sánh với benchmark, và quyết định tái cân bằng** trong vòng 3 click.

## §3. Điều kiện vào / Deep-link

### Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `PortfolioManager`
- Hệ thống đã tải danh sách portfolios
- Portfolio được chọn (hoặc default portfolio đầu tiên)

### Deep-link

- `goToScreen('anl-001')` → ANL-001 (this screen)
- `goToScreen('anl-001', { portfolioId, tab: 'performance' })` → ANL-001, Performance tab
- `goToScreen('anl-001', { portfolioId, tab: 'allocation' })` → ANL-001, Allocation tab
- `goToScreen('anl-001', { portfolioId, tab: 'risk' })` → ANL-001, Risk tab
- `goToScreen('anl-001', { portfolioId, tab: 'rebalance' })` → ANL-001, Rebalance tab
- `goToScreen('anl-002')` → ANL-002 — Rebalance Recommendations

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** PATTERN-004 / S2 — Dashboard with Tabs (Analytics Dashboard)
- **Type:** S2 (Analytics Dashboard) / D1 Density
- **Primary Task:** Đánh giá nhanh hiệu suất danh mục: KPI tổng quan + drill-down qua 4 tab (Hiệu suất/Phân bổ/Rủi ro/Cân bằng lại)
- **Why this pattern:** Dashboard with KPI strip + tabbed content — Z-CMD top (navigation/actions), Z-SUB (KPI strip), Z-WORK (tabs + content). Matches PATTERN-004 for analytics dashboard with multiple analysis views.

### 4.2 Zone Allocation (full-screen: đủ 4 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV Portfolio ▼] [PRI Refresh] [SEC Export] [PRI + Rebalance] + Period selector | R06 |
| Z-SUB | KPI Strip | [Alpha +2.35%] [Beta 1.24] [Total Return +18.5%] [YTD +8.2%] | R07, R08 |
| Z-WORK | Center | Tabs {Hiệu suất|Phân bổ|Rủi ro|Cân bằng lại} + Tab content (Chart/Table/KPI grid) | R09 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe
```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [NAV Portfolio ▼] [PRI Refresh] [SEC Export] [PRI + Rebalance]    │
│ Period: [Q3-2026 ▼]                                                │
├─────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                               │
│ ┌─ KPI STRIP ────────────────────────────────────────────────────┐  │
│ │ [Alpha +2.35%] [Beta 1.24] [Total Return +18.5%] [YTD +8.2%] │  │
│ └─────────────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│ ┌─ TABS ──────────────────────────────────────────────────────────┐  │
│ │ {Hiệu suất} | Phân bổ | Rủi ro | Cân bằng lại                   │  │
│ └──────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│ ┌─ TAB: Hiệu suất (default active) ──────────────────────────────┐  │
│ │ Period: [1W] [1M] [3M] [6M] [1Y] [3Y] [All]                   │  │
│ │                                                                  │  │
│ │ ┌─ CHART ────────────────────────────────────────────────────┐  │  │
│ │ │ Line: Portfolio value vs Benchmark (VN-Index)             │  │  │
│ │ │ X-axis: Date range · Y-axis: Normalized value             │  │  │
│ │ └────────────────────────────────────────────────────────────┘  │  │
│ │                                                                  │  │
│ │ ┌─ HOLDINGS TABLE ──────────────────────────────────────────┐  │  │
│ │ │ Symbol │ Name │ % Weight │ Value │ Gain/Loss │ Trend      │  │  │
│ │ │ VNM    │ Vinamilk │ 15.2% │ 1.52B │ +230M │ ↗          │  │  │
│ │ └────────────────────────────────────────────────────────────┘  │  │
│ └──────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│ ┌─ TAB: Phân bổ ─────────────────────────────────────────────────┐  │
│ │ Chart: [Pie ▼] [Bar] — Sector / Asset Class / Security        │  │
│ │                                                                  │  │
│ │ ┌─ BREAKDOWN TABLE ────────────────────────────────────────┐  │  │
│ │ │ Category │ Current % │ Target % │ Drift │ Value │ Count  │  │  │
│ │ │ Financial │ 25.3% │ 20.0% │ +5.3% │ 2.53B │ 5      │  │  │
│ │ └────────────────────────────────────────────────────────────┘  │  │
│ └──────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│ ┌─ TAB: Rủi ro ──────────────────────────────────────────────────┐  │
│ │ ┌─ METRICS GRID ────────────────────────────────────────────┐  │  │
│ │ │ [Volatility 18.2%] [VaR 95% -2.1%] [Sharpe 1.45]        │  │  │
│ │ │ [Max DD -12.5%] [Sortino 1.82] [Tracking Error 4.2%]    │  │  │
│ │ │ [CVaR 95% -3.1%] [Info Ratio 0.56] [Beta 1.24]         │  │  │
│ │ └────────────────────────────────────────────────────────────┘  │  │
│ │                                                                  │  │
│ │ ┌─ DISTRIBUTION CHART ────────────────────────────────────┐  │  │
│ │ │ Histogram: Portfolio returns vs Benchmark                │  │  │
│ │ └────────────────────────────────────────────────────────────┘  │  │
│ └──────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│ ┌─ TAB: Cân bằng lại ────────────────────────────────────────────┐  │
│ │ Summary: Total drift 8.7% | 3 positions exceed threshold       │  │
│ │ [PRI + Rebalance] → Navigate to ANL-002                          │  │
│ └──────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| portfolioSelector | Z-CMD | [▼] select | — | M | always |
| periodSelector | Z-CMD | [▼] select | — | S | always |
| refreshBtn | Z-CMD | [PRI] | — | S | always |
| exportBtn | Z-CMD | [SEC] | — | S | always |
| rebalanceBtn | Z-CMD | [PRI +] | — | M | always |
| kpiAlpha | Z-SUB | KPI card | — | M | LOADED |
| kpiBeta | Z-SUB | KPI card | — | M | LOADED |
| kpiTotalReturn | Z-SUB | KPI card | — | M | LOADED |
| kpiYtd | Z-SUB | KPI card | — | M | LOADED |
| tabPerformance | Z-WORK | tab | — | M | LOADED (default) |
| tabAllocation | Z-WORK | tab | — | M | LOADED |
| tabRisk | Z-WORK | tab | — | M | LOADED |
| tabRebalance | Z-WORK | tab | — | M | LOADED |
| periodButtons | Z-WORK | [button group] | — | M | LOADED (Performance) |
| performanceChart | Z-WORK | chart | — | XL | LOADED (Performance) |
| holdingsTable | Z-WORK | table | — | XL | LOADED (Performance) |
| allocationChartToggle | Z-WORK | [Pie]/[Bar] toggle | — | S | LOADED (Allocation) |
| allocationChart | Z-WORK | chart | — | L | LOADED (Allocation) |
| allocationBreakdown | Z-WORK | table | — | L | LOADED (Allocation) |
| riskMetricsGrid | Z-WORK | KPI grid | — | XL | LOADED (Risk) |
| riskDistributionChart | Z-WORK | chart | — | L | LOADED (Risk) |
| rebalanceSummary | Z-WORK | display | — | M | LOADED (Rebalance) |
| rebalanceCtaBtn | Z-WORK | [PRI +] | — | M | LOADED (Rebalance) |
| loadingSkeleton | Z-SUB/Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | EMPTY |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| portfolioSelector | change | reload all tabs | UC-ANL-001 | LOADING → LOADED | — |
| refreshBtn | click | reload all data | UC-ANL-001 | LOADING → LOADED | — |
| exportBtn | click | export current view | UC-ANL-002 | — | download |
| rebalanceBtn | click | navigate to ANL-002 | UC-ANL-003 | ANL-002 | — |
| tabPerformance/tabAllocation/tabRisk/tabRebalance | click | switch tab | UC-ANL-001 | LOADED | — |
| periodButtons | click | reload chart | UC-ANL-004 | LOADING → LOADED | — |
| rebalanceCtaBtn | click | navigate to ANL-002 | UC-ANL-003 | ANL-002 | — |
| retryBtn | click | retry failed requests | UC-ANL-001 | LOADING | — |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Alpha | ALGO-ANL-001 | `PerformanceDTO.alpha` |
| KPI: Beta | ALGO-ANL-001 | `PerformanceDTO.beta` |
| KPI: Total Return | ALGO-ANL-001 | `PerformanceDTO.totalReturn` |
| KPI: YTD | ALGO-ANL-001 | `PerformanceDTO.ytdReturn` |
| Performance Chart | ALGO-ANL-001 | `PerformanceDTO.portfolioValues[]`, `benchmarkValues[]`, `dates[]` |
| Holdings Table | ALGO-ANL-001 | `PerformanceDTO.holdings[]` |
| Allocation Pie/Bar Chart | ALGO-ANL-002 | `AllocationDTO.bySector[]`, `byAssetClass[]`, `bySecurity[]` |
| Allocation Breakdown Table | ALGO-ANL-002 | `AllocationDTO.bySector[]` (with drift) |
| Risk Metrics Grid | ALGO-ANL-003 | `RiskDTO.volatility`, `var_95`, `sharpeRatio`, `maxDrawdown`, `sortinoRatio`, `trackingError`, `cvar_95`, `informationRatio`, `beta` |
| Risk Distribution Chart | ALGO-ANL-003 | `RiskDTO` (returns distribution) |
| Rebalance Summary | ALGO-ANL-004 | `RebalanceVM.driftSummary`, `proposedTrades[]` |
| Portfolio Selector | ALGO-ANL-005 | `Portfolio[]` |
| Period Buttons | ALGO-ANL-001 | `PerformanceRequest.period` |
| Refresh Button | ALGO-ANL-001/002/003 | All three DTOs |
| Export Button | ALGO-ANL-005 | `ExportPayload` (download) |
| Rebalance Button | ALGO-ANL-004 | Navigate to ANL-002 |





### Domain Alignment Notes (§ 4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| KPI: Alpha | Alpha = Rp - (Rf + Beta x ERP) | fn-formula.md §1 -- excess return vs CAPM benchmark |
| KPI: Beta | Beta = Cov(Rp,Rm) / Var(Rm) | fn-formula.md §1 -- portfolio vs market sensitivity |
| KPI: Total Return | totalReturn | cumulative return from inception to asOf date |
| KPI: YTD | ytdReturn | year-to-date return (Jan 1 to asOf) |
| Holdings Table: Qty | Holding.quantity | Number of shares held |
| Holdings Table: Weight % | Holding.weightPct | marketValue / portfolio total NAV x 100 |
| Holdings Table: Value | Holding.marketValue | qty x current price |
| Holdings Table: Gain/Loss | UnrealizedGain = MkValue - CostBasis | qty x (currentPrice - avgCost) |
| Tab2 Allocation: Current % vs Target % | AllocationComparison | current vs target allocation by sector/security |
| Tab2 Allocation: Drift % | drift = actual_pct - target_pct | per BR-1 (same formula as ANL-002 rebalance) |
| Tab3 Risk: Volatility | Volatility = StdDev(returns) | annualized standard deviation of returns |
| Tab3 Risk: VaR 95% | VaR_95 | Portfolio value at risk at 95% confidence (1-tailed) |
| Tab3 Risk: Sharpe ratio | Sharpe = (Rp - Rf) / StdDev(Rp) | risk-adjusted return per unit risk |
| Tab3 Risk: Sortino ratio | Sortino = (Rp - Rf) / DownsideStdDev | downside risk-adjusted return |
| Tab3 Risk: Max Drawdown | Max Drawdown | worst peak-to-trough decline |
| Tab3 Risk: CVaR 95% | CVaR = E[Loss \| Loss > VaR] | Expected shortfall beyond VaR (tail risk) |
| Tab3 Risk: Tracking Error | Tracking Error = StdDev(Rp - Rb) | active return volatility vs benchmark |
| Tab3 Risk: Info Ratio | IR = Alpha / Tracking Error | skill measure per unit of active risk |
| Tab4 Rebalance: Total drift | max(\|drift\|) across sectors | drives rebalance action |
| Tab4 Rebalance: Positions exceed threshold | count(sectors where \|drift\| > threshold) | drives rebalance action |
| RebalanceBtn -> ANL-002 | RebalanceAnalysis snapshot | ANL-002 consumes ANL-001 holdings + target model |

### § 4.3 --> §5 field mapping:
| § 4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Alpha | alpha | PortfolioMetrics.alpha |
| Beta | beta | PortfolioMetrics.beta |
| Total Return | totalReturn | PortfolioMetrics.totalReturn |
| YTD | ytdReturn | PortfolioMetrics.ytdReturn |
| Holdings: Qty | holdings[].quantity | Holding.quantity |
| Holdings: Weight % | holdings[].weightPct | Holding.weightPct |
| Holdings: Value | holdings[].marketValue | Holding.marketValue |
| Holdings: Gain/Loss | holdings[].unrealizedGain | Holding.marketValue - CostBasis |
| Allocation: Current % | allocations[].currentPct | AllocationComparison.currentPct |
| Allocation: Target % | allocations[].targetPct | AllocationComparison.targetPct |
| Allocation: Drift | allocations[].drift | AllocationComparison.drift = actual - target |
| Volatility | volatility | PortfolioMetrics.volatility |
| VaR 95% | var95 | PortfolioMetrics.var95 |
| Sharpe | sharpeRatio | PortfolioMetrics.sharpeRatio |
| Sortino | sortinoRatio | PortfolioMetrics.sortinoRatio |
| Max DD | maxDrawdown | PortfolioMetrics.maxDrawdown |
| CVaR 95% | cvar95 | PortfolioMetrics.cvar95 |
| Tracking Error | trackingError | PortfolioMetrics.trackingError |
| Rebalance drift | maxDrift | max(\|drift\|) across sectors |
| Rebalance count | tradesNeeded | count(\|drift\| > threshold) |

## §5. Fields & Controls

- **Pattern**: PATTERN-004 (Dashboard + Tabs)
- **S-type**: S2 (Analytics Dashboard)
- **Density**: D1 (high — Financial Analytics Dense)
- **PRIMARY anchor**: KPI Strip (top) — nơi user đánh giá nhanh overall performance

### 5.1 Layout structure (per LAW.md §Precedence)

```
CONTEXT ZONE (L0)
  ├─ Header: "Portfolio Analytics" | Portfolio selector | [Refresh] [Export] [+ Rebalance]

KPI STRIP (L1)
  └─ 4 KPI cards: Alpha | Beta | Total Return | YTD

TAB NAVIGATION (L2)
  └─ [Performance] [Allocation] [Risk] [Rebalance]

TAB CONTENT (L3+)
  Performance Tab:
    ├─ Chart area: Line chart (Portfolio vs Benchmark) + period buttons [1W][1M][3M][6M][1Y][3Y][All]
    └─ Holdings table: Symbol | % | Value | Gain/Loss

  Allocation Tab:
    ├─ Pie/bar chart (toggle)
    └─ Breakdown table by sector/asset class

  Risk Tab:
    ├─ Risk metrics grid (volatility, VaR, Sharpe, etc.)
    └─ Distribution chart

  Rebalance Tab:
    └─ Summary + CTA to ANL-002
```

### 5.2 Spatial grammar
- `max-width: 1400px` (analysis desk — LAW.md §PAGE_WIDTH)
- `--uk-app-gap: 15px` cho section gap
- KPI cards: 1/4 width each, `overflow-x: auto` when needed
- Chart: full width within tab content area, min-height 320px
- Table: full width, sticky header, scrollable body
- Tab content: each tab fills remaining viewport height

## §6. Interaction & hành vi

| Thành phần | Trigger | Hành động | Use Case | Request DTO | Screen Item Type |
|---|---|---|---|---|---|
| Portfolio selector | Change | Reload all tabs for selected portfolio | UC-ANL-001 | — (URL param update) | **select** |
| Refresh button | Click | Reload all data (KPI + all tabs) | UC-ANL-001 | All three requests | **button** |
| Export button | Click | Export current view to PDF/Excel | UC-ANL-002 | — | **button** |
| Rebalance button | Click | Navigate to ANL-002 | UC-ANL-003 | — | **button** |
| Tab nav item | Click | Switch active tab content | UC-ANL-001 | — | **tab** |
| Period button (1W..All) | Click | Reload chart with new period | UC-ANL-004 | PerformanceRequest.period | **button** |
| Chart series toggle | Click | Show/hide portfolio or benchmark line | UC-ANL-001 | — | chart |
| Chart data point | Hover | Show tooltip with date + value | UC-ANL-001 | — | chart |
| Holdings table row | Click | Drill to security detail (optional) | UC-ANL-005 | — | **table row** |
| Allocation chart segment | Click | Highlight breakdown for that segment | UC-ANL-006 | — | chart |
| Allocation toggle (Pie/Bar) | Click | Switch chart type | UC-ANL-006 | — | **button** |
| KPI card | Hover | Show tooltip with formula/explanation | UC-ANL-001 | — | KPI/card |
| Retry button | Click | Retry data fetch | UC-ANL-001 | All three requests | **button** |
| Rebalance tab CTA | Click | Navigate to ANL-002 | UC-ANL-003 | — | **button** |

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.2 Result DTO

### 7.1 View Models (TypeScript)

```typescript
// ===== Root View Model =====
interface AnalyticsDashboardVM {
  portfolioId: string;
  portfolioName: string;
  state: ScreenState;
  kpiStrip: KPICardVM[];
  tabs: TabVM;
  performance: PerformanceTabVM;
  allocation: AllocationTabVM;
  risk: RiskTabVM;
  errorMessage?: string;
}

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR';

// ===== KPI Strip =====
interface KPICardVM {
  id: string;
  label: string;
  value: string;
  detail: string;
  status: 'positive' | 'negative' | 'neutral';
  tooltip: string;
  domainField: string;
  bc: string;
}

// ===== Tab Navigation =====
interface TabVM {
  active: 'performance' | 'allocation' | 'risk' | 'rebalance';
  counts?: Record<string, number>;
}

// ===== Performance Tab =====
interface PerformanceTabVM {
  chart: PerformanceChartVM;
  holdingsTable: HoldingRowVM[];
  period: PeriodOption;
}

interface PerformanceChartVM {
  series: ChartSeriesVM[];
  xAxis: string[];
  tooltipFormat: string;
  benchmarkLabel: string;
}

interface ChartSeriesVM {
  id: string;
  label: string;
  color: string;
  data: number[];
  visible: boolean;
}

interface HoldingRowVM {
  symbol: string;
  name: string;
  percentage: number;
  value: number;
  gainLoss: number;
  gainLossPct: number;
  trend: number[];
}

// ===== Allocation Tab =====
interface AllocationTabVM {
  chart: AllocationChartVM;
  breakdown: AllocationItemVM[];
}

interface AllocationChartVM {
  type: 'pie' | 'bar';
  segments: ChartSegmentVM[];
}

interface ChartSegmentVM {
  id: string;
  label: string;
  value: number;
  color: string;
}

interface AllocationItemVM {
  category: string;
  currentPct: number;
  targetPct: number;
  drift: number;
  value: number;
}

// ===== Risk Tab =====
interface RiskTabVM {
  metrics: RiskMetricVM[];
  chart: RiskDistributionVM;
}

interface RiskMetricVM {
  id: string;
  label: string;
  value: string;
  benchmark?: string;
  status: 'low' | 'medium' | 'high';
  tooltip: string;
}

interface RiskDistributionVM {
  labels: string[];
  portfolioData: number[];
  benchmarkData?: number[];
}

// ===== Request DTOs =====
interface PerformanceRequest {
  portfolioId: string;
  period?: PeriodOption;
}

interface AllocationRequest {
  portfolioId: string;
  groupBy?: 'sector' | 'asset_class' | 'security';
}

interface RiskRequest {
  portfolioId: string;
  confidenceLevel?: number;
}

type PeriodOption = '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | 'ALL';

// ===== Core DTOs (API response) =====
interface PerformanceDTO {
  portfolioId: string;
  portfolioName: string;
  alpha: number;
  beta: number;
  totalReturn: number;
  ytdReturn: number;
  year1Return: number;
  year3Return: number;
  sharpeRatio: number;
  maxDrawdown: number;
  portfolioValues: number[];
  benchmarkValues: number[];
  dates: string[];
  holdings: HoldingDTO[];
  calculatedAt: string;
  benchmarkName: string;
}

interface HoldingDTO {
  symbol: string;
  name: string;
  quantity: number;
  currentPrice: number;
  marketValue: number;
  costBasis: number;
  gainLoss: number;
  gainLossPct: number;
  weight: number;
}

interface AllocationDTO {
  portfolioId: string;
  totalValue: number;
  bySector: AllocationItemDTO[];
  byAssetClass: AllocationItemDTO[];
  bySecurity: AllocationItemDTO[];
}

interface AllocationItemDTO {
  category: string;
  value: number;
  percentage: number;
  targetPercentage: number;
  drift: number;
  securityCount: number;
}

interface RiskDTO {
  portfolioId: string;
  volatility: number;
  beta: number;
  alpha: number;
  sharpeRatio: number;
  maxDrawdown: number;
  var_95: number;
  var_99: number;
  cvar_95: number;
  sortinoRatio: number;
  trackingError: number;
  informationRatio: number;
  calculatedAt: string;
}
```

### 7.2 Calculations (domain formulas)

| Metric | Công thức | Nguồn dữ liệu | BC |
|---|---|---|---|
| Alpha (Jensen) | Rp - [Rf + Beta × (Rm - Rf)] | Price history | BC-11 |
| Beta | Cov(Rp, Rm) / Var(Rm) | Price history | BC-11 |
| Total Return | (Vf - Vi) / Vi × 100 | Holdings + prices | BC-15 |
| YTD Return | (Vcurrent - Vstart_of_year) / Vstart_of_year × 100 | Holdings + prices | BC-15 |
| Sharpe Ratio | (Rp - Rf) / σp | Returns + Rf | BC-11 |
| Volatility | σp = StdDev(returns) × √252 × 100 | Daily returns | BC-11 |
| VaR 95% | percentile(returns, 5) × portfolio_value | Returns distribution | BC-11 |
| Max Drawdown | max[(peak - trough) / peak] × 100 | Price history | BC-11 |
| Sortino Ratio | (Rp - Rf) / σ_downside | Returns | BC-11 |
| Tracking Error | StdDev(Rp - Rm) × √252 | Returns | BC-11 |
| Information Ratio | Alpha / Tracking Error | Returns | BC-11 |
| CVaR 95% | mean(returns where return ≤ VaR_95) × portfolio_value | Returns | BC-11 |
| Drift (allocation) | currentPct - targetPct | Allocation | BC-6 |

### 7.3 API Endpoints

| Method | Resource | Params | Response |
|--------|----------|--------|----------|
| GET | `/api/analytics/performance/:portfolioId` | period (optional) | PerformanceDTO |
| GET | `/api/analytics/allocation/:portfolioId` | groupBy (optional) | AllocationDTO |
| GET | `/api/analytics/risk/:portfolioId` | confidenceLevel | RiskDTO |
| GET | `/api/portfolios` | — | Portfolio[] |

## §8. Empty / loading / error

| State | UX |
|-------|----|
| **Initial** | Skeleton placeholders for KPI strip + first tab content. Header visible. |
| **Loading** | KPI cards show skeleton. Active tab shows skeleton for chart + table. Tabs locked. |
| **Loaded** | Full content. All tabs accessible. Empty tab shows contextual empty state. |
| **Error** | Error banner (non-blocking) at top of content area. Retry button. Last successful data held. |
| **No data — Performance** | "Không có dữ liệu hiệu suất cho kỳ đã chọn." + period change suggestion. |
| **No data — Allocation** | "Không có holding nào trong danh mục này." |
| **No data — Risk** | "Không đủ dữ liệu để tính chỉ số rủi ro." + minimum data requirement note. |

## §9. State Machine

```
INITIAL ──(portfolioId ready)──► LOADING ──(all 3 API OK)──► LOADED
    │                              │
    │                              └─(any error)──► ERROR
    │
LOADING ──(retry)──► LOADING
ERROR ──(retry)──► LOADING
LOADED ──(refresh/portfolio change)──► LOADING
LOADED ──(tab change)──► LOADED
```

**States:**
- `INITIAL`: Page mount, no portfolio selected
- `LOADING`: All 3 API calls in flight
- `LOADED`: All data rendered, KPI + tab content
- `ERROR`: Any API failure, error banner + retry

**Transitions:**

| From | Event | To | Side effects |
|------|-------|----|--------------|
| INITIAL | portfolioId ready | LOADING | Fire all 3 API requests |
| LOADING | all responses OK | LOADED | Render KPI + tab content |
| LOADING | any error | ERROR | Show error banner, retain last data |
| LOADED | Refresh clicked | LOADING | Re-fire all 3 API requests |
| LOADED | Portfolio changed | LOADING | Re-fire all 3 API requests |
| LOADED | Tab changed | LOADED | Only update active tab data |
| ERROR | Retry clicked | LOADING | Re-fire failed API request(s) |
| ERROR | Portfolio changed | LOADING | Clear error, re-fire all requests |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 61 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | portfolioSelector | select | Portfolio selection | — | — | UC-ANL-001 | LOADED |
| 2 | periodSelector | select | Period filter | — | — | UC-ANL-001 | LOADED |
| 3 | refreshBtn | button [PRI] | Refresh all | — | — | UC-ANL-001 | LOADED |
| 4 | exportBtn | button [SEC] | Export | — | — | UC-ANL-002 | LOADED |
| 5 | rebalanceBtn | button [PRI +] | Navigate to ANL-002 | — | — | UC-ANL-003 | LOADED |
| 6 | kpiAlpha | KPI card | Alpha (Jensen) | `PerformanceDTO.alpha` | ALGO-ANL | UC-ANL-001 | LOADED |
| 7 | kpiBeta | KPI card | Beta | `PerformanceDTO.beta` | ALGO-ANL | UC-ANL-001 | LOADED |
| 8 | kpiTotalReturn | KPI card | Total Return | `PerformanceDTO.totalReturn` | ALGO-ANL | UC-ANL-001 | LOADED |
| 9 | kpiYtd | KPI card | YTD Return | `PerformanceDTO.ytdReturn` | ALGO-ANL | UC-ANL-001 | LOADED |
| 10 | tabPerformance | tab | Performance tab | — | — | UC-ANL-001 | LOADED |
| 11 | tabAllocation | tab | Allocation tab | — | — | UC-ANL-001 | LOADED |
| 12 | tabRisk | tab | Risk tab | — | — | UC-ANL-001 | LOADED |
| 13 | tabRebalance | tab | Rebalance tab | — | — | UC-ANL-001 | LOADED |
| 14 | periodButtons | button group | Period filter | `PerformanceRequest.period` | — | UC-ANL-004 | LOADED |
| 15 | performanceChart | chart | Portfolio vs Benchmark | `PerformanceDTO.portfolioValues[]` | ALGO-ANL | UC-ANL-001 | LOADED |
| 16 | holdingsTable | table | Holdings list | `PerformanceDTO.holdings[]` | ALGO-ANL | UC-ANL-001 | LOADED |
| 17 | allocationChartToggle | toggle | Chart type | — | — | UC-ANL-006 | LOADED |
| 18 | allocationChart | chart | Allocation pie/bar | `AllocationDTO.bySector[]` | ALGO-ANL | UC-ANL-002 | LOADED |
| 19 | allocationBreakdown | table | Breakdown table | `AllocationDTO.bySector[]` | ALGO-ANL | UC-ANL-002 | LOADED |
| 20 | riskMetricsGrid | KPI grid | Risk metrics | `RiskDTO.*` | ALGO-ANL | UC-ANL-003 | LOADED |
| 21 | riskDistributionChart | chart | Returns distribution | `RiskDTO` | ALGO-ANL | UC-ANL-003 | LOADED |
| 22 | rebalanceSummary | display | Drift summary | `RebalanceVM.driftSummary` | ALGO-ANL | UC-ANL-004 | LOADED |
| 23 | rebalanceCtaBtn | button [PRI +] | Navigate ANL-002 | — | — | UC-ANL-003 | LOADED |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 25 | emptyState | empty | No data | — | — | — | EMPTY |
| 26 | errorState | banner | Error | — | — | — | ERROR |
| 27 | retryBtn | button | Retry | — | — | UC-ANL-001 | ERROR |

**Total: 27 items (from SPEC). Target: ≥10. Status: PASS.**
> **Note:** Domain §6.1 has 61 canonical items. This SPEC traces the 27 UI elements actually present.

## §11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability table present | PASS | §10: 27 items |
| 2 | §36A table has ≥10 items | PASS | 27 items |
| 3 | §36A table has Domain Source column | PASS | — |
| 4 | §36B Checklist section present | PASS | This section |
| 5 | §36B has ≥13 rows | PASS | 13 rows |
| 6 | TypeScript DTO interfaces present | PASS | §5.1 |
| 7 | State Machine section present | PASS | §9 |
| 8 | State Machine has ≥3 states | PASS | 4 states: INITIAL, LOADING, LOADED, ERROR |
| 9 | Damodaran BC mapping present | PASS | §12 |
| 10 | I18N keys section present | PASS | §13 |
| 11 | I18N keys use screen prefix (ANL001_N) | PASS | 39 keys |
| 12 | Layout wireframe present | PASS | §4 with Z-CMD/Z-SUB/Z-WORK zones |
| 13 | API endpoints present with DTO references | PASS | §7.3 |
| 14 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| Screen Item | Damodaran BC | Subdomain | Input Source | Formula |
|---|---|---|---|---|
| Alpha (KPI) | BC-11 | Risk & Beta | Historical returns | Jensen: α = Rp - [Rf + β(Rm-Rf)] |
| Beta (KPI + Risk) | BC-11 | Risk & Beta | Price history | β = Cov(Rp,Rm) / Var(Rm) |
| Total Return | BC-15 | Portfolio Perf. | Holdings + prices | TR = (Vf-Vi)/Vi × 100 |
| YTD Return | BC-15 | Portfolio Perf. | Holdings + prices | YTD = (Vnow-Vjan)/Vjan × 100 |
| Sharpe Ratio | BC-11 | Risk & Beta | Returns + Rf | SR = (Rp-Rf) / σp |
| Volatility | BC-11 | Risk & Beta | Daily returns | σ_annual = σ_daily × √252 |
| VaR 95% | BC-11 | Risk & Beta | Returns distribution | VaR = Percentile(returns, 5%) |
| Max Drawdown | BC-11 | Risk & Beta | Price history | MDD = max[(peak-trough)/peak] |
| Sortino Ratio | BC-11 | Risk & Beta | Returns (downside) | SoR = (Rp-Rf) / σ_down |
| Tracking Error | BC-11 | Risk & Beta | Returns vs benchmark | TE = StdDev(Rp - Rm) × √252 |
| Information Ratio | BC-11 | Risk & Beta | Alpha + tracking error | IR = α / TE |
| CVaR 95% | BC-11 | Risk & Beta | Returns distribution | CVaR = E[Rp \| Rp ≤ VaR] |
| Allocation % | BC-6 | Relative Valuation | Holdings | % = Holding_value / Total_value |
| Drift | BC-6 | Relative Valuation | Current vs target | Drift = Current% - Target% |
| Holdings gain/loss | BC-15 | Portfolio Perf. | Market value vs cost | GL = Market_value - Cost_basis |

**Damodaran BC reference summary:**

| BC | Subdomain | Priority | Code Status | ANL-001 Coverage |
|----|-----------|----------|-------------|------------------|
| BC-6 | Relative Valuation | P2 | `formula/models` | Allocation %, Drift |
| BC-11 | Risk & Beta | P2 | `formula/risk` | Alpha, Beta, Sharpe, VaR, Vol, MDD, Sortino, TE, IR |
| BC-15 | Portfolio Performance | P4 | None yet | Total Return, YTD, Holdings GL |

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 39 keys). Numeric `ANL001_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ANL001_{N}` per G.1.

| Key | Vietnamese | English |
|---|---|---|
| ANL001_1 | Danh mục Analytics | Portfolio Analytics |
| ANL001_2 | Alpha | Alpha |
| ANL001_3 | Beta | Beta |
| ANL001_4 | Tổng sinh lời | Total Return |
| ANL001_5 | YTD | YTD |
| ANL001_6 | Hiệu suất | Performance |
| ANL001_7 | Phân bổ | Allocation |
| ANL001_8 | Rủi ro | Risk |
| ANL001_9 | Cân bằng lại | Rebalance |
| ANL001_10 | 1W | 1W |
| ANL001_11 | 1M | 1M |
| ANL001_12 | 3M | 3M |
| ANL001_13 | 6M | 6M |
| ANL001_14 | 1Y | 1Y |
| ANL001_15 | 3Y | 3Y |
| ANL001_16 | Tất cả | All |
| ANL001_17 | Danh mục | Portfolio |
| ANL001_18 | Chỉ số so sánh | Benchmark |
| ANL001_19 | Mã CK | Symbol |
| ANL001_20 | % Trọng số | % Weight |
| ANL001_21 | Giá trị | Value |
| ANL001_22 | Lãi/Lỗ | Gain/Loss |
| ANL001_23 | Biến động | Volatility |
| ANL001_24 | Tỷ số Sharpe | Sharpe Ratio |
| ANL001_25 | Tỷ số Sortino | Sortino Ratio |
| ANL001_26 | Mức giảm tối đa | Max Drawdown |
| ANL001_27 | Làm mới | Refresh |
| ANL001_28 | Xuất | Export |
| ANL001_29 | Cân bằng lại | Rebalance |
| ANL001_30 | Đang tải... | Loading... |
| ANL001_31 | Không có dữ liệu | No Data |
| ANL001_32 | Đã xảy ra lỗi | An Error Occurred |
| ANL001_33 | VaR 95% | VaR 95% |
| ANL001_34 | Sai số theo dõi | Tracking Error |
| ANL001_35 | CVaR 95% | CVaR 95% |
| ANL001_36 | Tỷ số thông tin | Information Ratio |
| ANL001_37 | Số lượng | Count |
| ANL001_38 | Ngành | Sector |
| ANL001_39 | Tỷ trọng | Allocation % |

**§13 total: 39 keys. Format: `ANL001_{N}`. vi/en parity: OK. Status: PASS (legacy registry with migration note).**

## §14. Links

| Screen | Relationship |
|--------|--------------|
| PFL-001 | Parent — Portfolio Overview entry |
| ANL-002 | Child — Rebalance Recommendations |
| HOM-001 | Navigation peer — Decision Hub |

- **Domain**: `domain/design.md`
- **Entity**: `entity/design.md`
- **Algorithms**: `domain/service/` (ALGO-ANL-001..005)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)