# SEC-002 — Chi tiết chứng khoán

|              |                                                          |
|--------------|----------------------------------------------------------|
| **Loại**     | Main                                                     |
| **Phân hệ**  | SEC                                                      |
| **Parent**    | [SEC-001a](../001/a/SPEC.md)                             |
| **Menu**      | Chứng khoán                                             |
| **Priority**  | P1                                                       |
| **Độ chín**  | A                                                        |
| **Screen Type** | S2 — Detail + Tabs                                 |
| **Pattern**   | SDL-A rút gọn / T2 (Detail + Tabs)                       |
| **Bounded Context** | Market Data (Supporting — Core Reference Data)     |

---

## §1 Mục đích

Xem chi tiết một chứng khoán — KPI strip (giá, thay đổi, KLGD, vốn hóa — BC-6), 4 tab (Tổng quan / Biểu đồ / Thống kê / Sự kiện DN), bid/ask, beta, 52W, cổ tức. Entry point để nhà đầu tư đánh giá trong 2 click.

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết một chứng khoán với giá, biểu đồ, thống kê và hành động thêm/bỏ khỏi watchlist**, để **đánh giá giá trị và đưa ra quyết định đầu tư trong vòng 2 click**.

## §3 Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SEC-001 | Click dòng chứng khoán | SEC-002 |
| SEC-003 | Click chi tiết trong watchlist | SEC-002 |
| Deep-link | `/securities/:symbol` (VD: `/securities/VNM`) | SEC-002 |

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2** — Detail-centric: Z-CMD [← Back] + context + badges + [☆/★ Watchlist], Z-SUB KPI strip, Z-WORK tab bar (4 tabs) + tab panels. Detail tách từ master SEC-001. Phù hợp vì task = xem chi tiết 1 CK với 4 facet, không có master list bên trong.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A rút gọn (Master-detail, detail half)
- **Type**: T2 (Detail + Tabs)
- **Primary Task**: Xem chi tiết CK: KPI market data (BC-6) + valuation (BC-6) + beta (BC-15) + 4 tabs (Tổng quan inline / Biểu đồ → SEC-002b / Thống kê inline / Sự kiện DN inline); [☆/★ Watchlist] (UC-SEC-001/002)
- **Why this pattern**: Detail screen của cặp master-detail SDL-A (master = SEC-001). Tab bar 4 facet trong Z-WORK (R07). KPI strip ở Z-SUB (R08). Market data read-only (BR-SEC-006).

