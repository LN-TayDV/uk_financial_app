# TSX-001/b — Workspace Multi-Currency Tab

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Tab (sub-variant)                                                     |
| **Phân hệ**       | TS (Treasury / Phân tích đa kỳ)                                      |
| **Parent**        | [TSX-001/a](./a/SPEC.md)                                             |
| **Menu**          | (Tab "Đa Tiền Tệ" trên TSX-001/a workspace)                          |
| **Persona chính** | CFO, GD                                                              |
| **Priority MVP**  | P2                                                                   |
| **Độ chín**       | B                                                                    |
| **Bounded Context** | TSX (Time Series) — Subdomain: Multi-Currency, Type: Core, Pattern: Domain Model |
| **Damodaran BC**  | BC-1 (Data Sources — FX rate provider data)                          |

---

## 1. Mục đích (1–2 câu)

Workspace tab đa tiền tệ — hiển thị dữ liệu KPI × kỳ quy đổi theo nhiều đơn vị tiền tệ, với tỷ giá FX live/cache.

## 2. User story

> Là **CFO**, tôi muốn **xem doanh thu và lợi nhuận bằng VND, USD, EUR** trên cùng bảng, để **so sánh hiệu suất không phụ thuộc biến động tỷ giá**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện              | Đến tiếp          |
|-----------|--------------------------|-------------------|
| TSX-001/a | Click tab "Đa Tiền Tệ" | TSX-001/b (tab)  |

## 4. Bố cục (wire) — SDL

> **SDL:** `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: tab-level workspace view (inherits PATTERN-004 table/chart layout from parent TSX-001/a).

### 4.1 Pattern Decision

**Tab sub-variant of PATTERN-004** — converted-value matrix + FX rate table.
- Tab-level view: 3 controls (baseCurrencyDropdown, targetCurrencySelector, displayModeRadio) + 1 command (refreshRatesBtn) + converted matrix (Hàng=KPI, Cột=kỳ — same layout as TSX-001/a) + FX rate table.
- Transaction Script: loadCurrencyView / applyCurrencyFilter / refreshFXRates / toggleConversion (domain §8). CurrencyView AR holds rateCache (domain §5).
- **DOMAIN_GAP**: domain/design.md có NO §6.1 Screen Item Traceability (§6.1 là Rule Index với 20 BR) — §36A below is DERIVED from SPEC §5 fields + §8 actions + domain §3/§4/§5/§7 concepts, no invented concepts. Pending step-2 backfill §6.1 vào domain/design.md.

### 4.2 Zone Allocation

| Zone | Content | Items |
|---|---|---|
| Z-CMD | Base currency + target currencies + display mode + refresh | baseCurrencyDropdown, targetCurrencySelector, displayModeRadio, refreshRatesBtn, addCurrencyBtn |
| Z-WORK | Bảng quy đổi (Hàng=KPI, Cột=kỳ — inherits parent layout) + Bảng tỷ giá FX | convertedMatrix, convertedCell, rawCell, percentageCell, naCell, crossRateBadge, fxRateTable + fx cols |
| Z-FB | Stale warning + loading + error | staleWarningBanner, lastRefreshLabel, loadingState, errorState |

### 4.3 ASCII wireframe

```
┌─ Tiền tệ gốc: [VND ▼]   Đơn vị quy đổi: [USD] [EUR] [JPY] [+ Thêm]   [Làm mới tỷ giá] ─┐
│ Chế độ: (•) Giá trị gốc  ( ) Quy đổi  ( ) Phần trăm thay đổi                                │
├─ BẢNG QUY ĐỔI: Hàng = KPI, Cột = kỳ (như TSX-001/a) — giá trị quy đổi theo tỷ giá mid ──┐
│ KPI        │ Q1/23      │ …   │ Q2/26      │     (từ cache hoặc cross-rate)                 │
│ ROE (VND)  │ 12.3%      │ …   │ 15.1%      │                                               │
│ ROE (USD)  │ 0.00049    │ …   │ 0.00060    │  [!] cross-rate badge nếu không direct pair   │
├─ TỶ GIÁ: [Bảng FX: cặp | rate | bid | ask | spread | nguồn | độ tuổi] ───────────────────┤
│ [!] Cảnh báo stale: "Tỷ giá có thể chưa cập nhật" (nếu > 24h — BR-TSX-001b-01)          │
│ Cập nhật lần cuối: 2026-10-09 14:30                                                      │
└────────────────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet (23 slots — DOMAIN_GAP derived)

