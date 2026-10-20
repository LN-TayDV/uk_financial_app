# TSX-001/b — Workspace Multi-Currency Tab

## §1. Bounded Context

| Field | Value |
|-------|-------|
| BC | TSX (Time Series) |
| Subdomain | Multi-Currency |
| Screen ID | TSX-001/b |
| Screen Title | Workspace Multi-Currency Tab |
| Type | Core |
| Pattern | Domain Model |
| Module | tsx |
| Screen Path | tsx/001/b |

## §2. Domain Events

| Event | Trigger | Payload |
|-------|---------|---------|
| `CurrencyViewLoaded` | Multi-currency tab loads with FX data | `{ viewId, baseCurrency, targetCurrencies[], fxRateSource }` |
| `CurrencyFilterChanged` | User adds/removes currency from filter | `{ viewId, added[], removed[], currentCurrencies[] }` |
| `FXRateRefreshed` | User triggers FX rate refresh | `{ viewId, refreshedPairs[], refreshedAt }` |
| `ConversionToggled` | User switches display mode | `{ viewId, fromMode, toMode }` |

## §3. Entities & Value Objects

| Concept | Type | Description |
|---------|------|-------------|
| `FXRate` | Entity | Live or cached exchange rate for a currency pair at a point in time |
| `BaseCurrency` | Value Object | The reference currency for conversion (e.g., VND) |
| `QuoteCurrency` | Value Object | The target currency being quoted (e.g., USD) |
| `ConvertedValue` | Value Object | A metric value converted from base to quote currency |
| `CurrencyPair` | Value Object | Immutable pair: { base, quote } |
| `CrossRate` | Value Object | Calculated rate via triangulation when direct rate unavailable |

## §4. VO Specs

### FXRateVO
```typescript
interface FXRateVO {
  pair: CurrencyPairVO;
  rate: Decimal;             // 1 base = rate quote
  bid: Decimal;
  ask: Decimal;
  mid: Decimal;
  effectiveDate: Date;
  source: string;            // e.g. "vietcombank", "manual"
  freshness: "live" | "stale" | "manual";
  spread: Decimal;           // ask - bid
}
```

### CurrencyPairVO
```typescript
interface CurrencyPairVO {
  base: string;    // ISO 4217, e.g. "VND"
  quote: string;   // ISO 4217, e.g. "USD"
  pairCode: string; // e.g. "VND/USD"
}
```

### ConvertedValueVO
```typescript
interface ConvertedValueVO {
  originalValue: Decimal;
  originalCurrency: string;
  convertedValue: Decimal;
  convertedCurrency: string;
  rate: Decimal;
  conversionMode: "mid" | "bid" | "ask";
}
```

## §5. Aggregate Root

### CurrencyView (AR)

```
CurrencyView (Aggregate Root)
├── viewId: UUID (PK)
├── baseCurrency: string          // ISO 4217, e.g. "VND"
├── targetCurrencies: string[]    // ISO 4217 list, e.g. ["USD","EUR","JPY"]
├── fxRateSource: string          // Provider name or "manual"
├── displayMode: DisplayMode      // "raw" | "converted" | "percentage"
├── rateCache: Map<CurrencyPair, FXRateVO>
├── loadedAt: datetime
├── refreshedAt: datetime
└── status: CurrencyViewStatus
```

## §6. Business Rules

### §6.1 Rule Index

| Rule ID | Statement | Severity |
|---------|-----------|----------|
| BR-TSX-001b-01 | FX rate older than 24 hours is marked stale and requires refresh | MUST |
| BR-TSX-001b-02 | Cross rate calculated via triangulation when direct pair unavailable (e.g. VND/JPY via VND/USD and USD/JPY) | MUST |
| BR-TSX-001b-03 | At least 2 currencies must be selected for multi-currency view | MUST |
| BR-TSX-001b-04 | Base currency cannot equal any target currency | MUST |
| BR-TSX-001b-05 | Percentage display mode shows (converted - original) / original * 100 | MUST |
| BR-TSX-001b-06 | Manual FX rates override live rates when source = "manual" | MUST |
| BR-TSX-001b-07 | FX rate conversion preserves decimal precision to 8 decimal places internally | MUST |
| BR-TSX-001b-08 | Base currency defaults to VND for vi-VN locale | DEFAULT |
| BR-TSX-001b-09 | Supported currencies include: VND, USD, EUR, GBP, JPY, CNY, SGD, AUD, CHF | MUST |
| BR-TSX-001b-10 | Currency filter change does not reset other tab state | MUST |
| BR-TSX-001b-11 | Display mode persists across tab re-selection within session | SHOULD |
| BR-TSX-001b-12 | Cross rate tolerance: if intermediate rate is stale, warn user | SHOULD |
| BR-TSX-001b-13 | FX rate refresh is debounced to max 1 request per 30 seconds | MUST |
| BR-TSX-001b-14 | If all rates are stale, show warning banner without blocking view | SHOULD |
| BR-TSX-001b-15 | Conversion uses mid rate by default for display; bid/ask available on demand | DEFAULT |
| BR-TSX-001b-16 | VND amounts display with 0 decimal places; others display with 2 decimal places | DEFAULT |
| BR-TSX-001b-17 | Target currency list is capped at 8 for UI readability | SHOULD |
| BR-TSX-001b-18 | Null or missing FX rate renders cell as "N/A" — does not break table | MUST |
| BR-TSX-001b-19 | Display mode "percentage" requires base to be consistent across all rows | MUST |
| BR-TSX-001b-20 | Historical FX rates fetched per the time series date range from parent tab TSX-001/a | MUST |