### 4.2 Zone Allocation (full-screen)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [← Back] "VNM — Vinamilk" + badges [HOSE] [FMCG] [Cổ phiếu] + [☆ Watchlist] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Giá] [Thay đổi] [KLGD] [Vốn hóa] + secondary: Bid/Ask · Beta · 52W · Cổ tức | R08 |
| Z-WORK | Center | Tab bar (Tổng quan/Biểu đồ/Thống kê/Sự kiện DN) + tab panels | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D1 — Detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Quay lai]  "VNM — Vinamilk"        [HOSE] [FMCG] [Co phieu]  [☆ Watchlist] │
│   ↑ badges · ★ = in watchlist · ☆ = not in watchlist                          │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Gia: 85.000] [Thay doi: +0.59% 🟢] [KLGD: 2.5M] [Von hoa: 45.2T]      │
│ Bid 84.900 / Ask 85.100  ·  Beta 0.95  ·  52W: 72.000–98.500  ·  Co tuc 4.2% │
│ 🟢 = positive change · 🔴 = negative change                                    │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Tong quan ▼] | [Bieu do] | [Thong ke] | [Su kien DN]    ← tab strip      │
│                                                                              │
│ ┌─ TAB: TONG QUAN (default) ──────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ Key Statistics Grid:                                                          │    │
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │    │
│ │ │ Mo cua       │ │ Cao nhat     │ │ Thap nhat   │ │ Gia cua     │     │    │
│ │ │  84.500     │ │  85.500     │ │  84.200     │ │  84.450     │     │    │
│ │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │    │
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │    │
│ │ │ KLGD         │ │ KLGD TB      │ │ Von hoa     │ │ P/E         │     │    │
│ │ │  2.5M       │ │  3.1M       │ │  45.2T     │ │  18.5x     │     │    │
│ │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │    │
│ │ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐     │    │
│ │ │ P/B          │ │ P/S          │ │ EV/EBITDA   │ │ EPS         │     │    │
│ │ │   3.2x      │ │   2.1x      │ │  12.4x     │ │  4.594     │     │    │
│ │ └──────────────┘ └──────────────┘ └──────────────┘ └──────────────┘     │    │
│ │                                                                              │    │
│ │ Gioi thieu: Vinamilk la cong ty sua lon nhat Viet Nam...                      │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: BIEU DO ──────────────────────────────────────────────────────────┐    │
│ │ SEC-002b (lazy-loaded) → see SEC-002B SPEC                             │    │
│ │ Price chart: candlestick / line · time range: 1D/1W/1M/3M/6M/1Y/All │    │
│ │ Chart tab loaded on demand (not on parent mount)                          │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: THONG KE ────────────────────────────────────────────────────────┐    │
│ │ Valuation: P/E · P/B · P/S · EV/EBITDA                                   │    │
│ │ Profitability: Bien LN rong · ROE · ROA · ROIC                           │    │
│ │ Financial Health: No/Von · He so thanh toan                                │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: SU KIEN DN ──────────────────────────────────────────────────────┐    │
│ │ [Cot tuc ▼] [Tach CP] [Quyen mua] [Sap nhap] [Tach DN]                │    │
│ │ CorporateActionType filter chips                                           │    │
│ │ List: Ngay | Loai | Chi tiet | Ma thuc hien | Gia tri                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🟢 Thay doi positive → green
- 🔴 Thay doi negative → red
- ★ = in watchlist · ☆ = not in watchlist → toggle on click
- Bid/Ask spread = visible always
- 52W = high/low over 52 weeks
- P/E, P/B, P/S = market multiples (BC-6)
- Chart tab = SEC-002B (lazy loaded, separate SPEC)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [←] | — | S | LOADED |
| securityHeader | Z-CMD | display | — | L | LOADED |
| exchangeBadge | Z-CMD | badge | — | S | LOADED |
| sectorBadge | Z-CMD | badge | — | S | LOADED |
| assetClassBadge | Z-CMD | badge | — | S | LOADED |
| watchlistToggle | Z-CMD | [☆/★] | — | S | LOADED |
| kpiCurrentPrice | Z-SUB | money | — | M | LOADED |
| kpiDayChange | Z-SUB | signed | — | M | LOADED |
| kpiDayChangePct | Z-SUB | pct | — | M | LOADED |
| kpiVolume | Z-SUB | number | — | M | LOADED |
| kpiMarketCap | Z-SUB | money | — | M | LOADED |
| bidAskDisplay | Z-SUB | display | — | M | LOADED |
| betaKpi | Z-SUB | number | — | S | LOADED |
| week52Range | Z-SUB | display | — | M | LOADED |
| dividendYieldKpi | Z-SUB | pct | — | S | LOADED |
| tabOverview | Z-WORK | [Tab] | — | M | LOADED |
| tabChart | Z-WORK | [Tab] | — | M | LOADED |
| tabStats | Z-WORK | [Tab] | — | M | LOADED |
| tabCorporate | Z-WORK | [Tab] | — | M | LOADED |
| overviewGrid | Z-WORK | grid | — | XL | LOADED (tabOverview) |
| chartPanel | Z-WORK | chart | — | XL | LOADED (tabChart) |
| statsGrid | Z-WORK | grid | — | XL | LOADED (tabStats) |
| corporateActionsList | Z-WORK | table | — | XL | LOADED (tabCorporate) |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| errorState | Z-WORK | banner | — | — | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate back | — | SEC-001 | — |
| watchlistToggle | click | toggle watchlist | UC-SEC-001/002 (SEC-001 domain) | LOADED | `WatchlistToggled` |
| tabOverview | click | show overview | — | LOADED | — |
| tabChart | click | load chart tab | UC-SEC002A-002 / UC-SEC-004 | LOADING → LOADED | `ChartTabLoaded` |
| tabStats | click | show statistics | UC-SEC002A-003 | LOADED | — |
| tabCorporate | click | show corporate actions | UC-SEC002A-005 | LOADED | — |
| retryBtn | click | refetch data | UC-SEC002A-001 | LOADING | — |

