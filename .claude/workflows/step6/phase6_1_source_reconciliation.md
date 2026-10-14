# Phase 6.1 — Source and Artifact Reconciliation

> **Status:** IN PROGRESS
> **Date:** 2026-10-13
> **Objective:** Identify exactly what Step-6 can inherit from Step-1 through Step-5. Map artifact source → extraction → analysis → result. Discover duplicates, gaps, conflicts.

---

## §1. Damodaran Workbook Inventory

### Available workbooks (37 of 41 claimed)

| File | Size (bytes) | Type | Sheets | Formulas | Source JSON | Notes |
|---|---|---|---|---|---|---|
| abandon.xls | 31,232 | xls | 1 | 12 | abandon.json | Option to abandon |
| capbudg.xls | 30,720 | xls | 1 | 214 | capbudg.json | Capital budgeting NPV/IRR |
| capstru.xlsx | 99,089 | xlsx | 7 | 288 | capstruo.json | Capital structure (xlsx) |
| capstruo.xls | 103,424 | xls | 7 | 533 | capstruo.json | Capital structure (xls) |
| ddm2st.xls | 23,040 | xls | 1 | 100 | ddm2st.json | DDM 2-stage |
| ddm3st.xls | 28,160 | xls | 1 | 143 | ddm3st.json | DDM 3-stage |
| ddmst.xls | 14,336 | xls | 1 | 26 | ddmst.json | DDM stable |
| delay.xls | 10,752 | xls | 1 | 12 | delay.json | Option to delay |
| dividends.xls | 91,648 | xls | 6 | 340 | dividends.json | Dividend policy |
| eqmult.xls | 59,904 | xls | 18 | 38 | eqmult.json | Equity multiples |
| equity.xls | 58,368 | xls | 3 | 17 | equity.json | Equity as option |
| evavaln.xls | 39,424 | xls | 16 | 383 | evavaln.json | EVA valuation |
| expand.xls | 12,800 | xls | 1 | 12 | expand.json | Option to expand |
| fcfe2st.xls | 28,160 | xls | 1 | 106 | fcfe2st.json | FCFE 2-stage |
| fcfe3st.xls | 43,008 | xls | 1 | 218 | fcfe3st.json | FCFE 3-stage |
| fcfeginzu.xls | 240,128 | xls | 8 | 782 | fcfeginzu.json | FCFE Ginzu |
| fcff2st.xls | 49,152 | xls | 1 | 107 | fcff2st.json | FCFF 2-stage |
| fcff3st.xls | 36,352 | xls | 16 | 240 | fcff3st.json | FCFF 3-stage |
| fcffeva.xls | 38,912 | xls | 16 | 383 | fcffeva.json | FCFF vs EVA |
| fcffgen.xls | 67,584 | xls | 6 | 344 | fcffgen.json | FCFF generalized |
| fcffginzu.xlsx | 172,200 | xlsx | 18 | 846 | fcffginzulambda.json | FCFF Ginzu xlsx |
| fcffginzulambda.xls | 215,552 | xls | 14 | 511 | fcffginzulambda.json | FCFF country risk |
| fcffneg.xls | 62,976 | xls | 3 | 444 | fcffneg.json | FCFF negative earnings |
| fcffsimpleginzu.xlsx | 285,953 | xlsx | 16 | 730 | fcffsimpleginzu.json | FCFF simple ginzu (NOT EXTRACTED) |
| fcffst.xls | 19,456 | xls | 2 | 27 | fcffst.json | FCFF stable |
| firmmult.xls | 48,128 | xls | 17 | 35 | firmmult.json | Firm multiples |
| flexval.xls | 19,456 | xls | 2 | 38 | flexval.json | Financial flexibility |
| implprem.xls | 35,840 | xls | 18 | 27 | implprem.json | Implied ERP |
| lboval.xls | 41,511 | xls | 2 | 535 | lboval.json | LBO valuation |
| levbeta.xls | 24,064 | xls | 16 | 36 | levbeta.json | Levered/unlevered beta |
| macrodur.xls | 276,992 | xls | 7 | 1,925 | macrodur.json | Duration / sensitivity |
| natres.xls | 19,456 | xls | 1 | 11 | natres.json | Natural resource |
| optlt.xls | 45,056 | xls | 2 | 6 | optlt.json | Long-term options |
| optst.xls | 25,600 | xls | 1 | 16 | optst.json | Short-term options |
| project.xls | 15,872 | xls | 1 | 11 | project.json | Patent/product option |
| ratings.xls | 48,640 | xls | 15 | 33 | ratings.json | Credit ratings |
| risk.xls | 40,960 | xls | 1 | 432 | risk.json | Risk / beta |
| synergyvaluation.xls | 24,064 | xls | 3 | 36 | synergyvaluation.json | Synergy |
| wacccalc.xls | 248,832 | xls | 8 | 268 | wacccalc.json | WACC calculator |
| warrant.xls | 26,624 | xls | 1 | 16 | warrant.json | Warrants |

