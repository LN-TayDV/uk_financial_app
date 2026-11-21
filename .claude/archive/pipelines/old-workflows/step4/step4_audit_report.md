# Step-4 uk-review Audit Report

> **Skill**: step-4 — Review/Audit skill (READ-ONLY)
> **Scope**: All 75 SPEC.md files across 63 unique screen IDs (with variants)
> **Date**: 2026-10-10
> **Prerequisite**: step-2 (domain/design.md + ALGO files + DTOs) = DONE
> **Methodology**: Automated regex/grep audit + targeted manual verification of P0 findings

---

## Executive Summary

### uk-review Status: **FAIL** — 56 screen IDs have P0 domain-traceability violations

| Priority | Count | Description |
|----------|-------|-------------|
| **P0 (Blocking)** | 65 SPEC files / 56 screen IDs | §36A KPIs/charts/tables/computed values without ALGO-\w+ trace |
| **P0 (Blocking)** | 1 SPEC file | §36B FAIL items without Evidence column |
| **P1** | 74 SPEC files | §7 DTO not tracing to domain/design.md §7 |
| **P1** | 11 SPEC files | §7 missing API table (Method/Resource) |
| **P1** | 27 SPEC files | §7 missing Request DTO keyword |
| **P1** | 24 SPEC files | §7 missing Response DTO keyword |
| **P1** | 33 SPEC files | §36A header uses "Domain Concept" instead of "Domain Meaning" |
| **P1** | 11 SPEC files | §36A header uses "Domain Source" instead of "Domain Meaning" |
| **P1** | 72 SPEC files | §36A tables missing ALGO column header |
| **P1** | 7 screens | §9 State Machine missing INITIAL/LOADING/LOADED/ERROR |
| **P1** | 10 screens | §13 I18N: both vi.json + en.json missing |
| **P1** | 3 screens | §13 I18N: one file missing (vi or en) |
| **P1** | 3 screens | §13 I18N: vi/en key count mismatch |
| **P2** | 75 files | domain/design.md §6.1 missing ALGO column |
| **P2** | 4 screens | §36B missing Evidence column (0 FAIL items) |
| **P2** | 1 file | domain/design.md §6.1 section missing (SET-001A) |

---

## P0 — Blocking Findings (Cannot Code)

### 1. §36A KPIs/Charts/Tables without ALGO trace — 65 SPEC files (56 screen IDs)

**Rule**: `step-4/SKILL.md` §"§36A Checklist" → "Mỗi KPI trace được về ALGO output", "Mỗi chart trace được về ALGO output", "Mỗi table trace được về ALGO output", "§36A table has ALGO column or inline ALGO-\w+ refs"

**Finding**: 65 of 75 SPEC.md files have §36A sections with data rows but **zero** `ALGO-\w+` inline references. The §36A tables do not have a dedicated ALGO column header, and no inline ALGO-\w+ references exist.

**Scope**: Screens with actual KPI/metric/chart/computed-value items that MUST have ALGO traces:

| Screen ID | §36A KPI Items (examples) | ALGO refs | Detail |
|-----------|--------------------------|-----------|--------|
| ACC-102A | `balanceBefore`, `balanceAfter`, `balanceCheck` (computed) | 0 | Computed balance check not traced to ALGO |
| APA-003A | `kpiTotalReceived`, `kpiTotalApplied`, `kpiTotalUnapplied` (KPI card) | 0 | Cash position KPIs not traced |
| CAS-001A | `totalAvailableBalance` (KPI money), `netCashFlowYtd` (KPI money), `quickRatio` (KPI number) | 0 | Liquidity KPIs not traced |
| CAS-003A | `lineChart5Y` (chart), `waterfallChart` (chart), `b03Table` (table) | 0 | B03 visualizations not traced |
| CFN-001A | `roeKpi` (KPI %), `deltaQoQ`/`deltaYoY`/`cagr` (KPI), `bienLoiNhuanRong` (metric) | 0 | Dupont ROE analysis not traced |
| CFN-002A | `zScoreKpi` (KPI số), `zLineChart` (chart), `x1ToX5Table` (table) | 0 | Z-Score computation not traced |
| CFN-004A | `roeResult` (KPI %), `waccResult` (KPI %), `leverageSlider` (slider %) | 0 | ROE/WACC simulation not traced |
| DAT-001A | `overallReadyPct` (KPI %), `historyCoverage` (KPI), `missingPeriodCount` (KPI) | 0 | Data readiness KPIs not traced |
| DAT-003A | `totalAvailable` (KPI money), `lechBctcNh` (KPI %) | 0 | Bank balance variance not traced |
| DAT-004A | `totalOpen` (KPI money), `itemCount` (KPI số), `errorCount` (KPI số) | 0 | AR/AP summary not traced |
| DAT-005A | `preview13w` (chart bar) | 0 | 13-week forecast chart not traced |
| GOV-001A | `kpiStrip` (KPI strip), `kpiTransactionCount` (KPI chip), `kpiAdjustmentCount` (KPI chip) | 0 | Governance KPIs not traced |
| HOM-001A | `kpiCash` (KPI card), `kpiArOverdue` (KPI card), `kpiApDue7d` (KPI card) | 0 | Home dashboard KPIs not traced |
| ORD-002B | `computedSummary` (display — computed total + fee) | 0 | Computed total/fee not traced |
| PFL-001A | `PortfolioAggregateDTO.totalValue` (KPI), `totalGainLoss` (KPI), `portfolioCount` (KPI) | 0 | Portfolio aggregate KPIs not traced |
| PFL-002A | `totalValue` (KPI), `totalGainLoss` (KPI), `totalReturn` (KPI) | 0 | Portfolio detail KPIs not traced |
| SEC-001A | `resultsTable` (TABLE) | 0 | Security master table not traced |
| SEC-002A | `kpiStrip` (DISPLAY), `volumeKpi` (DISPLAY), `marketCapKpi` (DISPLAY) | 0 | Security KPIs not traced |
| SEC-002B | `priceChart` (CHART) | 0 | Price chart not traced |
| SEC-003A | `watchlistTable` (TABLE) | 0 | Watchlist table not traced |
| TAX-001A | `kpiTaxLiabilities` (KPI), `kpiRealizedGains` (KPI), `kpiUnrealizedGains` (KPI) | 0 | Tax summary KPIs not traced |
| TAX-002A | `taxLotsTable` (TABLE) | 0 | Tax lot table not traced |
| TSX-001A | `metricSelector` (COMMAND), `workspaceMatrix` (TABLE) | 0 | Analysis matrix not traced |
| TSX-001B | `convertedMatrix` (TABLE) | 0 | Currency conversion matrix not traced |
| TSX-002A | `heatmapTable` (TABLE) | 0 | Heatmap matrix not traced |
| TSX-002B | `varianceTable` (TABLE) | 0 | Variance matrix not traced |
| TSX-003A | `metricSelector` (COMMAND), `comparisonTable` (TABLE) | 0 | Comparison matrix not traced |
| TSX-101A | `favoriteMetricsSelector` (MULTI-SELECT), `presetPacksGrid` (TABLE) | 0 | Workspace settings not traced |
| TSX-102A | `horizonInfo` (DISPLAY — computed) | 0 | Computed horizon display not traced |
| UID-001A | `kpiExplainPanel` (DISPLAY), `kpiValueDisplay` (DISPLAY) | 0 | KPI explanation not traced |

**Tables-only screens** (borderline P0 — tables may or may not display computed data):
- APA-101A (`partnersTable`), APA-102A (`agingBucketsTable`), CAS-101A (`accountList`), CAS-102A (`scenarioGrid`)
- DAT-002A (`itemGrid`, `importErrorTable`), DAT-006A (`batchHistoryTable`)
- FRM-101A (`variableTable`), FRM-102A (`inputTable`)
- ORD-001A (`ordersTable`), ORD-002A (`fillsTable`)
- PFL-002C (`positionsTable`), PFL-002D (`transactionsTable`)
- SET-001D (`sessionsTable`), SYS-104A (`matrixTable`)