### 4.6 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| kpiCurrentPrice | ALGO-SEC-002 | `SecurityDetailDTO.currentPrice` |
| kpiDayChange | ALGO-SEC-002 | `SecurityDetailDTO.dayChange` |
| kpiDayChangePct | ALGO-SEC-003 | `SecurityDetailDTO.dayChangePercent` |
| kpiVolume | ALGO-SEC-002 | `SecurityDetailDTO.volume` |
| kpiMarketCap | ALGO-SEC-003 | `ValuationMetricsDTO.marketCap` |
| bidAskDisplay | ALGO-SEC-004 | `QuoteDTO.bid`, `QuoteDTO.ask` |
| betaKpi | ALGO-SEC-005 | `SecurityDetailDTO.beta` |
| week52Range | ALGO-SEC-002 | `SecurityDetailDTO.week52High`, `week52Low` |
| overviewGrid | ALGO-SEC-003 | `SecurityDetailDTO` (open, high, low, pe, pb, ps, etc.) |
| statsGrid | ALGO-SEC-003 | `SecurityStatisticsDTO` |
| corporateActionsList | ALGO-SEC-006 | `CorporateActionDTO[]` |
| chartPanel | ALGO-SEC-007 (SEC-002b) | `PriceHistoryDTO[]` |

---

## §5 Trường & control

```typescript
// === SecurityDetailDTO (UC-SEC002A-001) — aligned with domain Security entity ===
interface SecurityDetailDTO {
    // Identity
    id: string;
    symbol: string;           // "VNM"
    name: string;             // "Vinamilk"
    description: string;      // About Company

    // Classification
    exchangeId: string;       // 'HOSE' | 'HNX' | 'UPCOM'
    sectorId: string;         // "FMCG"
    assetClassId: AssetClass; // 'STOCK' | 'BOND' | 'ETF' | 'FUND' | 'DERIVATIVE'

    // Price (live) — BC-6
    currentPrice: number;     // BR-SEC002A-01: > 0
    dayChange: number;        // absolute change
    dayChangePercent: number; // BR-SEC002A-07: (currentPrice − previousClose) / previousClose × 100
    previousClose: number;
    open: number;
    high: number;             // BR-SEC002A-03: high ≥ low
    low: number;

    // Volume
    volume: number;           // BR-SEC002A-04: ≥ 0
    avgVolume: number;        // 20-day average

    // Valuation (BC-6)
    pe: number;               // BR-SEC002A-05: valid only when eps > 0
    pb: number;
    ps: number;
    eps: number;
    evEbitda: number;
    marketCap: number;        // BR-SEC002A-06: shares outstanding × currentPrice
    enterpriseValue: number;

    // Trading
    beta: number;             // BC-15 — BR-SEC002A-08: Damodaran industry averages
    week52High: number;
    week52Low: number;
    dividendYield: number;
    annualDividend: number;
    payoutRatio: number;

    // Bid/Ask — BC-6
    bid: number;
    ask: number;              // BR-SEC002A-02: bid < ask
    bidSize: number;
    askSize: number;

    // Watchlist (from SEC-001 domain Watchlist)
    isInWatchlist: boolean;

    // Audit
    updatedAt: string;        // ISO datetime
    tradingDate: string;      // ISO date
}

type AssetClass = 'STOCK' | 'BOND' | 'ETF' | 'FUND' | 'DERIVATIVE';

// === ValuationMetricsDTO (UC-SEC002A-004) ===
interface ValuationMetricsDTO {
    pe: number;
    pb: number;
    ps: number;
    evEbitda: number;
    marketCap: number;
    enterpriseValue: number;
    eps: number;
}

// === SecurityStatisticsDTO (UC-SEC002A-003) ===
interface SecurityStatisticsDTO {
    // Profitability
    profitMargin: number;
    operatingMargin: number;
    roe: number;
    roa: number;
    roic: number;
    // Financial health
    debtEquity: number;
    currentRatio: number;
    quickRatio: number;
    totalDebt: number;
    totalCash: number;
    totalAssets: number;
}

// === CorporateActionDTO (UC-SEC002A-005) ===
interface CorporateActionDTO {
    id: string;
    securityId: string;
    type: CorporateActionType;  // 'DIVIDEND' | 'STOCK_SPLIT' | 'RIGHTS_ISSUE' | 'MERGER' | 'SPINOFF'
    date: string;
    description: string;
}

// === PriceHistoryDTO (UC-SEC002A-002 — Chart tab SEC-002b) ===
interface PriceHistoryDTO {
    date: string;
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    adjustedClose: number;   // BR-SEC-004: dividend/split-adjusted
}

// === QuoteDTO (UC-SEC002A-006 — real-time) ===
interface QuoteDTO {
    securityId: string;
    bid: number;
    ask: number;
    bidSize: number;
    askSize: number;
    timestamp: string;
}
```

## §6 Hành động