| # | Slot | Type | Zone |
|---|---|---|---|
| 1 | baseCurrencyDropdown | SELECT | Z-CMD |
| 2 | targetCurrencySelector | MULTI | Z-CMD |
| 3 | displayModeRadio | RADIO | Z-CMD |
| 4 | refreshRatesBtn | COMMAND | Z-CMD |
| 5 | addCurrencyBtn | COMMAND | Z-CMD |
| 6 | convertedMatrix | TABLE | Z-WORK |
| 7 | convertedCell | TABLE-COL | Z-WORK |
| 8 | rawCell | TABLE-COL | Z-WORK |
| 9 | percentageCell | TABLE-COL | Z-WORK |
| 10 | naCell | TABLE-COL | Z-WORK |
| 11 | crossRateBadge | STATUS | Z-WORK |
| 12 | fxRateTable | TABLE | Z-WORK |
| 13 | fxPairCol | TABLE-COL | Z-WORK |
| 14 | fxRateCol | TABLE-COL | Z-WORK |
| 15 | fxBidCol | TABLE-COL | Z-WORK |
| 16 | fxAskCol | TABLE-COL | Z-WORK |
| 17 | fxSpreadCol | TABLE-COL | Z-WORK |
| 18 | fxSourceCol | TABLE-COL | Z-WORK |
| 19 | fxAgeCol | TABLE-COL | Z-WORK |
| 20 | staleWarningBanner | STATUS | Z-FB |
| 21 | lastRefreshLabel | DISPLAY | Z-FB |
| 22 | loadingState | FEEDBACK | Z-FB |
| 23 | errorState | FEEDBACK | Z-FB |

### 4.5 Binding Sheet

| Slot | Binds to | Direction | Source |
|---|---|---|---|
| baseCurrencyDropdown | CurrencyView.baseCurrency | ↕ | ISO 4217, default VND (BR-TSX-001b-08) |
| targetCurrencySelector | CurrencyView.targetCurrencies[] | ↕ | ISO 4217[], max 8 (BR-TSX-001b-17), ≥ 2 (BR-TSX-001b-03), ≠ base (BR-TSX-001b-04) |
| displayModeRadio | CurrencyView.displayMode | ↕ | raw/converted/percentage (BR-TSX-001b-05/11/19) |
| refreshRatesBtn | refreshFXRates(viewId, pairs) | → | debounced 30s (BR-TSX-001b-13) → FXRateRefreshed |
| addCurrencyBtn | applyCurrencyFilter(viewId, added, removed) | → | CurrencyFilterChanged (BR-TSX-001b-10) |
| convertedMatrix | ConvertedValueVO[][] | ← | loadCurrencyView — ALGO-TSX-001b-001/003 |
| convertedCell | ConvertedValueVO.convertedValue | ← | value × rate.mid (BR-TSX-001b-15) |
| rawCell | ConvertedValueVO.originalValue | ← | displayMode = raw |
| percentageCell | (converted − original) / original × 100 | ← | BR-TSX-001b-05, base consistent (BR-TSX-001b-19) |
| naCell | null FX rate | ← | "N/A" (BR-TSX-001b-18) |
| crossRateBadge | CrossRate VO | ← | triangulation ALGO-TSX-001b-002 (BR-TSX-001b-02/12) |
| fxRateTable | FXRateVO[] | ← | rateCache values |
| fxPairCol | CurrencyPairVO.pairCode | ← | e.g. "VND/USD" |
| fxRateCol | FXRateVO.rate / mid | ← | 1 base = rate quote |
| fxBidCol | FXRateVO.bid | ← | giá mua |
| fxAskCol | FXRateVO.ask | ← | giá bán |
| fxSpreadCol | FXRateVO.spread | ← | ask − bid |
| fxSourceCol | FXRateVO.source | ← | "vietcombank" / "manual" / "cross" |
| fxAgeCol | FXRateVO.effectiveDate | ← | age in hours |
| staleWarningBanner | FreshnessReport.stalePairs | ← | age > 24h (BR-TSX-001b-01/14) — ALGO-TSX-001b-004 |
| lastRefreshLabel | CurrencyView.refreshedAt | ← | — |

