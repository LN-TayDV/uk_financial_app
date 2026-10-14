# Phase 6.7 — Historical Data Explorer Specification

> **Status:** REDESIGNED 2026-10-14 — per user guidance: "dữ liệu lịch sử xứng đáng có bounded context riêng, màn hình riêng, có button thực thi"
> **Phase gate:** ✅ Screen architecture defined

---

## §1. DESIGN PRINCIPLE

**User requirement (translated):** "Historical data, setting data, and data from financial website crawls — each deserves its own screen, its own execute button."

Three data types = three distinct bounded contexts = three dedicated screens:

| Screen | BC | Data Source | Execute Action |
|---|---|---|---|
| **Historical Data Explorer** | DAT-HDE | Damodaran reference_data + workbook | "Refresh from Damodaran" |
| **Reference Data Manager** | DAT-SET | Rating tables, country ERP, industry beta | "Import / Export" |
| **Financial Crawl Manager** | DAT-CRAWL | Financial websites (VND exchange, stock prices, CPIs) | **"Execute Crawl"** button |

These are **NOT** filter panels inside WACC/CFN screens. They are standalone screens with independent purpose.

---

## §2. SCREEN 1 — DAT-HDE: Historical Data Explorer

### 2.1 Purpose

Browse, search, and visualize Damodaran reference data (historical financial metrics). This is a **read-only explorer** — the data comes from the Damodaran corpus. The "execute" action is **Refresh from Damodaran** (download updated workbooks).

### 2.2 Data Source

```
Primary:   phase6_3_historical_data_domain.json (250 observations)
Secondary: metric_registry.json (43 metrics, for metadata)
Tertiary:  reference_data_damodaran.json (raw source)
```

### 2.3 UI Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ [🔄 Refresh from Damodaran]           Last updated: 2026-10-14  │
│ [📊 Export CSV] [📊 Export JSON]                              │
├──────────────────────┬──────────────────────────────────────────┤
│ FILTERS              │ TABLE / CHART                            │
│ ─────────────────── │ ─────────────────────────────────────────│
│ 🔍 Search metric    │ Columns:                                │
│                      │ [Metric] [Value] [Unit] [Period]        │
│ 📂 Category          │ [Geo Scope] [Industry] [Source]         │
│   ○ All             │ [Verification] [Last Update]             │
│   ○ Risk & Cost     │                                          │
│   ○ Cash Flows      │ ──────────────────────────────────────── │
│   ○ Valuation       │ Sort: Value ↓ | Period ↑                │
│   ○ EVA             │                                          │
│   ○ Multiples       │ Row 1: ERP / Vietnam / 5.23% / 2026... │
│   ○ LBO & M&A       │ Row 2: ERP / Thailand / 4.87% / 2026... │
│                      │ Row 3: β_U / Banks / 0.72 / 2026...    │
│ 🌏 Geographic        │                                          │
│   [Dropdown]         │ ──────────────────────────────────────── │
│                      │ [Chart] [Table] [Map]                    │
│ 🏭 Industry          │ (Chart: bar/line when metric selected) │
│   [Dropdown]         │                                          │
│                      │                                          │
│ 📅 Period            │                                          │
│   [2026 ▼]          │                                          │
│                      │                                          │
│ ✅ Verification      │                                          │
│   ☑ Verified only   │                                          │
└──────────────────────┴──────────────────────────────────────────┘
```

### 2.4 Actions

| Action | Description | Endpoint |
|---|---|---|
| **Refresh from Damodaran** | Re-download workbooks from Damodaran website, re-extract, update registry | `POST /api/fkb/refresh-datasource` |
| Export CSV | Export filtered data to CSV | Client-side |
| Export JSON | Export filtered data to JSON | Client-side |
| Click Row | Expand to show full provenance chain | Inline expand |
| Click "View Formula" | Navigate to FRM-001 with metric pre-selected | Router |

### 2.5 Component Architecture

```
src/views/dat/hde/
├── index.vue                    # HistoricalDataExplorer.vue
├── HistoricalDataExplorer.vm.ts
├── HistoricalDataExplorer.style.css
└── components/
    ├── FilterPanel.vue          # Left sidebar filters
    ├── DataTable.vue           # Sortable/paginated table
    ├── ProvenanceDrawer.vue    # Full provenance chain drawer
    └── ChartPanel.vue          # Time-series chart (when metric selected)
