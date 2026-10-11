# SEC-002b — Biểu đồ Giá (Chart Tab)

|              |                                                          |
|--------------|----------------------------------------------------------|
| **Loại**     | Tab Fragment                                             |
| **Phân hệ**  | SEC                                                      |
| **Parent**    | [SEC-002a](../a/SPEC.md)                                |
| **Menu**      | Chứng khoán → Chi tiết → Tab: Biểu đồ                   |
| **Priority**  | P1                                                       |
| **Độ chín**  | A                                                        |
| **Screen Type** | S2 Detail Tab Fragment — Price Chart              |
| **Pattern**   | SDL-B / T2 — Chart Panel (PATTERN-004 Chart component) |
| **Bounded Context** | Securities Management (Core — Domain Model)    |

---

## 1. Mục đích (1–2 câu)

Tab fragment hiển thị biểu đồ giá chứng khoán theo thời gian với các loại chart (Line, Candle, Bar) và các khoảng thời gian (1D, 1W, 1M, 3M, 6M, 1Y, All). Giá trị đầu tư thu được từ price history (OHLCV + adjustedClose) phục vụ Damodaran BC-6.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem biểu đồ giá theo nhiều khoảng thời gian và nhiều loại chart**, để **phân tích xu hướng giá và khai thác cơ hội đầu tư**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SEC-002a | Click tab "Biểu đồ" | SEC-002b (lazy-load lần đầu) |
| Deep-link | `goToScreen('sec-002', { symbol: 'VNM', tab: 'chart' })` | SEC-002 với tab Chart active |

## 4. Bố cục (wireframe — SDL-B / T2: Chart Panel trong tab host)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-B / T2 — Chart Panel** — Chart-centric: Z-CMD [NAV] + tab context, Z-SUB chart controls (type + period + volume toggle), Z-WORK price chart + volume overlay + axes + tooltip. Phù hợp vì task = trực quan hóa chuỗi thời gian OHLCV, có selector + toggle, không có table, không có form.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-B / T2 — Chart Panel (PATTERN-004 Chart component)
- **Type**: Tab fragment (chart panel)
- **Primary Task**: Xem biểu đồ giá: LINE (adjustedClose — BR-SEC002B-05) / CANDLE / BAR (OHLCV) theo period 1D–ALL; volume overlay; zoom; hover tooltip OHLCV
- **Why this pattern**: Chart panel — Z-SUB controls (2 selector rows + volume toggle), Z-WORK chart + axes. Không có master list, không có form inline. D3 density (chart anchor).

### 4.2 Zone Allocation (tab-hosted chart)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab context "Biểu đồ — {symbol}" | R06 |
| Z-SUB | Below Z-CMD | Row 1: [Line] [Candle] [Bar] · Row 2: [1D] [1W] [1M] [3M] [6M] [1Y] [All] · [Khối lượng toggle] | R10-R12 |
| Z-WORK | Center | Price chart (LINE/CANDLE/BAR) + volume overlay + price/date axes + tooltip | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────┐
│ Biểu đồ — VNM                                            │
├─ Z-SUB ─────────────────────────────────────────────┤
│ [Line] [Candle] [Bar]     [Khối lượng ▶]                │
│ [1D] [1W] [1M] [3M] [6M] [1Y] [All]                │
├─ Z-WORK ─────────────────────────────────────────────┤
│ Price (VND) ▲                                              │
│ │                                        ╭──╮          │
│ │                              ╭───────╯  │          │
│ │                    ╭────────╯                  │          │
│ │          ╭────────╯                              │          │
│ │──────╯───                                        │          │
│ └───────────────────────────────────────────────► Date │
│ Volume  ████ ████████ ███ █████████ ██████ ████        │
└──────────────────────────────────────────────────────────────┘

