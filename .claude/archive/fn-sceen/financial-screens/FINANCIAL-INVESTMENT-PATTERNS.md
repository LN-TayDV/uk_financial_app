# Financial Investment & Asset Management UI Patterns

> **Research Date:** 2026-09-26
> **Context:** UK Vue Financial Application — patterns for investment/asset management screens
> **Sources:** UK Vue component library (vue-ui + screen-runtime), existing CFO/Financial screens (CFO001, HOME001), financial layout systems library (Bloomberg, FactSet, Stripe, SAP Fiori)

---

## Table of Contents

1. [Portfolio Management](#1-portfolio-management)
2. [Financial Analysis](#2-financial-analysis)
3. [Risk Analysis](#3-risk-analysis)
4. [Valuation Models](#4-valuation-models)

---

## 1. Portfolio Management

### 1.1 Portfolio Overview / Dashboard

**Archetype:** `R-fin-L-01` (Pulse/Overview)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Portfolio Overview                        [Actions: Export ▾] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┬─────────────┐  │
│  │ Total AUM   │ Daily P&L   │ MTD Return  │ YTD Return  │ Sharpe Ratio│  │
│  │ ₫125.4B    │ +₫2.1B     │ +3.2%      │ +12.8%     │ 1.42        │  │
│  │ ▲ 2.1%     │ ▲ 1.7%     │ ▲ vs BM    │ ▲ vs BM    │ Neutral     │  │
│  └─────────────┴─────────────┴─────────────┴─────────────┴─────────────┘  │
│                                                                             │
│  ┌─────────────────────────────────┬─────────────────────────────────────┐  │
│  │ Asset Allocation                 │ Performance vs Benchmark             │  │
│  │                                 │                                     │  │
│  │        [PIE CHART]              │         [LINE CHART]                │  │
│  │                                 │                                     │  │
│  │  Equity    65%                  │  ─── Portfolio                      │  │
│  │  Fixed Inc 25%                 │  - - Benchmark                      │  │
│  │  Cash       5%                  │                                     │  │
│  │  Alternatives 5%                │  [8 quarters]                      │  │
│  │                                 │                                     │  │
│  └─────────────────────────────────┴─────────────────────────────────────┘  │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Top Holdings                                    [View All →]          │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │ Symbol │ Name           │ Shares   │ Market Value │ Weight  │ Day %  │  │
│  │ FPT     │ FPT Corp       │ 50,000   │ ₫8.5B        │ 6.8%   │ +1.2% │  │
│  │ VCB     │ Vietcombank     │ 25,000   │ ₫7.2B        │ 5.7%   │ +0.8% │  │
│  │ VHM     │ Vinhomes        │ 40,000   │ ₫5.8B        │ 4.6%   │ -0.3% │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Key Metrics/KPIs:**
| KPI | Value Type | Format | Tone Logic |
|-----|-----------|--------|------------|
| Total AUM | Currency | `fmtMoney` (compact: B/M) | Neutral |
| Daily P&L | Currency + % | `fmtMoney` + delta | Up=green, Down=red |
| MTD/YTD Return | Percentage | `fmtPct` (1 decimal) | vs benchmark |
| Sharpe Ratio | Decimal | `fmtNum` (2 decimals) | >1.5=up, <1=down |
| Beta | Decimal | `fmtNum` (2 decimals) | vs 1.0 |
| Alpha | Percentage | `fmtPct` (2 decimals) | Up=good |

**Charts Needed:**
- Pie/Donut: Asset allocation (equity, fixed income, cash, alternatives)
- Line: Performance vs benchmark over time (8 quarters)
- Bar: Sector weighting comparison

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout (max-width: 1200)
      ├─ AppMetricStripLayout
      │   └─ 5× AppMetricCard (span equal)
      ├─ AppDashboardLayout (columns: 12, gap: 16)
      │   ├─ AppDashboardTile (span: 6) → NtsChart (pie/donut)
      │   ├─ AppDashboardTile (span: 6) → NtsChart (line)
      │   └─ AppDashboardTile (span: 12) → NtsTGrid (holdings table)
      └─ #actions slot → Export dropdown
```

---

### 1.2 Holdings / Positions View

**Archetype:** `R-fin-L-04` (Inquiry) or `R-fin-L-02` (Blotter)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Portfolio Holdings                      [Actions: Rebalance] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Filter: [Portfolio ▾] [Asset Class ▾] [Sector ▾]     [🔍 Search...]      │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Holdings (45 positions)                          [Export CSV]         │  │
│  ├──────┬─────────────┬────────┬────────┬────────┬────────┬─────────────┤  │
│  │ Sym  │ Name        │ Shares │ Avg Cost│ Mkt Val │ Weight │ Unreal.P/L │  │
│  ├──────┼─────────────┼────────┼────────┼────────┼────────┼─────────────┤  │
│  │ FPT  │ FPT Corp    │ 50,000 │ ₫125.0 │ ₫170.0 │  6.8%  │ +36.0%  ▲ │  │
│  │ VCB  │ Vietcombank │ 25,000 │ ₫180.0 │ ₫287.5 │  5.7%  │ +59.7%  ▲ │  │
│  │ VHM  │ Vinhomes    │ 40,000 │ ₫95.0  │ ₫145.0 │  4.6%  │ +52.6%  ▲ │  │
│  │ ...  │             │        │        │        │        │           │  │
│  └──────┴─────────────┴────────┴────────┴────────┴────────┴─────────────┘  │
│                                                                             │
│  Showing 1-10 of 45  [< 1 2 3 4 5 >]                                     │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Table Columns:**
| Column | Width | Format | Sortable |
|--------|-------|--------|----------|
| Symbol | 80px | Text (uppercase) | Yes |
| Name | 200px | Text | Yes |
| Shares | 100px | `fmtNum` (0 decimals) | Yes |
| Avg Cost | 120px | `fmtMoney` | Yes |
| Market Value | 130px | `fmtMoneyCompact` | Yes |
| Weight | 80px | `fmtPct` (1 decimal) | Yes |
| Unreal P/L | 120px | `fmtPct` + tone | Yes |
| Day % | 80px | `fmtPct` + tone | Yes |

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ #toolbar (filters + search)
      │   ├─ NtsComboBox × 3 (Portfolio, Asset Class, Sector)
      │   └─ NtsSearchBox
      ├─ AppInquiryLayout
      │   ├─ criteria slot (collapsible filters)
      │   └─ results slot
      │       └─ NtsTGrid (virtualized, autoFitWindow: true)
      └─ #actions → Rebalance button
```

---

### 1.3 Asset Allocation

**Archetype:** `R-fin-L-01` (Pulse) with analytical detail

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Asset Allocation                          [Actions: Rebalance] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Target vs Actual Allocation                                                 │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ Category      │ Target │ Actual │ Difference │ Action Needed       │   │
│  ├───────────────┼────────┼────────┼────────────┼─────────────────────┤   │
│  │ Equity        │  60.0% │  65.0%│   +5.0%   │ ⚠️ Reduce by ₫6.3B  │   │
│  │ Fixed Income  │  30.0% │  25.0%│   -5.0%   │ ⚠️ Add ₫6.3B       │   │
│  │ Cash          │   5.0% │   5.0%│    0.0%   │ ✓ On Target        │   │
│  │ Alternatives  │   5.0% │   5.0%│    0.0%   │ ✓ On Target        │   │
│  └───────────────┴────────┴────────┴────────────┴─────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                          [STACKED BAR CHART]                       │   │
│  │                                                                     │   │
│  │  Current ──────────────────────────────────────────████████████     │   │
│  │  Target  ──────────────────────────────────────────██████████      │   │
│  │                                                                     │   │
│  │  │ Equity │ Fixed Inc │ Cash │ Alternatives │                     │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

**KPIs:**
| Metric | Format | Visual Indicator |
|--------|--------|------------------|
| Deviation from target | `fmtPct` | Badge (green <1%, yellow 1-3%, red >3%) |
| Amount to rebalance | `fmtMoneyCompact` | Direction arrow |
| Drift status | Text | Icon (checkmark, warning, alert) |

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppMetricStripLayout (4 AppMetricCard)
      ├─ NtsTGrid (allocation table with conditional styling)
      └─ NtsChart (horizontal stacked bar)
```

---

### 1.4 Performance Metrics

**Archetype:** `R-fin-L-06` (Analytical Matrix)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Performance Analysis                      [Export] [Chart ▾] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Period: [1M] [3M] [6M] [YTD] [1Y] [3Y] [5Y] [Since Inception]          │
│  Benchmark: [VN-Index ▾]                                                  │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Returns Matrix (vs Benchmark)                                             │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ Period   │ Portfolio │ Benchmark │ Alpha │ Rank (Percentile)        │   │
│  ├──────────┼───────────┼───────────┼───────┼─────────────────────────┤   │
│  │ 1 Month  │   +2.1%  │   +1.5%   │ +0.6% │ 45th (Top 55%)         │   │
│  │ 3 Month  │   +5.8%  │   +4.2%   │ +1.6% │ 32nd (Top 68%)         │   │
│  │ 6 Month  │  +12.3%  │   +9.1%   │ +3.2% │ 28th (Top 72%)         │   │
│  │ YTD      │  +18.5%  │  +14.2%   │ +4.3% │ 22nd (Top 78%)         │   │
│  │ 1 Year   │  +24.7%  │  +18.9%   │ +5.8% │ 18th (Top 82%)         │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                    [LINE CHART: Cumulative Returns]                 │   │
│  │                                                                     │   │
│  │  130% ─                                                        ─── │   │
│  │       │                                                         ╱  │   │
│  │  120% ─                                                        ╱    │   │
│  │       │                                                     ──      │   │
│  │  110% ─                                                   ╱        │   │
│  │       │                                               ──            │   │
│  │  100% ─────────────────────────────────────────────────────         │   │
│  │       Jan   Mar   May   Jul   Sep   Nov   Jan                      │   │
│  │                                                                     │   │
│  │       ─── Portfolio    - - Benchmark                               │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Table Columns:**
| Column | Format | Tone Logic |
|--------|--------|------------|
| Period | Text | — |
| Portfolio Return | `fmtPct` | vs 0 |
| Benchmark Return | `fmtPct` | vs 0 |
| Alpha | `fmtPct` | >0 = green |
| Rank/Percentile | Text | <50th = red |

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ NtsTabPanel (period selection)
      ├─ NtsTGrid (returns matrix)
      └─ NtsChart (line: cumulative returns, dual series)
```

---

### 1.5 Rebalancing Screen

**Archetype:** `R-fin-L-03` (Master-Detail)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Portfolio Rebalancing                      [Run Rebalance]    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Current Drift Analysis                                    [Recalculate]     │
│                                                                             │
│  ┌─────────────────────┬───────────────────────────────────────────────┐  │
│  │ Rebalance Triggers  │                                             │  │
│  ├─────────────────────┼───────────────────────────────────────────────┤  │
│  │ ⚠️ Equity: +5.0%   │  [████████████░░░░░░░░░░░░░] 65% / 60%     │  │
│  │ ⚠️ Fixed Inc: -5.0% │  [██████░░░░░░░░░░░░░░░░░░] 25% / 30%     │  │
│  │ ✓ Cash: On Target   │  [██░░░░░░░░░░░░░░░░░░░░░░]  5% /  5%     │  │
│  │ ✓ Alts: On Target   │  [██░░░░░░░░░░░░░░░░░░░░░░]  5% /  5%     │  │
│  └─────────────────────┴───────────────────────────────────────────────┘  │
│                                                                             │
│  Proposed Trades                                                             │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Action │ Symbol │ Shares │ Amount    │ From/To Account               │  │
│  ├────────┼────────┼────────┼───────────┼───────────────────────────────┤  │
│  │ SELL   │ FPT    │ -5,000 │ -₫8.5B   │ Brokerage → Cash             │  │
│  │ SELL   │ VCB    │ -3,000 │ -₫5.4B   │ Brokerage → Cash             │  │
│  │ BUY    │ NBB    │+10,000 │ +₫6.3B   │ Cash → VN30 Bond ETF         │  │
│  │        │        │        │           │                               │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ⚠️ Note: This will generate 3 trades. Estimated fees: ₫15M                │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppMasterDetailLayout
      │   ├─ master slot (drift analysis cards)
      │   └─ detail slot (proposed trades table)
      └─ #actions → Run Rebalance button
```

---

## 2. Financial Analysis

### 2.1 Ratio Analysis Tables

**Archetype:** `R-fin-L-06` (Analytical Matrix) — similar to CFO001/A Dupont

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Financial Ratios                           [Export] [Chart]   │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Company: [FPT ▾]  Period: [Quarterly ▾]  Years: [2024 ▾] [2025 ▾]       │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Ratio Analysis                                           [Expand All]│  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │                      │ 2024-Q4 │ 2025-Q1 │ 2025-Q2 │ QoQ    │ YoY   │  │
│  ├──────────────────────┼─────────┼─────────┼─────────┼────────┼────────┤  │
│  │ ▶ Liquidity         │         │         │         │        │        │  │
│  │   Current Ratio      │  2.10   │  2.05   │  2.15   │ +0.10▲ │ +0.05▲│  │
│  │   Quick Ratio        │  1.85   │  1.80   │  1.92   │ +0.12▲ │ +0.07▲│  │
│  │   Cash Ratio         │  0.45   │  0.42   │  0.48   │ +0.06▲ │ +0.03▲│  │
│  ├──────────────────────┼─────────┼─────────┼─────────┼────────┼────────┤  │
│  │ ▶ Profitability     │         │         │         │        │        │  │
│  │   Gross Margin       │ 42.5%   │ 41.8%   │ 43.2%   │ +1.4▲  │ +0.7▲ │  │
│  │   EBITDA Margin      │ 28.3%   │ 27.5%   │ 29.1%   │ +1.6▲  │ +0.8▲ │  │
│  │   Net Margin         │ 18.2%   │ 17.5%   │ 19.0%   │ +1.5▲  │ +0.8▲ │  │
│  │   ROE               │ 22.5%   │ 21.8%   │ 24.2%   │ +2.4▲  │ +1.7▲ │  │
│  │   ROA               │ 12.1%   │ 11.5%   │ 13.0%   │ +1.5▲  │ +0.9▲ │  │
│  ├──────────────────────┼─────────┼─────────┼─────────┼────────┼────────┤  │
│  │ ▶ Leverage          │         │         │         │        │        │  │
│  │   Debt/Equity       │  0.85   │  0.88   │  0.82   │ -0.06▼ │ -0.03▼│  │
│  │   Debt/EBITDA       │  2.10   │  2.15   │  2.05   │ -0.10▼ │ -0.05▼│  │
│  │   Interest Coverage │  6.5x   │  6.2x   │  7.0x   │ +0.8▲  │ +0.5▲ │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ▲ Up from previous period (green)    ▼ Down from previous period (red)    │
└─────────────────────────────────────────────────────────────────────────────┘
```

**Table Structure:**
- Expandable sections (accordion pattern via NtsAccordion)
- Sticky header row with period columns
- Conditional formatting for YoY/QoQ changes
- Trend indicators (sparklines if available)

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout (max-width: 1200)
      ├─ NtsAccordion (ratio categories)
      │   └─ NtsAccordionItem × 4 (Liquidity, Profitability, Leverage, Efficiency)
      └─ NtsTGrid (ratio matrix with conditional cell rendering)
```

---

### 2.2 Time Series Comparison

**Archetype:** `R-fin-L-06` (Analytical)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Time Series Analysis                      [Export] [Compare]  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Metric: [Revenue ▾] [EBITDA ▾] [Net Income ▾] [Free Cash Flow ▾]          │
│  View: [Absolute ▾] [Per Share ▾] [Margin ▾] [Growth Rate ▾]              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │                  [COMBINED LINE + BAR CHART]                         │  │
│  │                                                                     │  │
│  │  ₫B                                                             ┌──┐│  │
│  │  50 ─                                                         ┌──┤  ││  │
│  │     │                                                     ┌──┬┤  ││  │
│  │  40 ─                                                 ┌──┬┤  ││  │
│  │     │                                             ┌──┬┬┤  ││  │  │
│  │  30 ─                                     ┌──┬──┬┬┤  ││  ││  │  │
│  │     │                               ┌──┬┬┤  ││  ││  ││  │  │
│  │  20 ─                         ┌──┬┬┤  ││  ││  ││  ││  │  │
│  │     │                   ┌──┬┬┤  ││  ││  ││  ││  ││  │  │
│  │  10 ─────────────┬┬┬┬┤  ││  ││  ││  ││  ││  ││  │  │
│  │                  └┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┴┘  │  │
│  │                  2020 2021 2022 2023 2024 2025                    │  │
│  │                                                                     │  │
│  │  ████ Revenue  ──── EBITDA  ····· Net Income                       │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Year │ Revenue │ EBITDA │ EBITDA% │ Net Inc │ NI%   │ YoY Growth     │  │
│  ├──────┼─────────┼────────┼─────────┼─────────┼───────┼───────────────┤  │
│  │ 2020 │  ₫30.2B │  ₫8.1B │  26.8%  │  ₫4.5B  │ 14.9% │     —         │  │
│  │ 2021 │  ₫35.8B │  ₫9.8B │  27.4%  │  ₫5.8B  │ 16.2% │  +18.5%  ▲  │  │
│  │ 2022 │  ₫38.5B │ ₫10.2B │  26.5%  │  ₫6.1B  │ 15.8% │   +7.5%  ▲  │  │
│  │ 2023 │  ₫42.1B │ ₫11.5B │  27.3%  │  ₫7.0B  │ 16.6% │   +9.4%  ▲  │  │
│  │ 2024 │  ₫48.5B │ ₫13.7B │  28.2%  │  ₫8.8B  │ 18.1% │  +15.2%  ▲  │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ NtsComboBox × 2 (Metric, View mode)
      ├─ NtsChart (combo: line + bar, multiple series)
      └─ NtsTGrid (time series data table)
```

---

### 2.3 Cross-Sectional Analysis

**Archetype:** `R-fin-L-06` (Analytical Matrix)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Peer Comparison                            [Export] [Add]     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Metric: [ROE ▾]  Period: [LTM ▾]  Group: [Technology ▾]                   │
│  Sort by: [Metric ▾] [Ascending ▾]                                         │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Peer Comparison: ROE (LTM)                        Your Co: FPT ●     │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │ Rank │ Company        │ ROE  │ ROA  │ NPM   │ D/E   │ Mkt Cap │      │  │
│  ├──────┼────────────────┼──────┼──────┼───────┼───────┼─────────┼──────┤  │
│  │  1   │ ● FPT          │24.2% │13.0% │19.0%  │ 0.82  │ ₫125.0B │      │  │
│  │  2   │ ○ CMG          │21.8% │11.5% │17.2%  │ 0.95  │  ₫85.2B │      │  │
│  │  3   │ ○ FPT (Index) │18.5% │10.2% │15.8%  │ 1.10  │ ₫125.0B │      │  │
│  │  4   │ ○ VNG          │16.2% │ 8.5% │13.5%  │ 1.25  │  ₫45.8B │      │  │
│  │  5   │ ○ SAM          │14.8% │ 7.2% │11.8%  │ 1.40  │  ₫38.1B │      │  │
│  ├──────┼────────────────┼──────┼──────┼───────┼───────┼─────────┼──────┤  │
│  │      │ Mean           │18.0% │ 9.8% │14.8%  │ 1.15  │         │      │  │
│  │      │ Median         │17.5% │ 9.5% │14.2%  │ 1.20  │         │      │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  [HORIZONTAL BAR CHART: Companies ranked by ROE]                            │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ FPT        ████████████████████████████████████████████  24.2%  ●   │  │
│  │ CMG        ████████████████████████████████████████      21.8%      │  │
│  │ VNG        ██████████████████████████████                 16.2%      │  │
│  │ SAM        ██████████████████████████                      14.8%      │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppCompareLayout
      │   ├─ NtsTGrid (peer table with your company highlighted)
      │   └─ NtsChart (horizontal bar: ranked comparison)
      └─ #actions → Add Peer button
```

---

## 3. Risk Analysis

### 3.1 VaR Display

**Archetype:** `R-fin-L-01` (Pulse) for overview, `R-fin-L-06` for detail

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Value at Risk (VaR)                        [Export] [Method ▾]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Method: [Historical Simulation ▾]  Confidence: [95% ▾]  Horizon: [1 Day ▾] │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┬─────────────┐  │
│  │ VaR (1 Day) │ VaR (1 Wk) │ VaR (1 Mo)  │ Expected    │ Max         │  │
│  │             │             │             │ Loss        │ Drawdown    │  │
│  │ -₫1.25B    │ -₫3.15B    │ -₫6.80B    │ -₫0.42B    │ -18.5%      │  │
│  │  1.0%       │  2.5%       │  5.4%       │             │             │  │
│  │             │             │             │             │             │  │
│  │ 95% Conf.   │ 95% Conf.   │ 95% Conf.   │ 67% Conf.   │ Historical  │  │
│  └─────────────┴─────────────┴─────────────┴─────────────┴─────────────┘  │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                    [HISTOGRAM: VaR Distribution]                     │  │
│  │                                                                     │  │
│  │  Frequency                                                           │  │
│  │      │                                                               │  │
│  │   50 │                           ████                                │  │
│  │      │                      ████████████                            │  │
│  │   40 │                 █████████████████████                        │  │
│  │      │            ████████████████████████████                     │  │
│  │   30 │       ████████████████████████████████████                  │  │
│  │      │  ████████████████████████████████████████████               │  │
│  │   20 │███████████████████████████████████████████████████        │  │
│  │      │███████████████████████████████████████████████████████     │  │
│  │      └────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬────┬── │  │
│  │           │ VaR│    │    │    │    │Mean│    │    │    │    │    │  │
│  │          -2%  -1.5%  -1%  -0.5%  0%   0.5%  1%   1.5%  2%               │  │
│  │                              ↑                                         │  │
│  │                           5% in tail                                   │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**KPIs:**
| Metric | Format | Tone |
|--------|--------|------|
| VaR (1 Day) | `fmtMoneyCompact` + % | Red if > threshold |
| Expected Shortfall | `fmtMoneyCompact` | Always informational |
| Max Drawdown | `fmtPct` | Red if historical > limit |

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppMetricStripLayout (5 VaR metric cards)
      ├─ AppDashboardTile → NtsChart (histogram distribution)
      └─ #actions → Method dropdown, Export
```

---

### 3.2 Risk Metrics Dashboard

**Archetype:** `R-fin-L-01` (Pulse)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Risk Metrics                              [Export] [Settings] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┬─────────────┐  │
│  │ Sharpe Ratio│ Sortino Ratio│ Beta        │ Alpha (Ann) │ Information │  │
│  │             │             │             │             │ Ratio       │  │
│  │  1.42      │   1.85     │   0.95     │  +4.3%     │   0.85     │  │
│  │ ▲ vs 1.0  │ ▲ vs 1.5  │ ▼ vs 1.0  │ ▲ Positive │ ▲ vs 0.5  │  │
│  │             │             │             │             │             │  │
│  │ Benchmark  │ Downside   │ Market     │ vs Market  │ vs Passive │  │
│  └─────────────┴─────────────┴─────────────┴─────────────┴─────────────┘  │
│                                                                             │
│  Risk vs Return Scatter (3-Year)                                           │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │                    [SCATTER PLOT]                                  │  │
│  │                                                                     │  │
│  │  Return ↑                                                          │  │
│  │       │                              ● Your Portfolio             │  │
│  │   25% │                           ●                              │  │
│  │       │                        ●                                  │  │
│  │   20% │                     ●                                       │  │
│  │       │                  ●                                         │  │
│  │   15% │               ●                                            │  │
│  │       │            ●  Peers                                        │  │
│  │   10% │         ●                                                 │  │
│  │       │      ●                                                     │  │
│  │    5% │   ●                                                       │  │
│  │       │●                                                          │  │
│  │       └──────────────────────────────────────────────→ Risk (StdDev)│  │
│  │          5%    10%   15%   20%   25%   30%                       │  │
│  │                                                                     │  │
│  │       ─── Capital Market Line    ─ ─ Efficient Frontier            │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppMetricStripLayout (5 risk metric cards)
      └─ AppDashboardLayout
          └─ AppDashboardTile → NtsChart (scatter with regression lines)
```

---

### 3.3 Volatility Charts

**Archetype:** `R-fin-L-06` (Analytical)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Volatility Analysis                         [Export] [Period]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Metric: [Historical Vol ▾] [Implied Vol ▾] [Realized Vol ▾]              │
│  Window: [20-day ▾] [60-day ▾] [252-day ▾]                                │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │              [AREA/LINE CHART: Rolling Volatility]                   │  │
│  │                                                                     │  │
│  │  Vol %                                                           │  │
│  │   35% ┤                                                          │  │
│  │       │                                          ░░░░░░░░░░░      │  │
│  │   30% ┤                                   ░░░░░░░░░░░░░░░░░░░░    │  │
│  │       │                              ░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  │   25% ┤     ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  │       │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  │   20% ┤░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  │       │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  │   15% ┤░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  │       └────────────────────────────────────────────────────────    │  │
│  │        Jan  Feb  Mar  Apr  May  Jun  Jul  Aug  Sep  Oct  Nov  Dec │  │
│  │                                                                     │  │
│  │        ░░░ 20-day   ─── 60-day   ····· 252-day (annualized)       │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Volatility Regime Analysis                                           │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │ Current Regime: HIGH VOLATILITY (σ > 20%)                            │  │
│  │ Days in Current Regime: 45 of last 252 (17.9%)                      │  │
│  │ Historical Average: 15.0%                                            │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ NtsComboBox × 2 (Metric, Window)
      ├─ NtsChart (multi-line: different windows)
      └─ AppDashboardTile (volatility regime card)
```

---

### 3.4 Stress Testing Scenarios

**Archetype:** `R-fin-L-04` (Inquiry) with scenario comparison

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Stress Test Scenarios                    [Run Test] [Export] │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Portfolio: [Growth Fund ▾]  Date: [2025-09-26]  Currency: [VND ▾]        │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Scenario Analysis                               [Show Details]         │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │ Scenario              │ Market Change│ Portfolio │ Loss      │ Impact │  │
│  │                       │              │ Value     │           │        │  │
│  ├───────────────────────┼──────────────┼───────────┼───────────┼────────┤  │
│  │ ● Base Case           │     —        │ ₫125.4B   │     —     │   —    │  │
│  │                       │              │           │           │        │  │
│  │ ▼ Market Stress       │              │           │           │        │  │
│  │   Market Crash 2008   │    -40%     │  ₫75.2B   │ -₫50.2B  │ -40.0% │  │
│  │   VN-Index -30%       │    -30%     │  ₫87.8B   │ -₫37.6B  │ -30.0% │  │
│  │   Rate +200bps        │    -10%     │ ₫113.0B   │ -₫12.4B  │  -9.9% │  │
│  │   Credit Spread +100bp│     -5%     │ ₫119.2B   │  -₫6.2B  │  -4.9% │  │
│  │                       │              │           │           │        │  │
│  │ ▼ Tail Scenarios      │              │           │           │        │  │
│  │   Black Monday        │    -50%     │  ₫62.7B   │ -₫62.7B  │ -50.0% │  │
│  │   Global Recession    │    -35%     │  ₫81.5B   │ -₫43.9B  │ -35.0% │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │                   [WATERFALL CHART: Scenario Impact]                  │  │
│  │                                                                     │  │
│  │  ₫B                                                               │  │
│  │  150 ┤                                            ┌────────────┐    │  │
│  │      │                                            │            │    │  │
│  │  125 ┤  ┌────────┐                                │            │    │  │
│  │      │  │  Base  │                                │            │    │  │
│  │  100 ┤  │ 125.4  │    ┌────────┐                │            │    │  │
│  │      │  └────────┘    │ Market │                │            │    │  │
│  │   75 ┤                │ Crash  │    ┌────────┐  │            │    │  │
│  │      │                │ -40%   │    │ Black  │  │            │    │  │
│  │   50 ┤                └────────┘    │ Monday │  │            │    │  │
│  │      │                             │  -50%  │  │            │    │  │
│  │   25 ┤                             └────────┘  │            │    │  │
│  │      └────────────────────────────────────────────────────────     │  │
│  │       Base    Market   VN-Index  Rate   Credit  Black   Global     │  │
│  │               Crash    -30%    +200   +100    Monday Recession    │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ #toolbar (criteria: portfolio, date, currency)
      ├─ NtsTGrid (scenario comparison with expandable groups)
      └─ NtsChart (waterfall chart)
```

---

### 3.5 Risk Attribution

**Archetype:** `R-fin-L-06` (Analytical Matrix)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Risk Attribution                         [Export] [Period ▾]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Period: [Q3 2025 ▾]  Benchmark: [VN-Index ▾]                              │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Risk Contribution by Factor                         Total VaR: 5.2%    │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │ Factor              │ Risk Contribution │ Marginal │ Active Risk │     │  │
│  │                     │ (Absolute)        │ Contrib  │ Contribution│     │  │
│  ├─────────────────────┼───────────────────┼──────────┼─────────────┼─────┤  │
│  │ Market Risk         │  3.1% (59.6%)    │  +0.8%   │  +1.2%     │▲   │  │
│  │   VN-Index Beta     │  2.4%            │  +0.6%   │  +0.9%     │    │  │
│  │   Sector Beta       │  0.7%            │  +0.2%   │  +0.3%     │    │  │
│  ├─────────────────────┼───────────────────┼──────────┼─────────────┼─────┤  │
│  │ Size Risk           │  0.8% (15.4%)    │  +0.2%   │  +0.3%     │▲   │  │
│  ├─────────────────────┼───────────────────┼──────────┼─────────────┼─────┤  │
│  │ Value Risk          │  0.5% ( 9.6%)    │  +0.1%   │  -0.1%     │▼   │  │
│  ├─────────────────────┼───────────────────┼──────────┼─────────────┼─────┤  │
│  │ Momentum Risk       │  0.4% ( 7.7%)    │  +0.1%   │  +0.2%     │    │  │
│  ├─────────────────────┼───────────────────┼──────────┼─────────────┼─────┤  │
│  │ Idiosyncratic       │  0.4% ( 7.7%)    │  —       │  +0.1%     │    │  │
│  └─────────────────────┴───────────────────┴──────────┴─────────────┴─────┘  │
│                                                                             │
│  [STACKED BAR: Risk Contribution Breakdown]                                 │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ ████████████████████████████ Market Risk                            │  │
│  │ ████████ Size Risk                                                  │  │
│  │ ████ Value Risk                                                     │  │
│  │ ███ Momentum Risk                                                   │  │
│  │ ███ Idiosyncratic                                                   │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ NtsTGrid (factor risk table with expandable rows)
      └─ NtsChart (horizontal stacked bar)
```

---

## 4. Valuation Models

### 4.1 DCF Analysis

**Archetype:** `R-fin-L-03` (Master-Detail) or `R-fin-L-06` (Analytical)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] DCF Valuation                           [Run Model] [Save]│
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Company: [FPT ▾]  Base Date: [2025-09-26 ▾]  Currency: [VND ▾]          │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌──────────────────────────┬──────────────────────────────────────────┐   │
│  │ ASSUMPTIONS              │ CURRENT VALUE                            │   │
│  ├──────────────────────────┼──────────────────────────────────────────┤   │
│  │                          │                                          │   │
│  │ Revenue Growth (Y1-Y5)   │                                          │   │
│  │   Y1: [15.0    ]%       │ ┌────────────────────────────────────┐  │   │
│  │   Y2: [12.0    ]%       │ │ Equity Value:    ₫142.5B          │  │   │
│  │   Y3: [10.0    ]%       │ │ Shares Out:       385.2M           │  │   │
│  │   Y4: [ 8.0    ]%       │ │                  ─────────          │  │   │
│  │   Y5: [ 6.0    ]%       │ │ Share Value:      ₫370,000         │  │   │
│  │                          │ │ Current Price:    ₫125,000         │  │   │
│  │ EBITDA Margin: [28.5]%   │ │                  ─────────          │  │   │
│  │ D&A (% Rev):  [ 3.0]%   │ │ Upside:          +196.0%  ▲▲▲     │  │   │
│  │ CapEx (% Rev):[ 4.0]%   │ └────────────────────────────────────┘  │   │
│  │ NWC (% Rev):  [ 8.0]%   │                                          │   │
│  │                          │ ┌────────────────────────────────────┐  │   │
│  │ Discount Rate (WACC)     │ │ Value Bridge                       │  │   │
│  │   Risk-free:  [ 3.5]%    │ │ PV of FCF:        ₫85.2B         │  │   │
│  │   Equity Premium:[ 7.0]% │ │ PV of Terminal:   ₫45.8B          │  │   │
│  │   Beta:       [ 1.10]    │ │ Less: Net Debt:   ₫(8.5)B        │  │   │
│  │   WACC:       [11.7]%    │ │                  ─────────          │  │   │
│  │                          │ │ Equity Value:    ₫122.5B          │  │   │
│  │ Terminal Growth: [ 2.5]% │ └────────────────────────────────────┘  │   │
│  └──────────────────────────┴──────────────────────────────────────────┘   │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Free Cash Flow Projections                                           │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │ (₫B)          │ 2025E │ 2026E │ 2027E │ 2028E │ 2029E │ 2030E      │  │
│  ├───────────────┼────────┼────────┼────────┼────────┼────────┼───────────┤  │
│  │ Revenue       │  48.5  │  55.8  │  63.1  │  71.8  │  80.0  │   87.2   │  │
│  │ EBITDA        │  13.7  │  15.9  │  18.0  │  20.4  │  22.8  │   24.8   │  │
│  │ D&A           │  (1.5) │  (1.7) │  (1.9) │  (2.2) │  (2.4) │   (2.6) │  │
│  │ EBIT          │  12.2  │  14.2  │  16.1  │  18.2  │  20.4  │   22.2   │  │
│  │ Taxes         │  (2.4) │  (2.8) │  (3.2) │  (3.6) │  (4.1) │   (4.4) │  │
│  │ NOPAT         │   9.8  │  11.4  │  12.9  │  14.6  │  16.3  │   17.8   │  │
│  │ + D&A         │   1.5  │   1.7  │   1.9  │   2.2  │   2.4  │    2.6   │  │
│  │ - CapEx       │  (1.9) │  (2.2) │  (2.5) │  (2.9) │  (3.2) │   (3.5)  │  │
│  │ - Δ NWC       │  (0.8) │  (1.2) │  (1.2) │  (1.4) │  (1.3) │   (1.2)  │  │
│  │ FCF           │   8.6  │   9.7  │  11.1  │  12.5  │  14.2  │   15.7   │  │
│  │ PV of FCF     │   7.7  │   7.8  │   8.0  │   8.1  │   8.3  │    8.2   │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  [LINE CHART: FCF and Cumulative PV]                                       │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │  ₫B                     ● FCF                                       │  │
│  │   16 ┤                                          ●                  │  │
│  │      │                                     ●                      │  │
│  │   12 ┤                                ●                           │  │
│  │      │                           ●                               │  │
│  │    8 ┤                      ●                                      │  │
│  │      │                 ●                                           │  │
│  │    4 ┤            ●                                                │  │
│  │      │       ●                                                     │  │
│  │    0 ┼────────────────────────────────────────────────────────    │  │
│  │       2025E 2026E 2027E 2028E 2029E 2030E    Terminal            │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppSplitLayout (2 columns)
      │   ├─ Left: assumptions form (NtsNumberEditor grid)
      │   └─ Right: value output cards + value bridge
      ├─ NtsTGrid (FCF projections matrix)
      └─ NtsChart (line: FCF + cumulative PV)
```

---

### 4.2 Comparable Company Analysis

**Archetype:** `R-fin-L-06` (Analytical Matrix)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Comparable Company Analysis               [Export] [Add]      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Metric: [EV/EBITDA ▾]  Basis: [LTM ▾]  Group: [Technology ▾]             │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Comps Table                                        [Add Company]       │  │
│  ├──────┬────────────┬────────┬────────┬────────┬────────┬───────────────┤  │
│  │ Ticker│ Company   │ Mkt Cap│ EV     │ EBITDA │ EV/EBIT│ EV/Sales │    │  │
│  │       │           │ (₫B)  │ (₫B)   │ (₫B)   │        │          │    │  │
│  ├──────┼───────────┼────────┼────────┼────────┼────────┼───────────┤    │  │
│  │ ● FPT │ FPT Corp │ 125.0  │ 130.5  │  13.7  │  9.5x  │  2.7x    │    │  │
│  │ ○ CMG │ CMC Corp │  85.2  │  88.0  │   8.2  │ 10.7x  │  2.8x    │    │  │
│  │ ○ VNG │ VNG Corp │  45.8  │  48.5  │   5.1  │  9.5x  │  2.2x    │    │  │
│  │ ○ SAM │ SAM Corp │  38.1  │  40.2  │   4.0  │ 10.1x  │  2.4x    │    │  │
│  │ ○ GEEN│ GEEN Corp│  22.5  │  23.8  │   2.5  │  9.5x  │  2.1x    │    │  │
│  ├──────┼───────────┼────────┼────────┼────────┼────────┼───────────┤    │  │
│  │       │ Mean      │   —    │   —    │   —    │  9.9x  │  2.4x    │    │  │
│  │       │ Median    │   —    │   —    │   —    │  9.5x  │  2.4x    │    │  │
│  └──────┴───────────┴────────┴────────┴────────┴────────┴───────────┘    │  │
│                                                                             │
│  Implied Valuation for FPT                                                  │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Method             │ Multiple │ Implied EV │ Implied Price │ vs Mkt  │  │
│  ├────────────────────┼─────────┼────────────┼───────────────┼─────────┤  │
│  │ Mean (Comps)       │  9.9x   │  ₫135.6B   │   ₫352,000    │  +26%   │  │
│  │ Median (Comps)     │  9.5x   │  ₫130.2B   │   ₫338,000    │  +21%   │  │
│  │ Premium (+)        │ 10.5x   │  ₫143.9B   │   ₫374,000    │  +34%   │  │
│  │ Discount (-)       │  8.5x   │  ₫116.5B   │   ₫302,000    │   +8%   │  │
│  ├────────────────────┼─────────┼────────────┼───────────────┼─────────┤  │
│  │ Target (40% prem) │ 13.9x   │  ₫190.4B   │   ₫494,000    │  +86%   │  │
│  └────────────────────┴─────────┴────────────┴───────────────┴─────────┘  │
│                                                                             │
│  [BOX PLOT / DOT PLOT: EV/EBITDA Distribution]                             │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │ EV/EBITDA                                                          │  │
│  │   12x ┤                                          ●                 │  │
│  │       │                                         ●                  │  │
│  │   11x ┤                              ●        ●                   │  │
│  │       │                      ●        ●                          │  │
│  │   10x ┤ ●        ●        ●        ●                             │  │
│  │       │●                                                        │  │
│  │    9x ┤                    ● (FPT)                               │  │
│  │       └───────────────────────────────────────────────────────  │  │
│  │            SAM  GEEN  VNG  Mean  CMG  FPT  Median                │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ NtsTGrid (comps table, your company highlighted)
      ├─ NtsTGrid (implied valuation summary)
      └─ NtsChart (dot plot / box plot)
```

---

### 4.3 NAV Calculation

**Archetype:** `R-fin-L-01` (Pulse) for fund overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Fund NAV Calculation                       [Recalculate]     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Fund: [Growth Fund ▾]  Date: [2025-09-26 ▾]  Currency: [VND ▾]           │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────┬─────────────┬─────────────┬─────────────┬─────────────┐  │
│  │ NAV (Total) │ NAV/Share   │ Day Change  │ MTD Return  │ YTD Return  │  │
│  │             │             │             │             │             │  │
│  │  ₫125.4B   │ ₫325,500   │   +1.2%   │   +3.2%   │  +12.8%   │  │
│  │             │             │  ▲ ₫3,900 │  ▲ vs BM │  ▲ vs BM  │  │
│  │             │             │             │             │             │  │
│  └─────────────┴─────────────┴─────────────┴─────────────┴─────────────┘  │
│                                                                             │
│  NAV Composition                                                            │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Component           │ Value (₫B) │ % of NAV │ NAV/Share │ Notes       │  │
│  ├─────────────────────┼────────────┼───────────┼───────────┼─────────────┤  │
│  │ Listed Equities     │    81.5   │   65.0%  │ ₫211,575  │ 45 pos     │  │
│  │ Unlisted Equities   │     6.3   │    5.0%  │  ₫16,350  │  3 pos     │  │
│  │ Bonds               │    31.4   │   25.0%  │  ₫81,450  │ 12 bonds   │  │
│  │ Cash & Equivalents  │     6.3   │    5.0%  │  ₫16,350  │            │  │
│  ├─────────────────────┼────────────┼───────────┼───────────┼─────────────┤  │
│  │ Gross Assets       │   125.4    │  100.0%  │ ₫325,500  │            │  │
│  │ Liabilities        │    (0.5)   │   -0.4%  │  (₫1,300) │ Accruals   │  │
│  ├─────────────────────┼────────────┼───────────┼───────────┼─────────────┤  │
│  │ Net Asset Value    │   125.0B   │  100.0%  │ ₫324,200  │            │  │
│  └─────────────────────┴────────────┴───────────┴───────────┴─────────────┘  │
│                                                                             │
│  [PIE CHART: NAV by Asset Class]    [PIE CHART: NAV by Sector]            │
│  ┌───────────────────────────┐    ┌─────────────────────────────────────┐  │
│  │                           │    │                                     │  │
│  │      [PIE]               │    │           [PIE]                     │  │
│  │                           │    │                                     │  │
│  │  Equity    70%            │    │  Tech     35%                       │  │
│  │  Bonds     25%            │    │  Finance  25%                       │  │
│  │  Cash       5%            │    │  Real Est 20%                       │  │
│  │                           │    │  Other    20%                       │  │
│  └───────────────────────────┘    └─────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppMetricStripLayout (5 NAV metrics)
      ├─ NtsTGrid (NAV composition)
      └─ AppDashboardLayout
          ├─ AppDashboardTile → NtsChart (pie: asset class)
          └─ AppDashboardTile → NtsChart (pie: sector)
```

---

### 4.4 Options Pricing Model

**Archetype:** `R-fin-L-06` (Analytical)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Options Pricing Calculator                   [Calculate]      │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Option Parameters                                                          │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │  Underlying: [FPT]   Type: [Call ▾]   Style: [European ▾]            │  │
│  │                                                                     │  │
│  │  Spot Price:      [₫125,000  ]  Strike Price:    [₫130,000 ]        │  │
│  │  Maturity (days): [      30  ]  Risk-free Rate:  [   3.5% ]         │  │
│  │  Volatility:      [     25%  ]  Dividend Yield:  [   1.5% ]         │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ BLACK-SCHOLES RESULTS                                               │  │
│  ├───────────────────────────────────────────────────────────────────────┤  │
│  │                                                                     │  │
│  │  ┌─────────────┬─────────────┬─────────────┬─────────────┐          │  │
│  │  │ Option Price│ Delta      │ Gamma       │ Vega        │ Theta     │  │
│  │  ├─────────────┼─────────────┼─────────────┼─────────────┼───────────┤  │
│  │  │  ₫5,420    │   0.385    │   0.000028  │  ₫45.20    │ (₫28.50) │  │
│  │  │            │             │             │ per 1% vol  │ per day   │  │
│  │  └─────────────┴─────────────┴─────────────┴─────────────┴───────────┘  │
│  │                                                                     │  │
│  │  d1 = 0.1832   d2 = 0.1377   N(d1) = 0.5727   N(d2) = 0.5549      │  │
│  │                                                                     │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  [SENSITIVITY ANALYSIS TABLE]                                              │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Option Price vs Strike & Volatility                                  │  │
│  ├──────────┬──────────┬──────────┬──────────┬──────────┬──────────────┤  │
│  │ Strike   │ Vol 15%  │ Vol 20%  │ Vol 25%  │ Vol 30%  │ Vol 35%      │  │
│  ├──────────┼──────────┼──────────┼──────────┼──────────┼──────────────┤  │
│  │ ₫120,000 │  ₫7,200 │  ₫8,850 │ ₫10,400 │ ₫11,850 │  ₫13,200     │  │
│  │ ₫125,000 │  ₫4,850 │  ₫6,200 │  ₫7,420 │  ₫8,580 │   ₫9,680     │  │
│  │ ₫130,000 │  ₫2,950 │  ₫4,200 │  ₫5,420 │  ₫6,580 │   ₫7,680     │  │
│  │ ₫135,000 │  ₫1,650 │  ₫2,650 │  ₫3,850 │  ₫5,020 │   ₫6,150     │  │
│  │ ₫140,000 │    ₫850 │  ₫1,600 │  ₫2,600 │  ₫3,600 │   ₫4,580     │  │
│  └──────────┴──────────┴──────────┴──────────┴──────────┴──────────────┘  │
│                                                                             │
│  [HEATMAP: Option Price Sensitivity]                                       │
│  ┌─────────────────────────────────────────────────────────────────────┐  │
│  │         │ 20 days │ 30 days │ 45 days │ 60 days │ 90 days │       │  │
│  │─────────┼─────────┼─────────┼─────────┼─────────┼─────────┼────────│  │
│  │ ₫120,000│ ₫8,850 │₫10,400 │₫12,200 │₫13,600 │₫15,800 │        │  │
│  │ ₫130,000│ ₫4,200 │ ₫5,420 │ ₫7,200  │ ₫8,600  │₫11,200 │        │  │
│  │ ₫140,000│ ₫2,600 │ ₫3,850 │ ₫5,600  │ ₫7,000  │ ₫9,800  │        │  │
│  │         │         │         │         │         │         │        │  │
│  │         └─────────┴─────────┴─────────┴─────────┴─────────┘        │  │
│  │         Green = ITM   Yellow = ATM   Red = OTM                   │  │
│  └─────────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppFormLayout (option parameters)
      ├─ AppMetricStripLayout (Greeks)
      ├─ NtsTGrid (sensitivity analysis)
      └─ NtsTGrid (heatmap with conditional cell coloring)
```

---

### 4.5 Sensitivity Tables

**Archetype:** `R-fin-L-06` (Analytical)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ [Screen Title] Valuation Sensitivity Analysis               [Export]         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  Base Valuation: ₫370,000/share  (+196% upside)                            │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  [DCF SENSITIVITY: Share Value vs WACC & Terminal Growth]                   │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Share Value (₫) │        Terminal Growth Rate                        │  │
│  │                  │   1.5%  │   2.0%  │   2.5%  │   3.0%  │   3.5%  │  │
│  │ ────────────────┼──────────┼─────────┼─────────┼─────────┼──────────┤  │
│  │ WACC            │          │         │         │         │          │  │
│  │   9.7%          │ ₫295,000 │₫325,000 │₫370,000 │₫425,000 │₫510,000 │  │
│  │  10.7%          │ ₫245,000 │₫270,000 │₫305,000 │₫345,000 │₫405,000 │  │
│  │  11.7% (base)   │ ₫210,000 │₫235,000 │₫265,000 │₫300,000 │₫350,000 │  │
│  │  12.7%          │ ₫180,000 │₫200,000 │₫230,000 │₫260,000 │₫305,000 │  │
│  │  13.7%          │ ₫155,000 │₫175,000 │₫200,000 │₫230,000 │₫270,000 │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  [DCF SENSITIVITY: Share Value vs Revenue Growth & EBITDA Margin]          │
│                                                                             │
│  ┌───────────────────────────────────────────────────────────────────────┐  │
│  │ Share Value (₫) │        EBITDA Margin (Y5)                          │  │
│  │                  │  26.5% │  27.5% │  28.5% │  29.5% │  30.5%  │   │  │
│  │ ────────────────┼─────────┼─────────┼─────────┼─────────┼─────────┼───┤  │
│  │ Rev Growth Y1-5 │         │         │         │         │         │   │  │
│  │   8% / 6% / 4%  │ ₫285,000│₫315,000│₫345,000│₫375,000│₫405,000│   │  │
│  │  10% / 8% / 6%  │₫310,000 │₫340,000│₫370,000│₫400,000│₫430,000│   │  │
│  │  12% /10% / 8%  │₫340,000 │₫370,000│₫400,000│₫430,000│₫460,000│   │  │
│  │  14% /12% /10%  │₫370,000 │₫400,000│₫430,000│₫460,000│₫490,000│   │  │
│  │  16% /14% /12%  │₫400,000 │₫430,000│₫460,000│₫490,000│₫520,000│   │  │
│  └───────────────────────────────────────────────────────────────────────┘  │
│                                                                             │
│  Legend: Green = above current price (₫125,000)   Red = below current      │
└─────────────────────────────────────────────────────────────────────────────┘
```

**UK Vue Components:**
```
ScreenLayout
  └─ AppPageLayout
      ├─ AppMetricCard (base valuation summary)
      ├─ NtsTGrid × 2 (sensitivity matrices)
      └─ #actions → Export
```

---

## UK Vue Component Reference

### Layout Components

| Layout | Use Case | Props |
|--------|----------|-------|
| `ScreenLayout` | Shell (always) | — |
| `AppPageLayout` | Default content | `title, maxWidth, layout` |
| `AppDashboardLayout` | KPI grid | `columns, gap` |
| `AppMetricStripLayout` | KPI row | `density` |
| `AppMetricCard` | Single KPI | `label, value, delta, tone` |
| `AppSplitLayout` | 2-column | — |
| `AppMasterDetailLayout` | List + detail | — |
| `AppTabbedDetailLayout` | Tabbed content | — |
| `AppCompareLayout` | 2-pane compare | — |
| `AppFormLayout` | Input forms | — |
| `AppInquiryLayout` | Filter + results | — |

### Grid Components

| Component | Use Case |
|-----------|----------|
| `NtsTGrid` | Virtualized data table (T-029: `autoFitWindow: true`) |
| `NtsGridList` | Simple selectable list |
| `NtsGrid` | Legacy grid (passthrough) |
| `NtsFixedTable` | Fixed header/columns |

### Form Components

| Component | Use Case |
|-----------|----------|
| `NtsNumberEditor` | Numbers (with `symbol-char` for unit) |
| `NtsTextEditor` | Text input |
| `NtsComboBox` | Dropdown select |
| `NtsDatePicker` | Date selection |
| `NtsCheckbox` | Boolean toggle |
| `NtsFormLabel` | Field label |

### Feedback Components

| Component | Use Case |
|-----------|----------|
| `NtsButton` | Actions (`variant: primary/danger`) |
| `NtsButtonLink` | Navigation actions |
| `NtsHelpButton` | Tooltip/help |
| `UiNotification` | Info messages |
| `AppShellDialog` | Modal dialogs |

### Chart Component

| Component | Use Case |
|-----------|----------|
| `NtsChart` | Line, bar, pie, combo, scatter |

### Formatting Utilities

| Function | Use Case |
|----------|----------|
| `fmtMoney` | Currency (full) |
| `fmtMoneyCompact` | Currency (B/M/K) |
| `fmtPct` | Percentages |
| `fmtNum` | Generic numbers |

---

## Pattern Summary by Screen Type

### Portfolio Management Screens

| Screen | Layout | Key Components | Charts |
|--------|--------|----------------|--------|
| Overview Dashboard | `AppDashboardLayout` | `AppMetricStripLayout`, `AppMetricCard` | Pie, Line |
| Holdings | `AppInquiryLayout` | `NtsTGrid`, `NtsComboBox` | — |
| Asset Allocation | `AppPageLayout` | `NtsTGrid`, `NtsChart` | Stacked Bar |
| Performance | `AppPageLayout` | `NtsTabPanel`, `NtsTGrid` | Line |
| Rebalancing | `AppMasterDetailLayout` | `NtsTGrid` | Bar (current vs target) |

### Financial Analysis Screens

| Screen | Layout | Key Components | Charts |
|--------|--------|----------------|--------|
| Ratio Analysis | `AppPageLayout` | `NtsAccordion`, `NtsTGrid` | — |
| Time Series | `AppPageLayout` | `NtsTGrid` | Line + Bar (combo) |
| Peer Comparison | `AppCompareLayout` | `NtsTGrid` | Horizontal Bar |

### Risk Analysis Screens

| Screen | Layout | Key Components | Charts |
|--------|--------|----------------|--------|
| VaR Display | `AppPageLayout` | `AppMetricStripLayout` | Histogram |
| Risk Metrics | `AppDashboardLayout` | `AppMetricCard` | Scatter |
| Volatility | `AppPageLayout` | `NtsChart` | Multi-line Area |
| Stress Test | `AppPageLayout` | `NtsTGrid` | Waterfall |
| Risk Attribution | `AppPageLayout` | `NtsTGrid` | Stacked Bar |

### Valuation Screens

| Screen | Layout | Key Components | Charts |
|--------|--------|----------------|--------|
| DCF | `AppSplitLayout` | `NtsNumberEditor`, `NtsTGrid` | Line |
| Comps | `AppPageLayout` | `NtsTGrid` × 2 | Dot Plot |
| NAV | `AppDashboardLayout` | `AppMetricStripLayout`, `NtsTGrid` | Pie × 2 |
| Options | `AppPageLayout` | `NtsFormLayout`, `NtsTGrid` | Heatmap |
| Sensitivity | `AppPageLayout` | `NtsTGrid` × 2 | — |

---

## Design Notes

1. **Tone Colors (SSOT from `app-layout-patterns.scss`)**:
   - `up` / `green`: `#007c58` — good performance, meeting threshold
   - `down` / `red`: `#9b1c1c` — poor performance, below threshold
   - `warn` / `yellow`: `#c9a227` — near threshold, attention needed
   - `neutral`: default gray — no change, informational

2. **KPI Strip Rules (from 07-financial-dashboard-visual-patterns.md)**:
   - Max 4-5 cards per row at 1280px
   - Value font: 20px (smaller than Ant Design 24px)
   - Label font: 10px
   - Card min-width: 140px (repo default, consider 200px for investment apps)

3. **Chart Sizing (from 07-financial-dashboard-visual-patterns.md)**:
   - Line/Bar: aspect ratio 2 (width = 2x height)
   - Pie/Donut: aspect ratio 1 (square)
   - Default height: 260px (repo default)

4. **Tone + Text Always**: Never rely on color alone. Always include label/icon with the color indicator for accessibility.

---

*Document generated for UK Vue Financial Application*
*Last Updated: 2026-09-26*