```

---

## §3. SCREEN 2 — DAT-SET: Reference Data Manager

### 3.1 Purpose

Manage **reference/setting data** — the lookup tables used by financial calculations:
- Credit rating tables (ICR → rating → spread)
- Country ERP (154 countries)
- Industry unlevered betas (96 industries)
- Rating spread tables (4 firm types)

This is a **CRUD screen** — view, import, export, and optionally override reference data.

### 3.2 Data Source

```
Primary:   reference_data_damodaran.json
Registry:  phase6_3_historical_data_domain.json (for classification)
```

### 3.3 UI Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ Reference Data Manager                          [Import] [Export]│
├─────────────────────────────────────────────────────────────────┤
│ TABS: [Rating Tables] [Country ERP] [Industry Beta] [Ratings] │
│ ────────────────────────────────────────────────────────────────│
│ Rating Tables ─ Large Manufacturing                              │
│ ────────────────────────────────────────────────────────────────│
│ Rating │ ICR Lower │ ICR Upper │ Spread (bps) │ Updated       │
│ AAA    │ 8.500     │ ∞         │ 40           │ 2026-01       │
│ AA     │ 6.500     │ 8.500     │ 55           │ 2026-01       │
│ A+     │ 5.500     │ 6.500     │ 70           │ 2026-01       │
│ ...    │ ...       │ ...       │ ...          │ ...           │
│ ────────────────────────────────────────────────────────────────│
│ [Edit Row] [Add Row] [Delete Row]                               │
│ ⚠ Changes affect WACC calculations. Verify after import.        │
└─────────────────────────────────────────────────────────────────┘
```

### 3.4 Actions

| Action | Description | Endpoint |
|---|---|---|
| **Import CSV** | Import reference data from CSV (validate format) | `POST /api/fkb/import-reference` |
| **Export CSV** | Export current reference data to CSV | `GET /api/fkb/export-reference?type=rating` |
| **Edit Cell** | Inline edit of reference value (audit logged) | `PATCH /api/fkb/reference/{type}/{key}` |
| **Reset to Damodaran** | Restore Damodaran default values | `POST /api/fkb/reset-reference/{type}` |
| **Verify Impact** | Show which WACC/FCFF calculations use this value | `GET /api/fkb/reference-impact/{type}/{key}` |

### 3.5 Component Architecture

```
src/views/dat/set/
├── index.vue                    # ReferenceDataManager.vue
├── ReferenceDataManager.vm.ts
├── ReferenceDataManager.style.css
└── components/
    ├── ReferenceTabBar.vue      # Rating / Country / Industry tabs
    ├── ReferenceDataTable.vue   # Inline-editable table
    ├── ImportModal.vue          # CSV import with validation
    └── ImpactAnalysis.vue       # Show affected calculations
```

---

## §4. SCREEN 3 — DAT-CRAWL: Financial Data Crawl Manager

### 4.1 Purpose

Manage and **execute crawlers** that pull financial data from external websites (Vietnam stock prices, VND/USD exchange rates, CPI, interest rates, etc.). This is a **command execution screen** — the "Execute Crawl" button is the primary action.

### 4.2 Data Source

```
Primary:   User-configured crawler definitions (stored in db)
Registry:  metric_registry.json (for mapping crawled data to metrics)
Result:    Crawled data stored in app database, linked to metric IDs
```

### 4.3 Crawler Definitions (from Step-1 knowledge)

| Crawler ID | Target | Metrics Produced | Frequency |
|---|---|---|---|
| CRAWL-EXRATE | SBV, Vietcombank | MTX-FX-VND-001 (VND/USD rate) | Daily |
| CRAWL-CPI | GSO Vietnam | MTX-MAC-CPI-001 (CPI) | Monthly |
| CRAWL-INTRATE | SBV, Bloomberg | MTX-MAC-VNINT-001 (Vietnam interest) | Weekly |
| CRAWL-STOCK | VNDirect, SSI | MTX-MUL-PRICE-VN-001 (stock price) | Daily |
| CRAWL-BONDS | HNX, VBMA | MTX-RISK-VNGOV-001 (VN gov bond yield) | Daily |

### 4.4 UI Layout

```
┌─────────────────────────────────────────────────────────────────┐
│ Financial Data Crawl Manager                      [⚙ Settings]  │
├─────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ 🚀 Execute Crawl                        [All Sources ▼] │     │
│ │ ───────────────────────────────────────────────────────│     │
│ │ Selected: [☑ VND/USD Rate] [☑ Stock Price] [☐ CPI]    │     │
│ │ [   Run Now   ]  Schedule: [Every day ▼] [⏰ 08:00]   │     │
│ │ Auto-save to DB: [☑] Auto-verify: [☑]                 │     │
│ └─────────────────────────────────────────────────────────┘     │
│                                                                 │
│ Recent Crawl Runs ─────────────────────────────────────────────│
│ ID       │ Source          │ Status      │ Records │ Time      │
│ CRW-042  │ VND/USD Rate   │ ✅ SUCCESS   │ 1       │ 2026-10-14│
│ CRW-041  │ Stock Price    │ ✅ SUCCESS   │ 30      │ 2026-10-14│
│ CRW-040  │ CPI            │ ⚠ WARNING   │ 1       │ 2026-10-14│
│ CRW-039  │ VN Gov Bond    │ ❌ FAILED   │ 0       │ 2026-10-14│
│                                                                 │
│ Log Output ────────────────────────────────────────────────────│
│ 2026-10-14 08:00:01 [INFO] Starting crawl: VND/USD Rate       │
│ 2026-10-14 08:00:02 [INFO] Fetching https://sbv.gov.vn/...    │
│ 2026-10-14 08:00:03 [INFO] Parsing HTML...                    │
│ 2026-10-14 08:00:04 [SUCCESS] Rate: 24,850 VND/USD           │
│                                                                 │
│ Crawled Data Preview ──────────────────────────────────────────│
│ metricId         │ value    │ period  │ effectiveDate │ status│
│ MTX-FX-VND-001  │ 24850.00 │ FX2026Q4│ 2026-10-14   │ NEW   │
│ MTX-FX-VND-001  │ 24845.00 │ FX2026Q3│ 2026-10-13   │ HIST  │
│ MTX-STOCK-VN-001│ 124.50   │ 2026-10 │ 2026-10-14   │ NEW   │
└─────────────────────────────────────────────────────────────────┘
```

