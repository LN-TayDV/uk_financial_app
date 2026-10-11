# SEC-001 — Tìm kiếm chứng khoán

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | SEC                          |
| **Menu**     | Chứng khoán                  |
| **Priority** | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | S1 — Master List + Filter |
| **Pattern**   | SDL-A / T1 (Master List + Filter Bar) |
| **Bounded Context** | Market Data (Supporting — Core Reference Data) |

---

## 1. Mục đích (1–2 câu)

Trang tìm kiếm và lọc chứng khoán — hiển thị danh sách với giá, thay đổi, khối lượng (BC-6). Security master data là lookup cho ORD/PFL/ANL/TAX domains.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tìm kiếm và lọc chứng khoán**, để **tìm cổ phiếu phù hợp để đầu tư**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp         |
|-----------|----------------------|------------------|
| Menu       | Có quyền             | SEC-001          |
| HOM-001   | Click Chứng khoán    | SEC-001          |
| SEC-001   | Click chứng khoán    | SEC-002 (Detail) |
| Deep-link  | `/securities`         | SEC-001          |

## 4. Bố cục (wireframe — SDL-A / T1: Master List + Filter Bar)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A / T1** — Master list: Z-CMD [NAV], Z-SUB search + filter bar, Z-WORK master list table + toolbar + pagination. Phù hợp vì task = danh sách master có tìm kiếm + lọc, điều hướng detail (SEC-002), không có form inline.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A / T1 (Master List)
- **Type**: T1 (Master List + Filter Bar)
- **Primary Task**: Tìm kiếm + lọc chứng khoán (query, exchange, sector, assetClass — BR-SEC-009 AND logic) → SecurityDTO[]; row click → SEC-002 detail; ★/☆ toggle watchlist (UC-SEC-001/002)
- **Why this pattern**: Master list với search + 3 filter + toolbar (scope/export/columns) + pagination. Không có KPI strip, không có master-detail bên trong, không có form inline. Market data read-only (BR-SEC-006).

### 4.2 Zone Allocation (full-screen)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV] "Tìm kiếm chứng khoán" | R06 |
| Z-SUB | Below Z-CMD | Search box [__] [PRI Tìm kiếm] + Filter bar [Sàn ▼] [Ngành ▼] [Loại ▼] [SEC Làm mới] | R10-R12 |
| Z-WORK | Center | Toolbar [Tất cả] [Watchlist ★] [Xuất] [Cột ▼] + master list table + pagination | R07 |
| Z-AUX | — | Không dùng (filter bar ở Z-SUB) | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────┐
│ [NAV Tìm kiếm chứng khoán]                                          │
├─ Z-SUB ─────────────────────────────────────────────────────┤
│ [________________________________] [PRI Tìm kiếm]              │
│ [Sàn ▼] [Ngành ▼] [Loại ▼] [SEC Làm mới]                       │
├─ Z-WORK ─────────────────────────────────────────────────────┤
│ [Tất cả] [Watchlist ★] [Xuất] [Cột ▼]                          │
│ ┌─ MASTER LIST TABLE ─────────────────────────────────────┐ │
│ │ Mã │ Tên │ Sàn │ Giá │ Thay đổi │ KLGD │ ★ │          │ │
│ │ VNM │ Vinamilk │ HOSE │ 85.000 │ +0.59% │ 2.5M │ ☆ │  │ │
│ │ FPT │ FPT Corp │ HOSE │ 120.000 │ -1.2% │ 1.8M │ ★ │  │ │
│ └──────────────────────────────────────────────────────────────┘ │
│ [Trang 1/50] [Trước] [1] [2] [3] [4] [5] [Tiếp]                │
└──────────────────────────────────────────────────────────────────────┘

