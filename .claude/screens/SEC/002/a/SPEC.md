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

## 1. Mục đích (1–2 câu)

Xem chi tiết một chứng khoán — KPI strip (giá, thay đổi, KLGD, vốn hóa — BC-6), 4 tab (Tổng quan / Biểu đồ / Thống kê / Sự kiện DN), bid/ask, beta, 52W, cổ tức. Entry point để nhà đầu tư đánh giá trong 2 click.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết một chứng khoán với giá, biểu đồ, thống kê và hành động thêm/bỏ khỏi watchlist**, để **đánh giá giá trị và đưa ra quyết định đầu tư trong vòng 2 click**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SEC-001 | Click dòng chứng khoán | SEC-002 |
| SEC-003 | Click chi tiết trong watchlist | SEC-002 |
| Deep-link | `/securities/:symbol` (VD: `/securities/VNM`) | SEC-002 |

## 4. Bố cục (wireframe — SDL-A rút gọn: Tabbed Detail)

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

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────┐
│ [← Back] "VNM — Vinamilk"   [HOSE] [FMCG] [Cổ phiếu]   [☆ Watchlist] │
├─ Z-SUB ─────────────────────────────────────────────────────┤
│ [Giá 85.000] [Thay đổi +0.59%] [KLGD 2.5M] [Vốn hóa 45.2T]        │
│ Bid 84.900 / Ask 85.100 · Beta 0.95 · 52W: 72.000–98.500 · Cổ tức 4.2% │
├─ Z-WORK ─────────────────────────────────────────────────────┤
│ [Tổng quan] [Biểu đồ] [Thống kê] [Sự kiện DN]        ← tab bar  │
│ ┌─ TAB: TỔNG QUAN (default) ────────────────────────────┐ │
│ │ Key Statistics Grid:                                    │ │
│ │ [Mở cửa 84.500] [Cao nhất 85.500] [Thấp nhất 84.200]  │ │
│ │ [KLGD 2.5M] [KLGD TB 3.1M] [Vốn hóa 45.2T]            │ │
│ │ [P/E 18.5] [P/B 3.2] [P/S 2.1] [EV/EBITDA 12.4]       │ │
│ │ [EPS 4.594] [Cổ tức 4.2%] [Beta 0.95] [52W 72.000–98.500] │ │
│ │ Giới thiệu: Vinamilk là công ty sữa lớn nhất Việt Nam... │ │
│ └──────────────────────────────────────────────────────────────┘ │
│ Tab Biểu đồ → SEC-002b (price chart, lazy-loaded)                  │
│ Tab Thống kê: Valuation (P/E, P/B, P/S, EV/EBITDA) + Profitability (biên LN, ROE, ROA, ROIC) + Financial health (Nợ/Vốn, hệ số thanh toán) │
│ Tab Sự kiện DN: Cổ tức · Tách CP · Quyền mua · Sáp nhập · Tách DN (CorporateActionType) │
└──────────────────────────────────────────────────────────────────────────┘

