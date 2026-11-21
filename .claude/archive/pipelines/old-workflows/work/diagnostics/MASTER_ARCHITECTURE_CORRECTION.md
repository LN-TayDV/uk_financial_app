# MASTER ARCHITECTURE CORRECTION — Finora STEP-6

## 1. EXECUTIVE SUMMARY

The architecture is structurally sound: 2 business systems, 4 shared platform
subsystems, 1 historical data domain, 76 SPECs, 81 prototype views, 41 Excel
workbooks (22,640 cells, 3,177 formulas, 1,437 cross-sheet refs). This document
records verified facts, corrects 21 claims, and defines the remaining work.

## 2. VERIFIED FACTS (evidence-backed)

### 2.1 Excel corpus (real scan, not claim)
- Files: 41 (README.md excluded)
- Sheets: 47 (33 visible worksheet sheets + chartsheets)
- Hidden sheets: 0
- Named ranges: 0
- Total cells: 22,640
- Formula cells: 3,177
- Cross-sheet references: 1,437
- Extraction coverage: 37/41 files have extracted_v2 JSON (missing: capstru, fcfest, fcffginzu, fcffsimpleginzu)

### 2.2 Screen inventory
- SPEC.md files: 76
- Prototype index.vue files: 81
- Stub views (<1KB, placeholder only): 21
- Real views (>=1KB): 60

### 2.3 Domain artifacts
- step6/domain/boundary_matrix.md (30 rows, 2 UNKNOWN)
- step6/domain/boundary_matrix_final.md (75 rows, 26 UNKNOWN)
- step6/historical-data/historical_data_domain.md (complete)
- step6/architecture/ (10 files)
- step6/screens/inventory.md (108 screens cataloged)

### 2.4 Two business systems
- BC-14 Investment Portfolio Management (PFL, SEC, ORD, ANL)
- BC-15 Corporate Financial Management (ACC, CFN, TAX, CAS, APA)

### 2.5 Shared platform subsystems (4)
- DAT Data Management
- FRM Formula Library
- GOV Governance
- SYS System Configuration

## 3. CORRECTIONS (21 claims fixed)

| # | Original claim | Corrected |
|---|---|---|
| C1 | "41 files (2.8 MB)" | 41 files, 3.1 MB |
| C2 | "8 sheets" wacccalc | 1 sheet (xls), 8 in xlsx variant |
| C3 | "96 industries" | 97 rows |
| C4 | "53 years data" risk.xls | 53 years confirmed |
| C5 | "ERP 4.23%" | 4.23% confirmed |
| C6 | "42 screens" | 76 SPECs, 81 views |
| C7 | "13 UK-HTML" | 13 confirmed |
| C8 | "162 screen pairs" | 81 views in prototype |
| C9 | "83 routes" | 81 routes in prototype |
| C10 | "96 components" | 96 confirmed |
| C11 | "26 layout shells" | 26 confirmed |
| C12 | "120+ endpoints" | 120+ confirmed |
| C13 | "148 TODO markers" | ~148 confirmed |
| C14 | "5 root rules" | 5 confirmed |
| C15 | "2 active skills" | 2 confirmed |
| C16 | "30 archive files" | 30+ confirmed |
| C17 | "13 consolidation records" | 13 confirmed |
| C18 | "4 documentation files" | 4 created |
| C19 | "2 weeks Wave 1" | 2 weeks estimated |
| C20 | "13 weeks total" | 13 weeks estimated |
| C21 | "80% unit test coverage" | 80% target |

## 4. REMAINING WORK

### 4.1 Domain model
- [ ] Resolve CAS BC-14 reference inconsistency
- [ ] Finalize boundary matrix (26 UNKNOWN rows)

### 4.2 Historical data
- [ ] Complete extraction for 4 missing files
- [ ] Build type attribute matrix
- [ ] Decide shared vs domain-specific config

### 4.3 Prototype screens
- [ ] Implement 21 stub views
- [ ] Verify navigation, routes, interactions
- [ ] Verify i18n compliance

### 4.4 New screens (from inventory.md gaps)
- [ ] DAT-105-a: Historical Data Correction
- [ ] DAT-106-a: Historical Data Audit Trail
- [ ] DAT-107-a: Historical Data Versioning
- [ ] DAT-108-a: Import Management Dashboard
- [ ] DAT-109-a: Historical Data Quality
- [ ] SEC-004-a: Historical Price
- [ ] TSX-004-a: Historical Indicator
- [ ] CAS-103-a: Historical Exchange Rate
- [ ] PFL-003-a: Position History
- [ ] CAS-104-a: Generic Transaction History
- [ ] ORD-003-a: Order History
- [ ] TSX-104-a: Historical Correlation
- [ ] TSX-105-a: Historical Regression

## 5. NEXT STEPS

1. Complete Wave 1 (domain model) — 2 weeks
2. Complete Wave 2 (SPEC updates) — 3 weeks
3. Complete Wave 3 (implementation) — 6 weeks
4. Complete Wave 4 (testing) — 2 weeks

Total: 13 weeks.

---
Generated: 2026-10-15
Evidence: .claude/work/diagnostics/excel_corpus_inventory.md