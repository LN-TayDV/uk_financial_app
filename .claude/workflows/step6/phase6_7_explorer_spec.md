# Phase 6.7 — Historical Data Explorer Specification

> **Status:** REDESIGNED 2026-10-14 — per user guidance
> **User requirement (translated):** "có rất nhiều loại dữ liệu lịch sử, và mỗi loại đó là một domain con của một domain to. Ví dụ như các dữ liệu lịch sử thì nếu cần thì có thể thiết kế thêm button Crawl data, và khi nhấn button này thì sẽ thực thi một domain service cào data cho domain đó"
> **Phase gate:** ✅ Sub-domain hierarchy defined

---

## §1. DESIGN PRINCIPLE

**Mỗi loại dữ liệu lịch sử = một sub-domain của domain chính.**

- **Không có màn hình "Crawl Manager" riêng biệt**
- **Mỗi domain chính** có sub-domain dữ liệu lịch sử riêng
- **Button "Crawl data"** được đặt trong màn hình của domain đó (nếu domain đó hỗ trợ crawl)
- **Khi nhấn button** → gọi **domain service** tương ứng để crawl data

```
Domain to = Bounded Context (BC)
  └── Sub-domain = Historical data type cho BC đó
        └── Screen ID = {BC}-{NNN}.{variant}
              └── Button "Crawl data" → gọi {domain}Service.crawlData()
```

---

## §2. SUB-DOMAIN HIERARCHY

### 2.1 Sub-domain map

| Sub-domain | Parent BC | Screen(s) | Data Type | Crawl Button | Service |
|---|---|---|---|---|---|
| `DAT.HISTORICAL` | DAT | DAT-001.a, DAT-002.a | Damodaran reference data | `🔄 Refresh from Damodaran` | `DamodaranService` |
| `DAT.REFERENCE` | DAT | DAT-001.a | Rating tables, country ERP, industry beta | `📥 Import CSV` | `ReferenceDataService` |
| `DAT.MARKET` | DAT | DAT-101.a | VN stock prices, indices | `📡 Crawl Market Data` | `MarketDataService` |
| `DAT.MACRO` | DAT | DAT-102.a | CPI, GDP, interest rates | `📡 Crawl Macro Data` | `MacroDataService` |
| `DAT.FOREX` | DAT | DAT-103.a | VND/USD exchange rates | `📡 Crawl Forex Data` | `ForexDataService` |
| `CFN.HISTORICAL` | CFN | CFN-101.a | WACC historical assumptions | (uses DAT.HISTORICAL) | — |
| `PFL.HISTORICAL` | PFL | PFL-002.b | Portfolio performance history | `📡 Crawl Portfolio Data` | `PortfolioDataService` |
| `INV.HISTORICAL` | INV | INV-001.a | Historical returns, benchmarks | `📡 Crawl Benchmark Data` | `BenchmarkDataService` |
| `SEC.HISTORICAL` | SEC | SEC-101.a | Historical securities data | `📡 Crawl Securities Data` | `SecuritiesDataService` |

### 2.2 Crawl button rule

```
IF sub-domain có nguồn crawlable từ external website:
  THEN màn hình của domain đó CÓ button "📡 Crawl [Data Type]"
  AND button gọi {Domain}Service.crawl{SubDomain}()
ELSE:
  — chỉ hiển thị dữ liệu, không có button
```

---

## §3. DAT.HISTORICAL — Damodaran Historical Data

**Screen:** `DAT-001.a` (existing — Data Readiness)
**Sub-domain parent:** DAT
**Data type:** 250 observations from Damodaran (154 countries, 96 industries, 4 rating tables)

### 3.1 Crawl flow

```
Button: [🔄 Refresh from Damodaran]
  → Gọi: DamodaranService.crawlHistoricalData()
  → Service:
       1. Download all Damodaran workbooks from pages.stern.nyu.edu/~adamodar/
       2. Extract formulas + values via openpyxl
       3. Update phase6_3_historical_data_domain.json
       4. Update metric_registry.json (if new metrics found)
       5. Log: extraction timestamp, workbook versions, record count
  → Kết quả:
       ✅ Success: "Updated 250 observations from 37 workbooks"
       ❌ Failure: "Failed to download wacccalc.xlsx — 404 Not Found"
```

### 3.2 Data flow