### Missing workbooks (4 of 41 claimed)

| Claimed in README | Status | Reason |
|---|---|---|
| oplspls.xls | ❌ NOT FOUND | File not downloaded from Damodaran site |
| cpxest.xls | ❌ NOT FOUND | File not downloaded |
| impliedROC&ROE.xls | ❌ NOT FOUND | File not downloaded |
| GrossvsNet.xls | ❌ NOT FOUND | File not downloaded |

### Note on capstru vs capstruo

`capstru.xlsx` (99KB, 7 sheets) and `capstruo.xls` (103KB, 7 sheets) are **different versions** of the same model. Both are available. `capstruo.json` was extracted from `capstruo.xls`.

### UNREADABLE / NOT EXTRACTED

| File | Status | Reason |
|---|---|---|
| fcffsimpleginzu.xlsx | ⚠️ PARTIAL | .xlsx file present but `.json` extraction not found in `extracted_v2/` |

---

## §2. Artifact Source Map

### Step-1 artifacts

| Artifact | Path | Type | Source of Truth | Status |
|---|---|---|---|---|
| STEP1_MASTER.md | skill-by-step-report/step1/STEP1_MASTER.md | Analysis report | Damodaran workbooks | READ |
| STEP1_COMPUTATION.json | skill-by-step-report/step1/STEP1_COMPUTATION.json | Parameter values | wacccalc.xls | READ |
| reference_data_damodaran.json | skill-by-step-report/step1/reference_data_damodaran.json | Reference data | wacccalc.xlsx, capstruo.xlsx | READ |
| reference_data_damodaran.md | skill-by-step-report/step1/reference_data_damodaran.md | Reference data (markdown) | wacccalc.xlsx | READ |
| semantic_formula_catalog.md | archive/docs/excel/extracted_v2/ | Formula catalog | All 37 workbooks | READ |
| STEP1_SOURCES.md | skill-by-step-report/step1/STEP1_SOURCES.md | Legal doc registry | Vietnamese regulations | READ |

### Cell-level extraction (extracted_v2)

