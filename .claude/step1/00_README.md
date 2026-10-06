# STEP 1 — MASTER INDEX

> **Tất cả Step 1 artifacts được số hóa 01–42 theo thứ tự ngữ nghĩa.**
> **Cập nhật:** 2026-10-05

## CẤU TRÚC

```
.claude/step1/
├── 00_README.md                         (file này — master index)
├── 01_MATRIX.md                         Ma trận 5×68
├── 02_STEP1_RECOVERY_REPORT.md          Báo cáo recovery Step 1
├── 03_STEP1_GAP_RESEARCH.md             Gap extraction G-01..G-17
├── 04_STEP1_OUTPUT.md                   Báo cáo cuối Step 1 (tóm tắt 30 artifacts)
├── 05_STEP1_SCAN.py                     Python script scan 68 SPECs
├── 06_DAMODARAN_REGISTRY.md             Master registry 41 workbooks
├── 07_SKILL_PIPELINE.md                 Skill pipeline methodology
├── 08_S01_ALL_FORMULAS.md               3,177 formulas (openpyxl) + xlrd values
├── 09_S01_CBM_FORMULAS.md               CBM companion formulas
├── 10_S02_DOMAIN_DISCOVERY.md           25 domains, 29 methods
├── 11_S03_ARCHITECTURAL_GATE.md         Architectural verdict
├── 12_S03_COMPUTATIONAL_MODEL_REGISTRY.md  40 models, 14 operations
└── step1_output/                        30 chi tiết artifacts
    ├── 13_01_SOURCE_INVENTORY.md        41 workbooks table
    ├── 13_02_CONCEPT_CATALOG.md         150+ concepts
    ├── 13_03_INPUT_OUTPUT_MATRIX.md     WACC chain G-01..G-17
    ├── 13_04_CALCULATION_CATALOG.md     25+ formulas Python hints
    ├── 13_05_REFERENCE_DATA_INVENTORY.md  9 reference tables
    ├── 13_06_DOMAIN_IMPACT_ANALYSIS.md  Skill behavior changes
    ├── 13_07_DAMODARAN_EXTRACTION_SUMMARY.md  Extraction summary
    ├── 13_08_SKILL_UPDATE_EVIDENCE.md   Exact line changes
    ├── 13_09_VERIFICATION_PROTOCOLS.md  How to verify each formula
    ├── 13_10_EXCEL_VERIFICATION_AUDIT.md  95+ verified cells
    ├── 13_11_GAP_ANALYSIS.md            M-01..M-03 gap analysis
    ├── 13_12_VALIDATION_REPORT.md       Mandate compliance
    ├── 13_13_PYTHON_IMPLEMENTATION_GUIDE.md  Production code
    ├── 13_14_MACHINE_READABLE_EXTRACTION.json  JSON export
    ├── 13_15_FINANCIAL_METRIC_DEFINITIONS.md  Canonical definitions
    ├── 13_16_REGULATORY_BRIDGES.md      VAS/Thông tư bridges
    ├── 13_17_TEST_VECTORS.md            42 test cases with values
    ├── 13_18_SKILL_IMPACT_EVIDENCE.md   Exact line changes
    ├── 13_19_ARCHITECTURE_BRIDGES.md    Domain mapping
    ├── 13_20_DEPENDENCY_GRAPH.md        Full I→O tree
    ├── 13_21_ERROR_HANDLING_GUIDE.md    Edge cases
    ├── 13_22_DATA_CATALOG.md            Reference data schemas
    ├── 13_23_DAMODARAN_METHODOLOGY_COMPARISON.md  vs CFA/Bloomberg
    ├── 13_24_IMPLEMENTATION_CHECKLIST.md  Step-by-step production
    ├── 13_25_VERIFICATION_STATUS_REPORT.md  Final verification status
    ├── 13_26_XLRD_LIMITS_AND_WORKAROUNDS.md  LibreOffice conversion
    ├── 13_27_MASTER_FORMULA_REGISTRY.md FR-001..FR-051 registry
    ├── 13_28_EXECUTIVE_SUMMARY.md       One-page summary
    ├── 13_29_CODEBASE_INTEGRATION_MAP.md  Damodaran → app mapping
    └── 13_30_VERIFICATION_ENGINE.md     Python test harness (42 tests)
```

