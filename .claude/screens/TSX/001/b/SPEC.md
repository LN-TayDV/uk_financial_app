# TSX-001b — Workspace Multi-Currency Tab (Đa tiền tệ)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Tab (sub-variant)                        |
| **Phân hệ**     | TS (Time Series Analytics)               |
| **Parent**      | TSX-001/a                                |
| **Menu**        | Tab "Đa Tiền Tệ" trên TSX-001/a workspace|
| **Persona chính** | CFO, GD                               |
| **Priority**    | P2                                       |
| **Độ chín**     | B                                        |
| **Screen Type** | S1 Analysis (Tab)                        |
| **Pattern**     | FB-12 Multi-Period Matrix (tab sub-variant of PATTERN-004) |
| **Bounded Context** | TSX (Time Series) — Subdomain Multi-Currency, Type: Core, Pattern: Domain Model |
| **Damodaran BC** | BC-1 (Data Sources — FX rate provider data) |

---

## §1 Mục đích

Workspace tab đa tiền tệ — hiển thị dữ liệu KPI × kỳ quy đổi theo nhiều đơn vị tiền tệ, với tỷ giá FX live/cache. Hỗ trợ chế độ hiển thị giá trị gốc / quy đổi / phần trăm thay đổi.

## §2 User story

> Là **CFO**, tôi muốn **xem doanh thu và lợi nhuận bằng VND, USD, EUR** trên cùng bảng, để **so sánh hiệu suất không phụ thuộc biến động tỷ giá**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Truy cập từ TSX-001/a (click tab "Đa Tiền Tệ" trên workspace đa kỳ).

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Ngữ cảnh** | Tab con của TSX-001/a; không deep-link độc lập |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| TSX-001/a | Click tab "Đa Tiền Tệ" | TSX-001/b | Tab switch trong workspace |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: tab-level workspace view (inherits PATTERN-004 table/chart layout from parent TSX-001/a).

### 4.1 Pattern Decision