```
Damodaran website
  → DamodaranService.crawlHistoricalData()
    → .claude/archive/docs/excel/damodaran/ (workbooks)
    → .claude/archive/docs/excel/extracted_v2/ (JSON extraction)
    → .claude/workflows/step6/phase6_3_historical_data_domain.json
      → KnowledgeProvider.getSeries()
        → DAT-001.a display
```

### 3.3 Actions in DAT-001.a

| Action | Description | Service |
|---|---|---|
| `🔄 Refresh from Damodaran` | Re-download + re-extract all workbooks | `DamodaranService.crawlHistoricalData()` |
| Export CSV | Export filtered data | Client-side |
| View Provenance | Show workbook → sheet → cell chain | `KnowledgeProvider.getProvenanceChain()` |

---

## §4. DAT.REFERENCE — Reference Data (Rating, Country ERP, Industry Beta)

**Screen:** `DAT-001.a` (same screen, different data tab)
**Sub-domain parent:** DAT
**Data type:** Rating tables, country ERP, industry beta (lookup tables)

### 4.1 Sub-tabs in DAT-001.a

```
DAT-001.a Tabs:
├── Tab: "Damodaran Data"       → DAT.HISTORICAL (250 obs)
├── Tab: "Reference Tables"     → DAT.REFERENCE
│       ├── "Rating Tables"     → 4 tables (large_mfg, small_risky, large_fin, small_fin)
│       ├── "Country ERP"       → 154 countries
│       └── "Industry Beta"    → 96 industries
```

### 4.2 Crawl flow

```
Button: [📥 Import CSV] hoặc [🔄 Sync from Source]
  → Gọi: ReferenceDataService.syncReferenceData()
  → Service:
       1. Fetch from Damodaran website or configured URL
       2. Validate CSV/JSON format against schema
       3. Merge with existing reference_data_damodaran.json
       4. Log: source URL, record count, changes
  → Kết quả:
       ✅ Success: "Updated 154 country ERP values"
       ❌ Failure: "Validation failed — missing 'country_code' column"
```

### 4.3 Actions in DAT-001.a (Reference tab)

| Action | Description | Service |
|---|---|---|
| `📥 Import CSV` | Import reference data from CSV file | `ReferenceDataService.importReferenceData(file)` |
| `🔄 Sync from Source` | Sync from configured source URL | `ReferenceDataService.syncReferenceData()` |
| `📤 Export CSV` | Export current reference data | `ReferenceDataService.exportReferenceData(type)` |
| `Reset to Damodaran` | Restore Damodaran defaults | `ReferenceDataService.resetToDamodaran(type)` |

---

## §5. DAT.MARKET — Market Data (VN Stock Prices)

**Screen:** `DAT-101.a` (existing — Market Data Management)
**Sub-domain parent:** DAT
**Data type:** VN stock prices, indices (from VNDirect, SSI, HOSE)

### 5.1 Crawl flow

```
Button: [📡 Crawl Market Data]
  → Gọi: MarketDataService.crawlStockPrices({symbols, dateFrom, dateTo})
  → Service:
       1. Fetch from VNDirect API: api.vndirect.com/api/v2/securities/quote
       2. Fetch from SSI: banggia.ssi.com.vn
       3. Normalize to HistoricalObservation format
       4. Save to database
       5. Log: URL, symbols, record count, timestamp
  → Kết quả:
       ✅ Success: "Crawled 30 stock prices for 2026-10-14"
       ❌ Failure: "SSI API returned 403 Forbidden"
```

### 5.2 Actions in DAT-101.a

| Action | Description | Service |
|---|---|---|
| `📡 Crawl Stock Data` | Crawl from VNDirect/SSI/HOSE | `MarketDataService.crawlStockPrices()` |
| `📡 Crawl Index Data` | Crawl VN-Index, HNX-Index | `MarketDataService.crawlIndexData()` |
| View Log | Show crawl execution log | `MarketDataService.getCrawlLog(id)` |
| Save to DB | Persist crawled data | `MarketDataService.saveToDatabase()` |

---

## §6. DAT.MACRO — Macro Economic Data

**Screen:** `DAT-102.a` (existing)
**Sub-domain parent:** DAT
**Data type:** CPI, GDP growth, interest rates from GSO Vietnam, SBV

### 6.1 Crawl flow

```
Button: [📡 Crawl Macro Data]
  → Gọi: MacroDataService.crawlMacroData({indicators, period})
  → Service:
       1. GSO Vietnam: gso.gov.vn (CPI, GDP)
       2. SBV: sbv.gov.vn (policy interest rates)
       3. WB API: worldbank.org (GDP, GNI per capita)
       4. Save to HistoricalObservation format
       5. Log: source URL, indicator, record count
  → Kết quả:
       ✅ Success: "Crawled CPI 2020-2026 (72 observations)"
```

