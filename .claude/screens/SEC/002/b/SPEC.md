# SEC-002b — Bieu do Gia (Chart Tab)

|              |                                                          |
|--------------|----------------------------------------------------------|
| **Loai**     | Tab Fragment                                             |
| **Phan he**  | SEC                                                      |
| **Parent**    | [SEC-002a](../a/SPEC.md)                                |
| **Menu**      | Chung khoan → Chi tiet → Tab: Bieu do                   |
| **Priority**  | P1                                                       |
| **Do chin**  | A                                                        |
| **Screen Type** | Tab Fragment — Price Chart                             |
| **Pattern**   | PATTERN-003 (Chart Panel)                               |
| **Bounded Context** | Market Data (Supporting — Core Reference Data)    |

---

## 1. Muc dich (1–2 cau)

SEC-002b la tab fragment hien thi bieu do gia chung khoan theo thoi gian voi cac loai chart (Line, Candle, Bar) va cac khoang thoi gian (1D, 1W, 1M, 3M, 6M, 1Y, All). Gia tri dau tu thu duoc tu price history phuc vu Damodaran BC-6 (Multiples / Enterprise Value).

## 2. User story

> La **nha dau tu**, toi muon **xem bieu do gia theo nhieu khoang thoi gian va nhieu loai chart**, de **phan tich xu huong gia va khai thac co hoi dau tu**.

## 3. Dieu kien vao / Deep-link

### Dieu kien vao

- Tu SEC-002a: user click tab "Bieu do"
- Tab duoc lazy-load khi user click lan dau tien

### Deep-link

- `goToScreen('sec-002', { symbol: 'VNM', tab: 'chart' })` → SEC-002 voi tab Chart active

## 4. Bo cuc (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Chart Controls                                                     │
│ Type: [Line] [Candle] [Bar]                                      │
│ Period: [1D] [1W] [1M] [3M] [6M] [1Y] [All]                   │
├─────────────────────────────────────────────────────────────────┤
│ ECharts — Price Chart                                              │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │                                                              │ │
│ │   [SVG: Line chart showing price over time]                   │ │
│ │                                                              │ │
│ │   Hover tooltip: Date | Price | Volume                       │ │
│ │                                                              │ │
│ └─────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│ Volume Bar                                                         │
│ [████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░] │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Result DTO / View Model

```typescript
interface PriceHistoryDTO {
  symbol: string;
  period: PeriodOption;
  chartType: ChartType;
  dataPoints: PricePoint[];
  currentPrice: number;       // BC-6: current market price
  dayChange: number;          // BC-6: absolute price change
  dayChangePercent: number;   // BC-6: % change
}

interface PricePoint {
  date: string;    // ISO date string (YYYY-MM-DD)
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;  // shares traded
}

type PeriodOption = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL';
type ChartType = 'LINE' | 'CANDLE' | 'BAR';
```

### Request DTO

```typescript
interface PriceHistoryRequest {
  period: PeriodOption;
  chartType?: ChartType;   // default: 'LINE'
}
```

## 6. Screen Items & Interactions

| Screen Item              | Type          | Trigger   | Action                            | Domain Concept                  |
|--------------------------|---------------|-----------|-----------------------------------|--------------------------------|
| Chart type: Line        | button        | Click     | Switch to line chart               | Price visualization             |
| Chart type: Candle      | button        | Click     | Switch to OHLC candlestick chart   | Price visualization             |
| Chart type: Bar          | button        | Click     | Switch to OHLC bar chart          | Price visualization             |
| Period: 1D              | button        | Click     | Fetch 1-day intraday data         | Time range — intraday         |
| Period: 1W              | button        | Click     | Fetch 7-day data                  | Time range — short-term       |
| Period: 1M              | button        | Click     | Fetch 30-day data                 | Time range — 1 month          |
| Period: 3M              | button        | Click     | Fetch 90-day data                 | Time range — 3 months         |
| Period: 6M              | button        | Click     | Fetch 180-day data                | Time range — 6 months         |
| Period: 1Y              | button        | Click     | Fetch 365-day data                | Time range — 1 year           |
| Period: All             | button        | Click     | Fetch full history                | Time range — all time         |
| Chart area              | chart         | Mount     | Render ECharts                    | PriceHistoryDTO.dataPoints      |
| Hover tooltip           | tooltip       | Hover     | Show Date | Price | Volume | PricePoint (date, close, volume) |
| Volume bar              | bar chart     | Mount     | Render volume bars below price    | PricePoint.volume              |
| Loading state           | skeleton      | FETCHING  | Show chart skeleton               | State: LOADING                 |
| Error state             | alert         | Error     | Show error + retry                | State: ERROR                   |

## 7. API / Du lieu

| Method | Resource                                              | DTO                    |
|--------|-------------------------------------------------------|------------------------|
| GET    | `/api/securities/:id/price-history?period=&chartType=` | `PriceHistoryDTO`       |

### Period Interval Mapping

| Period | Interval | Data Points  | Description                          |
|--------|----------|--------------|--------------------------------------|
| 1D     | 5m       | ~78          | 1 day, 5-minute intervals           |
| 1W     | 30m      | ~48          | 1 week, 30-minute intervals          |
| 1M     | D        | ~22          | 1 month, daily                      |
| 3M     | D        | ~65          | 3 months, daily                     |
| 6M     | D        | ~130         | 6 months, daily                     |
| 1Y     | D        | ~252         | 1 year, daily                       |
| ALL    | W        | ~260         | Full history, weekly                 |

## 8. Layout — Pattern · S-type · Density

