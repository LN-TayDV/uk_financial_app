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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-001 (Detail Layout)                              |`.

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