### 6.2 Actions in DAT-102.a

| Action | Description | Service |
|---|---|---|
| `📡 Crawl CPI` | Crawl from GSO Vietnam | `MacroDataService.crawlCPI()` |
| `📡 Crawl GDP` | Crawl from GSO Vietnam / World Bank | `MacroDataService.crawlGDP()` |
| `📡 Crawl Interest Rates` | Crawl from SBV | `MacroDataService.crawlInterestRates()` |

---

## §7. DAT.FOREX — Exchange Rate Data

**Screen:** `DAT-103.a` (existing)
**Sub-domain parent:** DAT
**Data type:** VND/USD, VND/EUR, VND/GBP exchange rates

### 7.1 Crawl flow

```
Button: [📡 Crawl Forex Data]
  → Gọi: ForexDataService.crawlExchangeRates({pairs, dateFrom, dateTo})
  → Service:
       1. SBV: sbv.gov.vn (official exchange rates)
       2. Vietcombank API: vietcombank.com.vn (retail rates)
       3. Save to HistoricalObservation with metricId = MTX-FX-VND-001
       4. Log: source, pair, rate, timestamp
  → Kết quả:
       ✅ Success: "Crawled VND/USD rate: 24,850 (2026-10-14)"
```

### 7.2 Actions in DAT-103.a

| Action | Description | Service |
|---|---|---|
| `📡 Crawl SBV Rate` | Official rate from SBV | `ForexDataService.crawlSBVRate()` |
| `📡 Crawl Vietcombank Rate` | Retail rate from Vietcombank | `ForexDataService.crawlVietcombankRate()` |
| `📡 Crawl Historical` | Historical rates via SBV API | `ForexDataService.crawlHistoricalRates()` |

---

## §8. DATA FLOW — Crawl → Domain Service → Calculation → Screen

**Mỗi loại dữ liệu: crawl → được áp dụng trong màn hình qua domain service.**

Pattern: `Crawl Button → {Service}.crawlXxx() → {Service}.calculateYyy() → Consumer Screen`

### §8.1 CFN domain — WACC / DCF / Valuation

```
┌─────────────────────────────────────────────────────────────────┐
│ DAT-001.a: [🔄 Refresh from Damodaran]                         │
│   → DamodaranService.crawlHistoricalData()                      │
│     → Updates: ERP, Beta_U, Country CRP                       │
│       → KnowledgeProvider.getMetric(MTX-RISK-*)                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
         ┌───────────────────┴───────────────────┐
         ▼                                       ▼
┌─────────────────────┐              ┌─────────────────────┐
│ CFN-101.a: WACC    │              │ CFN-003.a: DCF     │
│                    │              │                    │
│ DamodaranService.  │              │ DamodaranService.  │
│   .getERP(country)│              │   .getHistorical   │
│   .getBetaU(ind)  │              │     .getWACC(company)
│   .getCountryCRP() │              │   → generateDCF(   │
│                    │              │       projections) │
│ WACCService.       │              │                    │
│   .calculateWACC() │              └─────────────────────┘
│   → MTX-RISK-006  │
└─────────────────────┘
```

### §8.2 CFN domain — FX / Currency conversion

```
┌─────────────────────────────────────────────────────────────────┐
│ DAT-103.a: [📡 Crawl SBV Rate]                                │
│   → ForexDataService.crawlSBVRate()                           │
│     → Saves: VND/USD = 24,850                                │
│       → MTX-FX-VND-001 (HistoricalObservation)                │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│ CFN-101.a, CFN-003.a:                                         │
│   → ForexDataService.getCurrentRate(pair="USD/VND")           │
│   → ForexDataService.convertCurrency(amountUSD, targetVND)    │
│     → Used in: WACC inputs, DCF cash flows                    │
└─────────────────────────────────────────────────────────────────┘
```

### §8.3 PFL domain — Portfolio Analytics

```
┌─────────────────────────────────────────────────────────────────┐
│ PFL-002.a: [📡 Crawl Portfolio Data]                         │
│   → PortfolioDataService.crawlPortfolioHoldings()              │
│     → Saves: stock weights, prices, returns                  │
│       → HistoricalObservation with metricId = MTX-PFL-*       │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│ PFL-002.a: Portfolio Analytics                                 │
│   → PortfolioDataService.calculatePortfolioReturn()            │
│   → PortfolioDataService.calculateSharpeRatio()               │
│     → MTX-MAC-001 (Sharpe Ratio)                             │
│   → PortfolioDataService.getOptimalWeights()                  │
└─────────────────────────────────────────────────────────────────┘
```

