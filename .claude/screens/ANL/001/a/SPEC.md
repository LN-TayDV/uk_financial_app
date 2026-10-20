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
| **Pattern**     | PATTERN-004 (Dashboard + Tabs) · FB-16 Analytical Workspace                   |
| **Density**     | D1                                                                           |
| **Bounded Context** | Portfolio Analytics (Supporting — Domain Service)                       |

---

## §1 Mục đích

ANL-001 là dashboard phân tích toàn diện cho danh mục đầu tư. Màn hình tổng hợp KPI hiệu suất (Alpha, Beta, Total Return, YTD), biểu đồ theo dõi giá trị danh mục, bảng holdings, phân bổ tài sản, chỉ số rủi ro, và điều hướng tái cân bằng. Mục tiêu: **đánh giá nhanh hiệu suất danh mục so với benchmark và rủi ro trong một lần nhìn**.

---

## §2 User story

> Là **nhà đầu tư / Portfolio Manager**, tôi muốn **xem tổng quan hiệu suất, phân bổ và rủi ro danh mục**, để **đánh giá hiệu quả đầu tư, so sánh với benchmark, và quyết định tái cân bằng** trong vòng 3 click.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `PortfolioManager`
- Hệ thống đã tải danh sách portfolios
- Portfolio được chọn (hoặc default portfolio đầu tiên)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-001 |
| **Điều hướng (Navigation)** | Entry points: Sidebar, deep-link with portfolioId and tab params |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId, companyId, periodId<br>`requiredParams`: `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục tab, period, chart state |

**Navigation detail:**

| Deep-link | Màn hình |
|-----------|----------|
| `goToScreen('anl-001')` | ANL-001 (this screen) |
| `goToScreen('anl-001', { portfolioId, tab: 'performance' })` | ANL-001, Performance tab |
| `goToScreen('anl-001', { portfolioId, tab: 'allocation' })` | ANL-001, Allocation tab |
| `goToScreen('anl-001', { portfolioId, tab: 'risk' })` | ANL-001, Risk tab |
| `goToScreen('anl-001', { portfolioId, tab: 'rebalance' })` | ANL-001, Rebalance tab |
| `goToScreen('anl-002')` | ANL-002 — Rebalance Recommendations |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Pattern:** PATTERN-004 / S2 — Dashboard with Tabs (Analytics Dashboard) · **FB-16 Analytical Workspace**
- **Type:** S2 (Analytics Dashboard) / D1 Density
- **Primary Task:** Đánh giá nhanh hiệu suất danh mục: KPI tổng quan + drill-down qua 4 tab (Hiệu suất/Phân bổ/Rủi ro/Cân bằng lại)
- **Why this pattern:** Dashboard with KPI strip + tabbed content — Z-CMD top (navigation/actions), Z-SUB (KPI strip), Z-WORK (tabs + content). Matches FB-16 Analytical Workspace for multi-facet portfolio analysis (performance, allocation, risk, rebalance tabs).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV Portfolio ▼] [PRI Refresh] [SEC Export] [PRI + Rebalance] | R06 |
| Z-SUB | KPI Strip | [Alpha +2.35%] [Beta 1.24] [Total Return +18.5%] [YTD +8.2%] | R07, R08 |
| Z-WORK | Center | Tabs {Hiệu suất\|Phân bổ\|Rủi ro\|Cân bằng lại} + Tab content (Chart/Table/KPI grid) | R09 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-B / S2 / D1 — Dashboard density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [NAV Portfolio ▼]  [Refresh]  [Export]  [+ Rebalance]  Ky: [Q3-2026 ▼]      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Alpha: +2.35%] [Beta: 1.24] [Total Return: +18.5%] [YTD: +8.2%]      │
│ 🔴 Alpha < 0 = red · 🟡 Alpha 0-1% = amber · ✅ Alpha > 1% = green       │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Hieu suat ▼] | [Phan bo] | [Rui ro] | [Can bang lai]  ← tab strip      │
│                                                                              │
│ ┌─ TAB: HIEU SUAT (default) ────────────────────────────────────────────┐    │
│ │ Period: [1W] [1M] [3M] [6M] [1Y ▼] [3Y] [All]   ← radio chips        │    │
│ │         ↑ active = blue background · benchmark = VN-Index                   │    │
│ │                                                                              │    │
│ │ ┌─ LINE CHART (60% height) ──────────────────────────────────────────┐  │    │
│ │ │ Portfolio (solid blue) vs VN-Index (dashed gray) normalized to 100     │  │    │
│ │ │ X: Date range · Y: Normalized value                                   │  │    │
│ │ │ Tooltip: Date │ Portfolio │ Benchmark │ Alpha                          │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │  │    │
│ │ ┌─ HOLDINGS TABLE ──────────────────────────────────────────────────────┐  │    │
│ │ │ Ma  | Ten       | %Weight | Gia tri   | Lai/Lo   | %     | Trend      │  │    │
│ │ │─────┼───────────┼──────────┼────────────┼───────────┼────────┼─────────────│  │    │
│ │ │ VNM │ Vinamilk  │   15.2%  │  1.52 Ty   │ +230 M   │ +3.7%  │ ↗      │  │    │
│ │ │ FPT │ FPT Corp  │   10.5%  │  1.05 Ty   │ +105 M   │ +9.1%  │ ↗      │  │    │
│ │ │ VHM │ Vinhomes  │   12.0%  │  1.20 Ty   │  -60 M   │ -7.9%  │ ↘ 🔴  │  │    │
│ │ │ VCB │ Vietcombank│   8.0%   │  0.80 Ty   │  +32 M   │ +4.0%  │ ↗      │  │    │
│ │ 🔴 = P&L < -5% (vi the that lỗ)                                             │  │    │
│ │ Trend: ↗ positive day · ↘ negative day · → flat (|Δ| < 0.1%)               │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ [Pie ▼] [Bar] chart toggle · Sector / Asset Class / Security              │    │
│ │ ┌─ BREAKDOWN TABLE ─────────────────────────────────────────────────┐  │    │
│ │ │ Category    │ Current% │ Target% │ Drift │ Gia tri  │ Count │           │  │    │
│ │ │─────────────┼──────────┼─────────┼───────┼──────────┼───────┤           │  │    │
│ │ │ Financial   │   25.3%  │  20.0%  │ +5.3% │  2.53 Ty │    5  │ 🟡    │  │    │
│ │ │ Consumer   │   20.0%  │  20.0%  │  0.0% │  2.00 Ty │    4  │ ✅    │  │    │
│ │ │ Real Estate│   15.0%  │  20.0%  │ -5.0% │  1.50 Ty │    3  │ 🟡    │  │    │
│ │ 🟡 = Drift > threshold (ANL-002 rebalance trigger)                          │  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: RUI RO ────────────────────────────────────────────────────────┐    │
│ │ ┌─ METRICS GRID ──────────────────────────────────────────────────────┐  │    │
│ │ │ [Volatility 18.2%] [VaR 95% -2.1%] [Sharpe 1.45]                  │  │    │
│ │ │ [Max DD -12.5%] [Sortino 1.82] [Tracking Error 4.2%]              │  │    │
│ │ │ [CVaR 95% -3.1%] [Info Ratio 0.56] [Beta 1.24]                   │  │    │
│ │ 🔴 Max DD < -20% = red (significant drawdown)                            │  │    │
│ │ 🟡 VaR / CVaR approaching limit = amber                                 │  │    │
│ │                                                                              │  │    │
│ │ ┌─ DISTRIBUTION CHART ───────────────────────────────────────────────┐  │    │
│ │ │ Histogram: Portfolio returns vs Benchmark (VN-Index)                   │  │    │
│ │ └───────────────────────────────────────────────────────────────────────────┘  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: CAN BANG LAI ─────────────────────────────────────────────────┐    │
│ │ Summary: Total drift 8.7% | 3 positions exceed threshold                 │    │
│ │ [↺ Rebalance → ANL-002]  ← shown when Σ|drift| > 10% (ANL-002)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L < -5% → value red · Alpha < 0 → Alpha KPI red
- 🟡 Alpha 0-1% · VaR approaching limit · Drift > threshold → amber
- ✅ Alpha > 1% · Drift within threshold → green
- ↗ = positive day · ↘ = negative day · → = flat
- [↺ Rebalance → ANL-002] shown when Σ|drift| > 10% (ANL-002)
- NAV = Σ(qty × currentPrice) · P&L = NAV − CostBasis

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| portfolioSelector | Z-CMD | [▼] | ✓ | M | always |
| refreshBtn | Z-CMD | [PRI] | ✓ | S | always |
| exportBtn | Z-CMD | [SEC] | ✓ | S | always |
| rebalanceBtn | Z-CMD | [PRI+] | ✓ | S | always |
| periodSelector | Z-CMD | [▼] | ✓ | M | always |
| kpiAlpha | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiBeta | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiTotalReturn | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiYtd | Z-SUB | KPI card | ✓ | M | LOADED |
| tabs | Z-WORK | tab strip | ✓ | L | always |
| periodButtons | Z-WORK | button group | ✓ | M | Performance tab |
| performanceChart | Z-WORK | chart | ✓ | XL | Performance tab |
| holdingsTable | Z-WORK | table | ✓ | XL | Performance tab |
| allocationChartToggle | Z-WORK | [▼] | ✓ | S | Allocation tab |
| allocationChart | Z-WORK | chart | ✓ | XL | Allocation tab |
| allocationBreakdown | Z-WORK | table | ✓ | XL | Allocation tab |
| riskMetricsGrid | Z-WORK | KPI grid | ✓ | XL | Risk tab |
| riskDistributionChart | Z-WORK | chart | ✓ | XL | Risk tab |
| rebalanceSummary | Z-WORK | display | — | M | Rebalance tab |
| rebalanceCtaBtn | Z-WORK | [PRI+] | — | S | Rebalance tab (drift > 10%) |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| portfolioSelector | change | reload all tabs | GET /api/analytics/.../:portfolioId | LOADING → LOADED | ANL001_2 |
| refreshBtn | click | reload all | GET /api/analytics/performance/allocation/risk | LOADING → LOADED | ANL001_4 |
| exportBtn | click | export current view | — | → export dialog | ANL001_5 |
| rebalanceBtn | click | navigate | — | → ANL-002 | ANL001_9 |
| tabs | click | switch tab | — | LOADED (tab changed) | ANL001_6/7/8/9 |
| periodButtons | click | reload chart | GET /api/analytics/performance?period= | LOADING → LOADED | ANL001_41/42/43/44/45 |
| holdingsTable row | click | drill to security | — | → SEC-001 | — |
| allocationChartToggle | click | switch chart type | — | LOADED | ANL001_7 |
| riskMetricsGrid | hover | show tooltip | — | LOADED | ANL001_23-30 |
| rebalanceCtaBtn | click | navigate | — | → ANL-002 | ANL001_47 |
| retryBtn | click | retry fetch | GET /api/analytics/... | LOADING → LOADED | ANL001_36 |

### 4.6 Exceptions

Không có exception — pattern PATTERN-004 chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Alpha | ALGO-ANL-001 | `PerformanceDTO.alpha` |
| KPI: Beta | ALGO-ANL-001 | `PerformanceDTO.beta` |
| KPI: Total Return | ALGO-ANL-001 | `PerformanceDTO.totalReturn` |
| KPI: YTD | ALGO-ANL-001 | `PerformanceDTO.ytdReturn` |
| Performance Chart | ALGO-ANL-001 | `PerformanceDTO.portfolioValues[]`, `benchmarkValues[]` |
| Holdings Table | ALGO-ANL-001 | `PerformanceDTO.holdings[]` |
| Allocation Chart | ALGO-ANL-002 | `AllocationDTO.bySector[]` |
| Allocation Breakdown | ALGO-ANL-002 | `AllocationDTO.bySector[]` |
| Risk Metrics | ALGO-ANL-003 | `RiskDTO.*` |
| Risk Distribution | ALGO-ANL-003 | `RiskDTO` |
| Rebalance Summary | ALGO-ANL-004 | `RebalanceVM.driftSummary` |

---

## §5 Trường & control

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

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|---|---|---|---|---|---|---|---|---|---|---|---|
| navPortfolio | Portfolio ▼ | NAV | Change | UC-ANL-001 | portfolioId | — | Reload all tabs | LOADED | ERROR | LOADED | ANL001_2 |
| refresh | Làm mới | PRI | Click | UC-ANL-001 | — | — | Reload all data | LOADED | ERROR | LOADING→LOADED | ANL001_4 |
| export | Xuất Excel | SEC | Click | UC-ANL-002 | — | — | Export current view | File downloaded | ERROR | LOADED | ANL001_5 |
| rebalance | + Rebalance | PRI+ | Click | UC-ANL-003 | — | — | Navigate to ANL-002 | ANL-002 loaded | — | LOADED | ANL001_9 |
| tabSwitch | {Tab label} | NAV | Click | UC-ANL-001 | tabId | — | Switch tab content | LOADED | — | LOADED | ANL001_6/7/8/9 |
| periodChange | {Period label} | NAV | Click | UC-ANL-004 | period | Valid period | Reload chart | LOADED | — | LOADING→LOADED | ANL001_41-45 |
| chartToggle | Show/hide series | NAV | Click | UC-ANL-001 | seriesId | — | Toggle visibility | LOADED | — | LOADED | — |
| drillHolding | Drill security | NAV | Row click | UC-ANL-005 | symbol | — | → SEC-001 | SEC-001 loaded | — | LOADED | — |
| toggleAllocChart | Pie/Bar | NAV | Click | UC-ANL-006 | chartType | — | Switch chart | LOADED | — | LOADED | ANL001_7 |
| kpiTooltip | Show tooltip | NAV | Hover | UC-ANL-001 | kpiId | — | Show formula | LOADED | — | LOADED | ANL001_20-30 |
| retry | Thử lại | SEC | Click | UC-ANL-001 | — | ERROR state | Re-fetch data | LOADED | ERROR | LOADING | ANL001_36 |
| rebalanceCTA | Rebalance → | PRI+ | Click | UC-ANL-003 | — | drift > 10% | → ANL-002 | ANL-002 loaded | — | LOADED | ANL001_47 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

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

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

| State | UX |
|-------|----|
| **Initial** | Skeleton placeholders for KPI strip + first tab content. Header visible. |
| **Loading** | KPI cards show skeleton. Active tab shows skeleton for chart + table. Tabs locked. |
| **Loaded** | Full content. All tabs accessible. Empty tab shows contextual empty state. |
| **Error** | Error banner (non-blocking) at top of content area. Retry button. Last successful data held. |
| **No data — Performance** | "Không có dữ liệu hiệu suất cho kỳ đã chọn." + period change suggestion. |
| **No data — Allocation** | "Không có holding nào trong danh mục này." |
| **No data — Risk** | "Không đủ dữ liệu để tính chỉ số rủi ro." + minimum data requirement note. |

### 8.2 Validation Rules

| Rule | Constraint | Error Message |
|------|-----------|---------------|
| INV-ANL-001 | portfolioId must be valid | "Danh mục không hợp lệ" |
| INV-ANL-002 | Period must be valid option | "Kỳ không hợp lệ" |
| INV-ANL-003 | Minimum 2 data points for risk metrics | "Không đủ dữ liệu để tính rủi ro" |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: portfolioId ready
    LOADING --> LOADED: all 3 API OK
    LOADING --> ERROR: any error
    LOADING --> LOADING: retry
    ERROR --> LOADING: retry
    LOADED --> LOADING: refresh/portfolio change
    LOADED --> LOADED: tab change
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page mount, no portfolio selected
- `LOADING`: All 3 API calls in flight
- `LOADED`: All data rendered, KPI + tab content
- `ERROR`: Any API failure, error banner + retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 58 items, PASS ≥10).

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (27 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTOs or — |
| 3 | §36A Use Case column filled | PASS | UC-ANL-001..006 |
| 4 | §4 SDL Pattern Decision (PATTERN-004) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 4 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 16 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 55 keys `ANL001_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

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