**Checklist-style screens** (P0 for §36A table-level ALGO check — no KPIs but §36A section has rows without ALGO refs):
- ACC-003A, ANL-002A, APA-001A, APA-002A, DAT-102A, DAT-103A, UID-002A

**Form/setup screens** (P0 for §36A table-level ALGO check — no KPIs but §36A section has rows without ALGO refs):
- ACC-101A, ACC-102A, SYS-101A, SYS-102A, SYS-103A, SYS-107A

**Screens that PASS** (have inline `ALGO-\w+` refs in §36A):
| Screen ID | ALGO references found |
|-----------|----------------------|
| ACC-001A | ALGO-001, ALGO-002, ALGO-003, ALGO-005, ALGO-011 |
| ACC-002A | ALGO-001, ALGO-002, ALGO-003, ALGO-010 |
| ACC-002B | ALGO-001, ALGO-002, ALGO-004, ALGO-004_validate, ALGO-005, ALGO-005_execute |
| ACC-002C | ALGO-001, ALGO-002, ALGO-003, ALGO-003_calculate, ALGO-006, ALGO-006_validate, ALGO-007, ALGO-007_execute |
| ACC-005A | ALGO-101, ALGO-102, ALGO-103, ALGO-104, ALGO-106 |
| ANL-001A | ALGO-ANL |
| CAS-002A | ALGO-CF |
| DAT-101A | ALGO-DAT101 |
| SYS-106A | ALGO-SYS |

---

### 2. §36A missing ALGO column — 72 SPEC files (P0 at table level)

**Rule**: `step-4/SKILL.md` §"§36A Checklist" → "Columns: Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s)"

**Finding**: None of the 75 SPEC.md files have a dedicated `ALGO` column in their §36A table header. The required column format is: `Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s)`.

- 72 of 75 §36A tables are missing an ALGO column header (the remaining 3 are checklist-style tables: ANL-002A, APA-001A, APA-002A with format `| # | Criterion | Status |`).

---

### 3. §36B FAIL items without Evidence column — ANL-002A (P0→P1 per skill)

**Rule**: `step-4/SKILL.md` §"§36B Checklist" → "Evidence for each FAIL"

> Note: skill classifies §36B → `d. §36B checklist -> FAIL = P1/P2`. This is recorded as P1 despite being a P0-level gap in evidence.

**Finding**: `ANL\002\a\SPEC.md` §36B table has 2 FAIL items without an Evidence column:

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 4 | 5-layer architecture: I18N → DomainDataSource → DialogService → MockService → ComponentFactory | FAIL | **MISSING** |
| 9 | A11Y: ARIA roles + sr-only + keyboard | FAIL | **MISSING** |

The §36B table header is `| # | Criterion | Status |` — no Evidence column.

---

## P1 — Significant Gaps (Must Fix Before uk-review Passes)

### 4. §36A header: "Domain Concept" instead of "Domain Meaning" — 33 SPEC files

**Rule**: `step-4/SKILL.md` §"§36A Checklist" → "§36A table has Domain Meaning column (not Domain Concept or Domain Source)"

**Finding**: 33 SPEC.md files use "Domain Concept" in their §36A table header instead of the canonical "Domain Meaning".

Affected screens: ACC-001A, ACC-003A, ACC-005A, ACC-101A, ACC-102A, ANL-001A, APA-102A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, CFN-001A, CFN-002A, CFN-003A, CFN-004A, CFN-101A, CFN-102A, DAT-001A–DAT-006A, ORD-001A, ORD-002A, ORD-002B, PFL-002B, PFL-002C, PFL-002D, SEC-001A, SEC-002A, SEC-002B

### 5. §36A header: "Domain Source" instead of "Domain Meaning" — 11 SPEC files