### §6.2 Data Flow

- **Upstream:** TSX-001/a (parent workspace tab — provides time series metric data, date range, and selected metric context)
- **Downstream:** ANL (Analysis), HOM (Home Dashboard) — both consume converted currency values

### §6.3 Locale Keys (tsx_001b_ prefix)

| Key | Label |
|-----|-------|
| `tsx_001b_header` | Đa Tiền Tệ |
| `tsx_001b_base_currency` | Tiền tệ gốc |
| `tsx_001b_target_currencies` | Tiền tệ mục tiêu |
| `tsx_001b_display_mode` | Chế độ hiển thị |
| `tsx_001b_mode_raw` | Giá trị gốc |
| `tsx_001b_mode_converted` | Giá trị quy đổi |
| `tsx_001b_mode_percentage` | Phần trăm thay đổi |
| `tsx_001b_fx_rate` | Tỷ giá |
| `tsx_001b_last_refresh` | Cập nhật lần cuối |
| `tsx_001b_refresh_rates` | Làm mới tỷ giá |
| `tsx_001b_stale_warning` | Tỷ giá có thể chưa cập nhật |
| `tsx_001b_na` | N/A |
| `tsx_001b_add_currency` | Thêm tiền tệ |
| `tsx_001b_remove_currency` | Xóa tiền tệ |
| `tsx_001b_rate_source` | Nguồn tỷ giá |
| `tsx_001b_bid` | Giá mua |
| `tsx_001b_ask` | Giá bán |
| `tsx_001b_spread` | Chênh lệch |
| `tsx_001b_cross_rate` | Tỷ giá chéo |
| `tsx_001b_min_currencies` | Cần chọn tối thiểu 2 loại tiền tệ |

## §7. Domain State

```
INITIAL              → Tab opened, no data loaded
LOADING              → Fetching FX rates and currency list
LOADED               → Data ready, user can interact
CURRENCY_FILTERED    → User modified currency selection
ERROR                → FX rate fetch failed or invalid state
```

## §8. TypeScript Signatures

```typescript
// Load multi-currency view with FX rates
function loadCurrencyView(
  baseCurrency: string,
  targetCurrencies: string[],
  dateRange: DateRange,
  metricId: string
): Promise<CurrencyView>;

// Apply currency filter (add/remove target currencies)
function applyCurrencyFilter(
  viewId: UUID,
  added: string[],
  removed: string[]
): Promise<CurrencyView>;

// Refresh FX rates from source
function refreshFXRates(
  viewId: UUID,
  pairs: CurrencyPairVO[]
): Promise<FXRateVO[]>;

// Toggle display mode between raw/converted/percentage
function toggleConversion(
  viewId: UUID,
  newMode: DisplayMode
): Promise<ConversionToggled>;

// Get cross rate via triangulation
function calculateCrossRate(
  base: string,
  quote: string,
  intermediate: string,
  rateCache: Map<string, FXRateVO>
): FXRateVO;
```

## §9. §36B Audit Checklist

| # | Checklist Item | Status | Source |
|---|---------------|--------|--------|
| 1 | Bounded Context mapping: BC=TSX, Subdomain=Multi-Currency, Type=Core, Pattern=Domain Model | PASS | §1 |
| 2 | Domain Events: CurrencyViewLoaded, CurrencyFilterChanged, FXRateRefreshed, ConversionToggled with complete payloads | PASS | §2 |
| 3 | Entity/VO definitions: FXRate, BaseCurrency, QuoteCurrency, ConvertedValue, CurrencyPair, CrossRate | PASS | §3 |
| 4 | VO specs: FXRateVO, CurrencyPairVO, ConvertedValueVO with field-level Decimal types | PASS | §4 |
| 5 | AR: CurrencyView with all fields, PK, rateCache, displayMode enum | PASS | §5 |
| 6 | Business rules: 20 rules covering FX freshness, cross rate, min currencies, display conversion, debounce | PASS | §6 |
| 7 | Domain state: INITIAL/LOADING/LOADED/CURRENCY_FILTERED/ERROR with transitions | PASS | §7 |
| 8 | TypeScript signatures: loadCurrencyView, applyCurrencyFilter, refreshFXRates, toggleConversion, calculateCrossRate | PASS | §8 |
| 9 | §6.2: Upstream TSX-001/a, downstream ANL/HOM; §6.3: 20 locale keys with tsx_001b_ prefix | PASS | §6.2-6.3 |
| 10 | §10 ALGO index: ALGO-TSX-001b-001..004 defined | PASS | §10 |

