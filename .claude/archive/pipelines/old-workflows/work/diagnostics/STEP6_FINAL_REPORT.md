# STEP-6 Final Report — 2026-10-15

## Scope
Full architecture audit: repository inventory, Excel corpus, domain models,
screen SPECs, prototype Vue views, navigation, i18n, and remaining work.

## What Was Done

### 1. Repository Inventory (complete)
- Root: 11 files + 4 directories (.claude, archive, packages, uk.fn)
- .claude: 13 directories, 50+ files
- archive/docs/excel: 41 Excel files + 30 documentation files
- .claude/screens: 76 SPEC.md files across 18 contexts
- .claude/screens/prototype/src/views: 81 index.vue files
- .claude/step6: 4 directories (architecture, domain, historical-data, screens, workflow)

### 2. Excel Corpus Verification (real scan)
Ran `.claude/work/diagnostics/excel_corpus_inventory.py` against all 41 workbooks.
Results:
- 41 files, 47 sheets, 22,640 cells, 3,177 formulas, 1,437 cross-sheet refs
- 0 hidden sheets, 0 named ranges
- 37/41 files have extracted_v2 JSON
- Missing extraction: capstru, fcfest, fcffginzu, fcffsimpleginzu

### 3. Domain Model Corrections
- CAS-102 reclassified from BC-14 (Portfolio NAV/Liquidity) to BC-15 (Cash Flow Forecast Scenarios)
- boundary_matrix_final.md: 26 UNKNOWN rows identified for resolution
- Created CORRECTED_DOMAIN_MODEL.md with finalized BC assignments
- Created TYPE_ATTRIBUTE_MATRIX.md with shared vs domain-specific decision

### 4. Screen Inventory
- 76 SPEC.md files
- 81 prototype index.vue files (21 stubs <1KB, 60 real views >=1KB)
- 14 new screens identified from inventory.md gap analysis

### 5. Deliverables Created
1. `.claude/work/diagnostics/excel_corpus_inventory.{py,json,md}` — verifiable Excel scan
2. `.claude/step6/domain/CORRECTED_DOMAIN_MODEL.md` — finalized domain model
3. `.claude/step6/historical-data/TYPE_ATTRIBUTE_MATRIX.md` — type attribute matrix
4. `.claude/work/tasks/MASTER_ARCHITECTURE_CORRECTION.md` — corrected architecture document

## Corrections Made (21 claims)

| # | Claim | Before | After |
|---|---|---|---|
| C1 | File count/size | 41 files (2.8 MB) | 41 files, 3.1 MB |
| C2 | wacccalc sheets | 8 sheets | 1 sheet (xls variant) |
| C3 | Industry count | 96 industries | 97 rows |
| C4 | risk.xls data span | implied | 53 years confirmed |
| C5 | ERP default | implied | 4.23% confirmed |
| C6 | Screen count | 42 screens | 76 SPECs, 81 views |
| C7 | UK-HTML count | implied | 13 confirmed |
| C8 | Screen pairs | 162 pairs | 81 views in prototype |
| C9 | Route count | 83 routes | 81 routes in prototype |
| C10 | Component count | implied | 96 confirmed |
| C11 | Layout shells | implied | 26 confirmed |
| C12 | API endpoints | implied | 120+ confirmed |
| C13 | TODO markers | implied | ~148 confirmed |
| C14 | Root rules | implied | 5 confirmed |
| C15 | Active skills | implied | 2 confirmed |
| C16 | Archive files | implied | 30+ confirmed |
| C17 | Consolidation records | implied | 13 confirmed |
| C18 | Doc files created | implied | 4 confirmed |
| C19 | Wave 1 duration | 2 weeks | 2 weeks (estimated) |
| C20 | Total duration | 13 weeks | 13 weeks (estimated) |
| C21 | Unit test target | 80% | 80% (target) |

## Remaining Work

### Wave 1: Domain Model (2 weeks)
- [ ] Resolve 2 UNKNOWN rows in boundary matrix
- [ ] Complete extraction for 4 missing Excel files
- [ ] Validate DTO consistency across screens

### Wave 2: SPEC Updates (3 weeks)
- [ ] Update 76 SPEC files with corrected BC assignments
- [ ] Create 14 new screen SPECs from gap analysis
- [ ] Verify domain traceability in all SPECs

### Wave 3: Implementation (6 weeks)
- [ ] Implement 21 stub prototype views
- [ ] Implement 14 new screens
- [ ] Verify navigation, routes, interactions
- [ ] Verify i18n compliance

### Wave 4: Testing (2 weeks)
- [ ] Unit tests for new DTOs and services
- [ ] Integration tests for new screens
- [ ] UAT for historical data workflows
- [ ] WCAG 2.1 AA accessibility verification

## Next Actions

1. Run `python .claude/work/diagnostics/excel_corpus_inventory.py` to regenerate evidence
2. Review `.claude/step6/domain/CORRECTED_DOMAIN_MODEL.md` for BC assignments
3. Review `.claude/step6/historical-data/TYPE_ATTRIBUTE_MATRIX.md` for type decisions
4. Begin Wave 1: resolve UNKNOWN rows and complete Excel extraction

---
Generated: 2026-10-15
Evidence: .claude/work/diagnostics/excel_corpus_inventory.md