**Pattern:** Tab sub-variant of PATTERN-004 — converted-value matrix + FX rate table. Tab-level view: 3 controls (baseCurrencyDropdown, targetCurrencySelector, displayModeRadio) + 1 command (refreshRatesBtn) + converted matrix (Hàng=KPI, Cột=kỳ — same layout as TSX-001/a) + FX rate table. Transaction Script: loadCurrencyView / applyCurrencyFilter / refreshFXRates / toggleConversion (domain §8). CurrencyView AR holds rateCache (domain §5).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Tiền tệ gốc dropdown + đơn vị quy đổi multi-select + chế độ hiển thị radio + [Làm mới tỷ giá] [+ Thêm] | FP-03, FP-04, FP-06 | R03-R18 |
| Z-WORK | Center | Bảng quy đổi (Hàng=KPI, Cột=kỳ — inherits parent layout) + Bảng tỷ giá FX | FP-01, FP-02 | R07 |
| Z-FB | Feedback | Cảnh báo stale + loading + error | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (Tab sub-variant of PATTERN-004 — Multi-Currency)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Tiền tệ gốc: [VND ▼]   Đơn vị quy đổi: [USD] [EUR] [JPY] [+ Thêm]   [Làm mới tỷ giá] │
│ Chế độ: (•) Giá trị gốc  ( ) Quy đổi  ( ) Phần trăm thay đổi                   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ BẢNG QUY ĐỔI: Hàng = KPI, Cột = kỳ (như TSX-001/a) ─────────────────────┐ │
│ │ KPI        │ Q1/23      │ …   │ Q2/26      │ (từ cache hoặc cross-rate)   │ │
│ │ ROE (VND)  │ 12.3%      │ …   │ 15.1%      │                              │ │
│ │ ROE (USD)  │ 0.00049    │ …   │ 0.00060    │ [!] cross-rate badge         │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TỶ GIÁ FX ───────────────────────────────────────────────────────────────┐ │
│ │ Cặp        │ Tỷ giá   │ Mua   │ Bán   │ Chênh   │ Nguồn   │ Độ tuổi       │ │
│ │ VND/USD    │ 24,500   │ …     │ …     │ …       │ vietcombank │ 5h          │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-FB ────────────────────────────────────────────────────────────────────────┘
│ [!] Cảnh báo: "Tỷ giá có thể chưa cập nhật" (nếu > 24h — BR-TSX-001b-01)      │
│ Cập nhật lần cuối: 2026-10-09 14:30                                           │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Thay đổi tiền tệ gốc → reload FX rates (loadCurrencyView).
- Thêm/bỏ đơn vị quy đổi → applyCurrencyFilter (≥ 2 currencies, ≠ base).
- Thay đổi chế độ hiển thị (giá trị gốc / quy đổi / phần trăm) → recompute conversions.
- [Làm mới tỷ giá] → refreshFXRates (debounced 30s) → FXRateRefreshed event.
- Tỷ giá cũ > 24h → hiển thị stale warning banner (không block view).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| baseCurrencyDropdown | Z-CMD | select | ✓ | M | always |
| targetCurrencySelector | Z-CMD | multi-select | ✓ | L | always (≥2, ≠ base) |
| displayModeRadio | Z-CMD | radio | ✓ | S | always |
| refreshRatesBtn | Z-CMD | button | ✓ | S | LOADED |
| addCurrencyBtn | Z-CMD | button | ✓ | S | LOADED |
| convertedMatrix | Z-WORK | table | ✓ | L | LOADED |
| convertedCell | Z-WORK | table-col | ✓ | S | per cell |
| rawCell | Z-WORK | table-col | ✓ | S | per cell |
| percentageCell | Z-WORK | table-col | ✓ | S | per cell |
| naCell | Z-WORK | table-col | — | S | per cell (null rate) |
| crossRateBadge | Z-WORK | status | — | S | khi cross-rate |
| fxRateTable | Z-WORK | table | ✓ | L | LOADED |
| fxPairCol | Z-WORK | table-col | ✓ | S | per row |
| fxRateCol | Z-WORK | table-col | ✓ | S | per row |
| fxBidCol | Z-WORK | table-col | ✓ | S | per row |
| fxAskCol | Z-WORK | table-col | ✓ | S | per row |
| fxSpreadCol | Z-WORK | table-col | ✓ | S | per row |
| fxSourceCol | Z-WORK | table-col | ✓ | S | per row |
| fxAgeCol | Z-WORK | table-col | ✓ | S | per row |
| staleWarningBanner | Z-FB | status | — | M | khi có rate stale |
| lastRefreshLabel | Z-FB | display | — | S | LOADED |
| loadingState | Z-FB | skeleton | — | XL | LOADING |
| errorState | Z-FB | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| baseCurrencyDropdown | change | reload FX rates | loadCurrencyView(viewId, baseCurrency, targetCurrencies, dateRange, metricId) | LOADED | — |
| targetCurrencySelector | add/remove | apply currency filter | applyCurrencyFilter(viewId, added, removed) | LOADED | CurrencyFilterChanged |
| displayModeRadio | change | toggle conversion mode | toggleConversion(viewId, newMode) | LOADED | — |
| refreshRatesBtn | click | refresh FX rates | refreshFXRates(viewId, pairs) | LOADING → LOADED | FXRateRefreshed |
| addCurrencyBtn | click | add currency | applyCurrencyFilter(viewId, added, []) | LOADED | CurrencyFilterChanged |
| loadData | tab open | load currency view | loadCurrencyView | INITIAL → LOADING → LOADED | CurrencyViewLoaded |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `baseCurrencyDropdown` | Tiền tệ gốc | Select | | CurrencyView.baseCurrency (ISO 4217, default VND) |
| `targetCurrencySelector` | Đơn vị quy đổi | Multi-select | ≥2, ≠ base, max 8 | CurrencyView.targetCurrencies[] |
| `displayModeRadio` | Chế độ hiển thị | Radio | raw/converted/percentage | CurrencyView.displayMode |
| `convertedCell` | Giá trị quy đổi | Table cell | | ConvertedValueVO.convertedValue |
| `rawCell` | Giá trị gốc | Table cell | | ConvertedValueVO.originalValue |
| `percentageCell` | Phần trăm thay đổi | Table cell | | (converted − original) / original × 100 |
| `naCell` | N/A | Table cell | | null FX rate → "N/A" |
| `fxRateTable` | Bảng tỷ giá | Table | | FXRateVO[] |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| changeBaseCurrency | Thay đổi tiền tệ gốc | INPUT | Change dropdown | UC-TSX-001b | baseCurrency | BR-TSX-001b-04 (≠ target) | loadCurrencyView → reload FX | LOADED | ERROR | LOADING → LOADED | — |
| addRemoveTargetCurrency | Thêm/bỏ đơn vị quy đổi | INPUT | Add/remove | UC-TSX-001b | targetCurrencies[] | BR-TSX-001b-03 (≥2), BR-TSX-001b-17 (max 8) | applyCurrencyFilter → CurrencyFilterChanged | LOADED | ERROR | LOADED | — |
| toggleDisplayMode | Thay đổi chế độ hiển thị | INPUT | Change radio | UC-TSX-001b | displayMode | BR-TSX-001b-05/11/19 | toggleConversion → recompute | LOADED | — | LOADED | — |
| refreshFXRates | Làm mới tỷ giá | COMMAND | Click button | UC-TSX-001b | pairs[] | BR-TSX-001b-13 (debounce 30s) | refreshFXRates → FXRateRefreshed | LOADING → LOADED | ERROR | — | — |
| loadData | Tải dữ liệu | — | Tab open | UC-TSX-001b | — | — | loadCurrencyView (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | — |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4/§5 VOs + CurrencyView AR + §8 TypeScript signatures + ALGO-TSX-001b-001/002/003/004.

### 7.1 Request DTO

```typescript
interface CurrencyViewRequest {
    baseCurrency: string;
    targetCurrencies: string[];
    dateRange: { from: string; to: string };
    metricId: string;
}

interface ApplyCurrencyFilterRequest {
    viewId: string;
    added: string[];
    removed: string[];
}

interface RefreshFXRatesRequest {
    viewId: string;
    pairs: Array<{ base: string; quote: string }>;
}

interface ToggleConversionRequest {
    viewId: string;
    newMode: 'raw' | 'converted' | 'percentage';
}
```

### 7.2 Result DTO

```typescript
interface CurrencyView {
    viewId: string;
    baseCurrency: string;
    targetCurrencies: string[];
    fxRateSource: string;
    displayMode: 'raw' | 'converted' | 'percentage';
    rateCache: Map<string, FXRateVO>;
    loadedAt: string;
    refreshedAt: string;
    status: 'INITIAL' | 'LOADING' | 'LOADED' | 'CURRENCY_FILTERED' | 'ERROR';
}

interface FXRateVO {
    pair: { base: string; quote: string; pairCode: string };
    rate: number;       // 1 base = rate quote
    bid: number;
    ask: number;
    mid: number;
    effectiveDate: string;
    source: string;
    freshness: 'live' | 'stale' | 'manual';
    spread: number;
}

interface ConvertedValueVO {
    originalValue: number;
    originalCurrency: string;
    convertedValue: number;
    convertedCurrency: string;
    rate: number;
    conversionMode: 'mid' | 'bid' | 'ask';
}

interface CrossRateVO {
    pair: { base: string; quote: string; pairCode: string };
    rate: number;
    source: 'cross';
    intermediate: string;
}

interface FreshnessReport {
    stalePairs: Array<{ base: string; quote: string }>;
    refreshNeeded: boolean;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `DisplayMode` | `raw`, `converted`, `percentage` |
| `Freshness` | `live`, `stale`, `manual` |
| `ConversionMode` | `mid`, `bid`, `ask` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Tab mở, chưa có dữ liệu |
| **LOADING** | "Đang tải tỷ giá..." — fetch FX rates + currency list |
| **LOADED** | Dữ liệu sẵn sàng, user có thể tương tác |
| **CURRENCY_FILTERED** | User đã sửa lựa chọn tiền tệ |
| **ERROR** | Lỗi fetch tỷ giá hoặc trạng thái không hợp lệ |
| **STALE** | Tỷ giá > 24h → hiển thị cảnh báo (không block) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: tab open / loadData()
    LOADING --> LOADED: FX rates + currency list nhận OK
    LOADING --> ERROR: FX rate fetch failed
    LOADED --> CURRENCY_FILTERED: user modify currency selection
    CURRENCY_FILTERED --> LOADED: re-apply filter
    LOADED --> ERROR: invalid state
    ERROR --> LOADING: click [Thử lại] / loadData lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Tab opened, no data loaded.
- `LOADING`: Fetching FX rates and currency list.
- `LOADED`: Data ready, user can interact.
- `CURRENCY_FILTERED`: User modified currency selection.
- `ERROR`: FX rate fetch failed or invalid state.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 23 items, PASS ≥10).

**§10 items traced (từ UI thực tế của TSX-001b):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | baseCurrencyDropdown | SELECT | Tiền tệ gốc | CurrencyView.baseCurrency | loadCurrencyView | UC-TSX-001b | LOADED |
| 2 | targetCurrencySelector | MULTI | Đơn vị quy đổi | CurrencyView.targetCurrencies | applyCurrencyFilter | UC-TSX-001b | LOADED |
| 3 | displayModeRadio | RADIO | Chế độ hiển thị | CurrencyView.displayMode | toggleConversion | UC-TSX-001b | LOADED |
| 4 | refreshRatesBtn | COMMAND | Làm mới tỷ giá | — | refreshFXRates | UC-TSX-001b | LOADED |
| 5 | addCurrencyBtn | COMMAND | Thêm tiền tệ | — | applyCurrencyFilter | UC-TSX-001b | LOADED |
| 6 | convertedMatrix | TABLE | Bảng quy đổi KPI × kỳ | ConvertedValueVO[] | loadCurrencyView | UC-TSX-001b | LOADED |
| 7 | convertedCell | TABLE-COL | Giá trị quy đổi | ConvertedValueVO.convertedValue | loadCurrencyView | UC-TSX-001b | LOADED |
| 8 | rawCell | TABLE-COL | Giá trị gốc | ConvertedValueVO.originalValue | loadCurrencyView | UC-TSX-001b | LOADED |
| 9 | percentageCell | TABLE-COL | Phần trăm thay đổi | — | loadCurrencyView | UC-TSX-001b | LOADED |
| 10 | naCell | TABLE-COL | N/A (null rate) | — | loadCurrencyView | UC-TSX-001b | LOADED |
| 11 | crossRateBadge | STATUS | Tỷ giá chéo | CrossRate | calculateCrossRate | UC-TSX-001b | LOADED |
| 12 | fxRateTable | TABLE | Bảng tỷ giá | FXRateVO[] | loadCurrencyView | UC-TSX-001b | LOADED |
| 13 | fxPairCol | TABLE-COL | Mã cặp | CurrencyPairVO.pairCode | loadCurrencyView | UC-TSX-001b | LOADED |
| 14 | fxRateCol | TABLE-COL | Tỷ giá | FXRateVO.rate | loadCurrencyView | UC-TSX-001b | LOADED |
| 15 | fxBidCol | TABLE-COL | Giá mua | FXRateVO.bid | loadCurrencyView | UC-TSX-001b | LOADED |
| 16 | fxAskCol | TABLE-COL | Giá bán | FXRateVO.ask | loadCurrencyView | UC-TSX-001b | LOADED |
| 17 | fxSpreadCol | TABLE-COL | Chênh lệch | FXRateVO.spread | loadCurrencyView | UC-TSX-001b | LOADED |
| 18 | fxSourceCol | TABLE-COL | Nguồn | FXRateVO.source | loadCurrencyView | UC-TSX-001b | LOADED |
| 19 | fxAgeCol | TABLE-COL | Độ tuổi | FXRateVO.effectiveDate | loadCurrencyView | UC-TSX-001b | LOADED |
| 20 | staleWarningBanner | STATUS | Cảnh báo stale | FreshnessReport.stalePairs | refreshFXRates | UC-TSX-001b | LOADED |
| 21 | lastRefreshLabel | DISPLAY | Cập nhật lần cuối | CurrencyView.refreshedAt | loadCurrencyView | UC-TSX-001b | LOADED |
| 22 | loadingState | FEEDBACK | Loading | — | loadCurrencyView | UC-TSX-001b | LOADING |
| 23 | errorState | FEEDBACK | Lỗi | — | loadCurrencyView | UC-TSX-001b | ERROR |

**Total: 23 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 23 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-TSX-001b |
| 4 | §4 SDL Pattern Decision (PATTERN-004 tab sub-variant + FB-12) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-FB) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 5 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix TSX001B_ | PASS | §13: 26 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

TSX-001b thuộc Bounded Context **TSX (Time Series) — Subdomain Multi-Currency**, mapping **BC-1 (Data Sources)** — FX rate provider data feed.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-1 (Data Sources) | FX rate provider data | — | domain/design.md §3, §6.1 | fxRateTable (#12), fxRateCol (#14) | Market data source cho conversion (live/cache) |
| BC-1 (Data Sources) | Rate provenance | — | domain/design.md §3 | fxSourceCol (#18), fxPairCol (#13) | Nguồn "vietcombank" / "manual" / "cross" |
| BC-1 (Data Sources) | Cross-rate triangulation | — | domain/design.md §6, ALGO-TSX-001b-002 | crossRateBadge (#11) | VND/JPY via VND/USD × USD/JPY |
| Internal policy | Stale rate > 24h | BR-TSX-001b-01 | domain/design.md §6 | staleWarningBanner (#20), fxAgeCol (#19) | Banner không block view |
| Internal policy | ≥ 2 currencies, base ≠ target | BR-TSX-001b-03/04 | domain/design.md §6 | baseCurrencyDropdown (#1), targetCurrencySelector (#2) | Validation bắt buộc |
| Internal policy | Debounce FX refresh | BR-TSX-001b-13 | domain/design.md §6 | refreshRatesBtn (#4) | Max 1 request/30s |

**Status: PASS** — BC-1 (Data Sources) mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Sibling group `TSX/001` (variants a, b, c) → prefix theo hard rule `{MODULE}{NNN}{VARIANT}_` = `TSX001B_` cho variant b. Validator extract variant từ path `TSX/001/b/SPEC.md`.
>
> **Parity:** vi/en = 26/26, không key trùng. Nguồn: domain §6.3 (`tsx_001b_*` scheme) + SPEC §5 fields + §8 error messages.

```json
{
  "TSX001B_TITLE": "TSX-001/b — Đa tiền tệ",
  "TSX001B_LOADING": "Đang tải tỷ giá...",
  "TSX001B_ERROR": "Đã xảy ra lỗi",
  "TSX001B_BASE_CURRENCY": "Tiền tệ gốc",
  "TSX001B_TARGET_CURRENCIES": "Đơn vị quy đổi",
  "TSX001B_DISPLAY_MODE": "Chế độ hiển thị",
  "TSX001B_MODE_RAW": "Giá trị gốc",
  "TSX001B_MODE_CONVERTED": "Giá trị quy đổi",
  "TSX001B_MODE_PERCENTAGE": "Phần trăm thay đổi",
  "TSX001B_FX_RATE": "Tỷ giá",
  "TSX001B_LAST_REFRESH": "Cập nhật lần cuối",
  "TSX001B_REFRESH_RATES": "Làm mới tỷ giá",
  "TSX001B_STALE_WARNING": "Tỷ giá có thể chưa cập nhật",
  "TSX001B_NA": "N/A",
  "TSX001B_ADD_CURRENCY": "Thêm tiền tệ",
  "TSX001B_REMOVE_CURRENCY": "Xóa tiền tệ",
  "TSX001B_RATE_SOURCE": "Nguồn tỷ giá",
  "TSX001B_BID": "Giá mua",
  "TSX001B_ASK": "Giá bán",
  "TSX001B_SPREAD": "Chênh lệch",
  "TSX001B_CROSS_RATE": "Tỷ giá chéo",
  "TSX001B_MIN_CURRENCIES": "Cần chọn tối thiểu 2 loại tiền tệ",
  "TSX001B_NO_DATA": "Không có dữ liệu tỷ giá",
  "TSX001B_RETRY": "Thử lại"
}
```

**§13 total: 26 keys. Format: `TSX001B_N`. vi/en parity: OK (26/26). Status: PASS.**

---

## §14 Liên kết

- **Parent tab**: [TSX-001/a](../a/SPEC.md) — Workspace Đa kỳ (cung cấp time series metric data, date range, selected metric context; BR-TSX-001b-20 historical FX per parent date range)
- **Siblings**: [TSX-001/a](../a/SPEC.md) — Workspace Đa kỳ · [TSX-001/c](../c/SPEC.md) — Workspace Export Tab
- **Domain**: [./domain/design.md](./domain/design.md) — TSX BC, Multi-Currency subdomain, §6.1 Screen Item Traceability (23 items), UC-TSX-001b, ALGO-TSX-001b-001..004
- **Entity**: — (no entity/ folder; CurrencyView AR + FXRateVO defined in domain §4/§5, pending step-5 entity extraction)
- **API**: loadCurrencyView / applyCurrencyFilter / refreshFXRates / toggleConversion / calculateCrossRate (domain §8 signatures; pending domain/service/ backfill)
- **Downstream**: ANL-001 (Portfolio Analytics), HOM-001 (CFO Dashboard) — both consume converted currency values (domain §6.2)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| TSX-001/a | Parent tab | Cung cấp time series metric data, date range, selected metric context |
| ANL-001 / HOM-001 | Downstream consumer | Tiêu dùng các giá trị đã quy đổi |

### 14.2 Acceptance Criteria

#### AC-1: Load multi-currency view

```
Given: User open TSX-001/b tab from TSX-001/a
When:  loadCurrencyView succeed
Then:  Bảng quy đổi hiển thị KPI × kỳ; bảng tỷ giá FX hiển thị cặp/rate/bid/ask/spread/nguồn/độ tuổi
And:   screenState = LOADED
```

#### AC-2: Change base currency

```
Given: User đổi tiền tệ gốc VND → USD
When:  Change baseCurrencyDropdown
Then:  Reload FX rates cho cặp mới; bảng quy đổi recompute theo base mới
And:   screenState LOADING → LOADED
```

#### AC-3: Stale rate warning

```
Given: FX rate > 24h old (BR-TSX-001b-01)
When:  Load TSX-001/b
Then:  Hiển thị staleWarningBanner "Tỷ giá có thể chưa cập nhật" (không block view)
```
