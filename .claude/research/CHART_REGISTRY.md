# CBM Chart Registry (fresh openpyxl + prior wave10)

> Excel SoT immutable. openpyxl undercounts some combo chart series vs raw XML.

## Summary

- Chartsheets in workbook: **21**
  - `FIN_CHART-Cash Curve Monthly`
  - `FIN_CHART-NO-INVEST`
  - `FIN_CHART-YES-INVEST`
  - `REV_CHART-REV-HC`
  - `DEV_CHART-Operating Expense`
  - `DEV_CHART-TECHOPS-COST`
  - `DEV_CHART-HC-DEPTCOST`
  - `COSM_CHART-HC-UNITSSOLD`
  - `COSM_CHART-SAL-WAGES`
  - `COSM_CHART-REVPERHEAD`
  - `COGS_CHART-INVENTORY`
  - `COGS_CHART_MARGIN`
  - `REV_CHART-MONTH-SPREAD`
  - `REV_CHART-SEASONAL`
  - `REV_CHART-REVCHART`
  - `OPEX _CHART`
  - `CAPEX_CHART`
  - `Chapter 9 Chart`
  - `Chart Example Chapter 9`
  - `STAFF CHART_Total FTE & Cost`
  - `STAFF_CHART TOT HC`
- openpyxl chart objects cataloged: **21**
- Prior `charts.wave10.json` chart entries: **11**
- Prior source field: `Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`

## Completeness rule

| Excel chart | Web status | Notes |
|-------------|------------|-------|
| 21 chartsheets (list below) | See `EXCEL_TO_WEB_TRACEABILITY.md` | **Must not silently drop** |
| Prior `charts.wave10.json` | **11** payloads only | Gap ≈ 8+ unique business charts still Pending |
| Course duplicates (`Chapter 9 Chart`, `Chart Example Chapter 9`) | Not Applicable | Same series as CAPEX / STAFF total |

### Chartsheet inventory (fresh scan — 21)

1. `FIN_CHART-Cash Curve Monthly`
2. `FIN_CHART-NO-INVEST`
3. `FIN_CHART-YES-INVEST`
4. `REV_CHART-REV-HC`
5. `DEV_CHART-Operating Expense`
6. `DEV_CHART-TECHOPS-COST`
7. `DEV_CHART-HC-DEPTCOST`
8. `COSM_CHART-HC-UNITSSOLD`
9. `COSM_CHART-SAL-WAGES`
10. `COSM_CHART-REVPERHEAD`
11. `COGS_CHART-INVENTORY`
12. `COGS_CHART_MARGIN`
13. `REV_CHART-MONTH-SPREAD`
14. `REV_CHART-SEASONAL`
15. `REV_CHART-REVCHART`
16. `OPEX _CHART`
17. `CAPEX_CHART`
18. `Chapter 9 Chart` (duplicate CAPEX — N/A)
19. `Chart Example Chapter 9` (duplicate STAFF — N/A)
20. `STAFF CHART_Total FTE & Cost`
21. `STAFF_CHART TOT HC`

Detail / business questions: `.claude/docs/excel-analysis/09-chart-registry.md` (re-verify, do not treat as absolute).

## openpyxl catalog

### CHART-001

- **Sheet:** `FIN_CHART-Cash Curve Monthly`
- **Kind:** `chartsheet`
- **Title:** Monthly Profit and Loss and Cash Flow
- **Type:** `LineChart`
- **Series count (openpyxl):** 2
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-002

- **Sheet:** `FIN_CHART-NO-INVEST`
- **Kind:** `chartsheet`
- **Title:** Cash Curve With No Investment
- **Type:** `LineChart`
- **Series count (openpyxl):** 4
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-003

- **Sheet:** `FIN_CHART-YES-INVEST`
- **Kind:** `chartsheet`
- **Title:** Cash Curve with Investment 
- **Type:** `LineChart`
- **Series count (openpyxl):** 5
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-004

- **Sheet:** `REV_CHART-REV-HC`
- **Kind:** `chartsheet`
- **Title:** (untitled)
- **Type:** `LineChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-005

- **Sheet:** `DEV_CHART-Operating Expense`
- **Kind:** `chartsheet`
- **Title:** DEV_CHART-Operating Expensee
- **Type:** `LineChart`
- **Series count (openpyxl):** 6
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-006

- **Sheet:** `DEV_CHART-TECHOPS-COST`
- **Kind:** `chartsheet`
- **Title:** (untitled)
- **Type:** `LineChart`
- **Series count (openpyxl):** 6
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-007

- **Sheet:** `DEV_CHART-HC-DEPTCOST`
- **Kind:** `chartsheet`
- **Title:** (untitled)
- **Type:** `LineChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-008

