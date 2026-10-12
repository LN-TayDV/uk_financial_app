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
| Z-CMD | Top | [NAV Portfolio ▼] [PRI Refresh] [SEC Export] [PRI + Rebalance] | R06 |
| Z-SUB | KPI Strip | [Alpha +2.35%] [Beta 1.24] [Total Return +18.5%] [YTD +8.2%] | R07, R08 |
| Z-WORK | Center | Tabs {Hiệu suất|Phân bổ|Rủi ro|Cân bằng lại} + Tab content (Chart/Table/KPI grid) | R09 |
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

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 58 items, PASS ≥10).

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
| 5 | §36B has ≥13 rows | PASS | 14 rows |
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

**I18N status:** Canonical `ANL001_{N}` numeric registry (./i18n/vi.json + en.json, 51 keys). Structure updated 2026-01-14 to fix i18n/screen mismatch.

**Format:** `ANL001_{N}` numeric keys in `keys` object.

**i18n/screen alignment:** All HTML elements use `data-i18n="ANL001_N"` attributes. JS layer reads from i18n service and applies to DOM.

| Key | Vietnamese | English | Usage |
|---|---|---|---|
| ANL001_1 | Phân tích danh mục | Portfolio Analytics | Page title |
| ANL001_2 | Danh mục | Portfolio | Portfolio selector |
| ANL001_3 | Chỉ số so sánh | Benchmark | Benchmark selector |
| ANL001_4 | Làm mới | Refresh | Refresh button |
| ANL001_5 | Xuất Excel | Export Excel | Export button |
| ANL001_6 | Hiệu suất | Performance | Tab: Performance |
| ANL001_7 | Phân bổ | Allocation | Tab: Allocation, Chart toggle |
| ANL001_8 | Rủi ro | Risk | Tab: Risk |
| ANL001_9 | Cân bằng lại | Rebalance | Tab: Rebalance, Button |
| ANL001_10 | Tổng sinh lời | Total Return | KPI label |
| ANL001_11 | 1 năm | 1 Year | Period selector |
| ANL001_12 | 3 năm | 3 Years | Period selector |
| ANL001_13 | Biểu đồ so sánh | Comparison Chart | Chart placeholder |
| ANL001_14 | Ngành | Sector | Table column, Period selector |
| ANL001_15 | Mã CK | Symbol | Table column |
| ANL001_16 | % Trọng số | % Weight | Table column |
| ANL001_17 | Giá trị | Value | Table column |
| ANL001_18 | Lãi/Lỗ | Gain/Loss | Table column |
| ANL001_19 | Xu hướng | Trend | Table column |
| ANL001_20 | Alpha | Alpha | KPI label, Risk metric |
| ANL001_21 | Beta | Beta | KPI label, Risk metric |
| ANL001_22 | YTD | YTD | KPI label |
| ANL001_23 | Biến động | Volatility | Risk metric label |
| ANL001_24 | Sharpe Ratio | Sharpe Ratio | Risk metric label |
| ANL001_25 | Sortino Ratio | Sortino Ratio | Risk metric label |
| ANL001_26 | Mức giảm tối đa | Max Drawdown | Risk metric label |
| ANL001_27 | VaR 95% | VaR 95% | Risk metric label |
| ANL001_28 | CVaR 95% | CVaR 95% | Risk metric label |
| ANL001_29 | Sai số theo dõi | Tracking Error | Risk metric label |
| ANL001_30 | Tỷ số thông tin | Information Ratio | Risk metric label |
| ANL001_31 | Tổng lệch | Total Drift | Rebalance summary |
| ANL001_32 | Vị trí vượt ngưỡng | Positions Exceeded | Rebalance summary |
| ANL001_33 | Đang tải... | Loading... | Loading state |
| ANL001_34 | Không có dữ liệu | No data available | Empty state |
| ANL001_35 | Đã xảy ra lỗi | An error occurred | Error state |
| ANL001_36 | Thử lại | Retry | Error retry button |
| ANL001_37 | Danh sách chứng khoán | Holdings List | Holdings section title |
| ANL001_38 | Ngành | Sector | Chart toggle (bar view) |
| ANL001_39 | Chỉ số rủi ro | Risk Metrics | Risk chart section |
| ANL001_40 | Đề xuất cân bằng lại | Rebalance Recommendations | CTA button |
| ANL001_41 | 1W | 1W | Period selector |
| ANL001_42 | 1M | 1M | Period selector |
| ANL001_43 | 3M | 3M | Period selector |
| ANL001_44 | 6M | 6M | Period selector |
| ANL001_45 | Tất cả | All | Period selector |
| ANL001_46 | So sánh | Compare | Compare button |
| ANL001_47 | Cân bằng lại → | Rebalance → | Rebalance CTA |
| ANL001_48 | Lợi nhuận YTD | YTD Return | KPI tooltip |
| ANL001_49 | Hiện tại | Current | Table column (allocation/rebalance) |
| ANL001_50 | Mục tiêu | Target | Table column (allocation) |
| ANL001_51 | Lệch | Drift | Table column (allocation) |
| ANL001_52 | Phân phối lợi nhuận | Return Distribution | Risk tab chart title |
| ANL001_53 | Đang phát triển | In development | Toast suffix for unimplemented actions |
| ANL001_54 | Kỳ | Period | Period-change toast prefix |
| ANL001_55 | Tên | Name | Holdings table column |

**§13 total: 55 keys. Format: `ANL001_{N}`. vi/en parity: PASS. Status: PASS (2026-10-12 rework).**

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