| Nút | Kết quả | Quyền | Use Case |
|---------------|----------------------------------|-------|------------|
| **← Back** | Navigate SEC-001 | View | UC-SEC002A-001 |
| **☆/★ Watchlist** | Add/Remove watchlist | Edit | UC-SEC-001 / UC-SEC-002 (SEC-001 domain) |
| **Tab Tổng quan** | Show Overview tab | View | UC-SEC002A-001 |
| **Tab Biểu đồ** | Load + show Chart tab (SEC-002b) | View | UC-SEC002A-002 / UC-SEC-004 |
| **Tab Thống kê** | Show Statistics tab | View | UC-SEC002A-003 |
| **Tab Sự kiện DN** | Show Corporate Actions tab | View | UC-SEC002A-005 |
| **Retry** | Retry data fetch | View | UC-SEC002A-001 |

## §7 API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.2 Result DTO

| Method | Resource | DTO |
|--------|-------------------------------------------------|------------------------|
| GET | `/api/securities/:symbol` | `SecurityDetailDTO` (UC-SEC002A-001) |
| GET | `/api/securities/:symbol/price-history?period=` | `PriceHistoryDTO[]` (UC-SEC002A-002) |
| GET | `/api/securities/:symbol/statistics` | `SecurityStatisticsDTO` (UC-SEC002A-003) |
| GET | `/api/securities/:symbol/valuation` | `ValuationMetricsDTO` (UC-SEC002A-004) |
| GET | `/api/securities/:symbol/corporate-actions` | `CorporateActionDTO[]` (UC-SEC002A-005) |
| WS | `/ws/quote/:symbol` | `QuoteDTO` (UC-SEC002A-006 subscribeQuote) |
| POST | `/api/watchlist` | `WatchlistItemDTO` |
| DELETE | `/api/watchlist/:securityId` | void |

### Request DTO

```typescript
interface SecurityDetailRequest {
    symbol: string;   // URL param :symbol
}

// Watchlist add (SEC-001 domain)
interface AddToWatchlistRequest {
    securityId: string;
    symbol: string;
}

// Watchlist remove
// DELETE /api/watchlist/:securityId — no body
```

## §8 Empty / Error states

| State | UX |
|-------------|---------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: KPI strip (4 cards) + tab bar skeleton. Header visible. |
| **Empty** | "Không tìm thấy chứng khoán" — if security not found (NOT_FOUND). |
| **Error** | StatusMessage alert + retry button. Does not cover full-width toolbar. |

## §9 State Machine