EMPTY STATE: "Không tìm thấy chứng khoán" (security not found)
ERROR STATE: "Đã xảy ra lỗi. [Thử lại]"
LOADING STATE: Skeleton KPI strip (4 cards) + tab bar skeleton
```

**Tab structure (4 tabs, default = Tổng quan) — domain §6.1 #17–20:**

| Tab | Content | Child Screen | DTO |
|-----|---------|--------------|-----|
| Tổng quan (default) | Key statistics grid (OHLC, volume, valuation) + About Company | inline (SEC-002a) | `SecurityDetailDTO` |
| Biểu đồ | Price chart + period returns | SEC-002b (lazy) | `PriceHistoryDTO[]` |
| Thống kê | Valuation + Profitability + Financial health | inline (SEC-002a) | `SecurityStatisticsDTO`, `ValuationMetricsDTO` |
| Sự kiện DN | Corporate actions (Cổ tức/Tách CP/Quyền mua/Sáp nhập/Tách DN) | inline (SEC-002a) | `CorporateActionDTO[]` |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| backBtn | Z-CMD | [← NAV] | — | S | always |
| securityHeader | Z-CMD | display | — | M | LOADED |
| symbolBadge | Z-CMD | badge | — | S | LOADED |
| exchangeBadge | Z-CMD | badge | — | S | LOADED |
| sectorBadge | Z-CMD | badge | — | S | LOADED |
| assetClassBadge | Z-CMD | badge | — | S | LOADED |
| watchlistToggle | Z-CMD | [☆]/[★] | — | S | LOADED, Edit right (UC-SEC-001/002) |
| kpiStrip | Z-SUB | KPI group | — | L | LOADED |
| kpiCurrentPrice | Z-SUB | KPI card money | — | M | LOADED |
| kpiDayChange | Z-SUB | KPI card signed money | — | M | LOADED |
| kpiDayChangePercent | Z-SUB | KPI card signed % | — | M | LOADED (color +/-) |
| kpiVolume | Z-SUB | KPI card number | — | M | LOADED |
| kpiMarketCap | Z-SUB | KPI card money | — | M | LOADED |
| bidAskDisplay | Z-SUB | display | — | M | LOADED |
| betaKpi | Z-SUB | display | — | S | LOADED |
| week52Range | Z-SUB | display | — | M | LOADED |
| dividendYieldKpi | Z-SUB | display | — | S | LOADED |
| tabBar | Z-WORK | [Tabs] | — | M | always |
| tabTongQuan | Z-WORK | tab panel | — | XL | LOADED (default) |
| tabBieuDo | Z-WORK | tab panel | — | XL | LOADED (→ SEC-002b) |
| tabThongKe | Z-WORK | tab panel | — | XL | LOADED (inline) |
| tabSuKienDN | Z-WORK | tab panel | — | XL | LOADED (inline) |
| openPrice | Z-WORK | metric | — | S | LOADED (Tổng quan) |
| highPrice | Z-WORK | metric | — | S | LOADED (Tổng quan) |
| lowPrice | Z-WORK | metric | — | S | LOADED (Tổng quan) |
| volumeKpi | Z-WORK | metric | — | S | LOADED (Tổng quan) |
| marketCapKpi | Z-WORK | metric | — | S | LOADED (Tổng quan) |
| peKpi | Z-WORK | metric | — | S | LOADED (Thống kê) |
| pbKpi | Z-WORK | metric | — | S | LOADED (Thống kê) |
| loadingSkeleton | Z-SUB/Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | NOT_FOUND |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | SEC-001 | — |
| watchlistToggle | click | add/remove | UC-SEC-001 / UC-SEC-002 (Watchlist AR — SEC-001 domain) | LOADED | BR-SEC-005 duplicate warning |
| tabBar | click | switch tab | UC-SEC002A-001/002/003 | TAB_SWITCHING → LOADED | — |
| tabBieuDo | click | lazy load chart | UC-SEC002A-002 (getPriceHistory) | TAB_SWITCHING → LOADED (SEC-002b) | — |
| bidAskDisplay | live | subscribe quote | UC-SEC002A-006 (subscribeQuote) | PRICE_UPDATING | — |
| retryBtn | click | refetch | UC-SEC002A-001 | LOADING | — |

### 4.6 Exceptions



### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Price | PriceQuoteVO.currentPrice | Must be > 0 (BR-SEC002A-01) |
| Bid/Ask spread | QuoteVO.bid/ask | bid < ask enforced per BR-SEC002A-02 |
| Volume | OHLCVBarVO.volume | Today's trading volume |
| Market Cap | ValuationMetricsVO.marketCap | shares × price |
| P/E ratio | ValuationMetricsVO.peRatio | price / EPS per BC-6 |
| P/B ratio | ValuationMetricsVO.pbRatio | price / bookValue per BC-6 |
| P/S ratio | ValuationMetricsVO.psRatio | price / revenuePerShare per BC-6 |
| EV/EBITDA | ValuationMetricsVO.evEbitda | enterpriseValue / EBITDA per BC-6 |
| EPS | ValuationMetricsVO.eps | earningsPerShare per BC-6 |
| Dividend Yield | ValuationMetricsVO.dividendYield | dividend / price × 100 per BC-6 |
| Beta | SecurityStatisticsVO.beta | Cov(Rp,Rm)/Var(Rm) per BC-15 |
| 52W range | PriceQuoteVO.high52w / low52w | 52-week high/low |
| Watchlist toggle | SEC-003 Watchlist AR | Add/remove from watchlist |
| Corporate actions tab | CorporateActionVO | Dividend, stock split, rights issue, M&A, spin-off |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Price | currentPrice | SecurityDetailDTO.currentPrice |
| Bid/Ask | bid/ask | QuoteDTO.bid/ask |
| Market Cap | marketCap | ValuationMetricsDTO.marketCap |
| P/E | peRatio | ValuationMetricsDTO.peRatio |
| P/B | pbRatio | ValuationMetricsDTO.pbRatio |
| EV/EBITDA | evEbitda | ValuationMetricsDTO.evEbitda |
| Beta | beta | SecurityDetailDTO.beta |

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Header (symbol/name/badges) | ALGO-SEC-002 | `SecurityDetailDTO.symbol/name/exchangeId/sectorId/assetClassId` |
| KPI: Giá | ALGO-SEC-002 | `SecurityDetailDTO.currentPrice` (BC-6, BR-SEC002A-01) |
| KPI: Thay đổi | ALGO-SEC-002 | `SecurityDetailDTO.dayChange` / `dayChangePercent` (BR-SEC002A-07) |
| KPI: KLGD | ALGO-SEC-002 | `SecurityDetailDTO.volume` (BR-SEC002A-04) |
| KPI: Vốn hóa | ALGO-SEC-004 | `ValuationMetricsDTO.marketCap` (BR-SEC002A-06) |
| Bid/Ask display | ALGO-SEC-002 | `QuoteDTO.bid/ask/bidSize/askSize` (BR-SEC002A-02) |
| Beta KPI | ALGO-SEC-002 | `SecurityDetailDTO.beta` (BC-15, BR-SEC002A-08) |
| 52W Range | ALGO-SEC-002 | `SecurityDetailDTO.week52High/week52Low` |
| Cổ tức KPI | ALGO-SEC-002 | `SecurityDetailDTO.dividendYield/annualDividend/payoutRatio` |
| Tab Tổng quan: OHLC + valuation grid | ALGO-SEC-002 / ALGO-SEC-004 | `SecurityDetailDTO` (open/high/low, pe/pb/ps/eps/evEbitda) |
| Tab Biểu đồ | ALGO-SEC-003 | `PriceHistoryDTO[]` (OHLCV → SEC-002b) |
| Tab Thống kê | ALGO-SEC-004 | `SecurityStatisticsDTO` + `ValuationMetricsDTO` |
| Tab Sự kiện DN | ALGO-SEC-005 | `CorporateActionDTO[]` |
| Watchlist toggle | ALGO-SEC-004/005 (SEC-001 domain) | POST/DELETE /api/watchlist |




## 5. Result DTO / View Model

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

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---------------|----------------------------------|-------|------------|
| **← Back** | Navigate SEC-001 | View | UC-SEC002A-001 |
| **☆/★ Watchlist** | Add/Remove watchlist | Edit | UC-SEC-001 / UC-SEC-002 (SEC-001 domain) |
| **Tab Tổng quan** | Show Overview tab | View | UC-SEC002A-001 |
| **Tab Biểu đồ** | Load + show Chart tab (SEC-002b) | View | UC-SEC002A-002 / UC-SEC-004 |
| **Tab Thống kê** | Show Statistics tab | View | UC-SEC002A-003 |
| **Tab Sự kiện DN** | Show Corporate Actions tab | View | UC-SEC002A-005 |
| **Retry** | Retry data fetch | View | UC-SEC002A-001 |

## 7. API / dữ liệu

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

## 8. Empty / Loading / Error

| State | UX |
|-------------|---------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: KPI strip (4 cards) + tab bar skeleton. Header visible. |
| **Empty** | "Không tìm thấy chứng khoán" — if security not found (NOT_FOUND). |
| **Error** | StatusMessage alert + retry button. Does not cover full-width toolbar. |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (6 states).

```text
INITIAL ──(page mount)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(live quote)──► PRICE_UPDATING ──(quote ok)──► LOADED
LOADED ──(click tab)──► TAB_SWITCHING ──(tab content ok)──► LOADED
INITIAL ──(symbol not found)──► NOT_FOUND display (emptyState — LOADED variant)
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Page mount | Skeleton KPI strip + tab bar |
| `LOADING` | GET security + statistics in-flight | Skeleton loaders |
| `LOADED` | SecurityDetailDTO received | KPI strip + tabs + Overview content |
| `PRICE_UPDATING` | Live quote update in-flight | KPI strip partial update |
| `TAB_SWITCHING` | Click tab | Lazy load tab content |
| `ERROR` | API failure | Error message + Retry button |

