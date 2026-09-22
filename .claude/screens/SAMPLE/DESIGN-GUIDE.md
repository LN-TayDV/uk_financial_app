# 🎯 INVESTMENT & PORTFOLIO MANAGEMENT - DESIGN PATTERNS

> **Mục đích:** Catalog đầy đủ UI patterns cho ứng dụng quản trị danh mục đầu tư & phân tích tài chính
> **Stack:** Vue 3 + UK Vue Components
> **Cập nhật:** 2026-09

---

## MỤC LỤC

1. [Portfolio Management](#1-portfolio-management)
2. [Financial Analysis](#2-financial-analysis)
3. [Risk Analysis](#3-risk-analysis)
4. [Valuation Models](#4-valuation-models)
5. [Component Mapping](#5-component-mapping)
6. [Design Rules](#6-design-rules)

---

## 1. PORTFOLIO MANAGEMENT

### 1.1 Portfolio Overview Dashboard
```
┌─────────────────────────────────────────────────────────────────────┐
│ Portfolio Overview                              [Export ▾]          │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────┬──────────┬──────────┬──────────┬──────────┐        │
│ │ Total AUM│ Daily P&L│ MTD Ret  │ YTD Ret  │ Sharpe   │        │
│ │ ₫125.4B │ +₫2.1B │ +3.2%   │ +12.8%  │  1.42   │        │
│ │ ▲ 2.1%  │ ▲ 1.7%  │ ▲ vs BM │ ▲ vs BM │ Neutral  │        │
│ └──────────┴──────────┴──────────┴──────────┴──────────┘        │
│ ┌──────────────────────┬──────────────────────────────────────┐  │
│ │ Asset Allocation     │ Performance vs Benchmark              │  │
│ │    [PIE CHART]      │      [LINE CHART]                    │  │
│ │  Equity    65%       │  ─── Portfolio                     │  │
│ │  Fixed Inc 25%       │  - - Benchmark                     │  │
│ │  Cash       5%       │  [8 quarters]                     │  │
│ │  Alts       5%       │                                    │  │
│ └──────────────────────┴──────────────────────────────────────┘  │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Top Holdings                                    [View All →]   │  │
│ │ Symbol │ Name       │ Shares  │ Mkt Value │ Weight │ Day % │  │
│ │ FPT    │ FPT Corp  │ 50,000  │ ₫8.5B     │  6.8% │+1.2%│  │
│ │ VCB    │ Vietcombank│ 25,000  │ ₫7.2B     │  5.7% │+0.8%│  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Dashboard tổng quan danh mục |
| **Layout** | `AppDashboardLayout` + `AppMetricStripLayout` |
| **Components** | `AppMetricCard`, `NtsChart`, `NtsTGrid` |
| **Charts** | Pie (allocation), Line (performance) |

---

### 1.2 Holdings / Positions View
```
┌─────────────────────────────────────────────────────────────────────┐
│ Portfolio Holdings                              [Rebalance]         │
├─────────────────────────────────────────────────────────────────────┤
│ Filter: [Portfolio ▾] [Asset Class ▾] [Sector ▾]  [🔍 Search]  │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Holdings (45 positions)                        [Export CSV]   │  │
│ │ Symbol │ Name        │ Shares  │ Avg Cost │ Mkt Val │Weight│Day%││
│ │ FPT    │ FPT Corp   │ 50,000  │ ₫125.0  │ ₫170.0  │ 6.8% │+1.2││
│ │ VCB    │ Vietcombank │ 25,000  │ ₫180.0  │ ₫287.5  │ 5.7% │+0.8││
│ │ VHM    │ Vinhomes   │ 40,000  │  ₫95.0  │ ₫145.0  │ 4.6% │-0.3││
│ └──────────────────────────────────────────────────────────────┘  │
│ Showing 1-10 of 45   [< 1 2 3 4 5 >]                              │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Xem chi tiết holdings |
| **Layout** | `AppInquiryLayout` |
| **Components** | `NtsComboBox`, `NtsTGrid`, Pagination |
| **Table Columns** | Symbol, Name, Shares, Avg Cost, Mkt Value, Weight, Unreal P/L, Day % |

---

### 1.3 Asset Allocation
```
┌─────────────────────────────────────────────────────────────────────┐
│ Asset Allocation                                 [Rebalance]        │
├─────────────────────────────────────────────────────────────────────┤
│ Target vs Actual Allocation                                         │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Category    │ Target │ Actual │ Difference │ Action         │  │
│ ├─────────────┼────────┼────────┼────────────┼────────────────┤  │
│ │ Equity      │  60.0% │  65.0%│   +5.0%   │⚠️ Reduce ₫6.3B│  │
│ │ Fixed Inc   │  30.0% │  25.0%│   -5.0%   │⚠️ Add ₫6.3B   │  │
│ │ Cash        │   5.0% │   5.0%│    0.0%   │✓ On Target     │  │
│ │ Alternatives│   5.0% │   5.0%│    0.0%   │✓ On Target     │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │              [STACKED BAR CHART: Current vs Target]          │  │
│ │  Current ──────────────────────────────────────────████████████│  │
│ │  Target  ──────────────────────────────────────────██████████ │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phân tích allocation vs target |
| **Components** | `NtsTGrid`, `NtsChart` |
| **Charts** | Stacked bar (current vs target) |

---

### 1.4 Rebalancing Screen
```
┌─────────────────────────────────────────────────────────────────────┐
│ Portfolio Rebalancing                           [Run Rebalance]     │
├─────────────────────────────────────────────────────────────────────┤
│ Current Drift Analysis                           [Recalculate]      │
│ ┌─────────────────────┬────────────────────────────────────────┐  │
│ │ Rebalance Triggers  │                                         │  │
│ ├─────────────────────┼────────────────────────────────────────┤  │
│ │ ⚠️ Equity: +5.0%   │ [████████████░░░░░░░░░░░░░] 65%/60%│  │
│ │ ⚠️ Fixed Inc: -5.0%│ [██████░░░░░░░░░░░░░░░░░░] 25%/30%│  │
│ │ ✓ Cash: On Target  │ [██░░░░░░░░░░░░░░░░░░░░░░]  5%/5% │  │
│ └─────────────────────┴────────────────────────────────────────┘  │
│ Proposed Trades                                                       │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Action │ Symbol │ Shares  │ Amount   │ From/To                │  │
│ ├────────┼────────┼─────────┼──────────┼────────────────────────┤  │
│ │ SELL   │ FPT    │ -5,000  │ -₫8.5B  │ Brokerage → Cash    │  │
│ │ SELL   │ VCB    │ -3,000  │ -₫5.4B  │ Brokerage → Cash    │  │
│ │ BUY    │ NBB    │+10,000  │ +₫6.3B  │ Cash → VN30 Bond ETF│  │
│ └──────────────────────────────────────────────────────────────┘  │
│ ⚠️ Note: 3 trades. Estimated fees: ₫15M                          │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tạo đề xuất rebalancing |
| **Layout** | `AppMasterDetailLayout` |
| **Components** | Drift cards + Proposed trades table |

---

## 2. FINANCIAL ANALYSIS

### 2.1 Ratio Analysis
```
┌─────────────────────────────────────────────────────────────────────┐
│ Financial Ratios                                  [Export] [Chart] │
├─────────────────────────────────────────────────────────────────────┤
│ Company: [FPT ▾]  Period: [Quarterly ▾]  Years: [2024] [2025] │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Ratio Analysis                                     [Expand All]│  │
│ │                      │ 2024-Q4 │ 2025-Q1 │ 2025-Q2 │ QoQ │YoY│  │
│ ├──────────────────────┼─────────┼─────────┼─────────┼─────┼────┤  │
│ │ ▶ Liquidity         │         │         │         │     │    │  │
│ │   Current Ratio     │  2.10   │  2.05   │  2.15   │+0.10│+0.05│ │
│ │   Quick Ratio      │  1.85   │  1.80   │  1.92   │+0.12│+0.07│ │
│ ├──────────────────────┼─────────┼─────────┼─────────┼─────┼────┤  │
│ │ ▶ Profitability     │         │         │         │     │    │  │
│ │   Gross Margin     │ 42.5%   │ 41.8%   │ 43.2%   │+1.4▲│+0.7▲│ │
│ │   EBITDA Margin    │ 28.3%   │ 27.5%   │ 29.1%   │+1.6▲│+0.8▲│ │
│ │   Net Margin      │ 18.2%   │ 17.5%   │ 19.0%   │+1.5▲│+0.8▲│ │
│ │   ROE            │ 22.5%   │ 21.8%   │ 24.2%   │+2.4▲│+1.7▲│ │
│ ├──────────────────────┼─────────┼─────────┼─────────┼─────┼────┤  │
│ │ ▶ Leverage        │         │         │         │     │    │  │
│ │   Debt/Equity    │  0.85   │  0.88   │  0.82   │-0.06▼│-0.03▼│ │
│ │   Interest Cover  │  6.5x   │  6.2x   │  7.0x   │+0.8▲│+0.5▲│ │
│ └──────────────────────────────────────────────────────────────┘  │
│ ▲ Up (green)    ▼ Down (red)                                       │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phân tích chỉ số tài chính |
| **Layout** | `AppPageLayout` + `NtsAccordion` |
| **Components** | `NtsTGrid`, expandable sections |

---

### 2.2 Time Series Analysis
```
┌─────────────────────────────────────────────────────────────────────┐
│ Time Series Analysis                            [Export] [Compare]   │
├─────────────────────────────────────────────────────────────────────┤
│ Metric: [Revenue ▾]  View: [Absolute ▾] [Per Share ▾] [Margin] │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │              [COMBINED LINE + BAR CHART]                    │  │
│ │  ₫B                    ┌──┐                                 │  │
│ │  50 ─              ┌──┬┤  │                                 │  │
│ │     │         ┌──┬┬┤  ││  │                                 │  │
│ │  20 ─────┬┬┬┬┤  ││  ││  │                                 │  │
│ │           └┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┘  │  │
│ │           2020 2021 2022 2023 2024                         │  │
│ │  ████ Revenue  ─── EBITDA  ···· Net Income                  │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Year │ Revenue │ EBITDA │ EBITDA% │ Net Inc │ NI%   │ YoY   │  │
│ ├──────┼─────────┼────────┼─────────┼─────────┼───────┼───────┤  │
│ │ 2020 │  ₫30.2B│  ₫8.1B │  26.8% │  ₫4.5B │ 14.9% │  —   │  │
│ │ 2021 │  ₫35.8B│  ₫9.8B │  27.4% │  ₫5.8B │ 16.2% │+18.5%│  │
│ │ 2022 │  ₫38.5B│ ₫10.2B │  26.5% │  ₫6.1B │ 15.8% │ +7.5%│  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phân tích xu hướng theo thời gian |
| **Components** | `NtsChart` (combo), `NtsTGrid` |

---

### 2.3 Peer Comparison
```
┌─────────────────────────────────────────────────────────────────────┐
│ Peer Comparison                                  [Export] [Add]    │
├─────────────────────────────────────────────────────────────────────┤
│ Metric: [ROE ▾]  Period: [LTM ▾]  Group: [Technology ▾]       │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Rank │ Company        │ ROE  │ ROA  │ NPM   │ D/E   │ Mkt Cap│  │
│ ├──────┼────────────────┼──────┼──────┼───────┼───────┼────────┼──┤  │
│ │  1   │ ● FPT         │24.2% │13.0% │19.0%  │ 0.82  │ ₫125B  │  │
│ │  2   │ ○ CMG         │21.8% │11.5% │17.2%  │ 0.95  │  ₫85B  │  │
│ │  3   │ ○ VNG         │16.2% │ 8.5% │13.5%  │ 1.25  │  ₫46B  │  │
│ ├──────┼────────────────┼──────┼──────┼───────┼───────┼────────┼──┤  │
│ │      │ Mean          │18.0% │ 9.8% │14.8%  │ 1.15  │        │  │
│ │      │ Median        │17.5% │ 9.5% │14.2%  │ 1.20  │        │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ [HORIZONTAL BAR CHART: Companies ranked by ROE]                   │
│ FPT ██████████████████████████████████████████████ 24.2% ●      │
│ CMG ████████████████████████████████ 21.8%                       │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | So sánh với đối thủ |
| **Layout** | `AppCompareLayout` |
| **Components** | `NtsTGrid`, horizontal bar chart |

---

## 3. RISK ANALYSIS

### 3.1 VaR Display
```
┌─────────────────────────────────────────────────────────────────────┐
│ Value at Risk (VaR)                           [Export] [Method ▾]   │
├─────────────────────────────────────────────────────────────────────┤
│ Method: [Historical Simulation ▾]  Confidence: [95% ▾]  Horizon:[1D]│
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────┬──────────┬──────────┬──────────┬──────────┐       │
│ │ VaR (1D) │ VaR (1W) │ VaR (1M) │ Expected │ Max      │       │
│ │          │          │          │ Loss     │ Drawdown │       │
│ │ -₫1.25B │ -₫3.15B │ -₫6.80B │ -₫0.42B │ -18.5%  │       │
│ │  1.0%    │  2.5%    │  5.4%    │          │          │       │
│ │ 95% Conf.│ 95% Conf.│ 95% Conf.│ 67% Conf.│Historical │       │
│ └──────────┴──────────┴──────────┴──────────┴──────────┘       │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │              [HISTOGRAM: VaR Distribution]                  │  │
│ │  Freq                                                      │  │
│ │     │                                                   ████ │  │
│ │  50 │                                              ████████████│  │
│ │     │                                         ████████████████│  │
│ │  20 │███████████████████████████████████████████████████████│  │
│ │     └────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬── │  │
│ │          │ VaR│    │    │    │    │Mean│    │    │    │    │  │
│ │         -2%  -1.5%  -1%  -0.5%  0%   0.5%  1%   1.5%  2%   │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Hiển thị Value at Risk |
| **KPIs** | VaR (1D/1W/1M), Expected Loss, Max Drawdown |
| **Charts** | Histogram distribution |

---

### 3.2 Risk Metrics Dashboard
```
┌─────────────────────────────────────────────────────────────────────┐
│ Risk Metrics                                    [Export] [Settings]  │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────┬──────────┬──────────┬──────────┬──────────┐        │
│ │ Sharpe   │ Sortino  │ Beta     │ Alpha    │ Info     │        │
│ │ Ratio    │ Ratio    │          │ (Ann)    │ Ratio    │        │
│ │  1.42   │   1.85  │   0.95  │  +4.3%  │   0.85  │        │
│ │ ▲ vs1.0 │ ▲ vs1.5 │ ▼ vs1.0 │ ▲ Good   │ ▲ vs0.5 │        │
│ └──────────┴──────────┴──────────┴──────────┴──────────┘        │
│ Risk vs Return Scatter (3-Year)                                   │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │                    [SCATTER PLOT]                            │  │
│ │  Return ↑                                                    │  │
│ │       │                      ● Your Portfolio                 │  │
│ │   25% │                   ●                                 │  │
│ │       │                ●                                     │  │
│ │   15% │             ●                                       │  │
│ │       │          ●  Peers                                    │  │
│ │   10% │       ●                                             │  │
│ │       │●                                                    │  │
│ │       └──────────────────────────────────────→ Risk        │  │
│ │          5%   10%   15%   20%   25%   30%                  │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Metric | Format | Tone Logic |
|--------|--------|------------|
| Sharpe Ratio | `fmtNum` (2 decimals) | >1.5=up, <1=down |
| Sortino Ratio | `fmtNum` (2 decimals) | >1.5=up, <1=down |
| Beta | `fmtNum` (2 decimals) | vs 1.0 |
| Alpha | `fmtPct` (2 decimals) | >0=up |
| Information Ratio | `fmtNum` (2 decimals) | >0.5=up |

---

### 3.3 Stress Testing
```
┌─────────────────────────────────────────────────────────────────────┐
│ Stress Test Scenarios                          [Run Test] [Export]   │
├─────────────────────────────────────────────────────────────────────┤
│ Portfolio: [Growth Fund ▾]  Date: [2025-09-26 ▾]  Currency: [VND]│
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Scenario          │ Mkt Change│ Portfolio │ Loss     │ Impact │  │
│ │                   │           │ Value     │          │        │  │
│ ├───────────────────┼───────────┼───────────┼──────────┼────────┤  │
│ │ ● Base Case       │     —     │ ₫125.4B  │    —     │   —    │  │
│ │ ▼ Market Stress   │           │           │          │        │  │
│ │   Market Crash    │    -40%   │  ₫75.2B  │ -₫50.2B │ -40.0% │  │
│ │   VN-Index -30%  │    -30%   │  ₫87.8B  │ -₫37.6B │ -30.0% │  │
│ │   Rate +200bps    │    -10%   │ ₫113.0B  │ -₫12.4B │  -9.9% │  │
│ │ ▼ Tail Scenarios  │           │           │          │        │  │
│ │   Black Monday    │    -50%   │  ₫62.7B  │ -₫62.7B │ -50.0% │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │           [WATERFALL CHART: Scenario Impact]                 │  │
│ │  ₫B                                                         │  │
│ │  150 ┤                                            ┌────────┐ │  │
│ │      │                                            │        │ │  │
│ │  100 ┤  ┌────────┐    ┌────────┐           │        │ │  │
│ │      │  │  Base  │    │ Market │    ┌────┐  │        │ │  │
│ │   50 ┤  │ 125.4B │    │ Crash  │    │Black│  │        │ │  │
│ │      │  └────────┘    │  -40%  │    │Mon. │  │        │ │  │
│ │   25 ┤                 └────────┘    │ -50%│  └────────┘ │  │
│ │      └───────────────────────────────────────────── Base      │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Stress testing portfolios |
| **Charts** | Waterfall chart |
| **Components** | `NtsTGrid`, scenario comparison |

---

### 3.4 Risk Attribution
```
┌─────────────────────────────────────────────────────────────────────┐
│ Risk Attribution                           [Export] [Period ▾]       │
├─────────────────────────────────────────────────────────────────────┤
│ Period: [Q3 2025 ▾]  Benchmark: [VN-Index ▾]                      │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Risk Contribution by Factor              Total VaR: 5.2%      │  │
│ ├──────────────────────────────────────────────────────────────┤  │
│ │ Factor             │ Risk Contrib │ Marginal │ Active Contrib │  │
│ │                    │ (Absolute)   │ Contrib  │               │  │
│ ├─────────────────────┼─────────────┼──────────┼───────────────┼──┤  │
│ │ Market Risk        │  3.1% (59.6%)│  +0.8%  │  +1.2%    ▲ │  │
│ │   VN-Index Beta    │  2.4%        │  +0.6%  │  +0.9%       │  │
│ │   Sector Beta      │  0.7%        │  +0.2%  │  +0.3%       │  │
│ ├─────────────────────┼─────────────┼──────────┼───────────────┼──┤  │
│ │ Size Risk          │  0.8% (15.4%)│  +0.2%  │  +0.3%    ▲ │  │
│ ├─────────────────────┼─────────────┼──────────┼───────────────┼──┤  │
│ │ Value Risk         │  0.5% ( 9.6%)│  +0.1%  │  -0.1%    ▼ │  │
│ ├─────────────────────┼─────────────┼──────────┼───────────────┼──┤  │
│ │ Idiosyncratic      │  0.4% ( 7.7%)│   —     │  +0.1%       │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phân tích đóng góp rủi ro |
| **Components** | `NtsTGrid` với expandable rows |

---

## 4. VALUATION MODELS

### 4.1 DCF Analysis
```
┌─────────────────────────────────────────────────────────────────────┐
│ DCF Valuation                                   [Run Model] [Save] │
├─────────────────────────────────────────────────────────────────────┤
│ Company: [FPT ▾]  Base Date: [2025-09-26 ▾]  Currency: [VND ▾]│
├─────────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────┬────────────────────────────────────┐  │
│ │ ASSUMPTIONS            │ CURRENT VALUE                     │  │
│ ├─────────────────────────┼────────────────────────────────────┤  │
│ │ Revenue Growth (Y1-Y5) │                                    │  │
│ │   Y1: [15.0]%        │ ┌────────────────────────────────┐│  │
│ │   Y2: [12.0]%        │ │ Equity Value:   ₫142.5B         ││  │
│ │   Y3: [10.0]%        │ │ Share Value:    ₫370,000        ││  │
│ │   Y4: [ 8.0]%        │ │ Current Price:  ₫125,000         ││  │
│ │   Y5: [ 6.0]%        │ │──────────────────────────────    ││  │
│ │                        │ │ Upside:         +196.0%  ▲▲▲ ││  │
│ │ EBITDA Margin: [28.5]%│ └────────────────────────────────┘│  │
│ │ WACC:         [11.7]%│                                    │  │
│ │ Terminal Growth: [2.5]%│ ┌────────────────────────────────┐│  │
│ └─────────────────────────┴────────────────────────────────────┘  │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Free Cash Flow Projections                                   │  │
│ │ (₫B)          │ 2025E │ 2026E │ 2027E │ 2028E │ 2029E │  │
│ ├───────────────┼────────┼────────┼────────┼────────┼────────┤  │
│ │ Revenue       │  48.5 │  55.8 │  63.1 │  71.8 │  80.0 │  │
│ │ EBITDA        │  13.7 │  15.9 │  18.0 │  20.4 │  22.8 │  │
│ │ FCF           │   8.6 │   9.7 │  11.1 │  12.5 │  14.2 │  │
│ │ PV of FCF     │   7.7 │   7.8 │   8.0 │   8.1 │   8.3 │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Định giá DCF |
| **Layout** | `AppSplitLayout` (Assumptions | Results) |
| **Components** | `NtsNumberEditor`, `NtsTGrid`, Chart |

---

### 4.2 Comparable Company Analysis
```
┌─────────────────────────────────────────────────────────────────────┐
│ Comparable Company Analysis                     [Export] [Add]      │
├─────────────────────────────────────────────────────────────────────┤
│ Metric: [EV/EBITDA ▾]  Basis: [LTM ▾]  Group: [Technology ▾]     │
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Comps Table                                    [Add Company] │  │
│ │ Ticker│ Company   │ Mkt Cap │ EV     │ EBITDA │ EV/EBIT │    │  │
│ ├───────┼───────────┼─────────┼────────┼────────┼─────────┼────┤  │
│ │ ● FPT │ FPT Corp │ ₫125.0B │ ₫130.5B│ ₫13.7B │  9.5x   │    │  │
│ │ ○ CMG │ CMC Corp │  ₫85.2B │  ₫88.0B│  ₫8.2B │ 10.7x   │    │  │
│ │ ○ VNG │ VNG Corp │  ₫45.8B │  ₫48.5B│  ₫5.1B │  9.5x   │    │  │
│ ├───────┼───────────┼─────────┼────────┼────────┼─────────┼────┤  │
│ │       │ Mean      │    —    │   —    │   —    │  9.9x   │    │  │
│ │       │ Median    │    —    │   —    │   —    │  9.5x   │    │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ Implied Valuation for FPT                                          │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Method         │ Multiple │ Implied EV │ Implied Price │vs Mkt│  │
│ ├────────────────┼──────────┼────────────┼───────────────┼──────┤  │
│ │ Mean (Comps)  │  9.9x   │  ₫135.6B  │   ₫352,000   │ +26% │  │
│ │ Median (Comps)│  9.5x   │  ₫130.2B  │   ₫338,000   │ +21% │  │
│ │ Target (40%)  │ 13.9x   │  ₫190.4B  │   ₫494,000   │ +86% │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | So sánh với công ty cùng ngành |
| **Components** | 2x `NtsTGrid`, Dot plot chart |

---

### 4.3 NAV Calculation
```
┌─────────────────────────────────────────────────────────────────────┐
│ Fund NAV Calculation                           [Recalculate]        │
├─────────────────────────────────────────────────────────────────────┤
│ Fund: [Growth Fund ▾]  Date: [2025-09-26 ▾]  Currency: [VND ▾]│
├─────────────────────────────────────────────────────────────────────┤
│ ┌──────────┬──────────┬──────────┬──────────┬──────────┐       │
│ │ NAV(Total)│ NAV/Share│ Day Chg  │ MTD Ret  │ YTD Ret  │       │
│ │ ₫125.4B  │ ₫325,500 │   +1.2% │   +3.2% │  +12.8% │       │
│ │          │          │  ▲₫3,900│  ▲ vs BM│  ▲ vs BM│       │
│ └──────────┴──────────┴──────────┴──────────┴──────────┘       │
│ NAV Composition                                                    │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Component         │ Value (₫B) │ % NAV │ NAV/Share │ Notes │  │
│ ├───────────────────┼─────────────┼───────┼───────────┼───────┤  │
│ │ Listed Equities   │    81.5   │ 65.0% │ ₫211,575 │ 45 pos│  │
│ │ Unlisted Equities │     6.3   │  5.0% │  ₫16,350 │  3 pos│  │
│ │ Bonds             │    31.4   │ 25.0% │  ₫81,450 │ 12 bnds│  │
│ │ Cash & Equiv     │     6.3   │  5.0% │  ₫16,350 │       │  │
│ ├───────────────────┼─────────────┼───────┼───────────┼───────┤  │
│ │ Gross Assets     │   125.4   │100.0% │ ₫325,500 │       │  │
│ │ Liabilities      │    (0.5)  │ -0.4% │ (₫1,300) │Accrual│  │
│ ├───────────────────┼─────────────┼───────┼───────────┼───────┤  │
│ │ Net Asset Value  │   125.0B  │100.0% │ ₫324,200 │       │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ [PIE: Asset Class]        [PIE: Sector]                         │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tính NAV cho Fund |
| **Components** | `AppMetricStripLayout`, `NtsTGrid`, 2x Pie charts |

---

### 4.4 Options Pricing Model
```
┌─────────────────────────────────────────────────────────────────────┐
│ Options Pricing Calculator                         [Calculate]      │
├─────────────────────────────────────────────────────────────────────┤
│ Option Parameters                                                  │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Underlying: [FPT]  Type: [Call ▾]  Style: [European ▾]   │  │
│ │ Spot: [₫125,000]  Strike: [₫130,000]  Maturity: [30 days] │  │
│ │ Volatility: [25%]  Risk-free: [3.5%]  Div Yield: [1.5%]   │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ BLACK-SCHOLES RESULTS                                             │
│ ┌──────────┬──────────┬──────────┬──────────┬──────────┐       │
│ │ Opt Price│ Delta    │ Gamma    │ Vega     │ Theta    │       │
│ │ ₫5,420   │   0.385  │ 0.000028 │ ₫45.20  │ (₫28.50)│       │
│ │          │          │          │per 1%vol │ per day  │       │
│ └──────────┴──────────┴──────────┴──────────┴──────────┘       │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Option Price vs Strike & Volatility                          │  │
│ │ Strike   │ Vol 15% │ Vol 20% │ Vol 25% │ Vol 30% │         │  │
│ ├──────────┼──────────┼──────────┼──────────┼─────────┼────────┤  │
│ │ ₫120,000 │  ₫7,200 │  ₫8,850 │ ₫10,400 │ ₫11,850 │        │  │
│ │ ₫125,000 │  ₫4,850 │  ₫6,200 │  ₫7,420 │  ₫8,580 │        │  │
│ │ ₫130,000 │  ₫2,950 │  ₫4,200 │  ₫5,420 │  ₫6,580 │        │  │
│ │ ₫135,000 │  ₫1,650 │  ₫2,650 │  ₫3,850 │  ₫5,020 │        │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ [HEATMAP: Option Price Sensitivity]                                │
│ Green = ITM   Yellow = ATM   Red = OTM                            │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tính giá Options, Greeks |
| **Components** | `NtsNumberEditor`, `NtsTGrid` (heatmap) |

---

### 4.5 Sensitivity Tables
```
┌─────────────────────────────────────────────────────────────────────┐
│ Valuation Sensitivity Analysis                       [Export]        │
├─────────────────────────────────────────────────────────────────────┤
│ Base Valuation: ₫370,000/share  (+196% upside)                      │
├─────────────────────────────────────────────────────────────────────┤
│ [DCF SENSITIVITY: Share Value vs WACC & Terminal Growth]          │
│ ┌──────────────────────────────────────────────────────────────┐  │
│ │ Share Value │        Terminal Growth Rate                   │  │
│ │             │   1.5%  │   2.0%  │   2.5%  │   3.0%  │ 3.5%│  │
│ │ ────────────┼──────────┼──────────┼──────────┼──────────┼─────┤  │
│ │ WACC 9.7%  │ ₫295,000│₫325,000 │₫370,000 │₫425,000 │510K │  │
│ │ WACC 10.7% │ ₫245,000│₫270,000 │₫305,000 │₫345,000 │405K │  │
│ │ WACC 11.7% │ ₫210,000│₫235,000 │₫265,000 │₫300,000 │350K │  │
│ │ WACC 12.7% │ ₫180,000│₫200,000 │₫230,000 │₫260,000 │305K │  │
│ └──────────────────────────────────────────────────────────────┘  │
│ Legend: Green = above ₫125,000   Red = below ₫125,000            │
└─────────────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Sensitivity analysis |
| **Components** | `NtsTGrid` (2D matrix) |
| **Conditional** | Cell coloring based on current price |

---

## 5. COMPONENT MAPPING

### Layout Components

| Pattern | Component | Usage |
|---------|-----------|-------|
| Dashboard | `AppDashboardLayout` | KPI grid |
| Metrics strip | `AppMetricStripLayout` | KPI row |
| Metric card | `AppMetricCard` | Single KPI (label, value, delta, tone) |
| 2-column | `AppSplitLayout` | DCF (assumptions | results) |
| Compare | `AppCompareLayout` | Peer comparison |
| Form | `AppFormLayout` | Input forms |
| Inquiry | `AppInquiryLayout` | Filter + results |

### Form Controls

| Data Type | Component | Props |
|-----------|-----------|-------|
| Percentage | `NtsNumberEditor` | `decimallength: 1`, `symbolchar: "%"` |
| Currency | `NtsNumberEditor` | `symbolchar: "đ"` |
| Date | `NtsDatePicker` | — |
| Dropdown | `NtsComboBox` | — |
| Checkbox | `NtsCheckbox` | — |

### Charts

| Chart Type | Use Case |
|-----------|----------|
| Pie/Donut | Asset allocation, NAV composition |
| Line | Performance, time series |
| Bar (stacked) | Allocation (current vs target), risk attribution |
| Bar (grouped) | Peer comparison |
| Histogram | VaR distribution |
| Waterfall | Stress test scenarios |
| Scatter | Risk vs Return |
| Heatmap | Options sensitivity |

---

## 6. DESIGN RULES

### 6.1 KPI Tone Colors (SSOT)

| Tone | Meaning | Border-left | Use |
|------|---------|------------|-----|
| `up` 🟢 | Tốt | `#007c58` | Alpha > 0, Sharpe > 1.5, Returns > 0 |
| `down` 🔴 | Xấu | `#9b1c1c` | Negative returns, High VaR |
| `warn` 🟡 | Cảnh báo | `#c9a227` | Near threshold |
| `neutral` ⚪ | Trung lập | — | No change |

### 6.2 Number Formatting

```typescript
// Currency (compact)
fmtMoneyCompact(125000000000) // → "₫125.0B"
fmtMoneyCompact(8500000000)    // → "₫8.5B"
fmtMoneyCompact(5000000)       // → "₫5.0M"

// Percentage
fmtPct(0.128)  // → "+12.8%"
fmtPct(-0.032)  // → "-3.2%"

// Ratio
fmtNum(1.42, 2)  // → "1.42"
fmtNum(0.95, 2)   // → "0.95"

// Multiple
fmtNum(9.5) + "x"  // → "9.5x"
```

### 6.3 Grid Column Standards

| Column Type | Width | Format | Sortable |
|------------|-------|--------|----------|
| Symbol | 80px | Text (uppercase) | Yes |
| Company Name | 180px | Text | Yes |
| Market Value | 120px | `fmtMoneyCompact` | Yes |
| Percentage | 80px | `fmtPct` | Yes |
| Ratio | 80px | `fmtNum(2)` | Yes |
| P/L | 100px | `fmtPct` + tone | Yes |

### 6.4 Chart Sizing

| Chart Type | Aspect Ratio | Default Height |
|-----------|-------------|---------------|
| Line/Bar | 2:1 | 260px |
| Pie/Donut | 1:1 | 260px |
| Heatmap | Auto | 200px |
| Scatter | 1.5:1 | 300px |

---

## APPENDIX: Pattern → Screen Examples

| Pattern | Screen ID | Description |
|---------|-----------|-------------|
| Portfolio Overview | `pf-001` | Dashboard tổng quan |
| Holdings | `pf-002` | Chi tiết holdings |
| Asset Allocation | `pf-003` | Phân bổ tài sản |
| Rebalancing | `pf-004` | Cân bằng danh mục |
| Ratio Analysis | `fa-001` | Phân tích chỉ số |
| Peer Comparison | `fa-002` | So sánh đối thủ |
| VaR | `risk-001` | Value at Risk |
| Risk Metrics | `risk-002` | Chỉ số rủi ro |
| Stress Test | `risk-003` | Kiểm tra áp lực |
| DCF | `val-001` | Định giá DCF |
| Comps | `val-002` | So sánh công ty |
| NAV | `val-003` | Tính NAV |

---

*Document: Investment & Portfolio Management Design Patterns*
*Stack: Vue 3 + UK Vue Components*
*Version: 2.0 - 2026-09*
