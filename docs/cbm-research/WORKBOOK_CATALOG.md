# CBM Workbook Catalog

> Fresh forensic pass — Excel SoT is **immutable**. This file is a derived artifact.

## Workbook Overview

- **Source file:** `.cursor/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`
- **Scanned at (UTC):** 2026-08-28T23:26:15.989065+00:00
- **Worksheets (grid):** 42
- **Chartsheets:** 21
- **Formula cells (literal):** 75,322
- **Numeric constant cells:** 7,696
- **Other nonempty cells:** 7,545
- **Named ranges:** 0
- **Charts seen by openpyxl (embed+chartsheet):** 21

### Role histogram

| Role | Count |
|------|------:|
| `CALC_WORKSHEET` | 22 |
| `SUMMARY_DB` | 10 |
| `CHART_FEED` | 6 |
| `META` | 2 |
| `TEACHING_APPENDIX` | 2 |

### Product scope note

This is a **CFI-style training workbook** (fictional Green Devil ECS hardware/software/services).
Teaching appendices (`Chapter *`) are **OUT_OF_PRODUCT_SCOPE** for the FN CBM web fleet.
VN legal formulas live in the app formula catalog — not duplicated from this US-GAAP training model.

### Prior artifact (do not treat as absolute truth)

- Narrative SoT (prior): `.cursor/docs/excel-analysis/01`…`23`
- Runtime extract: `.cursor/docs/excel-analysis/runtime/`
- Engine package: `packages/cbm-model/`
- UI fleet: `uk.fn/.../view/cbm/` (MAIN-CBM-00…06, SET-CBM-01)

---

## Sheet: `Table of Contents`

### Purpose

Navigation index — no business calc

- **Role:** `META`
- **In product scope:** False
- **Visibility:** `visible`
- **Used range (approx):** `A1:C65` (max r65 c3)
- **Formula cells:** 0
- **Numeric constants:** 0
- **Other nonempty:** 127

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Hub / docs only (`cbm/000` TOC analog)

---

## Sheet: `Chapter 11 Example`

### Purpose

Teaching NPV toy — OUT OF PRODUCT SCOPE

- **Role:** `TEACHING_APPENDIX`
- **In product scope:** False
- **Visibility:** `visible`
- **Used range (approx):** `A1:G42` (max r42 c7)
- **Formula cells:** 33
- **Numeric constants:** 26
- **Other nonempty:** 42

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `F5`: `=+D4/E5`
- `F6`: `=+D4/E6`
- `F7`: `=+D4/E7`
- `D11`: `=+C20`
- `F11`: `=+D11/E11`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

**Not Applicable** — out of product scope

---

## Sheet: `NAMING`

### Purpose

Internal rename changelog — meta

- **Role:** `META`
- **In product scope:** False
- **Visibility:** `visible`
- **Used range (approx):** `A1:K97` (max r97 c11)
- **Formula cells:** 0
- **Numeric constants:** 124
- **Other nonempty:** 368

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Hub / docs only (`cbm/000` TOC analog)

---

## Sheet: `Chapter 10-12 Top Model`

### Purpose

Teaching monthly 3-statement mini — OUT OF PRODUCT SCOPE

- **Role:** `TEACHING_APPENDIX`
- **In product scope:** False
- **Visibility:** `visible`
- **Used range (approx):** `A1:O63` (max r63 c15)
- **Formula cells:** 138
- **Numeric constants:** 37
- **Other nonempty:** 170

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `H5`: `=+G8`
- `C6`: `=+C4-C5`
- `D6`: `=+D4-D5`
- `G6`: `=+C4`
- `H6`: `=+D4`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

**Not Applicable** — out of product scope

---

## Sheet: `FIN-STMT-ANALYSIS_DB`

### Purpose