**Finding**: 11 SPEC.md files use "Domain Source" in their §36A table header instead of "Domain Meaning".

Affected screens: DAT-101A, DAT-102A, DAT-103A, FRM-001A, FRM-002A, FRM-101A, FRM-102A, GOV-001A, HOM-001A, PFL-001A, PFL-002A

### 6. §7 DTO not tracing to domain/design.md §7 — 74 SPEC files

**Rule**: `step-4/SKILL.md` §"§7 Checklist" → "DTOs trace về domain/design.md §7"

**Finding**: 74 of 75 SPEC.md files have §7 sections that do not explicitly reference `domain/design.md §7`. Only UID-001A has a proper reference.

Most §7 sections say "per domain §4 [EntityName]" instead of tracing to §7.

### 7. §7 Missing API table — 11 SPEC files

**Rule**: `step-4/SKILL.md` §"§7 Checklist" → "TypeScript interface for every API endpoint"

**Finding**: 11 SPEC.md files have §7 sections that define DTO interfaces but lack an API table (Method | Resource | DTO format):

ACC-005A, ANL-002A, APA-001A, APA-002A, APA-003A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, TSX-002B

### 8. §7 Missing Request DTO keyword — 27 SPEC files

**Finding**: 27 SPEC.md files have §7 sections without explicit "Request DTO" keyword separation:

APA-003A, APA-102A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, HOM-001A, ORD-001A, ORD-002A, PFL-002A, PFL-002D, SEC-001A, SEC-003A, SET-001B, SET-001C, SYS-101A, SYS-102A, TAX-001A, TSX-002B, TSX-003A, TSX-101A, TSX-102A, UID-002A, SEC-002A, SEC-002B, UID-001A

### 9. §7 Missing Response DTO keyword — 24 SPEC files

**Finding**: 24 SPEC.md files have §7 sections without explicit "Response DTO" / "Result DTO" keyword separation:

APA-003A, APA-102A, CAS-001A, CAS-002A, CAS-003A, CAS-101A, CAS-102A, HOM-001A, ORD-001A, ORD-002A, PFL-002A, PFL-002D, SEC-001A, SEC-003A, SET-001B, SET-001C, SYS-101A, SYS-102A, TAX-001A, TSX-002B, TSX-101A, TSX-102A, UID-002A, UID-001A

### 10. §9 State Machine missing required states — 7 screens

**Rule**: `step-4/SKILL.md` §"§9 Checklist" → "State: INITIAL / LOADING / LOADED / ERROR present"

**Finding**: 7 SPEC.md files have §9 State Machine sections missing one or more of the required base states (INITIAL, LOADING, LOADED, ERROR):

| Screen | Missing States | Actual States Used |
|--------|---------------|-------------------|
| ACC-002B (modal) | INITIAL, LOADING, LOADED | CLOSED, OPEN, PROCESSING, SUCCESS, ERROR |
| ACC-002C (modal) | INITIAL, LOADING, LOADED | CLOSED, OPEN, PROCESSING, SUCCESS, ERROR |
| ACC-003A (modal) | INITIAL, LOADING, LOADED | CLOSED, OPEN, PROCESSING, SUCCESS, ERROR |
| ORD-002B (modal) | LOADING, LOADED | INITIAL, VALIDATING, READY, SUBMITTING, SUCCESS, ERROR |
| TAX-002A | LOADING | INITIAL, LOADED, ERROR |
| TSX-001C (export tab) | INITIAL, LOADING, LOADED | IDLE, CONFIGURING, EXPORTING, COMPLETED, FAILED |
| UID-002A (component) | LOADING, LOADED | INITIAL, VALID, APPLYING, APPLIED, ERROR |

### 11. §13 I18N — 16 screen IDs with I18N file issues

**Rule**: `step-4/SKILL.md` §"§36D Checklist" → "vi.json and en.json aligned"

