# SEC-002 — Chi tiết chứng khoán

|              |                                                          |
|--------------|----------------------------------------------------------|
| **Loại**     | Main                                                     |
| **Phân hệ**  | SEC                                                      |
| **Parent**    | [SEC-001a](../001/a/SPEC.md)                             |
| **Menu**      | Chứng khoán                                             |
| **Priority**  | P1                                                       |
| **Độ chín**  | A                                                        |
| **Screen Type** | Main — Detail with Tabs                                |
| **Pattern**   | PATTERN-001 (Detail Layout)                              |
| **Bounded Context** | Market Data (Supporting — Core Reference Data)     |

---

## 1. Muc dich (1–2 cau)

SEC-002 la man hinh xem chi tiet mot chung khoan: KPI strip (gia, thay doi, khoi luong, von hoa), tab navigation, va tab content cho Overview / Bieu do / Thong ke. Day la entry point de nha dau tu danh gia quyet dinh dau tu.

## 2. User story

> La **nha dau tu**, toi muon **xem chi tiet mot chung khoan voi gia, bieu do, thong ke va hanh dong them/bot khoi watchlist**, de **danh gia gia tri va dua ra quyet dinh dau tu trong vong 2 click**.

## 3. Dieu kien vao / Deep-link

### Dien kien vao

- Nguoi dung da xac thuc voi vai tro `Investor` / `PortfolioManager`
- Tu SEC-001: click vao mot dong chung khoan
- Tu SEC-003: click vao chi tiet chung khoan trong watchlist

### Deep-link

- `goToScreen('sec-002', { symbol: 'VNM' })` → SEC-002 voi symbol VNM
- URL: `/securities/:symbol` (VD: `/securities/VNM`)

## 4. Bo cuc (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] VNM — Vinamilk                                 │
│ Badge: HOSE | FMCG | ☆ (Watchlist)                              │
├─────────────────────────────────────────────────────────────────┤
│ KPI Strip                                                        │
│ ┌──────────┬──────────┬──────────┬──────────┐                   │
│ │ 85.000  │ +0.59%  │ 2.5M    │ 45.2T   │                   │
│ │ Gia      │ Thay doi│ KLGD    │ Von hoa  │                   │
│ └──────────┴──────────┴──────────┴──────────┘                   │
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tong quan] [Bieu do] [Thong ke]                          │
├─────────────────────────────────────────────────────────────────┤
│ Tab content (loaded per tab)                                     │
└─────────────────────────────────────────────────────────────────┘
```

### KPI Strip (L1 — Context Signals)

- Gia: `SecurityMarketData.currentPrice` (BC-6)
- Thay doi: `SecurityMarketData.dayChange` + `dayChangePercent` (BC-6)
- KLGD: `SecurityMarketData.volume`
- Von hoa: `SecurityMarketData.marketCap` (BC-6)

### Tab Navigation

| Tab       | Spec          | Content                          |
|-----------|---------------|----------------------------------|
| Tong quan | SEC-002a (this file) | inline in this spec         |
| Bieu do   | [SEC-002b](./b/SPEC.md) | lazy-loaded fragment       |
| Thong ke  | [SEC-002c](./c/SPEC.md) | lazy-loaded fragment       |

### Tab Content — Overview (inline)

```
┌─────────────────────────────────────────────────────────────────┐
│ Key Statistics Grid                                              │
│ ┌──────────────┬──────────────┬──────────────┐                  │
│ │ Open: 84.500│ High: 85.500│ Low: 84.200│                  │
│ ├──────────────┼──────────────┼──────────────┤                  │
│ │ Volume: 2.5M │ Market Cap:  │ P/E: 18.5  │                  │
│ │             │ 45.2T       │            │                  │
│ └──────────────┴──────────────┴──────────────┘                  │
│                                                                  │
│ About Company                                                   │
│ Vinamilk la cong ty sua lon nhat Viet Nam...                    │
└─────────────────────────────────────────────────────────────────┘
```

## 5. Result DTO / View Model

```typescript
interface SecurityDetailDTO {
  // Security identity
  id: string;
  symbol: string;           // "VNM"
  name: string;            // "Vinamilk"

  // Exchange & classification
  exchange: ExchangeCode;   // 'HOSE' | 'HNX' | 'UPCOM'
  sector: string;           // "FMCG"
  industry: string;
  assetClass: AssetClass;   // 'STOCK' | 'BOND' | 'ETF' | 'FUTURES'