Ratio / statement analysis presentation

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:J182` (max r182 c10)
- **Formula cells:** 599
- **Numeric constants:** 0
- **Other nonempty:** 164

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D5`: `=D153/D168`
- `E5`: `=E153/E168`
- `F5`: `=F153/F168`
- `G5`: `=G153/G168`
- `H5`: `=H153/H168`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/005` ratios

---

## Sheet: `FIN-M-SCHEDULE_DB`

### Purpose

Financing schedule scaffold (often empty of business content)

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:AA153` (max r153 c27)
- **Formula cells:** 0
- **Numeric constants:** 0
- **Other nonempty:** 150

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `FIN-P&L_CWS`

### Purpose

Income Statement calculation — core 3-statement

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BM208` (max r208 c65)
- **Formula cells:** 4,494
- **Numeric constants:** 0
- **Other nonempty:** 236

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D3`: `=STAFF_CWS!G559`
- `E3`: `=STAFF_CWS!S559`
- `F3`: `=STAFF_CWS!AE559`
- `G3`: `=STAFF_CWS!AQ559`
- `H3`: `=STAFF_CWS!BC559`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/001` statements live + pilot.bundle P&L

---

## Sheet: `FIN-CASHFLOW_CWS`

### Purpose

Cash Flow Statement calculation — core 3-statement

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL70` (max r70 c64)
- **Formula cells:** 1,116
- **Numeric constants:** 63
- **Other nonempty:** 127

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C5`: `=C35`
- `D5`: `=SUM(D35:O35)`
- `E5`: `=SUM(P35:AA35)`
- `F5`: `=SUM(AB35:AM35)`
- `G5`: `=SUM(AN35:AY35)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/001` CF live

---

## Sheet: `FIN-BALANCE_CWS`

### Purpose

Balance Sheet calculation — core 3-statement

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL82` (max r82 c64)
- **Formula cells:** 1,100
- **Numeric constants:** 63
- **Other nonempty:** 108

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `B4`: `=+B47`
- `B6`: `=+B49`
- `B7`: `=+B50`
- `D7`: `=D50`
- `E7`: `=P50`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/001` BS live

---

## Sheet: `FIN-VALUE_DB`

### Purpose

Discount-rate build-up (CAP RATE)

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:G41` (max r41 c7)
- **Formula cells:** 18
- **Numeric constants:** 69
- **Other nonempty:** 61

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `B4`: `='FIN-VALUE_CWS'!B34`
- `C4`: `='FIN-VALUE_CWS'!C34`
- `D4`: `='FIN-VALUE_CWS'!D34`
- `E4`: `='FIN-VALUE_CWS'!E34`
- `G4`: `='FIN-VALUE_CWS'!F34`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

CAP RATE build-up → valuation

---

## Sheet: `FIN-VALUE_CWS`

### Purpose

Valuation NPV + cap table dilution

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL75` (max r75 c64)
- **Formula cells:** 505
- **Numeric constants:** 60
- **Other nonempty:** 157

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C4`: `='FIN-CASHFLOW_CWS'!C65`
- `D4`: `='FIN-CASHFLOW_CWS'!D65`
- `E4`: `='FIN-CASHFLOW_CWS'!E65`
- `F4`: `='FIN-CASHFLOW_CWS'!F65`
- `G4`: `='FIN-CASHFLOW_CWS'!G65`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/001` / `cbm/005` valuation

---

## Sheet: `FIN_CHARTDAT`

### Purpose

Presentation layer — chart series feed (decoupled from _CWS/_DB)

- **Role:** `CHART_FEED`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BK59` (max r59 c63)
- **Formula cells:** 1,696
- **Numeric constants:** 0
- **Other nonempty:** 554

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C6`: `=STAFF_CWS!H561`
- `D6`: `=STAFF_CWS!I561`
- `E6`: `=STAFF_CWS!J561`
- `F6`: `=STAFF_CWS!K561`
- `G6`: `=STAFF_CWS!L561`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

charts on `cbm/001`

---

## Sheet: `DEV_CHARTDAT`

### Purpose

Presentation layer — chart series feed (decoupled from _CWS/_DB)

- **Role:** `CHART_FEED`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BJ13` (max r13 c62)
- **Formula cells:** 420
- **Numeric constants:** 0
- **Other nonempty:** 74

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C7`: `=DEV_DB!D57`
- `D7`: `=DEV_DB!E57`
- `E7`: `=DEV_DB!F57`
- `F7`: `=DEV_DB!G57`
- `G7`: `=DEV_DB!H57`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Feed for `nts-chart` via `charts.wave10` / desk charts

---

## Sheet: `DEV_DB`

### Purpose

Technical Ops department budget

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BM395` (max r395 c65)
- **Formula cells:** 12,966
- **Numeric constants:** 0
- **Other nonempty:** 443

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D3`: `=REV_DB!E20`
- `E3`: `=REV_DB!F20`
- `F3`: `=REV_DB!G20`
- `G3`: `=REV_DB!H20`
- `H3`: `=REV_DB!I20`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `DEV_CWS`

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL99` (max r99 c64)
- **Formula cells:** 490
- **Numeric constants:** 926
- **Other nonempty:** 140

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D15`: `=SUM(D6:D14)`
- `E15`: `=SUM(E6:E14)`
- `F15`: `=SUM(F6:F14)`
- `G15`: `=SUM(G6:G14)`
- `H15`: `=SUM(H6:H14)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `COSM_CHARTDAT`