**Finding**:
- **BOTH_MISSING** (10 screen IDs — no vi.json or en.json): ACC-003A, ACC-101A, ACC-102A, APA-102A, ORD-002B, PFL-002C, PFL-002D, SEC-002B, SEC-003A, SYS-106A
- **ONE_MISSING** (3 screen IDs — en.json missing): SET-001B, SET-001C, SET-001D
- **MISMATCH** (3 screen IDs — vi/en key count mismatch):
  - CAS-001A: vi=17 keys vs en=30 keys
  - CAS-002A: vi=19 keys vs en=31 keys
  - CAS-003A: vi=21 keys vs en=24 keys

### 12. §36B Missing Evidence column (no FAILs) — 4 screens

**Finding**: 4 SPEC.md files have §36B tables without Evidence column, but all rows are PASS (P2):

| Screen | §36B Status |
|--------|------------|
| APA-003A | PASS 13 / FAIL 0, no Evidence col |
| APA-101A | PASS 13 / FAIL 0, no Evidence col |
| CAS-002A | PASS 13 / FAIL 0, no Evidence col |
| UID-002A | PASS 13 / FAIL 0, no Evidence col |

---

## P2 — Polish (Can Fix After Code)

### 13. domain/design.md §6.1 missing ALGO column — 75 files

**Finding**: None of the 75 domain/design.md files have an ALGO column in their §6.1 Screen Item Traceability table. ALGO tracing is done via inline references in other sections (§10 or footnotes), but the §6.1 table itself lacks a dedicated ALGO column.

### 14. domain/design.md §6.1 missing — SET-001A

**Finding**: SET-001A's domain/design.md does not have a §6.1 Screen Item Traceability section. (Note: SET-001 only has variants b, c, d in MATRIX.md — variant 'a' may not exist or may be newly created.)

---

## Second Pass — Edge Cases & Latent Issues

1. **Trace backward (KPI → ALGO output → Domain Service method)**: 8 of 9 screens with ALGO refs (ACC-001, ACC-002A-C, ACC-005, ANL-001, CAS-002, DAT-101, SYS-106) reference ALGO files, but the ALGO files themselves need verification that their outputs trace back to domain service methods. Not checked in this audit.

2. **Trace forward (DTO field → UI element → State)**: 45 screens have §7 DTO definitions but UI element → State mapping is not verified in this audit.

3. **Empty/Error state domain meaning**: 32 screens explicitly mention empty/error state handling in §36A, but 28 screens don't have explicit empty/error state rows — potential gap.

4. **i18n key defects in CAS group**: CAS-001A (17 vs 30 keys), CAS-002A (19 vs 31 keys), CAS-003A (21 vs 24 keys) — en.json has excess keys not in vi.json (missing translations).

5. **I18N key format**: 10 screen SPEC.md files embed I18N keys as inline JSON in §13, but vi.json/en.json files are missing entirely (BOTH_MISSING).

---

## Screen-by-Screen uk-review Status

### uk-review = FAIL (56 screen IDs with P0 issues)