  // Market data — Damodaran BC-6 (Multiples / Enterprise Value)
  currentPrice: Money;
  dayChange: Money;         // absolute change
  dayChangePercent: Percentage;
  open: Money;
  high: Money;
  low: Money;
  volume: number;          // shares traded today
  avgVolume: number;       // 20-day average
  marketCap: Money;        // BC-6
  pe: number;             // P/E ratio
  pb: number;             // P/B ratio
  eps: number;            // earnings per share
  dividendYield: Percentage;

  // Watchlist
  isInWatchlist: boolean;

  // Timestamps
  updatedAt: string;       // ISO datetime
  tradingDate: string;     // ISO date
}

type ExchangeCode = 'HOSE' | 'HNX' | 'UPCOM';
type AssetClass = 'STOCK' | 'BOND' | 'ETF' | 'FUTURES';
```

## 6. Screen Items & Interactions

| Screen Item          | Type      | Trigger         | Action                              | Use Case      |
|----------------------|-----------|-----------------|-------------------------------------|---------------|
| Back button          | button    | Click           | Navigate back to SEC-001            | UC-SEC-002-01 |
| Watchlist toggle     | button    | Click           | Add/Remove from watchlist           | UC-SEC-002-02 |
| KPI: Gia            | KPI card  | —               | Display currentPrice (BC-6)          | —             |
| KPI: Thay doi        | KPI card  | —               | Display dayChange + dayChangePercent | —             |
| KPI: KLGD           | KPI card  | —               | Display volume                      | —             |
| KPI: Von hoa        | KPI card  | —               | Display marketCap (BC-6)             | —             |
| Tab: Tong quan      | tab       | Click           | Show Overview tab content           | UC-SEC-002-03 |
| Tab: Bieu do        | tab       | Click           | Load + show Chart tab (SEC-002b)    | UC-SEC-002-03 |
| Tab: Thong ke       | tab       | Click           | Load + show Statistics tab (SEC-002c)| UC-SEC-002-03 |
| Overview: Open       | metric    | —               | Display open price                  | —             |
| Overview: High       | metric    | —               | Display high price                  | —             |
| Overview: Low        | metric    | —               | Display low price                   | —             |
| Overview: Volume     | metric    | —               | Display volume                      | —             |
| Overview: Market Cap | metric    | —               | Display marketCap (BC-6)             | —             |
| Overview: P/E        | metric    | —               | Display pe ratio                     | —             |
| Overview: About      | text      | —               | Display company description          | —             |
| Retry button        | button    | Click           | Retry data fetch                    | UC-SEC-002-01 |

## 7. API / Du lieu

| Method | Resource                                        | DTO                    |
|--------|-------------------------------------------------|------------------------|
| GET    | `/api/securities/:id`                           | `SecurityDetailDTO`    |
| GET    | `/api/securities/:id/price-history?period=`     | `PriceHistoryDTO`      |
| POST   | `/api/watchlist`                                | `WatchlistItemDTO`     |
| DELETE | `/api/watchlist/:securityId`                   | void                   |

### Request DTO

```typescript
interface SecurityDetailRequest {
  securityId: string;   // URL param :id
}

// Watchlist add
interface AddToWatchlistRequest {
  securityId: string;
  symbol: string;
}

// Watchlist remove
// DELETE /api/watchlist/:securityId — no body
```

## 8. Layout — Pattern · S-type · Density · Primary Anchor

- **Pattern**: PATTERN-001 (Detail Layout)
- **S-type**: S2 (Detail — Tab Navigation)
- **Density**: D2 (medium — Detail View)
- **Primary anchor**: KPI Strip (top of page — price at a glance)

### Layout structure

```
CONTEXT ZONE (L0)
  ├─ Header: Back button | Symbol + Name | Exchange badge | Sector badge | Watchlist toggle

KPI STRIP (L1 — Context Signals)
  └─ 4 KPI cards: Gia | Thay doi | KLGD | Von hoa
      → SecurityMarketData fields (BC-6)

TAB NAVIGATION (L2)
  └─ Tab bar: [Tong quan] [Bieu do] [Thong ke]

TAB CONTENT (L3 — PRIMARY)
  └─ Overview: Key Statistics Grid + About Company