**Audit Result: PASS** — All §36B items satisfied.

## §10. ALGO Index

| ALGO ID | Name | Description |
|---------|------|-------------|
| ALGO-TSX-001b-001 | Multi-Currency Load | Load currency view: fetch time series data, fetch FX rates for all pairs, compute conversions |
| ALGO-TSX-001b-002 | Cross Rate Calculation | Calculate cross rate via triangulation when direct rate unavailable |
| ALGO-TSX-001b-003 | Display Mode Conversion | Convert values between raw/converted/percentage modes |
| ALGO-TSX-001b-004 | FX Rate Freshness Check | Determine rate freshness, flag stale rates, trigger refresh warning |

---

## §6.1 Screen Item Traceability (canonical SoT)

> **Screen**: TSX-001/b — Workspace Multi-Currency Tab
> **Screen Type**: S1 Analysis (Tab) | **Density**: D2 | **Anchor**: convertedMatrix
> **Screen Role**: tab | **Pattern**: PATTERN-004 (tab sub-variant)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | ALGO | Use Case | State | Interaction | BC |
|---|----------------|------|----------------|-----------|------|----------|-------|-------------|-----|
| 1 | baseCurrencyDropdown | SELECT | CurrencyView.baseCurrency — tiền tệ gốc | CurrencyView.baseCurrency | loadCurrencyView | UC-TSX-001b | LOADED | Change → reload FX | BC-1 |
| 2 | targetCurrencySelector | MULTI | CurrencyView.targetCurrencies[] — tiền tệ mục tiêu | CurrencyView.targetCurrencies | applyCurrencyFilter | UC-TSX-001b | LOADED | Add/remove (≥2, ≠ base) | BC-1 |
| 3 | displayModeRadio | RADIO | CurrencyView.displayMode — raw/converted/percentage | CurrencyView.displayMode | toggleConversion | UC-TSX-001b | LOADED | Change → recompute | — |
| 4 | refreshRatesBtn | COMMAND | Làm mới tỷ giá | — | refreshFXRates | UC-TSX-001b | LOADED | Click → FXRateRefreshed | BC-1 |
| 5 | addCurrencyBtn | COMMAND | Thêm tiền tệ | — | applyCurrencyFilter | UC-TSX-001b | LOADED | Click → CurrencyFilterChanged | — |
| 6 | convertedMatrix | TABLE | ConvertedValueVO[][] — bảng quy đổi KPI × kỳ | ConvertedValueVO[] | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 7 | convertedCell | TABLE-COL | ConvertedValueVO.convertedValue — giá trị quy đổi | ConvertedValueVO.convertedValue | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 8 | rawCell | TABLE-COL | ConvertedValueVO.originalValue — giá trị gốc | ConvertedValueVO.originalValue | loadCurrencyView | UC-TSX-001b | LOADED | — | — |
| 9 | percentageCell | TABLE-COL | (converted − original) / original × 100 | — | loadCurrencyView | UC-TSX-001b | LOADED | — | — |
| 10 | naCell | TABLE-COL | null FX rate → "N/A" | — | loadCurrencyView | UC-TSX-001b | LOADED | — | — |
| 11 | crossRateBadge | STATUS | CrossRate VO — tỷ giá chéo | CrossRate | calculateCrossRate | UC-TSX-001b | LOADED | — | BC-1 |
| 12 | fxRateTable | TABLE | FXRateVO[] — bảng tỷ giá | FXRateVO[] | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 13 | fxPairCol | TABLE-COL | CurrencyPairVO.pairCode — mã cặp | CurrencyPairVO.pairCode | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 14 | fxRateCol | TABLE-COL | FXRateVO.rate / mid — tỷ giá | FXRateVO.rate | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 15 | fxBidCol | TABLE-COL | FXRateVO.bid — giá mua | FXRateVO.bid | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 16 | fxAskCol | TABLE-COL | FXRateVO.ask — giá bán | FXRateVO.ask | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 17 | fxSpreadCol | TABLE-COL | FXRateVO.spread — chênh lệch | FXRateVO.spread | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 18 | fxSourceCol | TABLE-COL | FXRateVO.source — nguồn | FXRateVO.source | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 19 | fxAgeCol | TABLE-COL | FXRateVO.effectiveDate — độ tuổi | FXRateVO.effectiveDate | loadCurrencyView | UC-TSX-001b | LOADED | — | BC-1 |
| 20 | staleWarningBanner | STATUS | Tỷ giá cũ > 24h → stale | FreshnessReport.stalePairs | refreshFXRates | UC-TSX-001b | LOADED | Banner không block | BC-1 |
| 21 | lastRefreshLabel | DISPLAY | CurrencyView.refreshedAt — cập nhật lần cuối | CurrencyView.refreshedAt | loadCurrencyView | UC-TSX-001b | LOADED | — | — |
| 22 | loadingState | FEEDBACK | FX rates loading | — | loadCurrencyView | UC-TSX-001b | LOADING | — | — |
| 23 | errorState | FEEDBACK | Error message | — | loadCurrencyView | UC-TSX-001b | ERROR | — + retry | — |