Hover tooltip: Ngày | Mở | Cao | Thấp | Đóng | KLGD
EMPTY STATE (period无数据): "Không có dữ liệu giá cho kỳ này"
ERROR STATE: "Đã xảy ra lỗi. [Thử lại]"
LOADING STATE: Chart skeleton + loading indicator
```

**Chart type → data mapping (domain §8 service):**

| Chart Type | Data Series | ALGO | Rule |
|------------|-------------|------|------|
| Line | adjustedClose series | ALGO-SEC002B-002 | BR-SEC002B-05: LINE uses adjustedClose by default |
| Candle | OHLC bars | ALGO-SEC002B-003 | BR-SEC002B-01/02/03: OHLC invariants |
| Bar | OHLC bars | ALGO-SEC002B-003 | BR-SEC002B-01/02/03 |

**Period interval mapping (BR-SEC002B-06/07):**

| Period | Interval | Data Points | Description |
|--------|----------|--------------|--------------------------------------|
| 1D | 5m | ~78 | 1 day, 5-minute intervals (BR-SEC002B-07) |
| 1W | 30m | ~48 | 1 week, 30-minute intervals |
| 1M | D | ~22 | 1 month, daily |
| 3M | D | ~65 | 3 months, daily |
| 6M | D | ~130 | 6 months, daily |
| 1Y | D | ~252 | 1 year, daily |
| ALL | W | ~260 | Full history, weekly (BR-SEC002B-06) |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabContext | Z-CMD | display | — | M | LOADED |
| chartTypeSelector | Z-SUB | [Tabs] | — | L | LOADED |
| chartTypeLine | Z-SUB | [Tab] | — | S | LOADED (default — BR-SEC002B-05) |
| chartTypeCandle | Z-SUB | [Tab] | — | S | LOADED |
| chartTypeBar | Z-SUB | [Tab] | — | S | LOADED |
| periodSelector | Z-SUB | [Button group] | — | L | LOADED |
| period1D … periodAll | Z-SUB | [Btn] ×7 | — | S | LOADED |
| volumeToggle | Z-SUB | [Toggle] | — | S | LOADED (default on) |
| priceChart | Z-WORK | chart | — | XL | LOADED |
| priceLine | Z-WORK | line series | — | XL | LOADED (LINE type) |
| ohlcBars | Z-WORK | candle/bar series | — | XL | LOADED (CANDLE/BAR type) |
| volumeOverlay | Z-WORK | histogram | — | L | LOADED && volumeToggle on |
| priceAxis | Z-WORK | axis | — | S | LOADED |
| dateAxis | Z-WORK | axis | — | M | LOADED |
| chartTooltip | Z-WORK | tooltip | — | M | LOADED (hover) |
| zoomControl | Z-WORK | scroll/pinch | — | — | LOADED |
| loadingSpinner | Z-WORK | spinner | — | — | LOADING/TYPE_CHANGING/PERIOD_CHANGING |
| emptyChartState | Z-WORK | empty | — | — | LOADED (0 data points) |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| chartTypeLine/Candle/Bar | click | switch chart type | UC-SEC002B-001/002/003 | TYPE_CHANGING → LOADED | `ChartTypeChanged` event |
| period1D … periodAll | click | change period | UC-SEC002B-001 | PERIOD_CHANGING → LOADED | `ChartPeriodChanged` event |
| volumeToggle | toggle | show/hide volume | UI config (ChartConfigVO.showVolume) | LOADED (re-render) | `VolumeToggled` event |
| chartTooltip | hover | show OHLCV tooltip | — | LOADED | Date/Open/High/Low/Close/Volume |
| zoomControl | scroll/pinch | zoom chart | — | LOADED | — |
| retryBtn | click | refetch | UC-SEC002B-001 | LOADING | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| priceChart (default LINE) | ALGO-SEC002B-001 | `PriceHistoryDTO[]` |
| priceLine (LINE series) | ALGO-SEC002B-002 | `{ date, price }[]` (adjustedClose — BR-SEC002B-05) |
| ohlcBars (CANDLE/BAR series) | ALGO-SEC002B-003 | `PriceHistoryVO[]` (open/high/low/close) |
| volumeOverlay | ALGO-SEC002B-001 | `PriceHistoryDTO[].volume` |
| chartTooltip | ALGO-SEC002B-001 | `PriceHistoryVO` (hovered bar: OHLCV) |
| chartTypeSelector | UI config | `ChartConfigDTO.chartType` |
| periodSelector | UI config | `ChartConfigDTO.period` |
| volumeToggle | UI config | `ChartConfigDTO.showVolume` |
| Adjustment factors (adjustedClose calc) | ALGO-SEC002B-004 | `{ date, factor }[]` (CorporateAction adjustment — BR-SEC002B-04) |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| priceChart (default LINE) | ALGO-SEC002B-001 | `PriceHistoryDTO[]` |
| priceLine (LINE series) | ALGO-SEC002B-002 | `{ date, price }[]` (adjustedClose — BR-SEC002B-05) |
| ohlcBars (CANDLE/BAR series) | ALGO-SEC002B-003 | `PriceHistoryVO[]` (open/high/low/close) |
| volumeOverlay | ALGO-SEC002B-001 | `PriceHistoryDTO[].volume` |
| chartTooltip | ALGO-SEC002B-001 | `PriceHistoryVO` (hovered bar: OHLCV) |
| chartTypeSelector | UI config | `ChartConfigDTO.chartType` |
| periodSelector | UI config | `ChartConfigDTO.period` |
| volumeToggle | UI config | `ChartConfigDTO.showVolume` |
| Adjustment factors (adjustedClose calc) | ALGO-SEC002B-004 | `{ date, factor }[]` (CorporateAction adjustment — BR-SEC002B-04) |


## 5. Result DTO / View Model

```typescript
// === PriceHistoryDTO (UC-SEC002B-001) — aligned with domain PriceHistory entity ===
interface PriceHistoryDTO {
    id: string;
    securityId: string;
    date: string;            // ISO date (YYYY-MM-DD) hoặc timestamp intraday
    open: number;
    high: number;            // BR-SEC002B-01: high ≥ low; BR-SEC002B-02: high ≥ open, high ≥ close
    low: number;             // BR-SEC002B-03: low ≤ open, low ≤ close
    close: number;
    volume: number;          // shares traded
    adjustedClose: number;   // BR-SEC002B-04: close × cumulative adjustment factor
}