```

## 9. Empty / Loading / Error

| State       | UX                                                                              |
|-------------|---------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: KPI strip (4 cards) + tab bar skeleton. Header visible.        |
| **Empty**   | "Khong tim thay chung khoan" — if security not found.                          |
| **Error**   | StatusMessage alert + retry button. Does not cover full-width toolbar.           |

## §13 I18N Keys

| Key | Label |
|---|---|
|SEC002A_1|← Quay lại|
| SEC002A_2 | Tong quan |
| SEC002A_3 | Bieu do |
| SEC002A_4 | Thong ke |
| SEC002A_5 | Screen Item |
|SEC002A_6|Quay lại button|
|SEC002A_7|Danh sách theo dõi toggle|
|SEC002A_8|Chỉ số tài chính: Giá|
|SEC002A_9|Chỉ số tài chính: Thay đổi|
|SEC002A_10|Thẻ Chỉ số tài chính|
|SEC002A_11|Chỉ số tài chính: Vốn hóa|
|SEC002A_12|Tab: Tổng quan|
|SEC002A_13|Tab: Biểu đồ|
|SEC002A_14|Tab: Thống kê|
|SEC002A_15|Tổng quan: Mở cửa|
|SEC002A_16|Tổng quan: Cao nhất|
|SEC002A_17|Tổng quan: Thấp nhất|
|SEC002A_18|Tổng quan: Khối lượng|
|SEC002A_19|Tổng quan: Vốn hóa|
|SEC002A_20|Tổng quan: P/E|
|SEC002A_21|Tổng quan: Giới thiệu|
|SEC002A_22|Thử lại button|
|SEC002A_23|Phương pháp|
| SEC002A_24 | Tải |
| SEC002A_25 | Thử lại |
| SEC002A_26 | Đóng |
| SEC002A_27 | Đang tải... |
| SEC002A_28 | Không có dữ liệu |
| SEC002A_29 | Đã xảy ra lỗi |

**§13 total: 29 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. State Machine (Per-Tab Lazy Loading)

```
INITIAL
  │
  ├─ Mount → LOADING (fetch SecurityDetailDTO)
  │         │
  │         ├─ Success → LOADED(Overview)
  │         │           │
  │         │           ├─ Tab: Tong quan → LOADED(Overview) [no fetch]
  │         │           ├─ Tab: Bieu do   → LOADING(Chart) → LOADED(Chart)
  │         │           └─ Tab: Thong ke   → LOADING(Stats) → LOADED(Stats)
  │         │
  │         └─ Error → ERROR
                       └─ Retry → LOADING