**Total: 23 screen items. Target: >= 10. Status: PASS.**


### ALGO-TSX-001b-001: Multi-Currency Load

```
INPUT:  baseCurrency (string), targetCurrencies (string[]), dateRange (DateRange), metricId (string)
OUTPUT: CurrencyView (AR)

STEPS:
  1. Fetch time series metric data from upstream TSX-001/a context
  2. Build all CurrencyPair combinations: base vs each target
  3. For each pair:
     a. Check if direct rate in cache
     b. If no direct rate: invoke ALGO-TSX-001b-002 (cross rate)
  4. Validate at least 2 currencies selected (BR-TSX-001b-03)
  5. Validate base != all targets (BR-TSX-001b-04)
  6. Check rate freshness per BR-TSX-001b-01
  7. Compute ConvertedValueVO for each data point in time series
  8. Build CurrencyView AR
  9. RETURN CurrencyView
```

### ALGO-TSX-001b-002: Cross Rate Calculation

```
INPUT:  base (string), quote (string), intermediate (string), rateCache (Map)
OUTPUT: FXRateVO

STEPS:
  1. directPair = CurrencyPairVO{base, quote}
  2. Check if directPair in rateCache → if yes, RETURN cached rate
  3. baseInt = rateCache.get(CurrencyPairVO{base, intermediate})
  4. intQuote = rateCache.get(CurrencyPairVO{intermediate, quote})
  5. IF baseInt and intQuote exist:
     a. crossRate = baseInt.mid * intQuote.mid
     b. RETURN FXRateVO{ pair: directPair, rate: crossRate, source: "cross",
                         effectiveDate: min(baseInt.effectiveDate, intQuote.effectiveDate) }
  6. IF only baseInt exists (indirect: baseInt and quote/baseInt):
     a. crossRate = baseInt.mid / (1 / baseIntQuote.mid) — reverse
     b. ...
  7. ELSE → no rate available, RETURN null and flag N/A (BR-TSX-001b-18)
  8. Check if either intermediate rate is stale → if yes, warn per BR-TSX-001b-12
```

### ALGO-TSX-001b-003: Display Mode Conversion

```
INPUT:  values (Decimal[]), mode (DisplayMode), baseCurrency (string), targetCurrencies (string[]), rateCache (Map)
OUTPUT: ConvertedValueVO[]

STEPS:
  1. FOR EACH value in values:
     a. FOR EACH targetCurrency:
        - raw = value
        - converted = value * rateCache.get(pair).mid
        - percentage = ((converted - raw) / raw) * 100
        - SELECT mode:
            RAW:       → ConvertedValueVO{ raw, currency: baseCurrency }
            CONVERTED: → ConvertedValueVO{ raw, converted, currency: targetCurrency }
            PERCENTAGE: → ConvertedValueVO{ raw, percentage: percentage, currency: targetCurrency }
  2. RETURN all ConvertedValueVO[]
```

### ALGO-TSX-001b-004: FX Rate Freshness Check

```
INPUT:  rateCache (Map<CurrencyPairVO, FXRateVO>)
OUTPUT: FreshnessReport { stalePairs: CurrencyPairVO[], refreshNeeded: boolean }

STEPS:
  1. stalePairs = []
  2. FOR EACH (pair, rate) in rateCache:
     a. ageHours = (now - rate.effectiveDate) in hours
     b. IF ageHours > 24:
        - rate.freshness = "stale"
        - stalePairs.push(pair)
     c. ELSE:
        - rate.freshness = "live"
  3. IF stalePairs.length > 0:
     - Show warning banner (BR-TSX-001b-14)
     - refreshNeeded = true
  4. ELSE: refreshNeeded = false
  5. RETURN FreshnessReport
```