> Canonical: `./domain/design.md` §7 Domain State (6 states).

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: page mount
    LOADING --> LOADED: GET ok
    LOADING --> ERROR: API fail
    ERROR --> LOADING: retry
    LOADED --> PRICE_UPDATING: live quote
    PRICE_UPDATING --> LOADED: quote ok
    LOADED --> TAB_SWITCHING: click tab
    TAB_SWITCHING --> LOADED: tab content ok
    INITIAL --> NOT_FOUND: symbol not found
    NOT_FOUND --> LOADED: (emptyState variant)
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Page mount | Skeleton KPI strip + tab bar |
| `LOADING` | GET security + statistics in-flight | Skeleton loaders |
| `LOADED` | SecurityDetailDTO received | KPI strip + tabs + Overview content |
| `PRICE_UPDATING` | Live quote update in-flight | KPI strip partial update |
| `TAB_SWITCHING` | Click tab | Lazy load tab content |
| `ERROR` | API failure | Error message + Retry button |
| `NOT_FOUND` | Symbol not found | Empty state message |

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (28 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (28 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|----|----------------------|------------|-------------------------|------------------------------|------|--------------|----------------|
| 1 | securityHeader | DISPLAY | Security.name — tên CK | `SecurityDTO.name` | — | UC-SEC002A-001 | LOADED |
| 2 | symbolBadge | DISPLAY | Security.symbol — mã CK | `SecurityDTO.symbol` | — | UC-SEC002A-001 | LOADED |
| 3 | exchangeBadge | DISPLAY | Security.exchangeId — sàn | `SecurityDTO.exchangeId` | — | UC-SEC002A-001 | LOADED |
| 4 | currentPrice | DISPLAY | Security.currentPrice — giá hiện tại | `SecurityDTO.currentPrice` | — | UC-SEC002A-001 | LOADED |
| 5 | dayChange | DISPLAY | Security.dayChange — thay đổi ngày | `SecurityDTO.dayChange` | — | UC-SEC002A-001 | LOADED |
| 6 | dayChangePercent | DISPLAY | Security.dayChangePercent — % thay đổi | `SecurityDTO.dayChangePercent` | — | UC-SEC002A-001 | LOADED |
| 7 | changePositive | STATUS | dayChange > 0 — xanh | `SecurityDTO.dayChange > 0` | — | UC-SEC002A-001 | LOADED |
| 8 | changeNegative | STATUS | dayChange < 0 — đỏ | `SecurityDTO.dayChange < 0` | — | UC-SEC002A-001 | LOADED |
| 9 | kpiStrip | DISPLAY | KPI summary bar — strip KPIs | — | — | UC-SEC002A-001 | LOADED |
| 10 | openPrice | DISPLAY | Security.open — giá mở cửa | `SecurityDTO.open` | — | UC-SEC002A-001 | LOADED |
| 11 | highPrice | DISPLAY | Security.high — giá cao nhất | `SecurityDTO.high` | — | UC-SEC002A-001 | LOADED |
| 12 | lowPrice | DISPLAY | Security.low — giá thấp nhất | `SecurityDTO.low` | — | UC-SEC002A-001 | LOADED |
| 13 | volumeKpi | DISPLAY | Security.volume — khối lượng | `SecurityDTO.volume` | — | UC-SEC002A-001 | LOADED |
| 14 | marketCapKpi | DISPLAY | ValuationMetrics.marketCap — vốn hóa | `ValuationMetricsDTO.marketCap` | — | UC-SEC002A-003 | LOADED |
| 15 | peKpi | DISPLAY | ValuationMetrics.PE — P/E | `ValuationMetricsDTO.pe` | — | UC-SEC002A-003 | LOADED |
| 16 | pbKpi | DISPLAY | ValuationMetrics.PB — P/B | `ValuationMetricsDTO.pb` | — | UC-SEC002A-003 | LOADED |
| 17 | tabsOverview | COMMAND | Tab: Tổng quan | — | — | — | LOADED |
| 18 | tabsChart | COMMAND | Tab: Biểu đồ | — | — | — | LOADED |
| 19 | tabsStats | COMMAND | Tab: Chỉ số | — | — | — | LOADED |
| 20 | tabsCorporate | COMMAND | Tab: Sự kiện | — | — | — | LOADED |
| 21 | sectorBadge | DISPLAY | Security.sectorId — ngành | `SecurityDTO.sectorId` | — | UC-SEC002A-001 | LOADED |
| 22 | assetClassBadge | DISPLAY | Security.assetClassId — loại TS | `SecurityDTO.assetClassId` | — | UC-SEC002A-001 | LOADED |
| 23 | dividendYieldKpi | DISPLAY | Security.dividendYield — tỷ lệ cổ tức | `SecurityDTO.dividendYield` | — | UC-SEC002A-001 | LOADED |
| 24 | betaKpi | DISPLAY | Security.beta — hệ số beta | `SecurityDTO.beta` | — | UC-SEC002A-001 | LOADED |
| 25 | week52Range | DISPLAY | Security.week52High/Low — 52 tuần | `SecurityDTO.week52High`, `week52Low` | — | UC-SEC002A-001 | LOADED |
| 26 | bidAskDisplay | DISPLAY | Quote.bid/ask — sàn/giá | `QuoteDTO.bid`, `QuoteDTO.ask` | — | UC-SEC002A-001 | LOADED |
| 27 | loadingSkeleton | FEEDBACK | KPI skeleton | — | — | UC-SEC002A-001 | LOADING |
| 28 | errorState | FEEDBACK | Error message | — | — | UC-SEC002A-001 | ERROR |

**Total: 28 items. Target: >= 10. Status: PASS.**

## §11 §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 28 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SEC002A-001/003 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (4-tab structure) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SEC-002/003/004/005) |
| 10 | TypeScript DTO interfaces present | PASS | §5 (SecurityDetailDTO, ValuationMetricsDTO, SecurityStatisticsDTO, CorporateActionDTO, PriceHistoryDTO, QuoteDTO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 7 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 67 keys `SEC002A_` (vi/en paired) |
| 14 | §14 Liên kết (back links) | PASS | §14: SEC-001a, SEC-002b, domain, entity, UCs |

**Checklist Result: 14/14 PASS**

---

## §12 §36D Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| SEC | Current Price (BC-6) | Security.currentPrice — live market price, > 0 (BR-SEC002A-01) | Damodaran Ch.8 (Market Prices) | currentPrice (#4), kpiCurrentPrice |
| SEC | Day Change (BC-6) | dayChange, dayChangePercent = (currentPrice − previousClose) / previousClose × 100 (BR-SEC002A-07) | Damodaran Ch.8 (Returns) | dayChange (#5), dayChangePercent (#6), changePositive/Negative (#7/8) |
| SEC | OHLC (BC-6) | open / high / low; high ≥ low (BR-SEC002A-03) | Damodaran Ch.8 (OHLC Data) | openPrice (#10), highPrice (#11), lowPrice (#12) |
| SEC | Volume (BC-6) | volume ≥ 0 (BR-SEC002A-04), avgVolume 20-day | Damodaran Ch.8 (Volume & Liquidity) | volumeKpi (#13), kpiVolume |
| SEC | Market Cap (BC-6) | marketCap = shares outstanding × currentPrice (BR-SEC002A-06) | Damodaran Ch.8 (Market Capitalization) | marketCapKpi (#14), kpiMarketCap |
| SEC | Valuation Multiples (BC-6) | P/E (valid only when EPS > 0 — BR-SEC002A-05), P/B, P/S, EV/EBITDA | Damodaran Ch.8 (Valuation Multiples) | peKpi (#15), pbKpi (#16), Tab Thống kê |
| SEC | Dividend (BC-6) | dividendYield, annualDividend, payoutRatio | Damodaran Ch.8 (Dividend Yield) | dividendYieldKpi (#23) |
| SEC | Beta (BC-15) | beta — sourced from Damodaran industry averages (BR-SEC002A-08) | Damodaran Ch.8 (Beta) | betaKpi (#24) |
| SEC | 52-Week Range (BC-6) | week52High / week52Low | Damodaran Ch.8 (Price History) | week52Range (#25) |
| SEC | Bid/Ask (BC-6) | bid < ask (BR-SEC002A-02), bidSize/askSize | Damodaran Ch.8 (Market Microstructure) | bidAskDisplay (#26) |

**Total: 10 BC mappings. Target: >= 5. Status: PASS.**

---

## §13 I18N Keys

```json
"SEC002A_1": "Chi tiet chung khoan"
```


> Keys match `./i18n/vi.json` + `./i18n/en.json` (structured bundle: fields / messages / sections / tabs / ENUM).

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `SEC002A_fields.symbol` | Mã | Header badge |
| `SEC002A_fields.name` | Tên | Header |
| `SEC002A_fields.currentPrice` | Giá hiện tại | KPI card |
| `SEC002A_fields.dayChange` | Thay đổi | KPI card |
| `SEC002A_fields.dayChangePercent` | % Thay đổi | KPI card |
| `SEC002A_fields.open` | Mở cửa | Metric |
| `SEC002A_fields.high` | Cao nhất | Metric |
| `SEC002A_fields.low` | Thấp nhất | Metric |
| `SEC002A_fields.close` | Đóng cửa | Metric |
| `SEC002A_fields.volume` | Khối lượng | KPI card / metric |
| `SEC002A_fields.avgVolume` | KLGD TB | Metric |
| `SEC002A_fields.marketCap` | Vốn hóa | KPI card |
| `SEC002A_fields.pe` | P/E | Metric |
| `SEC002A_fields.pb` | P/B | Metric |
| `SEC002A_fields.ps` | P/S | Metric |
| `SEC002A_fields.eps` | EPS | Metric |
| `SEC002A_fields.evEbitda` | EV/EBITDA | Metric |
| `SEC002A_fields.beta` | Beta | Metric |
| `SEC002A_fields.week52High` | 52W cao | Metric |
| `SEC002A_fields.week52Low` | 52W thấp | Metric |
| `SEC002A_fields.dividendYield` | Cổ tức | Metric |
| `SEC002A_fields.annualDividend` | Cổ tức năm | Metric |
| `SEC002A_fields.payoutRatio` | Tỷ lệ chi trả | Metric |
| `SEC002A_fields.exDividendDate` | Ngày không hưởng quyền | Metric |
| `SEC002A_fields.bid` | Giá mua | Bid/Ask display |
| `SEC002A_fields.ask` | Giá bán | Bid/Ask display |
| `SEC002A_fields.profitMargin` | Biên lợi nhuận | Stats tab |
| `SEC002A_fields.operatingMargin` | Biên hoạt động | Stats tab |
| `SEC002A_fields.roe` | ROE | Stats tab |
| `SEC002A_fields.roa` | ROA | Stats tab |
| `SEC002A_fields.roic` | ROIC | Stats tab |
| `SEC002A_fields.debtEquity` | Nợ/Vốn | Stats tab |
| `SEC002A_fields.currentRatio` | Hệ số thanh toán | Stats tab |
| `SEC002A_fields.quickRatio` | Hệ số thanh toán nhanh | Stats tab |
| `SEC002A_fields.totalDebt` | Tổng nợ | Stats tab |
| `SEC002A_fields.totalCash` | Tiền mặt | Stats tab |
| `SEC002A_fields.totalAssets` | Tổng tài sản | Stats tab |
| `SEC002A_messages.back` | Quay lại | Back button |
| `SEC002A_messages.buy` | Mua | Action |
| `SEC002A_messages.sell` | Bán | Action |
| `SEC002A_messages.addToWatchlist` | Thêm vào watchlist | Watchlist ☆ |
| `SEC002A_messages.removeFromWatchlist` | Xóa khỏi watchlist | Watchlist ★ |
| `SEC002A_messages.export` | Xuất Excel | Export |
| `SEC002A_messages.loading` | Đang tải... | Loading |
| `SEC002A_messages.error` | Đã xảy ra lỗi | Error |
| `SEC002A_messages.noData` | Không có dữ liệu | Empty |
| `SEC002A_sections.overview` | Tổng quan | Tab |
| `SEC002A_sections.chart` | Biểu đồ | Tab |
| `SEC002A_sections.statistics` | Thống kê | Tab |
| `SEC002A_sections.corporateActions` | Sự kiện DN | Tab |
| `SEC002A_sections.aboutCompany` | Giới thiệu | Section |
| `SEC002A_tabs.overview` | Overview | Tab (en label) |
| `SEC002A_tabs.chart` | Chart | Tab (en label) |
| `SEC002A_tabs.statistics` | Statistics | Tab (en label) |
| `SEC002A_tabs.corporateActions` | Corporate Actions | Tab (en label) |
| `SEC002A_ENUM.ASSET_CLASS.STOCK` | Cổ phiếu | Asset class badge |
| `SEC002A_ENUM.ASSET_CLASS.ETF` | ETF | Asset class badge |
| `SEC002A_ENUM.ASSET_CLASS.BOND` | Trái phiếu | Asset class badge |
| `SEC002A_ENUM.ASSET_CLASS.FUND` | Quỹ | Asset class badge |
| `SEC002A_ENUM.EXCHANGE.HOSE` | HOSE | Exchange badge |
| `SEC002A_ENUM.EXCHANGE.HNX` | HNX | Exchange badge |
| `SEC002A_ENUM.EXCHANGE.UPCOM` | UPCOM | Exchange badge |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.DIVIDEND` | Cổ tức | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.STOCK_SPLIT` | Tách cổ phiếu | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.RIGHTS_ISSUE` | Quyền mua | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.MERGER` | Sáp nhập | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.SPINOFF` | Tách doanh nghiệp | Corporate action type |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `SEC002A_fields.symbol` | Symbol | Header badge |
| `SEC002A_fields.name` | Name | Header |
| `SEC002A_fields.currentPrice` | Current Price | KPI card |
| `SEC002A_fields.dayChange` | Change | KPI card |
| `SEC002A_fields.dayChangePercent` | Change % | KPI card |
| `SEC002A_fields.open` | Open | Metric |
| `SEC002A_fields.high` | High | Metric |
| `SEC002A_fields.low` | Low | Metric |
| `SEC002A_fields.close` | Close | Metric |
| `SEC002A_fields.volume` | Volume | KPI card / metric |
| `SEC002A_fields.avgVolume` | Avg Volume | Metric |
| `SEC002A_fields.marketCap` | Market Cap | KPI card |
| `SEC002A_fields.pe` | P/E | Metric |
| `SEC002A_fields.pb` | P/B | Metric |
| `SEC002A_fields.ps` | P/S | Metric |
| `SEC002A_fields.eps` | EPS | Metric |
| `SEC002A_fields.evEbitda` | EV/EBITDA | Metric |
| `SEC002A_fields.beta` | Beta | Metric |
| `SEC002A_fields.week52High` | 52W High | Metric |
| `SEC002A_fields.week52Low` | 52W Low | Metric |
| `SEC002A_fields.dividendYield` | Dividend Yield | Metric |
| `SEC002A_fields.annualDividend` | Annual Dividend | Metric |
| `SEC002A_fields.payoutRatio` | Payout Ratio | Metric |
| `SEC002A_fields.exDividendDate` | Ex-Dividend Date | Metric |
| `SEC002A_fields.bid` | Bid | Bid/Ask display |
| `SEC002A_fields.ask` | Ask | Bid/Ask display |
| `SEC002A_fields.profitMargin` | Profit Margin | Stats tab |
| `SEC002A_fields.operatingMargin` | Operating Margin | Stats tab |
| `SEC002A_fields.roe` | ROE | Stats tab |
| `SEC002A_fields.roa` | ROA | Stats tab |
| `SEC002A_fields.roic` | ROIC | Stats tab |
| `SEC002A_fields.debtEquity` | Debt/Equity | Stats tab |
| `SEC002A_fields.currentRatio` | Current Ratio | Stats tab |
| `SEC002A_fields.quickRatio` | Quick Ratio | Stats tab |
| `SEC002A_fields.totalDebt` | Total Debt | Stats tab |
| `SEC002A_fields.totalCash` | Total Cash | Stats tab |
| `SEC002A_fields.totalAssets` | Total Assets | Stats tab |
| `SEC002A_messages.back` | Back | Back button |
| `SEC002A_messages.buy` | Buy | Action |
| `SEC002A_messages.sell` | Sell | Action |
| `SEC002A_messages.addToWatchlist` | Add to watchlist | Watchlist ☆ |
| `SEC002A_messages.removeFromWatchlist` | Remove from watchlist | Watchlist ★ |
| `SEC002A_messages.export` | Export | Export |
| `SEC002A_messages.loading` | Loading... | Loading |
| `SEC002A_messages.error` | An error occurred | Error |
| `SEC002A_messages.noData` | No data | Empty |
| `SEC002A_sections.overview` | Overview | Tab |
| `SEC002A_sections.chart` | Chart | Tab |
| `SEC002A_sections.statistics` | Statistics | Tab |
| `SEC002A_sections.corporateActions` | Corporate Actions | Tab |
| `SEC002A_sections.aboutCompany` | About | Section |
| `SEC002A_tabs.overview` | Overview | Tab (en label) |
| `SEC002A_tabs.chart` | Chart | Tab (en label) |
| `SEC002A_tabs.statistics` | Statistics | Tab (en label) |
| `SEC002A_tabs.corporateActions` | Corporate Actions | Tab (en label) |
| `SEC002A_ENUM.ASSET_CLASS.STOCK` | Stock | Asset class badge |
| `SEC002A_ENUM.ASSET_CLASS.ETF` | ETF | Asset class badge |
| `SEC002A_ENUM.ASSET_CLASS.BOND` | Bond | Asset class badge |
| `SEC002A_ENUM.ASSET_CLASS.FUND` | Fund | Asset class badge |
| `SEC002A_ENUM.EXCHANGE.HOSE` | HOSE | Exchange badge |
| `SEC002A_ENUM.EXCHANGE.HNX` | HNX | Exchange badge |
| `SEC002A_ENUM.EXCHANGE.UPCOM` | UPCOM | Exchange badge |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.DIVIDEND` | Dividend | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.STOCK_SPLIT` | Stock Split | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.RIGHTS_ISSUE` | Rights Issue | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.MERGER` | Merger | Corporate action type |
| `SEC002A_ENUM.CORPORATE_ACTION_TYPE.SPINOFF` | Spinoff | Corporate action type |

**Total: 67 I18N keys (vi/en paired, identical key sets with SEC002A_ prefix). Target: >= 15. Status: PASS.**

---

## §14 Liên kết

- Parent: [SEC-001a — Tìm kiếm chứng khoán](../001/a/SPEC.md)
- Chart Tab (child): [SEC-002b — Biểu đồ Giá](./b/SPEC.md)
- Domain: [SEC-002a/domain/design.md](./domain/design.md)
- Entity: [SEC-002a/entity/design.md](./entity/design.md)
- Use cases: [UC-SEC-004 — ViewSecurityPerformance](./domain/usecase/UC-SEC-004.md) (Chart tab), [UC-SEC-005 — ViewMarketData](./domain/usecase/UC-SEC-005.md) (Market Data / bid-ask)
- Domain UC IDs (canonical §6.1): UC-SEC002A-001 (getSecurity), UC-SEC002A-002 (priceHistory), UC-SEC002A-003 (statistics), UC-SEC002A-004 (valuation), UC-SEC002A-005 (corporateActions), UC-SEC002A-006 (subscribeQuote)
- Watchlist: SEC-001 domain Watchlist entity (UC-SEC-001/002)
- Consumers: PFL-002c (currentPrice → Position.marketValue), SEC-003 (watchlist prices), TAX-001 (price → TaxLot.gainLoss)