### Purpose

Presentation layer — chart series feed (decoupled from _CWS/_DB)

- **Role:** `CHART_FEED`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BK53` (max r53 c63)
- **Formula cells:** 1,515
- **Numeric constants:** 0
- **Other nonempty:** 363

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D7`: `='FIN-P&L_CWS'!E129`
- `E7`: `='FIN-P&L_CWS'!F129`
- `F7`: `='FIN-P&L_CWS'!G129`
- `G7`: `='FIN-P&L_CWS'!H129`
- `H7`: `='FIN-P&L_CWS'!I129`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Feed for `nts-chart` via `charts.wave10` / desk charts

---

## Sheet: `COSM-BONUS_CWS`

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BO96` (max r96 c67)
- **Formula cells:** 2,042
- **Numeric constants:** 2
- **Other nonempty:** 142

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E5`: `=SUM(E49)`
- `F5`: `=SUM(F49:Q49)`
- `G5`: `=SUM(R49:AC49)`
- `H5`: `=SUM(AD49:AO49)`
- `I5`: `=SUM(AP49:BA49)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `COSM_DB`

### Purpose

Sales & Marketing department budget

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BM168` (max r168 c65)
- **Formula cells:** 4,813
- **Numeric constants:** 0
- **Other nonempty:** 198

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D3`: `=REV_DB!E20`
- `E3`: `=REV_DB!F20`
- `F3`: `=REV_DB!G20`
- `G3`: `=REV_DB!H20`
- `H3`: `=REV_DB!I20`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `COSM_CWS`

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BK49` (max r49 c63)
- **Formula cells:** 366
- **Numeric constants:** 669
- **Other nonempty:** 100

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C19`: `=SUM(C6:C17)`
- `D19`: `=SUM(D6:D17)`
- `E19`: `=SUM(E6:E17)`
- `F19`: `=SUM(F6:F17)`
- `G19`: `=SUM(G6:G17)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `REV-SALES-FCAST_CWS`

### Purpose

Unit sales forecast / seasonality

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:O52` (max r52 c15)
- **Formula cells:** 110
- **Numeric constants:** 79
- **Other nonempty:** 120

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `G6`: `=SUM(B6:F6)`
- `C8`: `=C6*C7`
- `D8`: `=D6*D7`
- `E8`: `=E6*E7`
- `F8`: `=F6*F7`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/002`

---

## Sheet: `REV_DB`

### Purpose