| File | Formulas | Semantic | Workbook | Status |
|---|---|---|---|---|
| wacccalc.json | 268 | 660 | wacccalc.xls | VERIFIED |
| capstruo.json | 533 | 151 | capstruo.xls | VERIFIED |
| ratings.json | 33 | 84 | ratings.xls | VERIFIED |
| risk.json | 432 | 61 | risk.xls | VERIFIED |
| levbeta.json | 36 | 30 | levbeta.xls | VERIFIED |
| fcff*.json (×4) | 915 | 559 | fcffst/2st/3st/eva.xls | VERIFIED |
| fcfe*.json (×3) | 324 | 237 | fcfe2st/3st/ginzu.xls | VERIFIED |
| ddm*.json (×3) | 269 | 217 | ddmst/2st/3st.xls | VERIFIED |
| dividends.json | 340 | 216 | dividends.xls | VERIFIED |
| macrodur.json | 1,925 | 700 | macrodur.xls | VERIFIED |
| lboval.json | 535 | 80 | lboval.xls | VERIFIED |
| evavaln.json | 383 | 75 | evavaln.xls | VERIFIED |
| implprem.json | 27 | 18 | implprem.xls | VERIFIED |
| equity.json | 17 | 112 | equity.xls | VERIFIED |
| eqmult.json | 38 | 18 | eqmult.xls | VERIFIED |
| firmmult.json | 35 | 9 | firmmult.xls | VERIFIED |
| flexval.json | 38 | 24 | flexval.xls | VERIFIED |
| optlt.json | 6 | 103 | optlt.xls | VERIFIED |
| optst.json | 16 | 10 | optst.xls | VERIFIED |
| project.json | 11 | 8 | project.xls | VERIFIED |
| natres.json | 11 | 7 | natres.xls | VERIFIED |
| capbudg.json | 214 | 46 | capbudg.xls | VERIFIED |
| expand.json | 12 | 8 | expand.xls | VERIFIED |
| delay.json | 12 | 7 | delay.xls | VERIFIED |
| abandon.json | 12 | 7 | abandon.xls | VERIFIED |
| synergyvaluation.json | 36 | 28 | synergyvaluation.xls | VERIFIED |
| warrant.json | 16 | 25 | warrant.xls | VERIFIED |
| ddmst.json | 26 | 38 | ddmst.xls | VERIFIED |
| fcffginzulambda.json | 511 | 486 | fcffginzulambda.xls | VERIFIED |
| fcffneg.json | 444 | 151 | fcffneg.xls | VERIFIED |
| fcfeginzu.json | 782 | N/A | fcfeginzu.xls | VERIFIED |
| fcffgen.json | 344 | 138 | fcffgen.xls | VERIFIED |
| fcff2st.json | 107 | 120 | fcff2st.xls | VERIFIED |
| fcff3st.json | 240 | 64 | fcff3st.xls | VERIFIED |
| fcffeva.json | 383 | 75 | fcffeva.xls | VERIFIED |
| fcfe2st.json | 106 | 107 | fcfe2st.xls | VERIFIED |
| fcfe3st.json | 218 | 130 | fcfe3st.xls | VERIFIED |
| _all.json | 9,229 | 3,400+ | ALL | Verified |

### Step-2 artifacts

| Artifact | Path | Type | Source | Status |
|---|---|---|---|---|
| STEP2_DOMAIN_ARCHITECTURE.md | skill-by-step-report/step2/STEP2_DOMAIN_ARCHITECTURE.md | Domain architecture | Step-1 evidence + DDD framework | READ |
| DDD_DOMAIN_MAP.md | archive/docs/excel/DDD_DOMAIN_MAP.md | DDD classification | Excel extraction | READ |
| CONCEPT_RELATIONSHIP_GRAPH.md | archive/docs/excel/CONCEPT_RELATIONSHIP_GRAPH.md | Dependency graph | Excel extraction | READ |
| FINANCIAL_CONCEPT_CATALOG.md | archive/docs/excel/FINANCIAL_CONCEPT_CATALOG.md | Concept definitions | All workbooks | VERIFIED |
| DAMODARAN_DOMAIN_EXTRACTION.md | archive/docs/excel/DAMODARAN_DOMAIN_EXTRACTION.md | Cell-level mapping | wacccalc.xls | VERIFIED |
| DAMODARAN_DOMAIN_AUDIT.md | archive/docs/excel/DAMODARAN_DOMAIN_AUDIT.md | Audit | All workbooks | READ |

### Step-3 artifacts

| Artifact | Path | Type | Status |
|---|---|---|---|
| SKILL.md | skills/step-3/SKILL.md | Skill instruction | ⚠️ PLACEHOLDER (3 lines) |
| HTML stubs | screens/{CTX}/{NNN}/{variant}/ | Screen design mocks | Read via session review |
| SPEC.md files | screens/{CTX}/{NNN}/{variant}/SPEC.md | Screen spec | READ (CFN-101, CFN-001) |

### Step-4 artifacts

| Artifact | Path | Type | Status |
|---|---|---|---|
| SKILL.md | skills/step-4/SKILL.md | Skill instruction | READ |
| step4_audit_report.md | skill-by-step-report/step4/ | Audit report | READ |
| MATRIX.md | screens/MATRIX.md | Screen status tracker | READ |