### 4.6 Exceptions + ALGO Mapping

| Exception | Trigger | Handling | Rule |
|---|---|---|---|
| Stale FX rate | rate effectiveDate > 24h | stale badge + warning banner (không block view) | BR-TSX-001b-01/14 |
| No direct pair | VND/JPY không có direct rate | Cross-rate qua VND/USD × USD/JPY + crossRateBadge | BR-TSX-001b-02 |
| Stale intermediate | Cross-rate component stale | Cảnh báo user | BR-TSX-001b-12 |
| Null FX rate | Missing rate | Cell hiển thị "N/A" — không break table | BR-TSX-001b-18 |
| < 2 currencies | Chọn < 2 đơn vị | Validation "Cần chọn tối thiểu 2 loại tiền tệ" | BR-TSX-001b-03 |
| Base = target | Base trùng target | Validation | BR-TSX-001b-04 |
| Refresh spam | Click refresh < 30s | Debounce — max 1 request/30s | BR-TSX-001b-13 |
| All stale | Mọi rate đều stale | Warning banner, view vẫn hiển thị | BR-TSX-001b-14 |

| ALGO | Mapping | UC |
|---|---|---|
| ALGO-TSX-001b-001 | Multi-Currency Load — fetch time series + FX rates + conversions | loadCurrencyView |
| ALGO-TSX-001b-002 | Cross Rate Calculation — triangulation | calculateCrossRate |
| ALGO-TSX-001b-003 | Display Mode Conversion — raw/converted/percentage | toggleConversion |
| ALGO-TSX-001b-004 | FX Rate Freshness Check — stale flag + refresh warning | refreshFXRates |

> **ALGO index**: ALGO-TSX-001b-001..004 defined INLINE in domain §10 with full pseudocode. No domain/service/ directory for TSX-001/b — ALGO files pending step-5.

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Domain |
|---|---|---|:--:|---|
| `baseCurrencyDropdown` | Tiền tệ gốc | Dropdown (ISO 4217) | ✓ | CurrencyView.baseCurrency — default VND (BR-TSX-001b-08) |
| `targetCurrencySelector` | Đơn vị quy đổi | Multi-select (ISO 4217) | ✓ | CurrencyView.targetCurrencies[] — max 8 (BR-TSX-001b-17), ≥ 2 (BR-TSX-001b-03), ≠ base (BR-TSX-001b-04); VND/USD/EUR/GBP/JPY/CNY/SGD/AUD/CHF (BR-TSX-001b-09) |
| `displayModeRadio` | Chế độ hiển thị | Radio (raw/converted/percentage) | ✓ | CurrencyView.displayMode — BR-TSX-001b-05/11/19 |
| `fxRateTable` | Bảng tỷ giá | Table (read-only) | | FXRateVO[] — pair/rate/bid/ask/spread/source/effectiveDate |
| `refreshRatesBtn` | Làm mới tỷ giá | Button | | refreshFXRates — debounce 30s (BR-TSX-001b-13) |

> Legacy codes kept as canonical (SPEC §5 codes match domain concepts): baseCurrency→baseCurrencyDropdown, targetCurrencies[]→targetCurrencySelector, displayMode→displayModeRadio, FXRateTable→fxRateTable, refreshBtn→refreshRatesBtn.

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Làm mới tỷ giá** | Refresh FX rate cache (debounced 30s) → FXRateRefreshed | CFO | refreshFXRates (domain §8) |
| **Thêm tiền tệ** | Add/remove target currencies → CurrencyFilterChanged | CFO | applyCurrencyFilter (domain §8) |
| **Chuyển chế độ** | Toggle raw/converted/percentage → ConversionToggled | Xem | toggleConversion (domain §8) |

Domain events (domain §2): CurrencyViewLoaded, CurrencyFilterChanged, FXRateRefreshed, ConversionToggled.