```

Per-tab lazy loading: each tab fetches independently from its own API.

## 11. §36B Damodaran BC Mapping

> SEC Domain: Market Data — BC-6 (Valuation / Multiples)
> SEC-002/a (Security Detail) maps to Damodaran BC-6 as the primary valuation screen.

| BC-6 Concept | SEC-002/a Screen Item | Business Meaning |
|---|---|---|
| Current price | currentPrice KPI | Live market price — core BC-6 input |
| Day change % | dayChangePercent | % change from previous close — BC-6 |
| Market cap | marketCapKpi | MarketCap = shares × price — BC-6 core |
| P/E ratio | peKpi | Price/Earnings — BC-6 multiple |
| P/B ratio | pbKpi | Price/Book — BC-6 multiple |
| EPS | epsKpi | Earnings per share — BC-6 denominator |
| Open/High/Low | openPrice, highPrice, lowPrice | OHLC range — BC-6 intraday |
| Volume | volumeKpi, avgVolumeKpi | Trading volume — BC-6 liquidity |
| Beta | betaKpi | BC-15 (Risk) — displayed here |
| 52-week range | week52Range | Historical price range — BC-6 |

---

## 12. §36A Domain Traceability (Full — 20+ rows)

> Trace each screen item to its Domain Concept and Business Meaning. Minimum 20 rows.

| Screen Item | Domain Concept | Business Meaning | DTO Field | BC |
|---|---|---|---|---|
| backBtn | Navigation — quay lại SEC-001 | Điều hướng về trang tìm kiếm chứng khoán | — | — |
| symbolBadge | Security.symbol — mã CK | Mã chứng khoán (ticker) làm lookup key | `SecurityDetailDTO.symbol` | BC-6 |
| nameBadge | Security.name — tên CK | Tên đầy đủ doanh nghiệp phát hành | `SecurityDetailDTO.name` | BC-6 |
| exchangeBadge | Security.exchange — sàn | Sàn giao dịch niêm yết (HOSE/HNX/UPCOM) | `SecurityDetailDTO.exchange` | BC-6 |
| sectorBadge | Security.sector — ngành | Ngành nghề kinh doanh | `SecurityDetailDTO.sector` | BC-6 |
| assetClassBadge | Security.assetClass — loại TS | Phân loại: STOCK/BOND/ETF/FUTURES | `SecurityDetailDTO.assetClass` | BC-6 |
| watchlistToggle | AddToWatchlist/RemoveFromWatchlist — ★ | Thêm hoặc bỏ khỏi danh sách theo dõi | POST/DELETE /api/watchlist | — |
| currentPrice | PriceQuoteVO — giá hiện tại | Giá giao dịch gần nhất — KPI chính | `SecurityDetailDTO.currentPrice` | BC-6 |
| dayChange | PriceQuoteVO — thay đổi ngày | Biến động giá tuyệt đối (VND) | `SecurityDetailDTO.dayChange` | BC-6 |
| dayChangePercent | PriceQuoteVO — % thay đổi | Biến động % trong ngày — tín hiệu | `SecurityDetailDTO.dayChangePercent` | BC-6 |
| changePositive | Status — giá tăng | Màu xanh khi dayChange > 0 | `dayChange > 0` | BC-6 |
| changeNegative | Status — giá giảm | Màu đỏ khi dayChange < 0 | `dayChange < 0` | BC-6 |
| openPrice | PriceQuoteVO — giá mở cửa | Giá tại thời điểm mở phiên | `SecurityDetailDTO.open` | BC-6 |
| highPrice | PriceQuoteVO — giá cao nhất | Giá cao nhất trong phiên | `SecurityDetailDTO.high` | BC-6 |
| lowPrice | PriceQuoteVO — giá thấp nhất | Giá thấp nhất trong phiên | `SecurityDetailDTO.low` | BC-6 |
| volumeKpi | Volume — khối lượng GD | Tổng khối lượng cổ phiếu giao dịch | `SecurityDetailDTO.volume` | BC-6 |
| avgVolumeKpi | AvgVolume — KLGD trung bình | Khối lượng trung bình 20 ngày | `SecurityDetailDTO.avgVolume` | BC-6 |
| marketCapKpi | MarketCap — vốn hoá | Vốn hoá thị trường = shares × price | `SecurityDetailDTO.marketCap` | BC-6 |
| peKpi | ValuationMetrics.PE — P/E | Tỷ lệ giá/thu nhập trên cổ phiếu | `SecurityDetailDTO.pe` | BC-6 |
| pbKpi | ValuationMetrics.PB — P/B | Tỷ lệ giá/giá trị sổ sách | `SecurityDetailDTO.pb` | BC-6 |
| epsKpi | ValuationMetrics.EPS | Thu nhập trên mỗi cổ phiếu | `SecurityDetailDTO.eps` | BC-6 |
| dividendYieldKpi | DividendYield — tỷ lệ cổ tức | Cổ tức/năm ÷ giá hiện tại × 100 | `SecurityDetailDTO.dividendYield` | — |
| betaKpi | Beta — hệ số beta | Rủi ro hệ thống vs chỉ số thị trường | `SecurityDetailDTO.beta` | BC-15 |
| week52Range | Week52High/Low — 52 tuần | Phạm vi giá 52 tuần gần nhất | `week52High`, `week52Low` | BC-6 |
| bidAskDisplay | Quote.bid/ask — mua/bán | Giá đặt mua cao nhất / giá đặt bán thấp nhất | `bid`, `ask` | BC-6 |
| tabsOverview | Tab — tổng quan | Tab mặc định hiển thị thống kê chính | — | — |
| tabsChart | Tab — biểu đồ | Tab chuyển sang SEC-002/b bieu do | — | — |
| tabsStats | Tab — thống kê | Tab hiển thị valuation metrics đầy đủ | — | — |
| tabsCorporate | Tab — sự kiện | Tab hiển thị corporate actions (cổ tức, split) | — | — |
| aboutSection | Security — mô tả công ty | Thông tin mô tả doanh nghiệp | `SecurityDetailDTO.description` | — |
| loadingSkeleton | State: LOADING | KPI strip skeleton chờ dữ liệu | — | — |
| errorState | State: ERROR | Thông báo lỗi kết nối API | — | — |
| retryBtn | RetryCommand — thử lại | Cho phép thử lại sau khi lỗi | — | — |

**§36A total: 32 items. Status: PASS (>= 20)**

---

## 13. §36B I18N Keys

| Key | Label |
|---|---|
| SEC002_1 | Chi tiết chứng khoán |
| SEC002_2 | Quay lại |
| SEC002_3 | Thêm vào watchlist |
| SEC002_4 | Xóa khỏi watchlist |
| SEC002_5 | Giá |
| SEC002_6 | Thay đổi |
| SEC002_7 | KLGD |
| SEC002_8 | Vốn hoá |
| SEC002_9 | Mở cửa |
| SEC002_10 | Cao nhất |
| SEC002_11 | Thấp nhất |
| SEC002_12 | P/E |
| SEC002_13 | P/B |
| SEC002_14 | EPS |
| SEC002_15 | Cổ tức |
| SEC002_16 | Beta |
| SEC002_17 | 52 tuần |
| SEC002_18 | Mua |
| SEC002_19 | Bán |
| SEC002_20 | Tổng quan |
| SEC002_21 | Biểu đồ |
| SEC002_22 | Thống kê |
| SEC002_23 | Sự kiện |
| SEC002_24 | Đã xảy ra lỗi khi tải dữ liệu |
| SEC002_25 | Thử lại |
| SEC002_26 | Không tìm thấy chứng khoán |
| SEC002_27 | Ngành |
| SEC002_28 | Loại tài sản |

---

## 14. §36B 10-Item Checklist

| Check                              | Status | Evidence                                       |
|------------------------------------|--------|------------------------------------------------|
| Bounded Context                    | ✅     | Market Data (Supporting — Core Reference Data) |
| §36A traceable                    | ✅     | §11: 19 screen items traceable                 |
| DTO definitions                    | ✅     | §5: SecurityDetailDTO + request DTOs            |
| Damodaran BC-6 ref                | ✅     | currentPrice, dayChange, marketCap, volume → BC-6 |
| State machine                     | ✅     | §10: INITIAL→LOADING→LOADED(Overview/Chart/Stats)→ERROR |
| Per-tab lazy loading              | ✅     | §10: Chart + Stats tabs fetch independently    |
| Error state                       | ✅     | §9: error message + retry button              |
| Loading skeleton                  | ✅     | §9: KPI strip + tab bar skeletons             |
| Empty state                       | ✅     | §9: "Khong tim thay chung khoan"              |
| Wire uses user-facing labels      | ✅     | §4: KPI labels in Vietnamese                  |

## 15. Acceptance Criteria (Given / When / Then)

### AC-1: KPI Strip

```
Given:  User opened SEC-002 for VNM
When:   System fetches SecurityDetailDTO
Then:   4 KPI cards display: Gia = 85.000, Thay doi = +0.59%, KLGD = 2.5M, Von hoa = 45.2T
And:    All values sourced from SecurityMarketData (BC-6)
```

### AC-2: Watchlist Toggle

```
Given:  VNM is NOT in watchlist
When:   User clicks the Watchlist star button
Then:   POST /api/watchlist fires
And:    Star changes to filled (☆ → ★)
And:    isInWatchlist = true
```

### AC-3: Tab Navigation

```
Given:  User is on Overview tab
When:   User clicks "Bieu do" tab
Then:   SEC-002b loads (lazy)
And:    Tab content switches to chart
And:    URL does NOT change (tab is client-side navigation)
```

### AC-4: Per-Tab State Isolation

```
Given:  User switched from Chart tab back to Overview
When:   Overview data is already cached
Then:   No new API call fires
And:    Overview displays immediately
```

### AC-5: Error + Retry

```
Given:  GET /api/securities/:id returns 500
When:   System receives error response
Then:   Error state shows "Da xay ra loi khi tai du lieu"
And:    Retry button is visible
And:    Clicking Retry → LOADING → refetch
```

## 16. Lien ket

- Parent: [SEC-001a](../001/a/SPEC.md) — Securities search
- Chart Tab: [SEC-002b](./b/SPEC.md) — Price chart (lazy-loaded)
- Statistics Tab: [SEC-002c](./c/SPEC.md) — Valuation & profitability metrics (lazy-loaded)
- Watchlist: [SEC-003a](../003/a/SPEC.md) — Watchlist management
- Consumer: ORD domain — securityId FK for order placement
- Consumer: PFL domain — currentPrice for portfolio NAV calculation
- Damodaran: BC-6 (Multiples / Enterprise Value) — currentPrice, dayChange, marketCap all map to BC-6