Revenue / margin summary

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:K48` (max r48 c11)
- **Formula cells:** 199
- **Numeric constants:** 0
- **Other nonempty:** 43

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E3`: `=E24`
- `F3`: `=F24`
- `G3`: `=G24`
- `H3`: `=H24`
- `I3`: `=I24`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `COSM-TRIPCALC_CWS`

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:D37` (max r37 c4)
- **Formula cells:** 20
- **Numeric constants:** 30
- **Other nonempty:** 33

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D6`: `=C6*$D$4`
- `D7`: `=C7*$C$4`
- `D8`: `=C8*$C$4`
- `D9`: `=SUM(D5:D8)`
- `D13`: `=C13*$D$11`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `COSM-TRIPPLAN_CWS`

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BM199` (max r199 c65)
- **Formula cells:** 7,984
- **Numeric constants:** 213
- **Other nonempty:** 202

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E5`: `=STAFF_CWS!H10`
- `F5`: `=STAFF_CWS!I10`
- `G5`: `=STAFF_CWS!J10`
- `H5`: `=STAFF_CWS!K10`
- `I5`: `=STAFF_CWS!L10`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `COGS-INVENTORY_CWS`

### Purpose

Inventory + AP roll-forward

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BQ70` (max r70 c69)
- **Formula cells:** 1,242
- **Numeric constants:** 16
- **Other nonempty:** 205

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C3`: `=C25`
- `D3`: `=SUM(D25:O25)`
- `E3`: `=SUM(P25:AA25)`
- `F3`: `=SUM(AB25:AM25)`
- `G3`: `=SUM(AN25:AY25)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/004` Capital & WC

---

## Sheet: `COGS-PRICE-MARGIN_CWS`

### Purpose

Price / discount / margin by bundle

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:H106` (max r106 c8)
- **Formula cells:** 187
- **Numeric constants:** 44
- **Other nonempty:** 107

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E5`: `=C5*(1-D5)`
- `G5`: `=E5-F5`
- `H5`: `=G5/E5`
- `G6`: `=E6-F6`
- `G7`: `=E7-F7`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `COGS_DB`

### Purpose

COGS / gross margin summary

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BN83` (max r83 c66)
- **Formula cells:** 2,943
- **Numeric constants:** 0
- **Other nonempty:** 134

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E3`: `=SUM(E12:P12)`
- `G3`: `=SUM(Q12:AB12)`
- `I3`: `=SUM(AC12:AN12)`
- `K3`: `=SUM(AO12:AZ12)`
- `M3`: `=SUM(BA12:BL12)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/003` Cost

---

## Sheet: `REV-COGS_CHARTDAT`

### Purpose

Presentation layer — chart series feed (decoupled from _CWS/_DB)

- **Role:** `CHART_FEED`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BN76` (max r76 c66)
- **Formula cells:** 1,682
- **Numeric constants:** 12
- **Other nonempty:** 462

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C7`: `='REV-REVCALC_CWS'!E10`
- `D7`: `='REV-REVCALC_CWS'!F10`
- `E7`: `='REV-REVCALC_CWS'!G10`
- `F7`: `='REV-REVCALC_CWS'!H10`
- `G7`: `='REV-REVCALC_CWS'!I10`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Feed for `nts-chart` via `charts.wave10` / desk charts

---

## Sheet: `REV-REVCALC_CWS`

### Purpose