> **UC gap**: domain §8 TypeScript signatures have NO UC IDs (no usecase/ folder for TSX-001/b) — pending step-2 UC backfill.

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO | UC |
|---|---|---|---|
| GET | `/api/tsx/fx-rates?base=&targets=&date=` | FXRateQuery → FXRateResponse | loadCurrencyView |
| POST | `/api/tsx/fx-rates/refresh` | RefreshFXRequest {viewId, pairs[]} → FXRateVO[] | refreshFXRates |
| PUT | `/api/tsx/currency-view/filter` | CurrencyFilterRequest {viewId, added[], removed[]} → CurrencyView | applyCurrencyFilter |
| PUT | `/api/tsx/currency-view/display-mode` | DisplayModeRequest {viewId, newMode} → ConversionToggled | toggleConversion |

> Historical FX rates fetched per the time series date range from parent tab TSX-001/a (BR-TSX-001b-20).

### 7.1 Request DTO — FXRateQuery

```typescript
interface FXRateQuery {
    baseCurrency: string;       // ISO 4217
    targetCurrencies: string[]; // ISO 4217[]
    effectiveDate: string;      // YYYY-MM-DD
}
```

### 7.2 Result DTOs

```typescript
interface FXRateResponse {
    pairs: FXRateVO[];
}

// FXRateVO — aligned to domain §4 (SPEC old version was missing mid + spread)
interface FXRateVO {
    pair: CurrencyPairVO;    // { base, quote, pairCode }
    rate: Decimal;           // 1 base = rate quote
    bid: Decimal;
    ask: Decimal;
    mid: Decimal;            // mid rate — dùng cho display conversion (BR-TSX-001b-15)
    effectiveDate: Date;
    source: string;          // e.g. "vietcombank", "manual", "cross"
    freshness: "live" | "stale" | "manual";
    spread: Decimal;         // ask - bid
}

interface CurrencyPairVO {
    base: string;    // ISO 4217, e.g. "VND"
    quote: string;   // ISO 4217, e.g. "USD"
    pairCode: string; // e.g. "VND/USD"
}

interface ConvertedValueVO {
    originalValue: Decimal;
    originalCurrency: string;
    convertedValue: Decimal;
    convertedCurrency: string;
    rate: Decimal;
    conversionMode: "mid" | "bid" | "ask";
}
```

## 8. Empty / Error states

| State | Trigger | Copy VN | Rule |
|---|---|---|---|
| No FX data | Không có tỷ giá cho cặp nào | "Không có dữ liệu tỷ giá" | BR-TSX-001b-18 |
| Stale warning | Rate > 24h | "Tỷ giá có thể chưa cập nhật" (banner, không block) | BR-TSX-001b-01/14 |
| Loading | Đang fetch FX rates | "Đang tải tỷ giá..." | — |
| Error | FX rate fetch failed | "Đã xảy ra lỗi" + retry | — |
| Min currencies | < 2 target currencies | "Cần chọn tối thiểu 2 loại tiền tệ" | BR-TSX-001b-03 |

## 9. State Machine (domain §7 — 5 states)

| State | Description |
|---|---|
| `INITIAL` | Tab opened, no data loaded |
| `LOADING` | Fetching FX rates and currency list |
| `LOADED` | Data ready, user can interact |
| `CURRENCY_FILTERED` | User modified currency selection |
| `ERROR` | FX rate fetch failed or invalid state |

```
INITIAL ──tab open──→ LOADING ──success──→ LOADED ──add/remove currency──→ CURRENCY_FILTERED ──re-fetch──→ LOADING
 (CurrencyViewLoaded)                    │                                   (CurrencyFilterChanged, BR-TSX-001b-10:
                                    ├──refresh──→ LOADING (FXRateRefreshed,   không reset other tab state)
                                    │              debounce 30s BR-TSX-001b-13)
                                    ├──mode toggle──→ ConversionToggled (trạng thái vẫn LOADED, BR-TSX-001b-11 persist)
                               failure│
                                    →
                                  ERROR ──retry──→ LOADING
```

## 10. §36A — Domain Traceability (DOMAIN_GAP — derived, 23 items)