### 4.5 Actions

| Action | Description | Endpoint |
|---|---|---|
| **🚀 Run Now** | Execute selected crawlers immediately | `POST /api/crawl/execute` |
| **Schedule** | Set cron schedule (daily/weekly/monthly) | `POST /api/crawl/schedule` |
| **Stop** | Cancel in-progress crawl | `POST /api/crawl/{id}/stop` |
| **View Log** | Show full crawl log | `GET /api/crawl/{id}/log` |
| **Verify Data** | Cross-check crawled value vs expected range | `POST /api/crawl/{id}/verify` |
| **Save to DB** | Persist crawled data as HistoricalObservation | `POST /api/crawl/{id}/save` |
| **Settings** | Configure crawler URLs, selectors, auth | `GET /api/crawl/config` |

### 4.6 Component Architecture

```
src/views/dat/crawl/
├── index.vue                    # FinancialCrawlManager.vue
├── FinancialCrawlManager.vm.ts
├── FinancialCrawlManager.style.css
└── components/
    ├── CrawlCommandBar.vue      # Execute button, source selector, schedule
    ├── CrawlRunTable.vue        # Recent runs with status
    ├── CrawlLogViewer.vue       # Real-time log output
    ├── CrawlDataPreview.vue     # Preview + save to DB
    └── CrawlSettingsModal.vue   # Configure crawler definitions
```

---

## §5. DATA SOURCE CLASSIFICATION (Phase 6.6 continuity)

Each screen produces data with a specific DataSourceClass:

| Screen | Data Produced | Class |
|---|---|---|
| DAT-HDE | Damodaran historical reference | `HISTORICAL_VERIFIED` |
| DAT-HDE (refreshed) | Re-downloaded Damodaran data | `HISTORICAL_VERIFIED` |
| DAT-SET | Manually imported reference data | `REFERENCE_VERIFIED` or `ASSUMPTION` |
| DAT-SET (Damodaran default) | Damodaran lookup table | `REFERENCE_VERIFIED` |
| DAT-CRAWL | Crawled from external website | `UNVERIFIED` until verified |
| DAT-CRAWL (saved) | Verified crawl result | `HISTORICAL_VERIFIED` |

---

## §6. RELATIONSHIP TO EXISTING SCREENS

### Existing screens that consume FKB data:

| Consumer Screen | Uses | How |
|---|---|---|
| CFN-101 (WACC) | DAT-SET: rating tables | ICR → rating → Kd spread |
| CFN-101 (WACC) | DAT-SET: country ERP | CRP per country |
| CFN-101 (WACC) | DAT-SET: industry beta | β_U per industry |
| CFN-004 (DCF) | DAT-HDE: historical ERP | ERP trend over time |
| CFN-004 (DCF) | DAT-CRAWL: VND/USD | Exchange rate for currency conversion |
| TSX-001 (Multi-period) | DAT-HDE: historical series | Chart time series |
| FRM-001 (Formula Library) | All three | Context for formula inputs |

### Navigation structure:

```
HOM-001 (Dashboard)
  └── Analytics
       ├── CFN (Corporate Finance)
       │    ├── CFN-101 (WACC) ← consumes DAT-SET
       │    ├── CFN-003 (DCF)  ← consumes DAT-HDE + DAT-CRAWL
       │    └── CFN-004 (Valuation)
       └── Data Management
            ├── DAT-HDE (Historical Data Explorer)  ← NEW
            ├── DAT-SET (Reference Data Manager)    ← NEW  
            └── DAT-CRAWL (Crawl Manager)           ← NEW
```

---

## §7. QUALITY GATE CHECKLIST

- [ ] DAT-HDE: Screen spec written with filter/search/chart actions
- [ ] DAT-HDE: "Refresh from Damodaran" action documented
- [ ] DAT-SET: Screen spec written with CRUD + audit log
- [ ] DAT-SET: Rating tables / Country ERP / Industry Beta tabs defined
- [ ] DAT-CRAWL: Screen spec written with "Execute Crawl" as primary action
- [ ] DAT-CRAWL: Crawler definitions documented (CRAWL-EXRATE, CRAWL-CPI, etc.)
- [ ] All three screens have distinct bounded context identity
- [ ] DataSourceClass mapping documented per screen
- [ ] Consumer screens identified for each producer screen

---

## §8. OUT OF SCOPE (per user guidance)

```
❌ No UI implementation in this phase — only specification
❌ No backend crawler code — only crawler definitions documented
❌ No database schema — only data source classification
❌ No real-time crawl execution — "Execute Crawl" is UI spec, not implementation
```
