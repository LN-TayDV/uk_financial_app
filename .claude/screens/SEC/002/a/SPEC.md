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

## 10. State Machine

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

## 11. §36A Domain Traceability

| Screen Item           | Domain Concept                       | DTO Field                        | BC Ref  |
|----------------------|--------------------------------------|----------------------------------|---------|
| Back button          | Navigation back                      | —                                | —       |
| Header: Symbol       | Security.symbol (lookup key)        | `SecurityDetailDTO.symbol`        | —       |
| Header: Name         | Security.name                        | `SecurityDetailDTO.name`          | —       |
| Exchange badge       | Security.exchange                    | `SecurityDetailDTO.exchange`      | —       |
| Sector badge         | Security.sector                      | `SecurityDetailDTO.sector`        | —       |
| Watchlist toggle     | UC-SEC-002-02 AddToWatchlist        | POST/DELETE /api/watchlist       | —       |
| KPI: Gia            | Market data — current price          | `SecurityDetailDTO.currentPrice`   | BC-6    |
| KPI: Thay doi        | Market data — day change %          | `SecurityDetailDTO.dayChangePercent` | BC-6  |
| KPI: KLGD           | Market data — volume                | `SecurityDetailDTO.volume`         | BC-6    |
| KPI: Von hoa        | Market data — market cap            | `SecurityDetailDTO.marketCap`      | BC-6    |
| Tab nav              | Tab navigation                       | Tab ID enum                      | —       |
| Overview: Open       | Market data — open price            | `SecurityDetailDTO.open`           | BC-6    |
| Overview: High       | Market data — high price            | `SecurityDetailDTO.high`           | BC-6    |
| Overview: Low        | Market data — low price             | `SecurityDetailDTO.low`            | BC-6    |
| Overview: Volume     | Market data — volume                | `SecurityDetailDTO.volume`         | BC-6    |
| Overview: Market Cap | Market data — market cap            | `SecurityDetailDTO.marketCap`      | BC-6    |
| Overview: P/E        | Valuation — P/E ratio               | `SecurityDetailDTO.pe`             | BC-6    |
| Overview: About      | Security — company description       | `SecurityDetailDTO.name`          | —       |
| Loading state        | State: LOADING                       | Skeleton loaders                  | —       |
| Error state          | State: ERROR                         | Error message + retry             | —       |

**§36A total: 19 items**

## 12. §36B Canonical Checklist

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

## 13. Acceptance Criteria (Given / When / Then)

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

## 14. Lien ket

- Parent: [SEC-001a](../001/a/SPEC.md) — Securities search
- Chart Tab: [SEC-002b](./b/SPEC.md) — Price chart (lazy-loaded)
- Statistics Tab: [SEC-002c](./c/SPEC.md) — Valuation & profitability metrics (lazy-loaded)
- Watchlist: [SEC-003a](../003/a/SPEC.md) — Watchlist management
- Consumer: ORD domain — securityId FK for order placement
- Consumer: PFL domain — currentPrice for portfolio NAV calculation
- Damodaran: BC-6 (Multiples / Enterprise Value) — currentPrice, dayChange, marketCap all map to BC-6