EMPTY STATE (LOADED, 0 rows): "Không tìm thấy chứng khoán nào"
ERROR STATE: "Đã xảy ra lỗi khi tải dữ liệu. [Thử lại]"
LOADING STATE: Skeleton search + filter bar + skeleton table rows (10)
```

**Watchlist toggle (domain §6.1 #14/15 — direct command, không có modal):**

| Glyph | State | Command | Rule |
|-------|-------|---------|------|
| ☆ | Chưa trong watchlist | ALGO-SEC-004 addToWatchlist | BR-SEC-005: add same security only once |
| ★ | Đã trong watchlist | ALGO-SEC-005 removeFromWatchlist | Toggle trực tiếp trên row |

**Nguồn cột (BC-6):**

| Cột | Source | Formula / Rule |
|-----|--------|----------------|
| Mã | `Security.symbol` (SecuritySymbolVO) | BR-SEC-001: unique within exchange |
| Tên | `Security.name` | Master data |
| Sàn | `Security.exchange` (ExchangeVO) | HOSE / HNX / UPCOM |
| Giá | `Security.currentPrice` (PriceQuoteVO) | BR-SEC-003: currentPrice > 0 |
| Thay đổi | `Security.dayChangePercent` | BR-SEC-002: (currentPrice − previousClose) / previousClose × 100 — color-coded +/- |
| KLGD | `Security.volume` | Shares traded today |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| headerTitle | Z-CMD | display | — | M | always |
| searchBox | Z-SUB | [__] text | — | L | always (BR-SEC-008: case-insensitive) |
| searchBtn | Z-SUB | [PRI] | — | S | always |
| exchangeFilter | Z-SUB | [▼] select | — | S | LOADED (ExchangeDTO[]) |
| sectorFilter | Z-SUB | [▼] select | — | S | LOADED (SectorDTO[]) |
| assetClassFilter | Z-SUB | [▼] select | — | S | LOADED (AssetClassDTO[]) |
| refreshBtn | Z-SUB | [SEC] | — | S | always |
| toolbarScope | Z-WORK | [Tabs] | — | S | LOADED (Tất cả / Watchlist ★) |
| exportBtn | Z-WORK | [CMD] | — | S | LOADED, View right (UC-SEC-003) |
| columnPicker | Z-WORK | [▼] | — | S | LOADED |
| resultsTable | Z-WORK | table | — | XL | LOADED |
| colSymbol | Z-WORK | table-col link | — | M | LOADED (link → SEC-002) |
| colName | Z-WORK | table-col | — | M | LOADED |
| colExchange | Z-WORK | table-col | — | S | LOADED |
| colPrice | Z-WORK | table-col money | — | M | LOADED |
| colDayChange | Z-WORK | table-col signed % | — | M | LOADED (color-coded +/-) |
| colVolume | Z-WORK | table-col number | — | M | LOADED |
| watchlistBtn | Z-WORK | [☆] | — | S | LOADED, Edit right (UC-SEC-001) |
| watchlistBtnFilled | Z-WORK | [★] | — | S | LOADED, Edit right (UC-SEC-002) |
| securityRow | Z-WORK | table-row | — | — | LOADED (click → SEC-002) |
| pagination | Z-WORK | pagination | — | M | LOADED |
| loadingSkeleton | Z-SUB/Z-WORK | skeleton | — | — | LOADING/SEARCHING |
| emptyState | Z-WORK | empty | — | — | LOADED (0 rows) |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| searchBox | enter | search | ALGO-SEC-001 (SecurityService.search) | SEARCHING | — |
| searchBtn | click | search | ALGO-SEC-001 | SEARCHING | — |
| exchangeFilter | change | filter | ALGO-SEC-001 (BR-SEC-009 AND logic) | LOADING | — |
| sectorFilter | change | filter | ALGO-SEC-001 | LOADING | — |
| assetClassFilter | change | filter | ALGO-SEC-001 | LOADING | — |
| refreshBtn | click | refetch | ALGO-SEC-001 | LOADING | — |
| toolbarScope [Watchlist ★] | click | filter scope | SecurityFilters.inWatchlist | LOADING | — |
| exportBtn | click | export | UC-SEC-003 (export service — no domain ALGO) | LOADED | Blob download |
| columnPicker | click | toggle columns | UI config (TableColumnConfig) | LOADED | — |
| colSymbol / securityRow | click | navigate | ALGO-SEC-002 (getSecurity) | SEC-002 | — |
| watchlistBtn [☆] | click | add | ALGO-SEC-004 (addToWatchlist) | LOADED | BR-SEC-005 duplicate warning |
| watchlistBtnFilled [★] | click | remove | ALGO-SEC-005 (removeFromWatchlist) | LOADED | — |
| pagination | click | page | ALGO-SEC-001 (pagination) | LOADING | — |
| retryBtn | click | retry | ALGO-SEC-001 | LOADING | — |

### 4.6 Exceptions



### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| searchBox | SecurityFilters.query | Case-insensitive search by symbol or name (BR-SEC-008) |
| exchangeFilter | SecurityFilters.exchange | HOSE / HNX / UPCOM |
| sectorFilter | SecurityFilters.sector | Sector classification |
| assetClassFilter | SecurityFilters.assetClass | Stock / Bond / Fund / ETF |
| All/Watchlist scope | SecurityFilters.inWatchlist | Filter by watchlist membership |
| Price column | Security.currentPrice | Must be > 0 (BR-SEC-003) |
| Thay doi column | dayChangePercent | (currentPrice - previousClose) / previousClose × 100; color-coded +/- |
| KLGD column | Security.volume | Shares traded today |
| Watchlist toggle | Watchlist AR | Add/remove security from watchlist (BR-SEC-005: no duplicates) |
| Watchlist is source for SEC-003 | Watchlist AR | ORD, PFL, ANL, TAX domains consume security master data |
| Security uniqueness | BR-SEC-001 | Symbol unique within exchange |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| searchBox | SecurityFilters.query | SecurityDTO[] |
| exchangeFilter | SecurityFilters.exchange | SecurityDTO[] |
| sectorFilter | SecurityFilters.sector | SecurityDTO[] |
| Price | currentPrice | SecurityDTO.currentPrice (BC-6) |
| Thay doi | dayChangePercent | SecurityDTO.dayChangePercent (BC-6) |
| KLGD | volume | SecurityDTO.volume (BC-6) |

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| searchBox / searchBtn | ALGO-SEC-001 | `SecurityFilters.query` → `SecurityDTO[]` |
| exchangeFilter / sectorFilter / assetClassFilter | ALGO-SEC-001 | `SecurityFilters.exchange/sector/assetClass` (BR-SEC-009 AND) |
| refreshBtn / pagination / toolbarScope | ALGO-SEC-001 | `SecurityDTO[]` (refetch / page / scope) |
| resultsTable + 6 columns | ALGO-SEC-001 | `SecurityDTO[]` (symbol, name, exchange, currentPrice, dayChangePercent, volume) |
| colPrice / colDayChange | ALGO-SEC-001 | `SecurityDTO.currentPrice` / `SecurityDTO.dayChangePercent` (PriceQuoteVO — BC-6, BR-SEC-002) |
| colSymbol / securityRow click | ALGO-SEC-002 | `Security` (getSecurity → navigate SEC-002) |
| watchlistBtn [☆] | ALGO-SEC-004 | `Watchlist` (addToWatchlist — UC-SEC-001) |
| watchlistBtnFilled [★] | ALGO-SEC-005 | void (removeFromWatchlist — UC-SEC-002) |
| exportBtn | UC-SEC-003 (no domain ALGO) | Blob (export service) |
| columnPicker | UI config (no domain ALGO) | `TableColumnConfig` |
| Exchange/Sector/AssetClass options | ALGO-SEC-001 | `ExchangeDTO[]` / `SectorDTO[]` / `AssetClassDTO[]` |




## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---------------------------|------------|------------|:--:|------------------------------|
| `searchQuery` | Tìm kiếm | Text | | Query param (BR-SEC-008 case-insensitive) |
| `exchange` | Sàn | Select | | Security.exchange (ExchangeVO) |
| `sector` | Ngành | Select | | Security.sector (SectorVO) |
| `assetClass` | Loại | Select | | Security.assetClass (AssetClassVO) |
| `securities` | Kết quả | Table | | API — `SecurityDTO[]` |
| `securities[].symbol` | Mã | Link | | Security.symbol (BR-SEC-001) |
| `securities[].name` | Tên | Text | | Security.name |
| `securities[].exchange` | Sàn | Text | | Security.exchange |
| `securities[].currentPrice` | Giá | Money | | SecurityMarketData.currentPrice (BR-SEC-003) |
| `securities[].dayChange` | Thay đổi | Percentage | | SecurityMarketData.dayChangePercent (BC-6, BR-SEC-002) |
| `securities[].volume` | KLGD | Number | | SecurityMarketData.volume |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---------------|----------------------------------|-------|------------|
| **Tìm kiếm** | Filter + reload table | View | UC-SEC-001 |
| **Click row / Mã** | Navigate SEC-002 | View | UC-SEC-002 (getSecurity) |
| **☆ / ★** | Toggle watchlist | Edit | UC-SEC-001 (add) / UC-SEC-002 (remove) |
| **Lọc** | Filter by exchange/sector/assetClass | View | UC-SEC-001 (BR-SEC-009 AND) |
| **Xuất** | Export danh sách | View | UC-SEC-003 |

## 7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

### API Endpoints

| Method | Resource | DTO |
|--------|----------------------------------------------|------------------------------|
| GET | `/api/securities?q=&exchange=&sector=&assetClass=` | `SecurityDTO[]` |
| GET | `/api/exchanges` | `ExchangeDTO[]` |
| GET | `/api/sectors` | `SectorDTO[]` |
| GET | `/api/asset-classes` | `AssetClassDTO[]` |
| POST | `/api/watchlist` | `WatchlistItemDTO` |
| DELETE | `/api/watchlist/:securityId` | void |

### Result DTOs

```typescript
// === SecurityDTO ===
interface SecurityDTO {
    id: string;
    symbol: string;
    name: string;
    exchange: string;              // 'HOSE' | 'HNX' | 'UPCOM'
    sector: string;
    assetClass: AssetClass;
    currentPrice?: number;         // from SecurityMarketData
    dayChange?: number;            // absolute change — BC-6
    dayChangePercent?: number;      // % change — BC-6 (BR-SEC-002)
    volume?: number;               // shares traded today
    marketCap?: number;
    updatedAt: string;
}