Revenue units × price − discount

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BN42` (max r42 c66)
- **Formula cells:** 1,340
- **Numeric constants:** 0
- **Other nonempty:** 93

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E6`: `='REV-SALES-FCAST_CWS'!C36`
- `F6`: `='REV-SALES-FCAST_CWS'!D36`
- `G6`: `='REV-SALES-FCAST_CWS'!E36`
- `H6`: `='REV-SALES-FCAST_CWS'!F36`
- `I6`: `='REV-SALES-FCAST_CWS'!G36`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/002` Demand & Revenue

---

## Sheet: `REV-REC-MAINT_CWS`

### Purpose

Maintenance revenue recognition waterfall

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BN144` (max r144 c66)
- **Formula cells:** 990
- **Numeric constants:** 120
- **Other nonempty:** 398

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D6`: `='REV-REVCALC_CWS'!$E$27`
- `F6`: `=$D6`
- `R6`: `=$D6`
- `AD6`: `=$D6`
- `AP6`: `=$D6`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `REV-AR_CWS`

### Purpose

AR roll-forward

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL20` (max r20 c64)
- **Formula cells:** 403
- **Numeric constants:** 2
- **Other nonempty:** 85

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C4`: `=SUM(C14)`
- `D4`: `=SUM(D14:O14)`
- `E4`: `=SUM(P14:AA14)`
- `F4`: `=SUM(AB14:AM14)`
- `G4`: `=SUM(AN14:AY14)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `CAPEX _CWS `

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BO41` (max r41 c67)
- **Formula cells:** 1,174
- **Numeric constants:** 2
- **Other nonempty:** 102

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E7`: `='OPEX _CWS '!C47`
- `F7`: `='OPEX _CWS '!D47`
- `G7`: `='OPEX _CWS '!E47`
- `H7`: `='OPEX _CWS '!F47`
- `I7`: `='OPEX _CWS '!G47`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `CAPEX-FA_CWS `

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL24` (max r24 c64)
- **Formula cells:** 476
- **Numeric constants:** 1
- **Other nonempty:** 84

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `B5`: `=+B17`
- `C5`: `=C17`
- `D5`: `=D17`
- `E5`: `=P17`
- `F5`: `=E7`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `CAPEX-FA_DB `

### Purpose

Summary / database-style rollup sheet

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:I50` (max r50 c9)
- **Formula cells:** 170
- **Numeric constants:** 0
- **Other nonempty:** 41

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C5`: `='CAPEX _CWS '!E7`
- `D5`: `=SUM('CAPEX _CWS '!F7:Q7)`
- `E5`: `=SUM('CAPEX _CWS '!R7:AC7)`
- `F5`: `=SUM('CAPEX _CWS '!AD7:AO7)`
- `G5`: `=SUM('CAPEX _CWS '!AP7:BA7)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `CAPEX-DEP_CWS `

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BN70` (max r70 c66)
- **Formula cells:** 2,023
- **Numeric constants:** 62
- **Other nonempty:** 198

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `N2`: `=M2*12`
- `D7`: `='CAPEX _CWS '!$E$40`
- `E7`: `=$D7/$N$2`
- `F7`: `=IF(SUM(E7)<$D7,$D7/$N$2,0)`
- `G7`: `=IF(SUM($E7:F7)<$D7,$D7/$N$2,0)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `OPEX-Y_DB `

### Purpose

Summary / database-style rollup sheet

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:I39` (max r39 c9)
- **Formula cells:** 139
- **Numeric constants:** 0
- **Other nonempty:** 34

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C5`: `='OPEX-M_CWS'!E6`
- `D5`: `=SUM('OPEX-M_CWS'!F6:Q6)`
- `E5`: `=SUM('OPEX-M_CWS'!R6:AC6)`
- `F5`: `=SUM('OPEX-M_CWS'!AD6:AO6)`
- `G5`: `=SUM('OPEX-M_CWS'!AP6:BA6)`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `OPEX-CAPEX_CHARTDAT `

### Purpose

Presentation layer — chart series feed (decoupled from _CWS/_DB)