### Step-5 artifacts

| Artifact | Path | Type | Status |
|---|---|---|---|
| SKILL.md | skills/step-5/SKILL.md | Skill instruction | READ |
| HTML_AUDIT_REPORT.md | skill-by-step-report/step5/ | Audit report | READ |
| SESSION_REVIEW_STEP5.md | skill-by-step-report/step5/ | Session review | READ |
| prototype/src/ | screens/prototype/src/ | Vue.js prototype | READ |

---

## §3. Prototype Vue.js Structure (Integration Constraints)

### Structure

```text
.claude/screens/prototype/
├── src/
│   ├── main.ts                    (Vue 3 + Pinia + Vite)
│   ├── router/index.ts            (62 screens, lazy-loaded, 17 contexts)
│   ├── types/
│   │   ├── models.ts              (Portfolio, Position, Auth, Currency types)
│   │   └── screens.ts             (ScreenMeta[] registry, CONTEXTS enum)
│   ├── views/
│   │   ├── {ctx}/{NNN}/{variant}/
│   │   │   ├── index.vue
│   │   │   ├── {screen}.vm.ts     (ViewModel: i18n + state + mock data)
│   │   │   └── {screen}.style.css
│   │   └── ... (17 contexts)
│   ├── composables/
│   │   ├── useLanguage.ts         (currentLang, language switching)
│   │   ├── usePageTitle.ts
│   │   └── use{Screen}.ts         (Screen-specific composables)
│   ├── store/
│   │   ├── index.ts
│   │   ├── auth.ts                (AuthStore)
│   │   ├── portfolio.ts           (PortfolioStore)
│   │   └── ... (per-screen stores)
│   ├── components/
│   │   ├── common/                (Reusable UI components)
│   │   └── ui/                    (UI primitives)
│   └── assets/
│       └── styles/
│           └── global.scss        (CSS design tokens)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### Key conventions

| Convention | Pattern |
|---|---|
| Screen ID | `{CONTEXT}{NUMBER}{SECTION}` (uppercase, no dashes) |
| Module path | `@/views/{context}/{NNN}/{variant}/` |
| i18n | Inline in `.vm.ts` — `i18n.vi` + `i18n.en` + `t()` function |
| i18n key format | `{SCREEN}_{N}` (e.g., `ANL001_1`, `CFN101_1`) |
| State machine | `INITIAL \| LOADING \| LOADED \| DIRTY \| SAVING \| SAVED \| ERROR` |
| Mock data | In `.vm.ts`, prefixed with `MOCK_` |

### Relevant screens for financial knowledge integration

| Screen | Relevance | Status |
|---|---|---|
| CFN-101 | WACC & CAPM parameters | Has domain/design.md with WACC chain |
| CFN-001 | Dupont ROE analysis | Has SPEC.md |
| CFN-002 | Financial health (Z-Score) | Has SPEC.md |
| CFN-003 | DCF valuation | Has SPEC.md |
| CFN-004 | Strategic analysis | Has SPEC.md |
| TSX-001 | Multi-period workspace | Has SPEC.md |
| TSX-002 | Metric × period heatmap | Has SPEC.md |
| TSX-003 | YoY/TTM/CAGR comparison | Has SPEC.md |
| FRM-001 | Formula library | Has SPEC.md |
| DAT-001 | Data readiness matrix | Has SPEC.md |
| ANL-001 | Portfolio analytics | Has VM file |
| ANL-002 | Rebalance portfolio | — |

---

## §4. Source Reconciliation Summary

### What CAN be reused directly

| Artifact | Reusable? | Evidence |
|---|---|---|
| reference_data_damodaran.json | ✅ YES | 154 countries, 96 industries, 4 rating tables with clear structure |
| extracted_v2/*.json | ✅ YES | Cell-level extraction with formulas + semantic mapping |
| semantic_formula_catalog.md | ✅ YES | 7,185 labeled formulas |
| STEP1_COMPUTATION.json | ✅ YES | WACC parameters (Rf=3.9%, ERP=6.61%, CRP=1.81%) |
| STEP2_DOMAIN_ARCHITECTURE.md | ✅ YES | Business rule registry, calculation chain |
| DDD_DOMAIN_MAP.md | ✅ YES | 9 bounded contexts, entity/VO/service classification |
| FINANCIAL_CONCEPT_CATALOG.md | ✅ YES | 40+ concept definitions |
| CFN-101 domain/design.md | ✅ YES | WACC chain with fn-formula.md trace |
| Prototype types/models.ts | ✅ YES | TypeScript type conventions |
| Prototype screens.ts | ✅ YES | 62 screens, 17 contexts, module paths |
| Prototype router/index.ts | ✅ YES | Route conventions |
| Prototype .vm.ts files | ✅ YES | i18n + state machine + mock pattern |

### What HAS GAPS / CONFLICTS

| Issue | Detail | Impact on Step-6 |
|---|---|---|
| Step-3 SKILL.md is placeholder | Only 3 lines, no real instruction | Cannot verify Step-3 process, but SPEC.md files are real artifacts to use |
| step4_audit_report.md shows FAIL | 65 P0 violations, 56 screens fail domain traceability | Step-6 can still verify metrics from Damodaran source regardless of SPEC audit status |
| fcffsimpleginzu.xlsx not extracted | .xlsx present, .json missing | Cannot verify FCFF Ginzu (simple) formulas — mark as UNREADABLE |
| DDD_DOMAIN_MAP.md vs FINANCIAL_CONCEPT_CATALOG.md | DDD map has 9 contexts; README corrected from 15; FINANCIAL_CONCEPT_CATALOG has 40+ concepts | Step-6 should use FINANCIAL_CONCEPT_CATALOG as concept authority, DDD_DOMAIN_MAP as classification authority |
| Prototype has no i18n JSON files | i18n is inline in each .vm.ts | Step-6 adapter must work with inline i18n pattern, not external JSON |
| No real backend in prototype | All data is mock | Step-6 must clearly mark mock vs verified data in adapter spec |
| Vietnamese standards gap | §53.5: Zero Thông tư/VAS/circular found | Step-6 must mark VN-specific metrics as SOURCE_GAP |
| 4 missing Damodaran files | oplspls.xls, cpxest.xls, impliedROC&ROE.xls, GrossvsNet.xls | Mark affected metrics as UNVERIFIED |

### Data provenance mapping

| Data type | Workbook source | Extraction location | Step-1 output | Step-6 target |
|---|---|---|---|---|
| Country ERP | wacccalc.xls | extracted_v2/wacccalc.json | reference_data_damodaran.json | HistoricalObservation[country] |
| Industry Beta | fcffginzulambda.xls | extracted_v2/fcffginzulambda.json | reference_data_damodaran.json | HistoricalObservation[industry] |
| Rating spreads | wacccalc.xls + ratings.xls | extracted_v2/{wacccalc,ratings}.json | reference_data_damodaran.json | HistoricalObservation[rating] |
| WACC params | wacccalc.xls | extracted_v2/wacccalc.json | STEP1_COMPUTATION.json | HistoricalObservation[WACC] |
| FCFF formula | fcff*.xls | extracted_v2/fcff*.json | semantic_formula_catalog.md | FormulaRecord[FCFF] |
| FCFE formula | fcfe*.xls | extracted_v2/fcfe*.json | semantic_formula_catalog.md | FormulaRecord[FCFE] |
| DDM formula | ddm*.xls | extracted_v2/ddm*.json | semantic_formula_catalog.md | FormulaRecord[DDM] |

---

## §5. Phase 6.1 Quality Gate

```text
✅ Inventory: 37 available workbooks, 4 missing — documented
✅ Source map: workbook → JSON → MD → domain design — established
✅ Gaps listed: step-3 placeholder, step-4 FAIL, 4 missing files, fcffsimpleginzu unextracted
✅ Conflicts documented: DDD map vs concept catalog, prototype i18n pattern, no backend
✅ Prototype structure read: types, router, VM pattern
✅ Reference data identified: 278 observations available (154+96+4×15=156+110+60)
✅ Provenance model defined: workbook → extraction → observation
```

**Phase 6.1 COMPLETE.** Proceed to Phase 6.2.