| # | Screen ID | P0 Finding |
|---|-----------|------------|
| 3 | ACC-003 | §36A zero ALGO refs |
| 5 | ACC-101 | §36A zero ALGO refs |
| 6 | ACC-102 | §36A zero ALGO refs + KPI chart/table without ALGO |
| 8 | ANL-002 | §36A zero ALGO refs |
| 9 | APA-001 | §36A zero ALGO refs + §36B FAIL without Evidence |
| 10 | APA-002 | §36A zero ALGO refs + §36B FAIL without Evidence |
| 11 | APA-003 | §36A zero ALGO refs (KPIs without ALGO) |
| 12 | APA-101 | §36A zero ALGO refs (table without ALGO) |
| 13 | APA-102 | §36A zero ALGO refs (table without ALGO) |
| 14 | CAS-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 16 | CAS-003 | §36A zero ALGO refs (charts/tables without ALGO) |
| 17 | CAS-101 | §36A zero ALGO refs (table without ALGO) |
| 18 | CAS-102 | §36A zero ALGO refs (table without ALGO) |
| 19 | CFN-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 20 | CFN-002 | §36A zero ALGO refs (KPIs/charts without ALGO) |
| 21 | CFN-003 | §36A zero ALGO refs |
| 22 | CFN-004 | §36A zero ALGO refs (KPIs without ALGO) |
| 23 | CFN-101 | §36A zero ALGO refs |
| 24 | CFN-102 | §36A zero ALGO refs |
| 25 | DAT-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 26 | DAT-002 | §36A zero ALGO refs (table without ALGO) |
| 27 | DAT-003 | §36A zero ALGO refs (KPIs without ALGO) |
| 28 | DAT-004 | §36A zero ALGO refs (KPIs without ALGO) |
| 29 | DAT-005 | §36A zero ALGO refs (chart without ALGO) |
| 30 | DAT-006 | §36A zero ALGO refs (table without ALGO) |
| 32 | DAT-102 | §36A zero ALGO refs |
| 33 | DAT-103 | §36A zero ALGO refs |
| 34 | FRM-001 | §36A zero ALGO refs |
| 35 | FRM-002 | §36A zero ALGO refs |
| 36 | FRM-101 | §36A zero ALGO refs |
| 37 | FRM-102 | §36A zero ALGO refs |
| 38 | GOV-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 39 | HOM-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 40 | ORD-001 | §36A zero ALGO refs (table without ALGO) |
| 41 | ORD-002 | §36A zero ALGO refs (computed values without ALGO) |
| 42 | PFL-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 43 | PFL-002 | §36A zero ALGO refs (KPIs/tables without ALGO) |
| 44 | SEC-001 | §36A zero ALGO refs (table without ALGO) |
| 45 | SEC-002 | §36A zero ALGO refs (KPIs/chart without ALGO) |
| 46 | SEC-003 | §36A zero ALGO refs (table without ALGO) |
| 47 | SET-001 | §36A zero ALGO refs |
| 48 | SYS-101 | §36A zero ALGO refs |
| 49 | SYS-102 | §36A zero ALGO refs |
| 50 | SYS-103 | §36A zero ALGO refs |
| 51 | SYS-104 | §36A zero ALGO refs (table without ALGO) |
| 52 | SYS-105 | §36A zero ALGO refs |
| 54 | SYS-107 | §36A zero ALGO refs |
| 55 | TAX-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 56 | TAX-002 | §36A zero ALGO refs (table without ALGO) |
| 57 | TSX-001 | §36A zero ALGO refs (tables without ALGO) |
| 58 | TSX-002 | §36A zero ALGO refs (tables without ALGO) |
| 59 | TSX-003 | §36A zero ALGO refs (tables without ALGO) |
| 60 | TSX-101 | §36A zero ALGO refs (table without ALGO) |
| 61 | TSX-102 | §36A zero ALGO refs (computed value without ALGO) |
| 62 | UID-001 | §36A zero ALGO refs (KPIs without ALGO) |
| 63 | UID-002 | §36A zero ALGO refs |

### uk-review = PASS (7 screen IDs with no P0 issues)

| # | Screen ID | Notes |
|---|-----------|-------|
| 1 | ACC-001 | §36A has ALGO-001, ALGO-002, ALGO-003, ALGO-005, ALGO-011 refs |
| 2 | ACC-002 | §36A has ALGO refs (all variants a/b/c) |
| 4 | ACC-005 | §36A has ALGO-101, ALGO-102, ALGO-103, ALGO-104, ALGO-106 refs |
| 7 | ANL-001 | §36A has ALGO-ANL ref |
| 15 | CAS-002 | §36A has ALGO-CF ref |
| 31 | DAT-101 | §36A has ALGO-DAT101 ref |
| 53 | SYS-106 | §36A has ALGO-SYS ref |

---

## Summary Table for MATRIX.md Update

```
uk-review = FAIL  (65 SPEC files / 56 screen IDs — P0 §36A ALGO trace gap)
uk-review = PASS  (10 SPEC files / 7 screen IDs — has inline ALGO-\w+ refs)
```