### §8.4 DAT sub-domain → Domain service → Calculation matrix

| Crawl Button | Screen | Crawl Service | Domain Service | Domain Method | Metric Produced | Consumer Screen |
|---|---|---|---|---|---|---|
| `🔄 Refresh from Damodaran` | DAT-001.a | `DamodaranService.crawlHistoricalData()` | `DamodaranService` | `.getERP(country)`, `.getBetaU(industry)`, `.getCountryCRP()` | MTX-RISK-002, MTX-RISK-008, MTX-RISK-007 | CFN-101.a, CFN-003.a |
| `📡 Crawl SBV Rate` | DAT-103.a | `ForexDataService.crawlSBVRate()` | `ForexDataService` | `.getCurrentRate()`, `.convertCurrency()` | MTX-FX-VND-001 | CFN-101.a, CFN-003.a |
| `📡 Crawl Market Data` | DAT-101.a | `MarketDataService.crawlStockPrices()` | `MarketDataService` | `.getPrice(symbol)`, `.getReturn(symbol, period)` | MTX-MUL-PRICE-VN-001 | CFN-004.a, PFL-002.a |
| `📡 Crawl Macro Data` | DAT-102.a | `MacroDataService.crawlCPI()` | `MacroDataService` | `.getCPI(period)`, `.getGDPGrowth(period)` | MTX-MAC-CPI-001 | CFN-003.a (inflation adjust) |
| `📡 Crawl Portfolio Data` | PFL-002.a | `PortfolioDataService.crawlPortfolioHoldings()` | `PortfolioDataService` | `.calculatePortfolioReturn()`, `.calculateSharpeRatio()` | MTX-MAC-001, MTX-MAC-002 | PFL-002.a |
| `📥 Import CSV` | DAT-001.a | `ReferenceDataService.importReferenceData()` | `ReferenceDataService` | `.getRatingSpread(rating)`, `.getIndustryBeta(industry)` | MTX-RISK-005, MTX-RISK-008 | CFN-101.a (Kd calculation) |

### §8.5 Calculation chain example

**CFN-101.a (WACC Calculator):**

```
Input: Company country = "Vietnam", Industry = "Banks"
         │
         ▼
DamodaranService.getCountryCRP("Vietnam")
         → MTX-RISK-007 = 5.23%
         │
         ▼
DamodaranService.getBetaU("Banks")
         → MTX-RISK-008 = 0.72
         │
         ▼
DamodaranService.getERP("Vietnam")
         → MTX-RISK-002 = ERP_mature + CRP = 4.23% + 1.00% = 5.23%
         │
         ▼
ForexDataService.getCurrentRate("USD/VND")
         → MTX-FX-VND-001 = 24,850
         │
         ▼
ReferenceDataService.getRatingSpread("BBB")
         → MTX-RISK-005 = pre-tax Kd = 4.18% + 1.11% = 5.29%
         │
         ▼
WACCService.calculateWACC({ beta_U, D/E, Kd, t, ERP })
         → MTX-RISK-006 = WACC = 9.87%
         │
         ▼
Display in CFN-101.a: WACC = 9.87%
```

---

## §9. QUALITY GATE CHECKLIST

- [ ] Sub-domain hierarchy documented (DAT.HISTORICAL, DAT.REFERENCE, DAT.MARKET, etc.)
- [ ] Screen → Service mapping defined for all 8 screens
- [ ] Each crawl button has: screen ID, button label, service name, method name
- [ ] DAT-001.a extended with Reference Tables sub-tabs (Rating / Country / Industry)
- [ ] Crawl service pattern: `{ServiceName}.crawl{SubDomain}()` consistently named
- [ ] Data provenance preserved through crawl (source URL → service → database → screen)
- [ ] Calculation chain documented: Crawl → Domain Service → Calculation → Consumer Screen
- [ ] No standalone "Crawl Manager" screen created

---

## §10. OUT OF SCOPE

```
❌ No standalone DAT-104/105/106 screens — these were removed
❌ No separate "Crawl Manager" bounded context
❌ No UI implementation in this phase
❌ No backend crawler code — only service method signatures documented
```