- **Pattern**: PATTERN-003 (Chart Panel)
- **S-type**: S2 (Detail — Tab Fragment)
- **Density**: D2 (medium)

### Layout structure

```
CHART CONTROLS (L1)
  ├─ Row 1: Chart type buttons [Line] [Candle] [Bar]
  └─ Row 2: Period buttons [1D] [1W] [1M] [3M] [6M] [1Y] [All]

PRICE CHART (L2 — PRIMARY)
  └─ ECharts: Line/Candle/Bar chart
      └─ Hover: Date | Price | Volume tooltip

VOLUME CHART (L3 — Supporting)
  └─ ECharts: Bar chart below price chart
```

## 9. State Machine

```
INITIAL (tab mounted)
  │
  ├─ Mount → LOADING (fetch default: period=1M, chartType=LINE)
  │         │
  │         ├─ Success → LOADED
  │         │           │
  │         │           ├─ Period change → LOADING → LOADED (new fetch)
  │         │           └─ Chart type change → LOADED (same data, new render)
  │         │
  │         └─ Error → ERROR
  │                     └─ Retry → LOADING
```

- **Chart type switch** (LINE ↔ CANDLE ↔ BAR): same data, re-render only — no API call
- **Period switch**: new API fetch → LOADING → LOADED

## 10. Empty / Loading / Error

| State       | UX                                                                      |
|-------------|-------------------------------------------------------------------------|
| **Loading** | Chart skeleton (gray rectangle) + volume bar skeleton below             |
| **Empty**   | "Chua co du lieu gia cho khoang thoi gian nay" + period suggestion       |
| **Error**   | StatusMessage alert + retry button. Chart area shows error state.       |

## 11. §36A Domain Traceability

| Screen Item              | Domain Concept                      | DTO Field                      | BC Ref |
|--------------------------|--------------------------------------|--------------------------------|--------|
| Chart type: Line         | Price visualization — line chart     | `ChartType.LINE`               | BC-6  |
| Chart type: Candle       | Price visualization — OHLC candle    | `ChartType.CANDLE`              | BC-6  |
| Chart type: Bar          | Price visualization — OHLC bar       | `ChartType.BAR`                | BC-6  |
| Period button (all 7)   | Time range selection                 | `PriceHistoryRequest.period`    | —     |
| Chart area               | Price time-series data               | `PricePoint.close` per date    | BC-6  |
| Chart tooltip (Date)    | PricePoint date                      | `PricePoint.date`              | BC-6  |
| Chart tooltip (Price)   | PricePoint close price               | `PricePoint.close`             | BC-6  |
| Chart tooltip (Volume)  | PricePoint volume                    | `PricePoint.volume`            | BC-6  |
| Volume bar               | Volume time-series                   | `PricePoint.volume`            | BC-6  |
| Loading skeleton         | State: LOADING                       | Skeleton loaders               | —     |
| Error state              | State: ERROR                         | Error message + retry          | —     |

**§36A total: 13 items**

## 12. §36B Canonical Checklist

| Check                              | Status | Evidence                                    |
|------------------------------------|--------|---------------------------------------------|
| Bounded Context                    | ✅     | Market Data (Supporting — Core Reference)   |
| §36A traceable                    | ✅     | §11: 13 screen items traceable             |
| DTO definitions                    | ✅     | §5: PriceHistoryDTO + PricePoint + Request |
| Damodaran BC-6 ref                | ✅     | Price history drives BC-6 valuation analysis |
| State machine                     | ✅     | §9: INITIAL→LOADING→LOADED→ERROR         |
| Chart type switch (no refetch)    | ✅     | §9: same data, new render only             |
| Period switch (refetch)           | ✅     | §9: LOADING → new API call               |
| Error state                       | ✅     | §10: alert + retry button                 |
| Loading skeleton                  | ✅     | §10: chart + volume skeleton              |
| Empty state                       | ✅     | §10: "Chua co du lieu" + suggestion       |
| ECharts lazy-load                 | ✅     | ECharts loaded on tab mount               |

## 13. Damodaran BC-6 Reference

Damodaran BC-6 (Multiples / Enterprise Value) maps to:

- **Price history** is the primary input for time-series valuation analysis
- **currentPrice** and **dayChange** from PriceHistoryDTO drive valuation multiples
- Chart visualization supports the investment decision process using BC-6 metrics

## 14. Acceptance Criteria (Given / When / then)

### AC-1: Default Chart Load

```
Given:  User clicks "Bieu do" tab on SEC-002
When:   Tab mounts
Then:   LOADING state shows chart skeleton
And:    API GET /api/securities/:id/price-history?period=1M&chartType=LINE fires
And:   On success: line chart renders with 1-month daily data
```

### AC-2: Period Switch

```
Given:  Chart is showing 1-month data (LOADED)
When:   User clicks "1Y" period button
Then:   LOADING state shows chart skeleton
And:    API fires with period=1Y
And:    Chart re-renders with 1-year daily data
```

### AC-3: Chart Type Switch (No Refetch)

```
Given:  Chart is showing LINE chart with data loaded
When:   User clicks "Candle"
Then:   No API call fires
And:    Chart re-renders as candlestick using same dataPoints
```

### AC-4: Tooltip

```
Given:  Chart is rendered with dataPoints
When:   User hovers over a data point
Then:   Tooltip shows: Date (YYYY-MM-DD) | Price (formatted) | Volume (formatted)
```

## 15. Lien ket

- Parent: [SEC-002a](../a/SPEC.md) — Securities Detail (main spec)
- Statistics Tab: [SEC-002c](./c/SPEC.md) — Valuation metrics
- Damodaran: BC-6 (Multiples) — price history drives valuation multiple analysis