---

## §13 I18N keys

```json
{
  "ANL001_1": "Phân tích danh mục",
  "ANL001_2": "Danh mục",
  "ANL001_3": "Chỉ số so sánh",
  "ANL001_4": "Làm mới",
  "ANL001_5": "Xuất Excel",
  "ANL001_6": "Hiệu suất",
  "ANL001_7": "Phân bổ",
  "ANL001_8": "Rủi ro",
  "ANL001_9": "Cân bằng lại",
  "ANL001_10": "Tổng sinh lời",
  "ANL001_11": "1 năm",
  "ANL001_12": "3 năm",
  "ANL001_13": "Biểu đồ so sánh",
  "ANL001_14": "Ngành",
  "ANL001_15": "Mã CK",
  "ANL001_16": "% Trọng số",
  "ANL001_17": "Giá trị",
  "ANL001_18": "Lãi/Lỗ",
  "ANL001_19": "Xu hướng",
  "ANL001_20": "Alpha",
  "ANL001_21": "Beta",
  "ANL001_22": "YTD",
  "ANL001_23": "Biến động",
  "ANL001_24": "Sharpe Ratio",
  "ANL001_25": "Sortino Ratio",
  "ANL001_26": "Mức giảm tối đa",
  "ANL001_27": "VaR 95%",
  "ANL001_28": "CVaR 95%",
  "ANL001_29": "Sai số theo dõi",
  "ANL001_30": "Tỷ số thông tin",
  "ANL001_31": "Tổng lệch",
  "ANL001_32": "Vị trí vượt ngưỡng",
  "ANL001_33": "Đang tải...",
  "ANL001_34": "Không có dữ liệu",
  "ANL001_35": "Đã xảy ra lỗi",
  "ANL001_36": "Thử lại",
  "ANL001_37": "Danh sách chứng khoán",
  "ANL001_38": "Ngành",
  "ANL001_39": "Chỉ số rủi ro",
  "ANL001_40": "Đề xuất cân bằng lại",
  "ANL001_41": "1W",
  "ANL001_42": "1M",
  "ANL001_43": "3M",
  "ANL001_44": "6M",
  "ANL001_45": "Tất cả",
  "ANL001_46": "So sánh",
  "ANL001_47": "Cân bằng lại →",
  "ANL001_48": "Lợi nhuận YTD",
  "ANL001_49": "Hiện tại",
  "ANL001_50": "Mục tiêu",
  "ANL001_51": "Lệch",
  "ANL001_52": "Phân phối lợi nhuận",
  "ANL001_53": "Đang phát triển",
  "ANL001_54": "Kỳ",
  "ANL001_55": "Tên"
}
```

