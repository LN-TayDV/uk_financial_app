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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-003 (Chart Panel)                               |`.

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

---

## §13 I18N Keys

| Key | Label |
|---|---|
| SEC002B_1 | Đường |
| SEC002B_2 | Nến |
| SEC002B_3 | Cột |
|SEC002B_4|Tất cả|
| SEC002B_5 | Biểu đồ đường thể hiện giá theo thời gian |
| SEC002B_6 | Mục màn hình |
|SEC002B_7|Loại biểu đồ: Đường|
|SEC002B_8|Loại biểu đồ: Nến|
|SEC002B_9|Loại biểu đồ: Cột|
|SEC002B_10|Kỳ: 1 ngày|
|SEC002B_11|Kỳ: 1 tuần|
|SEC002B_12|Kỳ: 1 tháng|
|SEC002B_13|Kỳ: 3 tháng|
|SEC002B_14|Kỳ: 6 tháng|
|SEC002B_15|Kỳ: 1 năm|
|SEC002B_16|Kỳ: Tất cả|
|SEC002B_17|Biểu đồ diện tích|
| SEC002B_18 | Tooltip di chuột |
|SEC002B_19|Khối lượng|
|SEC002B_20|Đang tải|
|SEC002B_21|Lỗi|
|SEC002B_22|Phương pháp|
|SEC002B_23|Kỳ|
| SEC002B_24 | 1 ngày, 5 phút |
| SEC002B_25 | 1 tuần, 30 phút |
| SEC002B_26 | 1 tháng, ngày |
| SEC002B_27 | 3 tháng, ngày |
| SEC002B_28 | 6 tháng, ngày |
| SEC002B_29 | 1 năm, ngày |
| SEC002B_30 | Toàn bộ lịch sử, tuần |
| SEC002B_31 | Tải |
| SEC002B_32 | Thử lại |
| SEC002B_33 | Đóng |
| SEC002B_34 | Đang tải... |
| SEC002B_35 | Không có dữ liệu |
| SEC002B_36 | Đã xảy ra lỗi |

**§13 total: 36 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. Empty / Loading / Error

| State       | UX                                                                      |
|-------------|-------------------------------------------------------------------------|
| **Loading** | Chart skeleton (gray rectangle) + volume bar skeleton below             |
| **Empty**   | "Chua co du lieu gia cho khoang thoi gian nay" + period suggestion       |
| **Error**   | StatusMessage alert + retry button. Chart area shows error state.       |

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