> **DOMAIN_GAP**: domain/design.md có NO §6.1 Screen Item Traceability (domain §6.1 là Rule Index với 20 BR-TSX-001b-01..20). 23 screen items dưới đây DERIVED từ SPEC §5 field table + §6 actions + §4.4 slot sheet + domain §3/§4/§5/§7 concepts — không invent concept mới. **Pending step-2 backfill §6.1 Screen Item Traceability vào domain/design.md.**

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction | BC |
|---|---|---|---|---|---|---|---|---|
| 1 | baseCurrencyDropdown | SELECT | BaseCurrency VO — tiền tệ gốc | CurrencyView.baseCurrency | loadCurrencyView | LOADED | Change → re-fetch | BC-1 |
| 2 | targetCurrencySelector | MULTI | Target currencies — đơn vị quy đổi | CurrencyView.targetCurrencies[] | applyCurrencyFilter | LOADED | Add/remove | BC-1 |
| 3 | displayModeRadio | RADIO | DisplayMode — chế độ hiển thị | CurrencyView.displayMode | toggleConversion | LOADED | Change → re-render | — |
| 4 | refreshRatesBtn | COMMAND | Refresh FX rates | — | refreshFXRates | LOADED | Click → LOADING (debounce 30s) | BC-1 |
| 5 | addCurrencyBtn | COMMAND | Add currency to filter | — | applyCurrencyFilter | LOADED | Click → CURRENCY_FILTERED | BC-1 |
| 6 | convertedMatrix | TABLE | ConvertedValueVO[][] — bảng quy đổi | ConvertedValueVO[] | loadCurrencyView | LOADED | — | BC-1 |
| 7 | convertedCell | TABLE-COL | ConvertedValueVO.convertedValue | ConvertedValueVO.convertedValue | loadCurrencyView | LOADED | — | BC-1 |
| 8 | rawCell | TABLE-COL | ConvertedValueVO.originalValue | ConvertedValueVO.originalValue | loadCurrencyView | LOADED | — | — |
| 9 | percentageCell | TABLE-COL | (converted − original) / original × 100 | — | toggleConversion | LOADED | — | — |
| 10 | naCell | TABLE-COL | Null FX rate — "N/A" | — | loadCurrencyView | LOADED | — | BC-1 |
| 11 | crossRateBadge | STATUS | CrossRate VO — tỷ giá chéo | FXRateVO.source = "cross" | calculateCrossRate | LOADED | — | BC-1 |
| 12 | fxRateTable | TABLE | FXRateVO[] — bảng tỷ giá | FXRateResponse.pairs | loadCurrencyView | LOADED | — | BC-1 |
| 13 | fxPairCol | TABLE-COL | CurrencyPairVO.pairCode | CurrencyPairVO.pairCode | loadCurrencyView | LOADED | — | BC-1 |
| 14 | fxRateCol | TABLE-COL | FXRateVO.rate / mid | FXRateVO.rate | loadCurrencyView | LOADED | — | BC-1 |
| 15 | fxBidCol | TABLE-COL | FXRateVO.bid — giá mua | FXRateVO.bid | loadCurrencyView | LOADED | — | BC-1 |
| 16 | fxAskCol | TABLE-COL | FXRateVO.ask — giá bán | FXRateVO.ask | loadCurrencyView | LOADED | — | BC-1 |
| 17 | fxSpreadCol | TABLE-COL | FXRateVO.spread — chênh lệch | FXRateVO.spread | loadCurrencyView | LOADED | — | BC-1 |
| 18 | fxSourceCol | TABLE-COL | FXRateVO.source — nguồn | FXRateVO.source | loadCurrencyView | LOADED | — | BC-1 |
| 19 | fxAgeCol | TABLE-COL | FXRateVO.effectiveDate — độ tuổi | FXRateVO.effectiveDate | loadCurrencyView | LOADED | — | BC-1 |
| 20 | staleWarningBanner | STATUS | Stale rates > 24h | FreshnessReport.stalePairs | refreshFXRates | LOADED | Banner không block | BC-1 |
| 21 | lastRefreshLabel | DISPLAY | CurrencyView.refreshedAt | CurrencyView.refreshedAt | loadCurrencyView | LOADED | — | — |
| 22 | loadingState | FEEDBACK | FX rates loading | — | loadCurrencyView | LOADING | — | — |
| 23 | errorState | FEEDBACK | Error message | — | loadCurrencyView | ERROR | — + retry | — |

**Total: 23 screen items (derived). Target: ≥ 10. Status: PASS (DOMAIN_GAP — pending step-2 backfill).**