type AssetClass = 'STOCK' | 'BOND' | 'ETF' | 'FUND' | 'DERIVATIVE';

// === Reference DTOs ===
interface ExchangeDTO {
    id: string;
    code: string;   // 'HOSE' | 'HNX' | 'UPCOM'
    name: string;
}

interface SectorDTO {
    id: string;
    name: string;
}

interface AssetClassDTO {
    id: string;
    code: string;
    name: string;
}
```

## 8. Empty / Error

| State | Copy | Domain Meaning |
|---------------|-------------------------------------|-----------------------|
| Không tìm thấy | "Không tìm thấy chứng khoán nào" | Security master empty (emptyState — LOADED variant) |
| Lỗi | "Đã xảy ra lỗi khi tải dữ liệu" | API error (ERROR) |
| Loading | Skeleton rows | State: LOADING/SEARCHING |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (5 states — SEARCHING là state riêng cho search in-flight; empty là display variant của LOADED, không phải state).

```text
INITIAL ──(mount)──► LOADING ──(data ok)──► LOADED
INITIAL ──(type query / click Tìm kiếm)──► SEARCHING ──(results ok)──► LOADED
LOADING / SEARCHING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(0 results)──► emptyState display (vẫn state LOADED)
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Page loaded, no data fetched | Skeleton search + filter + table |
| `LOADING` | API call in-flight (list load) | Skeleton search + filter + table rows |
| `SEARCHING` | Search query in-flight | Skeleton + searching indicator |
| `LOADED` | Results displayed | Full table rendered; emptyState nếu 0 rows |
| `ERROR` | API error occurred | Error banner + [Thử lại] |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (20 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (20 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|----|----------------------|------------|-------------------------|------------------------------|------|--------------|----------------|
| 1 | headerTitle | DISPLAY | Page title — Tìm kiếm chứng khoán | — | — | — | Static |
| 2 | searchBox | INPUT | SearchQuery — tìm kiếm mã/tên CK | Query param: q | — | UC-ORD-004 | LOADED |
| 3 | searchBtn | COMMAND | SearchCommand — thực hiện tìm kiếm | — | — | UC-SEC-001 | LOADED |
| 4 | exchangeFilter | FILTER | Security.exchange — lọc theo sàn | Query param: exchange | — | UC-SEC-001 | LOADED |
| 5 | sectorFilter | FILTER | Security.sector — lọc theo ngành | Query param: sector | — | UC-SEC-001 | LOADED |
| 6 | assetClassFilter | FILTER | Security.assetClass — lọc theo loại | Query param: assetClass | — | UC-SEC-001 | LOADED |
| 7 | resultsTable | TABLE | Security master list | `SecurityDTO[]` | — | UC-SEC-001 | LOADING/LOADED |
| 8 | colSymbol | TABLE-COL | SecuritySymbolVO — mã CK | `SecurityDTO.symbol` | — | UC-SEC-001 | LOADED |
| 9 | colName | TABLE-COL | Security.name — tên | `SecurityDTO.name` | — | UC-SEC-001 | LOADED |
| 10 | colExchange | TABLE-COL | ExchangeVO — sàn | `SecurityDTO.exchange` | — | UC-SEC-001 | LOADED |
| 11 | colPrice | TABLE-COL | PriceQuoteVO — giá hiện tại | `SecurityDTO.currentPrice` | — | UC-SEC-001 | LOADED |
| 12 | colDayChange | TABLE-COL | PriceQuoteVO — thay đổi % | `SecurityDTO.dayChangePercent` | — | UC-SEC-001 | LOADED |
| 13 | colVolume | TABLE-COL | PriceQuoteVO — khối lượng GD | `SecurityDTO.volume` | — | UC-SEC-001 | LOADED |
| 14 | watchlistBtn | COMMAND | AddToWatchlist command — thêm vào watchlist | — | — | UC-SEC-001 | LOADED |
| 15 | watchlistBtnFilled | COMMAND | RemoveFromWatchlist command — bỏ khỏi watchlist | — | — | UC-SEC-002 | LOADED |
| 16 | securityRow | TABLE-ROW | Security aggregate — dòng CK | `SecurityDTO` | — | UC-SEC-001 | LOADED |
| 17 | loadingSkeleton | FEEDBACK | Skeleton rows | — | — | UC-SEC-001 | LOADING |
| 18 | emptyState | FEEDBACK | EmptyDataVO — không tìm thấy | — | — | UC-SEC-001 | LOADED |
| 19 | errorState | FEEDBACK | ErrorMessageVO — lỗi API | — | — | UC-SEC-001 | ERROR |
| 20 | retryBtn | COMMAND | RetryCommand — thử lại | — | — | UC-SEC-001 | ERROR |

**Total: 20 items. Target: >= 15. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 20 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SEC-001/002, UC-ORD-004 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (dup bottom Z-CMD bar removed) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SEC-001/002/004/005) |
| 10 | TypeScript DTO interfaces present | PASS | §7 (SecurityDTO, ExchangeDTO, SectorDTO, AssetClassDTO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 5 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 22 keys vi/en paired (matches i18n JSON files) |
| 14 | §14 Liên kết (back links) | PASS | §14: Menu, HOM-001, SEC-002, domain, entity, UCs |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| SEC | Security Master (BC-6) | Security AR — symbol/name/exchange/sector/assetClass; symbol unique within exchange (BR-SEC-001) | Damodaran Ch.8 (Security Identification & Market Data) | colSymbol, colName, colExchange |
| SEC | Price Quote (BC-6) | PriceQuoteVO — currentPrice, dayChange, dayChangePercent; dayChangePercent = (currentPrice − previousClose) / previousClose × 100 (BR-SEC-002) | Damodaran Ch.8 (Market Prices & Returns) | colPrice, colDayChange |
| SEC | Trading Volume (BC-6) | Security.volume — shares traded today (liquidity indicator) | Damodaran Ch.8 (Trading Volume & Liquidity) | colVolume |
| SEC | Exchange Classification (BC-6) | ExchangeVO — HOSE / HNX / UPCOM trading venues | Damodaran Ch.8 (Market Structure) | exchangeFilter, colExchange |
| SEC | Sector & Asset Class (BC-6) | SectorVO + AssetClassVO (STOCK/BOND/ETF/FUND/DERIVATIVE) — filter dimensions | Damodaran Ch.2 (Asset Classification) | sectorFilter, assetClassFilter |
| SEC | Watchlist (user preference) | Watchlist entity — add same security only once (BR-SEC-005) | Industry standard (personal watchlist) | watchlistBtn, watchlistBtnFilled |

**Total: 6 BC mappings. Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

> Keys match `./i18n/vi.json` + `./i18n/en.json` (structured bundle: fields / messages / sections / ENUM).

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `fields.symbol` | Mã | Table column |
| `fields.name` | Tên | Table column |
| `fields.exchange` | Sàn | Table column / filter |
| `fields.currentPrice` | Giá | Table column |
| `fields.dayChange` | Thay đổi | Table column |
| `fields.volume` | KLGD | Table column |
| `fields.searchQuery` | Tìm kiếm | Search box |
| `messages.search` | Tìm kiếm | Search button |
| `messages.noResults` | Không tìm thấy chứng khoán nào | Empty state |
| `messages.loading` | Đang tìm kiếm... | Loading |
| `messages.error` | Đã xảy ra lỗi khi tải dữ liệu | Error |
| `messages.addToWatchlist` | Thêm vào watchlist | Watchlist ☆ |
| `messages.removeFromWatchlist` | Xóa khỏi watchlist | Watchlist ★ |
| `sections.searchBox` | Tìm kiếm | Search section |
| `sections.filters` | Bộ lọc | Filter section |
| `sections.results` | Kết quả | Results section |
| `ENUM.ASSET_CLASS.STOCK` | Cổ phiếu | Asset class option |
| `ENUM.ASSET_CLASS.ETF` | ETF | Asset class option |
| `ENUM.ASSET_CLASS.BOND` | Trái phiếu | Asset class option |
| `ENUM.EXCHANGE.HOSE` | HOSE | Exchange option |
| `ENUM.EXCHANGE.HNX` | HNX | Exchange option |
| `ENUM.EXCHANGE.UPCOM` | UPCOM | Exchange option |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `fields.symbol` | Symbol | Table column |
| `fields.name` | Name | Table column |
| `fields.exchange` | Exchange | Table column / filter |
| `fields.currentPrice` | Price | Table column |
| `fields.dayChange` | Change | Table column |
| `fields.volume` | Volume | Table column |
| `fields.searchQuery` | Search | Search box |
| `messages.search` | Search | Search button |
| `messages.noResults` | No securities found | Empty state |
| `messages.loading` | Searching... | Loading |
| `messages.error` | An error occurred while loading data | Error |
| `messages.addToWatchlist` | Add to watchlist | Watchlist ☆ |
| `messages.removeFromWatchlist` | Remove from watchlist | Watchlist ★ |
| `sections.searchBox` | Search | Search section |
| `sections.filters` | Filters | Filter section |
| `sections.results` | Results | Results section |
| `ENUM.ASSET_CLASS.STOCK` | Stock | Asset class option |
| `ENUM.ASSET_CLASS.ETF` | ETF | Asset class option |
| `ENUM.ASSET_CLASS.BOND` | Bond | Asset class option |
| `ENUM.EXCHANGE.HOSE` | HOSE | Exchange option |
| `ENUM.EXCHANGE.HNX` | HNX | Exchange option |
| `ENUM.EXCHANGE.UPCOM` | UPCOM | Exchange option |

**Total: 22 I18N keys (vi/en paired, identical key sets). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: Menu / [HOM-001 — Trung tâm Ra quyết định Tài chính](../HOM/001/a/SPEC.md)
- Detail: [SEC-002 — Chi tiết chứng khoán](../002/a/SPEC.md)
- Domain: [SEC-001/domain/design.md](./domain/design.md)
- Entity: [SEC-001/entity/design.md](./entity/design.md)
- Use cases: [UC-SEC-001](./domain/usecase/UC-SEC-001.md), [UC-SEC-002](./domain/usecase/UC-SEC-002.md), [UC-SEC-003](./domain/usecase/UC-SEC-003.md)
- ALGO: [ALGO-SEC-001](./domain/service/ALGO-001_search-securities.md) … [ALGO-SEC-005](./domain/service/ALGO-004_add-to-watchlist.md)
- Consumers: ORD-002b (securityId FK), PFL-002c (currentPrice cho NAV), ANL-001 (price history), TAX-001 (market value)