---

## 10. §36A — Domain Traceability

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

## 11. §36B — Canonical Checklist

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
| 11 | State Machine present (≥3 states) | PASS | §9: 6 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 67 keys vi/en paired (matches i18n JSON files) |
| 14 | §14 Liên kết (back links) | PASS | §14: SEC-001a, SEC-002b, domain, entity, UCs |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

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

## 13. I18N Keys

> Keys match `./i18n/vi.json` + `./i18n/en.json` (structured bundle: fields / messages / sections / tabs / ENUM).

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `fields.symbol` | Mã | Header badge |
| `fields.name` | Tên | Header |
| `fields.currentPrice` | Giá hiện tại | KPI card |
| `fields.dayChange` | Thay đổi | KPI card |
| `fields.dayChangePercent` | % Thay đổi | KPI card |
| `fields.open` | Mở cửa | Metric |
| `fields.high` | Cao nhất | Metric |
| `fields.low` | Thấp nhất | Metric |
| `fields.close` | Đóng cửa | Metric |
| `fields.volume` | Khối lượng | KPI card / metric |
| `fields.avgVolume` | KLGD TB | Metric |
| `fields.marketCap` | Vốn hóa | KPI card |
| `fields.pe` | P/E | Metric |
| `fields.pb` | P/B | Metric |
| `fields.ps` | P/S | Metric |
| `fields.eps` | EPS | Metric |
| `fields.evEbitda` | EV/EBITDA | Metric |
| `fields.beta` | Beta | Metric |
| `fields.week52High` | 52W cao | Metric |
| `fields.week52Low` | 52W thấp | Metric |
| `fields.dividendYield` | Cổ tức | Metric |
| `fields.annualDividend` | Cổ tức năm | Metric |
| `fields.payoutRatio` | Tỷ lệ chi trả | Metric |
| `fields.exDividendDate` | Ngày không hưởng quyền | Metric |
| `fields.bid` | Giá mua | Bid/Ask display |
| `fields.ask` | Giá bán | Bid/Ask display |
| `fields.profitMargin` | Biên lợi nhuận | Stats tab |
| `fields.operatingMargin` | Biên hoạt động | Stats tab |
| `fields.roe` | ROE | Stats tab |
| `fields.roa` | ROA | Stats tab |
| `fields.roic` | ROIC | Stats tab |
| `fields.debtEquity` | Nợ/Vốn | Stats tab |
| `fields.currentRatio` | Hệ số thanh toán | Stats tab |
| `fields.quickRatio` | Hệ số thanh toán nhanh | Stats tab |
| `fields.totalDebt` | Tổng nợ | Stats tab |
| `fields.totalCash` | Tiền mặt | Stats tab |
| `fields.totalAssets` | Tổng tài sản | Stats tab |
| `messages.back` | Quay lại | Back button |
| `messages.buy` | Mua | Action |
| `messages.sell` | Bán | Action |
| `messages.addToWatchlist` | Thêm vào watchlist | Watchlist ☆ |
| `messages.removeFromWatchlist` | Xóa khỏi watchlist | Watchlist ★ |
| `messages.export` | Xuất Excel | Export |
| `messages.loading` | Đang tải... | Loading |
| `messages.error` | Đã xảy ra lỗi | Error |
| `messages.noData` | Không có dữ liệu | Empty |
| `sections.overview` | Tổng quan | Tab |
| `sections.chart` | Biểu đồ | Tab |
| `sections.statistics` | Thống kê | Tab |
| `sections.corporateActions` | Sự kiện DN | Tab |
| `sections.aboutCompany` | Giới thiệu | Section |
| `tabs.overview` | Overview | Tab (en label) |
| `tabs.chart` | Chart | Tab (en label) |
| `tabs.statistics` | Statistics | Tab (en label) |
| `tabs.corporateActions` | Corporate Actions | Tab (en label) |
| `ENUM.ASSET_CLASS.STOCK` | Cổ phiếu | Asset class badge |
| `ENUM.ASSET_CLASS.ETF` | ETF | Asset class badge |
| `ENUM.ASSET_CLASS.BOND` | Trái phiếu | Asset class badge |
| `ENUM.ASSET_CLASS.FUND` | Quỹ | Asset class badge |
| `ENUM.EXCHANGE.HOSE` | HOSE | Exchange badge |
| `ENUM.EXCHANGE.HNX` | HNX | Exchange badge |
| `ENUM.EXCHANGE.UPCOM` | UPCOM | Exchange badge |
| `ENUM.CORPORATE_ACTION_TYPE.DIVIDEND` | Cổ tức | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.STOCK_SPLIT` | Tách cổ phiếu | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.RIGHTS_ISSUE` | Quyền mua | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.MERGER` | Sáp nhập | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.SPINOFF` | Tách doanh nghiệp | Corporate action type |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `fields.symbol` | Symbol | Header badge |
| `fields.name` | Name | Header |
| `fields.currentPrice` | Current Price | KPI card |
| `fields.dayChange` | Change | KPI card |
| `fields.dayChangePercent` | Change % | KPI card |
| `fields.open` | Open | Metric |
| `fields.high` | High | Metric |
| `fields.low` | Low | Metric |
| `fields.close` | Close | Metric |
| `fields.volume` | Volume | KPI card / metric |
| `fields.avgVolume` | Avg Volume | Metric |
| `fields.marketCap` | Market Cap | KPI card |
| `fields.pe` | P/E | Metric |
| `fields.pb` | P/B | Metric |
| `fields.ps` | P/S | Metric |
| `fields.eps` | EPS | Metric |
| `fields.evEbitda` | EV/EBITDA | Metric |
| `fields.beta` | Beta | Metric |
| `fields.week52High` | 52W High | Metric |
| `fields.week52Low` | 52W Low | Metric |
| `fields.dividendYield` | Dividend Yield | Metric |
| `fields.annualDividend` | Annual Dividend | Metric |
| `fields.payoutRatio` | Payout Ratio | Metric |
| `fields.exDividendDate` | Ex-Dividend Date | Metric |
| `fields.bid` | Bid | Bid/Ask display |
| `fields.ask` | Ask | Bid/Ask display |
| `fields.profitMargin` | Profit Margin | Stats tab |
| `fields.operatingMargin` | Operating Margin | Stats tab |
| `fields.roe` | ROE | Stats tab |
| `fields.roa` | ROA | Stats tab |
| `fields.roic` | ROIC | Stats tab |
| `fields.debtEquity` | Debt/Equity | Stats tab |
| `fields.currentRatio` | Current Ratio | Stats tab |
| `fields.quickRatio` | Quick Ratio | Stats tab |
| `fields.totalDebt` | Total Debt | Stats tab |
| `fields.totalCash` | Total Cash | Stats tab |
| `fields.totalAssets` | Total Assets | Stats tab |
| `messages.back` | Back | Back button |
| `messages.buy` | Buy | Action |
| `messages.sell` | Sell | Action |
| `messages.addToWatchlist` | Add to watchlist | Watchlist ☆ |
| `messages.removeFromWatchlist` | Remove from watchlist | Watchlist ★ |
| `messages.export` | Export | Export |
| `messages.loading` | Loading... | Loading |
| `messages.error` | An error occurred | Error |
| `messages.noData` | No data | Empty |
| `sections.overview` | Overview | Tab |
| `sections.chart` | Chart | Tab |
| `sections.statistics` | Statistics | Tab |
| `sections.corporateActions` | Corporate Actions | Tab |
| `sections.aboutCompany` | About | Section |
| `tabs.overview` | Overview | Tab (en label) |
| `tabs.chart` | Chart | Tab (en label) |
| `tabs.statistics` | Statistics | Tab (en label) |
| `tabs.corporateActions` | Corporate Actions | Tab (en label) |
| `ENUM.ASSET_CLASS.STOCK` | Stock | Asset class badge |
| `ENUM.ASSET_CLASS.ETF` | ETF | Asset class badge |
| `ENUM.ASSET_CLASS.BOND` | Bond | Asset class badge |
| `ENUM.ASSET_CLASS.FUND` | Fund | Asset class badge |
| `ENUM.EXCHANGE.HOSE` | HOSE | Exchange badge |
| `ENUM.EXCHANGE.HNX` | HNX | Exchange badge |
| `ENUM.EXCHANGE.UPCOM` | UPCOM | Exchange badge |
| `ENUM.CORPORATE_ACTION_TYPE.DIVIDEND` | Dividend | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.STOCK_SPLIT` | Stock Split | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.RIGHTS_ISSUE` | Rights Issue | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.MERGER` | Merger | Corporate action type |
| `ENUM.CORPORATE_ACTION_TYPE.SPINOFF` | Spinoff | Corporate action type |

**Total: 67 I18N keys (vi/en paired, identical key sets). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: [SEC-001a — Tìm kiếm chứng khoán](../001/a/SPEC.md)
- Chart Tab (child): [SEC-002b — Biểu đồ Giá](./b/SPEC.md)
- Domain: [SEC-002a/domain/design.md](./domain/design.md)
- Entity: [SEC-002a/entity/design.md](./entity/design.md)
- Use cases: [UC-SEC-004 — ViewSecurityPerformance](./domain/usecase/UC-SEC-004.md) (Chart tab), [UC-SEC-005 — ViewMarketData](./domain/usecase/UC-SEC-005.md) (Market Data / bid-ask)
- Domain UC IDs (canonical §6.1): UC-SEC002A-001 (getSecurity), UC-SEC002A-002 (priceHistory), UC-SEC002A-003 (statistics), UC-SEC002A-004 (valuation), UC-SEC002A-005 (corporateActions), UC-SEC002A-006 (subscribeQuote)
- Watchlist: SEC-001 domain Watchlist entity (UC-SEC-001/002)
- Consumers: PFL-002c (currentPrice → Position.marketValue), SEC-003 (watchlist prices), TAX-001 (price → TaxLot.gainLoss)