- **Role:** `CHART_FEED`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BK27` (max r27 c63)
- **Formula cells:** 795
- **Numeric constants:** 0
- **Other nonempty:** 138

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `B8`: `='OPEX-M_CWS'!A6`
- `C8`: `='OPEX-M_CWS'!F6`
- `D8`: `='OPEX-M_CWS'!G6`
- `E8`: `='OPEX-M_CWS'!H6`
- `F8`: `='OPEX-M_CWS'!I6`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Feed for `nts-chart` via `charts.wave10` / desk charts

---

## Sheet: `OPEX-M_CWS`

### Purpose

G&A opex monthly

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BN40` (max r40 c66)
- **Formula cells:** 1,272
- **Numeric constants:** 49
- **Other nonempty:** 123

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `E6`: `='OPEX _CWS '!C43`
- `F6`: `='OPEX _CWS '!D43`
- `G6`: `='OPEX _CWS '!E43`
- `H6`: `='OPEX _CWS '!F43`
- `I6`: `='OPEX _CWS '!G43`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/001` / opex leaves

---

## Sheet: `OPEX _CWS `

### Purpose

Calculation worksheet — formulas / drivers

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BL47` (max r47 c64)
- **Formula cells:** 1,636
- **Numeric constants:** 6
- **Other nonempty:** 103

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `D5`: `=STAFF_CWS!H29`
- `E5`: `=STAFF_CWS!I29`
- `F5`: `=STAFF_CWS!J29`
- `G5`: `=STAFF_CWS!K29`
- `H5`: `=STAFF_CWS!L29`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

TBD — assign in `EXCEL_TO_WEB_TRACEABILITY.md`

---

## Sheet: `STAFF_CWS`

### Purpose

Company-wide payroll calc — largest formula mass

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BQ572` (max r572 c69)
- **Formula cells:** 16,867
- **Numeric constants:** 4,851
- **Other nonempty:** 704

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C10`: `=TESTOFRANGE/12`
- `BP10`: `=COLUMNS(H10:BO10)`
- `C11`: `=B11*160`
- `C13`: `=B13/12`
- `C14`: `=B14*160`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/006` Staff & Trip

---

## Sheet: `STAFFPLAN_CWS`

### Purpose

Hiring plan (role start dates)

- **Role:** `CALC_WORKSHEET`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:G183` (max r183 c7)
- **Formula cells:** 538
- **Numeric constants:** 170
- **Other nonempty:** 140

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `B6`: `=B48`
- `C6`: `=C48`
- `D6`: `=D48`
- `E6`: `=E48`
- `F6`: `=F48`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

`cbm/101` SET assumptions + staff DAG

---

## Sheet: `STAFF_DB`

### Purpose

Staffing summary by department

- **Role:** `SUMMARY_DB`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:H70` (max r70 c8)
- **Formula cells:** 277
- **Numeric constants:** 0
- **Other nonempty:** 65

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `B4`: `=B18+B32+B46+B60`
- `C4`: `=C18+C32+C46+C60`
- `D4`: `=D18+D32+D46+D60`
- `E4`: `=E18+E32+E46+E60`
- `F4`: `=F18+F32+F46+F60`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

Map to catalog desks `cbm/002–005` or SET `cbm/101`

---

## Sheet: `STAFF_CHARTDAT`

### Purpose

Presentation layer — chart series feed (decoupled from _CWS/_DB)

- **Role:** `CHART_FEED`
- **In product scope:** True
- **Visibility:** `visible`
- **Used range (approx):** `A1:BK20` (max r20 c63)
- **Formula cells:** 544
- **Numeric constants:** 0
- **Other nonempty:** 207

### Sections

_Pending section hierarchy pass (row labels / freeze panes) — see follow-up `SHEET_ANALYSIS.md`._

### Inputs / Calculations / Outputs

| Class | Status |
|-------|--------|
| USER_INPUT / DEFAULT_ASSUMPTION | Pending cell-class pass (`INPUT_REGISTRY.md`) |
| CALCULATED / INTERMEDIATE | Formula mass above — template collapse in prior `03-formula-registry` |
| KPI_OUTPUT / CHART_SOURCE | See `CHART_REGISTRY.md` + FIN_* / *_CHARTDAT |

### Sample formulas (first cells found)

- `C8`: `=STAFF_CWS!H561`
- `D8`: `=STAFF_CWS!I561`
- `E8`: `=STAFF_CWS!J561`
- `F8`: `=STAFF_CWS!K561`
- `G8`: `=STAFF_CWS!L561`

### Dependencies

_Pending cross-sheet edge extract — see `DEPENDENCY_MAP.md`._

### Web representation

charts on `cbm/006`

---