## NHÓM CHỨC NĂNG

### Nhóm 1 — TỔNG HỢP (01–07)
- **01_MATRIX.md** — 5 steps × 68 screens
- **02_STEP1_RECOVERY_REPORT.md** — Step 1 honest assessment
- **03_STEP1_GAP_RESEARCH.md** — Blocking gaps cho Step 2
- **04_STEP1_OUTPUT.md** — Tóm tắt final Step 1
- **05_STEP1_SCAN.py** — Scan script
- **06_DAMODARAN_REGISTRY.md** — 41 workbook catalog
- **07_SKILL_PIPELINE.md** — Pipeline methodology

### Nhóm 2 — S01-S03 ARTIFACTS (08–12)
- **08_S01_ALL_FORMULAS.md** — 11,412 formulas
- **09_S01_CBM_FORMULAS.md** — 65,390 CBM formulas
- **10_S02_DOMAIN_DISCOVERY.md** — 25 domains
- **11_S03_ARCHITECTURAL_GATE.md** — Verdict + 5 root causes
- **12_S03_COMPUTATIONAL_MODEL_REGISTRY.md** — 40 models

### Nhóm 3 — STEP1_OUTPUT DETAIL (13_01–13_30)
30 chi tiết artifacts, mỗi file có prefix `13_NN_` cho biết:
- `13` = nhóm step1_output
- `NN` = số thứ tự gốc (01–30)

## KEY FINDINGS

### Finding 1: Three Synthetic Rating Tables
- Large Manufacturing (0.4%–12.0%)
- Smaller/Risky (0.4%–20.0%)
- Infrastructure (0.4%–12.0%)

### Finding 2: Hamada Formula
- β_U = β_U (unlevered beta at 0% D/C) from capstru.xlsx B50)

### Finding 3: CountryERP
- 144 countries + 11 regional = 158 rows

### Finding 4: Formula Coverage (⚠️ CORRECTED 2026-10-06)
- **3,177 formulas** with formula text (openpyxl extraction from 4 .xlsx files)
- 37 .xls files: xlrd extracts cached VALUES, NOT formula text
- xlrd value cells were previously counted as "formulas" → overclaim by 3.6×
- 76,802 grand total (Damodaran + CBM) — needs similar correction

### Finding 5: Architectural Verdict
**FUNDAMENTALLY UNSOUND** — semantic layer destroys information:
- 2,106 UNKNOWN formulas (18.5%) → coerced to SCALAR
- 1,434 UNKNOWN participate in calc chains
- 853 cross-sheet refs undetected
- `SemanticFormula` lacks `dependencies` field
- No numerical engine / golden corpus

## REQUIRED REFACTORS (R1–R6)
1. **R1**: Remove UNKNOWN→SCALAR fallback
2. **R2**: Add `dependencies` field to `SemanticFormula`
3. **R3**: Fix cross-sheet parser for unquoted refs
4. **R4**: Add `formula_status` enum
5. **R5**: Implement numerical golden corpus
6. **R6**: Separate workbook coverage from model coverage

## STEP 1 → STEP 2 HANDOFF

**Status: NOT READY** — Step 1 must complete R1–R5 before Step 2 integration.

Step 2 domain files (.claude/screens/<BC>/domain/design.md) were built from these artifacts.
See `.claude/screens/` for the 58 domain designs derived from Step 1.

## TOOLS
- `05_STEP1_SCAN.py` — Run to scan all 68 SPECs for concepts
- `13_30_VERIFICATION_ENGINE.md` — 42 test cases for numerical validation
- `13_27_MASTER_FORMULA_REGISTRY.md` — FR-001..FR-051 formula IDs

## REFERENCES
- Damodaran: `.claude/archive/docs/excel/damodaran/`
- Converted xlsx: `.claude/archive/docs/excel/damodaran/converted/`
- Extracted JSON: `.claude/archive/docs/excel/extracted/`