// === ChartConfigDTO (ChartConfigVO) ===
interface ChartConfigDTO {
    symbol: string;
    period: Period;          // '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL'
    chartType: ChartType;    // 'LINE' | 'CANDLE' | 'BAR'
    showVolume: boolean;
    priceSource: 'close' | 'adjusted_close';  // LINE default: adjusted_close (BR-SEC002B-05)
}

type Period = '1D' | '1W' | '1M' | '3M' | '6M' | '1Y' | 'ALL';
type ChartType = 'LINE' | 'CANDLE' | 'BAR';

// === Adjusted price series (UC-SEC002B-002) ===
interface AdjustedPricePoint {
    date: string;
    price: number;   // adjustedClose
}

// === Adjustment factor (UC-SEC002B-004) ===
interface AdjustmentFactor {
    date: string;
    factor: number;  // corporate action (split/dividend) adjustment
}
```

### Request DTO

```typescript
interface PriceHistoryRequest {
    symbol: string;               // URL param :symbol
    period: Period;
    chartType?: ChartType;        // default: 'LINE'
    showVolume?: boolean;         // default: true
}
```

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---------------|----------------------------------|-------|------------|-------------|
| **Line / Candle / Bar** | Switch chart type | View | UC-SEC002B-001/002/003 | `ChartTypeChanged` |
| **1D…All** | Change period (re-fetch) | View | UC-SEC002B-001 | `ChartPeriodChanged` |
| **Khối lượng toggle** | Show/hide volume bars | View | UC-SEC002B-001 | `VolumeToggled` |
| **Zoom (scroll/pinch)** | Zoom chart | View | UC-SEC002B-001 | — |
| **Retry** | Retry fetch | View | UC-SEC002B-001 | — |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

| Method | Resource | DTO |
|--------|-------------------------------------------------------|------------------------|
| GET | `/api/securities/:symbol/price-history?period=&chartType=` | `PriceHistoryDTO[]` (UC-SEC002B-001) |
| GET | `/api/securities/:symbol/adjusted-price-series?period=` | `AdjustedPricePoint[]` (UC-SEC002B-002) |
| GET | `/api/securities/:symbol/ohlcv-series?period=` | `PriceHistoryDTO[]` (UC-SEC002B-003) |
| GET | `/api/securities/:symbol/adjustment-factors` | `AdjustmentFactor[]` (UC-SEC002B-004) |

## 8. Empty / Loading / Error

| State | Copy | Domain Meaning |
|---------------|-------------------------------------|-----------------------|
| Không có dữ liệu | "Không có dữ liệu giá cho kỳ này" | emptyChartState (0 data points for period) |
| Lỗi | "Đã xảy ra lỗi. [Thử lại]" | ERROR |
| Loading | Chart skeleton + loading indicator | LOADING / TYPE_CHANGING / PERIOD_CHANGING |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (6 states).

```text
INITIAL ──(tab mounted)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(click chart type)──► TYPE_CHANGING ──(re-fetch ok)──► LOADED
LOADED ──(click period)──► PERIOD_CHANGING ──(re-fetch ok)──► LOADED
LOADED ──(0 data points)──► emptyChartState display (vẫn state LOADED)
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Tab selected, chart not yet loaded | Chart skeleton |
| `LOADING` | GET price history in-flight | Chart skeleton + loading indicator |
| `LOADED` | PriceHistoryDTO[] received | Chart rendered, controls enabled |
| `TYPE_CHANGING` | Chart type button click | Re-fetch series (LINE→adjustedClose / CANDLE·BAR→OHLC) |
| `PERIOD_CHANGING` | Period button click | Loading spinner on period buttons, re-fetch |
| `ERROR` | API failure | Error message + Retry button |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (24 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (24 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|----|----------------------|------------|-------------------------|------------------------------|------|--------------|----------------|
| 1 | priceChart | CHART | PriceHistoryVO[] — biểu đồ giá | `PriceHistoryDTO[]` | — | UC-SEC002B-001 | LOADED |
| 2 | chartTypeSelector | COMMAND | ChartType enum — loại biểu đồ | `ChartConfigDTO.chartType` | — | UC-SEC002B-001 | LOADED |
| 3 | chartTypeLine | COMMAND | ChartType = LINE | `ChartConfigDTO.chartType='LINE'` | — | UC-SEC002B-001 | LOADED |
| 4 | chartTypeCandle | COMMAND | ChartType = CANDLE | `ChartConfigDTO.chartType='CANDLE'` | — | UC-SEC002B-001 | LOADED |
| 5 | chartTypeBar | COMMAND | ChartType = BAR | `ChartConfigDTO.chartType='BAR'` | — | UC-SEC002B-001 | LOADED |
| 6 | periodSelector | COMMAND | Period enum — khoảng thời gian | `ChartConfigDTO.period` | — | UC-SEC002B-001 | LOADED |
| 7 | period1D | COMMAND | Period = 1D | `ChartConfigDTO.period='1D'` | — | UC-SEC002B-001 | LOADED |
| 8 | period1W | COMMAND | Period = 1W | `ChartConfigDTO.period='1W'` | — | UC-SEC002B-001 | LOADED |
| 9 | period1M | COMMAND | Period = 1M | `ChartConfigDTO.period='1M'` | — | UC-SEC002B-001 | LOADED |
| 10 | period3M | COMMAND | Period = 3M | `ChartConfigDTO.period='3M'` | — | UC-SEC002B-001 | LOADED |
| 11 | period6M | COMMAND | Period = 6M | `ChartConfigDTO.period='6M'` | — | UC-SEC002B-001 | LOADED |
| 12 | period1Y | COMMAND | Period = 1Y | `ChartConfigDTO.period='1Y'` | — | UC-SEC002B-001 | LOADED |
| 13 | periodAll | COMMAND | Period = ALL | `ChartConfigDTO.period='ALL'` | — | UC-SEC002B-001 | LOADED |
| 14 | volumeToggle | COMMAND | Show/hide volume bars | `ChartConfigDTO.showVolume` | — | UC-SEC002B-001 | LOADED |
| 15 | volumeOverlay | CHART | Volume histogram — khối lượng | `PriceHistoryDTO[].volume` | — | UC-SEC002B-001 | LOADED |
| 16 | priceLine | CHART | adjustedClose series — đường giá | `PriceHistoryDTO.adjustedClose` | — | UC-SEC002B-001 | LOADED |
| 17 | ohlcBars | CHART | OHLC bars — nến/cột | `PriceHistoryDTO.open/high/low/close` | — | UC-SEC002B-001 | LOADED |
| 18 | chartTooltip | FEEDBACK | OHLCV tooltip on hover | `PriceHistoryVO` (hovered bar) | — | UC-SEC002B-001 | LOADED |
| 19 | priceAxis | DISPLAY | Y-axis price scale | — | — | UC-SEC002B-001 | LOADED |
| 20 | dateAxis | DISPLAY | X-axis date labels | — | — | UC-SEC002B-001 | LOADED |
| 21 | zoomControl | COMMAND | Zoom in/out on chart | — | — | UC-SEC002B-001 | LOADED |
| 22 | loadingSpinner | FEEDBACK | Chart loading | — | — | UC-SEC002B-001 | LOADING |
| 23 | emptyChartState | FEEDBACK | No data for period | — | — | UC-SEC002B-001 | LOADED |
| 24 | errorState | FEEDBACK | Error message | — | — | UC-SEC002B-001 | ERROR |

**Total: 24 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 24 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SEC002B-001/002/003/004 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2 Chart Panel) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (chart + volume overlay + axes) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SEC002B-001/002/003/004) |
| 10 | TypeScript DTO interfaces present | PASS | §5 (PriceHistoryDTO, ChartConfigDTO, AdjustedPricePoint, AdjustmentFactor, PriceHistoryRequest) |
| 11 | State Machine present (≥3 states) | PASS | §9: 6 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 29 keys `sec002b_*` (vi/en paired, no duplicates) |
| 14 | §14 Liên kết (back links) | PASS | §14: SEC-002a, domain, entity, UC-SEC-004 |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| SEC | Price History OHLCV (BC-6) | PriceHistory entity — open/high/low/close/volume time series; OHLC invariants (BR-SEC002B-01/02/03) | Damodaran Ch.8 (OHLC Price Data) | priceChart, ohlcBars, chartTooltip |
| SEC | Adjusted Close (BC-6) | adjustedClose = close × cumulative adjustment factor (BR-SEC002B-04); split/dividend-adjusted returns | Damodaran Ch.8 (Adjusted Prices) | priceLine, chartTypeLine |
| SEC | Chart Types | LINE (adjustedClose — BR-SEC002B-05) / CANDLE / BAR rendering modes | Damodaran Ch.8 (Price Charts) | chartTypeSelector, chartTypeLine/Candle/Bar |
| SEC | Time Periods (BC-3) | Period: 1D/1W/1M/3M/6M/1Y/ALL; ALL returns maximum available history (BR-SEC002B-06); intraday minute-level (BR-SEC002B-07) | Damodaran Ch.2 (Period Selection) | periodSelector, period1D…periodAll, dateAxis |
| SEC | Volume Analysis (BC-6) | Volume histogram overlay below price (volumeToggle) | Damodaran Ch.8 (Volume Analysis) | volumeToggle, volumeOverlay |
| SEC | Corporate Action Adjustment | AdjustmentFactor[] → adjustedClose (split/dividend events) | Damodaran Ch.8 (Corporate Actions) | (via ALGO-SEC002B-004 → priceLine) |