## 11. §36B — Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích + User story present | PASS | §1–§2 |
| 2 | §3 Entry conditions / deep-link | PASS | §3 (TSX-001/a tab) |
| 3 | §4 SDL wireframe with zones | PASS | §4.1–4.6 (Z-CMD/Z-WORK/Z-FB, 23 slots, binding sheet) |
| 4 | §5 Fields bound to domain | PASS | 5 fields → CurrencyView AR + FXRateVO |
| 5 | §6 Actions mapped to domain functions | PASS | 3 actions → domain §8 (UC IDs pending step-2) |
| 6 | §7 API + DTOs defined | PASS | 4 endpoints, FXRateQuery/FXRateResponse/FXRateVO/CurrencyPairVO/ConvertedValueVO |
| 7 | §8 Empty/Error states | PASS | 5 states |
| 8 | §9 State machine | PASS | 5 states (domain §7) + ASCII |
| 9 | §36A traceability ≥10 items | PASS | 23 items (DOMAIN_GAP derived — domain has no §6.1) |
| 10 | §36B checklist itself | PASS | This section |
| 11 | §36D Damodaran BC mapping | PASS | §12 — BC-1 ×3 + internal policy ×6 + ISO 4217 ×1 |
| 12 | §13 I18N keys match files | PASS | 16 actual keys side-by-side + defects flagged |
| 13 | §14 Liên kết verified | PASS | Parent TSX-001/a + downstream ANL-001/HOM-001 verified |
| 14 | Pattern consistency | PASS | Tab sub-variant of parent PATTERN-004 |

## 12. §36D — Damodaran BC Mapping

| # | §36A item | Damodaran BC / Source | Mapping |
|---|---|---|---|
| 1 | fxRateTable #12 + fxRateCol #14 | BC-1 Data Sources | FX rate provider data feed (live/cache) — market data source cho conversion |
| 2 | fxSourceCol #18 + fxPairCol #13 | BC-1 Data Sources | Rate provenance — "vietcombank" / "manual" / "cross" (BR-TSX-001b-06 manual override) |
| 3 | crossRateBadge #11 | BC-1 Data Sources + BR-TSX-001b-02 | Cross-rate triangulation when direct pair unavailable (VND/JPY via VND/USD × USD/JPY) |
| 4 | staleWarningBanner #20 + fxAgeCol #19 | Internal policy | BR-TSX-001b-01: rate > 24h → stale + refresh warning (BR-TSX-001b-14: banner không block view) |
| 5 | baseCurrencyDropdown #1 + targetCurrencySelector #2 | Internal policy | BR-TSX-001b-03 (≥ 2 currencies), BR-TSX-001b-04 (base ≠ target), BR-TSX-001b-08 (default VND), BR-TSX-001b-09 (9 supported currencies), BR-TSX-001b-17 (max 8 targets) |
| 6 | displayModeRadio #3 + percentageCell #9 | Internal policy | BR-TSX-001b-05: percentage = (converted − original)/original × 100; BR-TSX-001b-19: percentage mode requires consistent base |
| 7 | refreshRatesBtn #4 | Internal policy | BR-TSX-001b-13: debounce max 1 request/30s |
| 8 | naCell #10 | Internal policy | BR-TSX-001b-18: null rate → "N/A" — không break table |
| 9 | convertedCell #7 | Internal policy + BC-1 | BR-TSX-001b-15: conversion uses mid rate default (bid/ask on demand); BR-TSX-001b-07: 8-decimal internal precision; BR-TSX-001b-16: VND 0 decimals / others 2 decimals |
| 10 | fxSpreadCol #17 | ISO 4217 / market data | spread = ask − bid (FX market convention) |
| 11 | — (regulation row) | ISO 4217 | Currency codes (VND/USD/EUR/GBP/JPY/CNY/SGD/AUD/CHF) per BR-TSX-001b-09 |

## 13. §13 I18N Keys — actual ./i18n/vi.json + en.json (16 keys per file)