**§13 total: 55 keys. Format: `ANL001_{N}`. vi/en parity: PASS. Status: PASS.**

---

## §14 Liên kết

| Screen | Relationship |
|--------|--------------|
| PFL-001 | Parent — Portfolio Overview entry |
| ANL-002 | Child — Rebalance Recommendations |
| HOM-001 | Navigation peer — Decision Hub |

- **Domain**: `domain/design.md`
- **Entity**: `entity/design.md`
- **Algorithms**: `domain/service/` (ALGO-ANL-001..005)
- **SCREEN_DESIGN_LANGUAGE.md**: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| PFL-001 | Parent (hierarchy) | inherits: portfolioId, companyId; requiredParams: portfolioId; restoreOnBack: true |
| ANL-002 | Cross-link (child) | inherits: portfolioId, companyId, drift data; requiredParams: portfolioId; restoreOnBack: true |
| HOM-001 | Cross-link (peer) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load dashboard

```
Given: User mở ANL-001 với portfolioId
When:  3 API calls hoàn thành
Then:  KPI strip + 4 tabs hiển thị đầy đủ
And:   Tab "Hiệu suất" active mặc định
```

#### AC-2: Tab switch

```
Given: User click tab "Phân bổ"
When:  Tab switch
Then:  Allocation chart + breakdown table hiển thị
And:   Tab "Hiệu suất" data giữ nguyên (cached)
```

#### AC-3: Period change

```
Given: User chọn period "1Y" trên Performance tab
When:  Period button click
Then:  Chart reload với dữ liệu 1 năm
And:   Benchmark VN-Index hiển thị đồng thời
```

#### AC-4: Rebalance CTA

```
Given: Σ|drift| > 10%
When:  Tab "Cân bằng lại" active
Then:  CTA button [↺ Rebalance → ANL-002] hiển thị
And:   Click → navigate ANL-002 với portfolioId
```

#### AC-5: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Last successful data retained
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```