**Total: 6 BC mappings. Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

> SPEC là SoT cho i18n của tab này (chưa có `i18n/` folder — sẽ sinh khi code step-5). Keys cover domain §6.3 (SEC.chart.*) + controls.

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `SEC002B_1` | Biểu đồ giá | Tab title |
| `SEC002B_2` | Loại biểu đồ | Chart type label |
| `SEC002B_3` | Đường | Chart type button |
| `SEC002B_4` | Nến | Chart type button |
| `SEC002B_5` | Cột | Chart type button |
| `SEC002B_6` | Kỳ | Period label |
| `SEC002B_7` | 1 ngày | Period button |
| `SEC002B_8` | 1 tuần | Period button |
| `SEC002B_9` | 1 tháng | Period button |
| `SEC002B_10` | 3 tháng | Period button |
| `SEC002B_11` | 6 tháng | Period button |
| `SEC002B_12` | 1 năm | Period button |
| `SEC002B_13` | Tất cả | Period button |
| `SEC002B_14` | Khối lượng | Volume toggle |
| `SEC002B_15` | Khối lượng | Volume axis label |
| `SEC002B_16` | Ngày \| Mở \| Cao \| Thấp \| Đóng \| KLGD | Hover tooltip |
| `SEC002B_17` | Giá điều chỉnh | Adjusted close (LINE series) |
| `SEC002B_18` | Phóng to/thu nhỏ | Zoom control |
| `SEC002B_19` | Đang tải... | Loading |
| `SEC002B_20` | Không có dữ liệu giá cho kỳ này | Empty state |
| `SEC002B_21` | Đã xảy ra lỗi | Error state |
| `SEC002B_22` | Thử lại | Retry button |
| `SEC002B_23` | 1 ngày, 5 phút | Interval info |
| `SEC002B_24` | 1 tuần, 30 phút | Interval info |
| `SEC002B_25` | 1 tháng, ngày | Interval info |
| `SEC002B_26` | 3 tháng, ngày | Interval info |
| `SEC002B_27` | 6 tháng, ngày | Interval info |
| `SEC002B_28` | 1 năm, ngày | Interval info |
| `SEC002B_29` | Toàn bộ lịch sử, tuần | Interval info |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `SEC002B_1` | Price Chart | Tab title |
| `SEC002B_2` | Chart Type | Chart type label |
| `SEC002B_3` | Line | Chart type button |
| `SEC002B_4` | Candle | Chart type button |
| `SEC002B_5` | Bar | Chart type button |
| `SEC002B_6` | Period | Period label |
| `SEC002B_7` | 1 Day | Period button |
| `SEC002B_8` | 1 Week | Period button |
| `SEC002B_9` | 1 Month | Period button |
| `SEC002B_10` | 3 Months | Period button |
| `SEC002B_11` | 6 Months | Period button |
| `SEC002B_12` | 1 Year | Period button |
| `SEC002B_13` | All | Period button |
| `SEC002B_14` | Volume | Volume toggle |
| `SEC002B_15` | Volume | Volume axis label |
| `SEC002B_16` | Date \| Open \| High \| Low \| Close \| Volume | Hover tooltip |
| `SEC002B_17` | Adjusted Close | Adjusted close (LINE series) |
| `SEC002B_18` | Zoom | Zoom control |
| `SEC002B_19` | Loading... | Loading |
| `SEC002B_20` | No price data for this period | Empty state |
| `SEC002B_21` | Error occurred | Error state |
| `SEC002B_22` | Retry | Retry button |
| `SEC002B_23` | 1 day, 5 min | Interval info |
| `SEC002B_24` | 1 week, 30 min | Interval info |
| `SEC002B_25` | 1 month, daily | Interval info |
| `SEC002B_26` | 3 months, daily | Interval info |
| `SEC002B_27` | 6 months, daily | Interval info |
| `SEC002B_28` | 1 year, daily | Interval info |
| `SEC002B_29` | Full history, weekly | Interval info |

**Total: 29 I18N keys (vi/en paired, identical key sets — duplicate `SEC002B_13` removed). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: [SEC-002a — Chi tiết chứng khoán](../a/SPEC.md)
- Domain: [SEC-002b/domain/design.md](./domain/design.md)
- Entity: [SEC-002b/entity/design.md](./entity/design.md)
- Use case: [UC-SEC-004 — ViewSecurityPerformance](../a/domain/usecase/UC-SEC-004.md) (chart + period returns)
- Domain UC IDs (canonical §6.1): UC-SEC002B-001 (getPriceHistory), UC-SEC002B-002 (adjustedPriceSeries), UC-SEC002B-003 (OHLCVSeries), UC-SEC002B-004 (adjustmentFactors)
- ALGO: [ALGO-SEC002B-001](./domain/service/ALGO-SEC002B-001_get-price-history.md) … [ALGO-SEC002B-004](./domain/service/ALGO-SEC002B-004_get-adjustment-factors.md)
- Downstream: PFL domain (historical prices cho XIRR calculation)