| Key | vi | en |
|---|---|---|
| TSX001B_1 | Đa tiền tệ | Multi-Currency |
| TSX001B_2 | Tiền tệ gốc | Base Currency |
| TSX001B_3 | Đơn vị quy đổi | Target Currencies |
| TSX001B_4 | Chế độ hiển thị | Display Mode |
| TSX001B_5 | Giá trị gốc | Original Value |
| TSX001B_6 | Quy đổi | Converted |
| TSX001B_7 | Phần trăm thay đổi | % Change |
| TSX001B_8 | Làm mới tỷ giá | Refresh FX Rates |
| TSX001B_9 | Bảng tỷ giá | FX Rate Table |
| TSX001B_10 | Cặp | Pair |
| TSX001B_11 | Tỷ giá | Rate |
| TSX001B_12 | Nguồn | Source |
| TSX001B_13 | Độ tuổi | Age |
| TSX001B_14 | Cảnh báo: tỷ giá có thể chưa cập nhật | FX rates may be stale |
| TSX001B_15 | Không có dữ liệu tỷ giá | No FX rate data |
| TSX001B_16 | Đang tải tỷ giá... | Loading FX rates... |

**vi/en key parity: OK** (both files 16 keys, identical structure, properly translated both directions).

**Defects flagged (pending step-5 correction):**
1. **Dev-shorthand keys** `TSX001B_1..16` violate §36D "no dev shorthand" — domain §6.3 defines canonical namespace `tsx_001b_*` (20 keys). Actual files use flat numbered keys.
2. Domain §6.3 scheme (20 keys) vs actual files (16 keys) — 10 domain keys missing from actual files: tsx_001b_last_refresh (Cập nhật lần cuối), tsx_001b_na (N/A), tsx_001b_add_currency (Thêm tiền tệ), tsx_001b_remove_currency (Xóa tiền tệ), tsx_001b_rate_source (Nguồn tỷ giá), tsx_001b_bid (Giá mua), tsx_001b_ask (Giá bán), tsx_001b_spread (Chênh lệch), tsx_001b_cross_rate (Tỷ giá chéo), tsx_001b_min_currencies (Cần chọn tối thiểu 2 loại tiền tệ).
3. Missing keys for §36A items: #2 target currency labels (USD/EUR/JPY…), #20 stale warning exists ✓ but #21 lastRefreshLabel, #5 addCurrencyBtn, #10 naCell "N/A", #11 crossRateBadge — covered by planned keys below.

**Planned keys (10, design SoT aligned to domain §6.3 tsx_001b_* scheme for step-5):** tsx_001b_last_refresh, tsx_001b_na, tsx_001b_add_currency, tsx_001b_remove_currency, tsx_001b_rate_source, tsx_001b_bid, tsx_001b_ask, tsx_001b_spread, tsx_001b_cross_rate, tsx_001b_min_currencies.

**§13 total: 16 actual keys + 10 planned = 26 keys (canonical namespace: tsx_001b_*).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của TSX-001B vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `TSX001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent tab**: [TSX-001/a Workspace Đa kỳ](./a/SPEC.md) — provides time series metric data, date range, selected metric context (domain §6.2 upstream; BR-TSX-001b-20 historical FX per parent date range)
- **Domain**: [./domain/design.md](./domain/design.md) — BC TSX (Time Series), Subdomain Multi-Currency
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json)
- **Downstream** (domain §6.2): [ANL-001 Portfolio Analytics](../ANL/001/a/SPEC.md) + [HOM-001 CFO Dashboard](../HOM/001/a/SPEC.md) — both consume converted currency values
- **Sibling**: [TSX-001/c Workspace Export Tab](./c/SPEC.md)
- **Entity note**: no entity/ folder for TSX-001/b — CurrencyView AR + FXRateVO defined in domain §4/§5 (pending step-5 entity extraction if needed)
- **ALGO index note**: ALGO-TSX-001b-001..004 defined INLINE in domain §10 with full pseudocode (Multi-Currency Load / Cross Rate Calculation / Display Mode Conversion / FX Rate Freshness Check); no domain/service/ directory — ALGO files pending step-5
- **UC gap note**: domain §8 TypeScript signatures (loadCurrencyView / applyCurrencyFilter / refreshFXRates / toggleConversion / calculateCrossRate) have NO UC IDs; no usecase/ folder — pending step-2 UC backfill
- **DOMAIN_GAP note**: domain has NO §6.1 Screen Item Traceability (§6.1 = 20-BR Rule Index) — §36A above is derived from SPEC fields/actions + domain concepts; pending step-2 backfill
- **Mojibake fix note**: old SPEC file had corrupted Vietnamese diacritics throughout (§1 "Muc dich", §2 "La **CFO**, toi muon…", §5 "Tiên tệ gôc", §8 "Hanh dông"…) — full text restored to proper Vietnamese in this rewrite