- **Sheet:** `COSM_CHART-HC-UNITSSOLD`
- **Kind:** `chartsheet`
- **Title:** SALES &MKT HEADCOUNT AND UNITS SOLD
- **Type:** `LineChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-009

- **Sheet:** `COSM_CHART-SAL-WAGES`
- **Kind:** `chartsheet`
- **Title:** COSM-SALARIES & WAGES
- **Type:** `LineChart`
- **Series count (openpyxl):** 5
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-010

- **Sheet:** `COSM_CHART-REVPERHEAD`
- **Kind:** `chartsheet`
- **Title:** (untitled)
- **Type:** `LineChart`
- **Series count (openpyxl):** 2
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-011

- **Sheet:** `COGS_CHART-INVENTORY`
- **Kind:** `chartsheet`
- **Title:** Yearly Inventory and AP Balance  
- **Type:** `LineChart`
- **Series count (openpyxl):** 5
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-012

- **Sheet:** `COGS_CHART_MARGIN`
- **Kind:** `chartsheet`
- **Title:** Total Contribution to Margin by Sales  Option
- **Type:** `LineChart`
- **Series count (openpyxl):** 3
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-013

- **Sheet:** `REV_CHART-MONTH-SPREAD`
- **Kind:** `chartsheet`
- **Title:** Sales Units Forecast Spread by Month
- **Type:** `LineChart`
- **Series count (openpyxl):** 5
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-014

- **Sheet:** `REV_CHART-SEASONAL`
- **Kind:** `chartsheet`
- **Title:** Monthly Housing Starts (Past 5 Years)
- **Type:** `LineChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-015

- **Sheet:** `REV_CHART-REVCHART`
- **Kind:** `chartsheet`
- **Title:** Company Revenue Summary
- **Type:** `LineChart`
- **Series count (openpyxl):** 4
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-016

- **Sheet:** `OPEX _CHART`
- **Kind:** `chartsheet`
- **Title:** OPERATING EXPENSE SUMMARY
- **Type:** `LineChart`
- **Series count (openpyxl):** 8
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-017

- **Sheet:** `CAPEX_CHART`
- **Kind:** `chartsheet`
- **Title:** Company Capital Expenditures and Depreciation
- **Type:** `BarChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-018

- **Sheet:** `Chapter 9 Chart`
- **Kind:** `chartsheet`
- **Title:** (untitled)
- **Type:** `BarChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-019

- **Sheet:** `Chart Example Chapter 9`
- **Kind:** `chartsheet`
- **Title:** (untitled)
- **Type:** `LineChart`
- **Series count (openpyxl):** 3
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-020

- **Sheet:** `STAFF CHART_Total FTE & Cost`
- **Kind:** `chartsheet`
- **Title:** Company Total Headcount and Cost of Salaries & Wages
- **Type:** `LineChart`
- **Series count (openpyxl):** 1
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

### CHART-021

- **Sheet:** `STAFF_CHART TOT HC`
- **Kind:** `chartsheet`
- **Title:** Company Total Headcount
- **Type:** `LineChart`
- **Series count (openpyxl):** 5
- **Note:** Combo charts may undercount series vs raw XML
- **Web status:** Pending map → `EXCEL_TO_WEB_TRACEABILITY.md`

## Prior wave10 chart keys (reference)

1. `Doanh thu theo dòng (YR1)` — sheet=`REV-COGS_CHARTDAT` type=`None`
2. `P&L tháng — Rev / Expense / NI (YR1)` — sheet=`REV-COGS_CHARTDAT` type=`None`
3. `Tech Ops opex theo nhóm (YR1)` — sheet=`DEV_CHARTDAT` type=`None`
4. `OPEX G&A summary (YR1)` — sheet=`OPEX-CAPEX_CHARTDAT ` type=`None`
5. `Units sold & Sales HC (YR1)` — sheet=`COSM_CHARTDAT` type=`None`
6. `CAPEX vs Depreciation (YR1)` — sheet=`OPEX-CAPEX_CHARTDAT ` type=`None`
7. `Headcount & payroll cost (YR1)` — sheet=`STAFF_CHARTDAT` type=`None`
8. `Headcount theo phòng ban (YR1)` — sheet=`STAFF_CHARTDAT` type=`None`
9. `P&L vs Δ Cash tháng (YR1)` — sheet=`FIN_CHARTDAT` type=`None`
10. `Cash runway + investment (YR1)` — sheet=`FIN_CHARTDAT` type=`None`
11. `Units & Revenue (YR1)` — sheet=`FIN_CHARTDAT` type=`None`


## Matrix closure

See **`CHART_MATRIX.md`** (R7 decisions).
