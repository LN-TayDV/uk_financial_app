# FORMULA_REGISTRY — Formula Families (research R3)

> **75,322 formula cells ≠ unique business formulas.**
> Clustered by relative R[dr]C[dc] shape within each sheet.
> **Unique families (product sheets):** 14,459
> Prior `model.wave1.json` templates: **1069** (FIN 3-stmt + chart feeds scope only).

## Top families by literal cell count

| Family ID | Domain | Sheet | Cells | Rep cell | Pattern (truncated) | Dep sheets | Engine | Status |
|-----------|--------|-------|------:|----------|-------------------|------------|--------|--------|
| FF-0001 | TechOps | `DEV_DB` | 6466 | `C208` | `'STAFF_CWS'!R[179]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0002 | TechOps | `DEV_DB` | 3111 | `C48` | `'DEV_CWS'!R[-42]C[1]` | `DEV_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0003 | SalesMkt/Trip | `COSM-TRIPPLAN_CWS` | 3060 | `E128` | `'STAFF_CWS'!R[-41]C[3]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0004 | TechOps | `DEV_DB` | 2318 | `C149` | `'STAFF_CWS'!R[-62]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0005 | Staff/Payroll | `STAFF_CWS` | 2074 | `G169` | `R[-2]C[0]+R[-1]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0006 | SalesMkt/Trip | `COSM_DB` | 1830 | `C45` | `'COSM_CWS'!R[-39]C[0]` | `COSM_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0007 | Staff/Payroll | `STAFF_CWS` | 1830 | `G167` | `R[-2]C[0]*R[-1]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0008 | P&L | `FIN-P&L_CWS` | 1281 | `D174` | `'OPEX-M_CWS'!R[-165]C[1]` | `OPEX-M_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0009 | SalesMkt/Trip | `COSM-TRIPPLAN_CWS` | 1260 | `E84` | `'STAFF_CWS'!R[-26]C[3]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0010 | SalesMkt/Trip | `COSM-TRIPPLAN_CWS` | 1080 | `E5` | `'STAFF_CWS'!R[5]C[3]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0011 | SalesMkt/Trip | `COSM-TRIPPLAN_CWS` | 900 | `E46` | `'STAFF_CWS'!R[-10]C[3]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0012 | SalesMkt/Trip | `COSM_DB` | 854 | `C92` | `'STAFF_CWS'!R[-34]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0013 | TechOps | `DEV_DB` | 720 | `D122` | `'DEV_CWS'!R[-42]C[0]` | `DEV_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0014 | CAPEX | `CAPEX _CWS ` | 671 | `E19` | `'DEV_CWS'!R[61]C[-1]` | `DEV_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0015 | SalesMkt/Trip | `COSM-TRIPPLAN_CWS` | 484 | `D32` | `SUM(R[-6]C[0]:R[-1]C[0])` | `COSM-TRIPPLAN_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0016 | Other | `FIN-STMT-ANALYSIS_DB` | 384 | `C20` | `'FIN-P&L_CWS'!R[-10]C[1]` | `FIN-P&L_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0017 | SalesMkt/Trip | `COSM_DB` | 377 | `C15` | `SUM(R[-2]C[0]:R[-1]C[0])` | `COSM_DB` | not in wave1 extract | **NOT_PORTED** |
| FF-0018 | Staff/Payroll | `STAFF_CWS` | 366 | `G27` | `SUM(R[-2]C[0]:R[-1]C[0])` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0019 | Staff/Payroll | `STAFF_CWS` | 295 | `I153` | `R[-8]C[0]-R[-8]C[-1]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0020 | Valuation | `FIN-VALUE_CWS` | 244 | `C4` | `'FIN-CASHFLOW_CWS'!R[61]C[0]` | `FIN-CASHFLOW_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0021 | ChartFeed | `FIN_CHARTDAT` | 244 | `C55` | `+R[-13]C[0]` | `FIN_CHARTDAT` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0022 | SalesMkt/Trip | `COSM_DB` | 244 | `C158` | `R[-7]C[0]+R[-14]C[0]+R[-21]C[0]+R[-28]C[0]+R[-35]C[0]+R[-42]C[0]` | `COSM_DB` | not in wave1 extract | **NOT_PORTED** |
| FF-0023 | Staff/Payroll | `STAFF_CWS` | 244 | `G216` | `R[-2]C[0]+R[-4]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0024 | Staff/Payroll | `STAFF_CWS` | 244 | `G226` | `SUM(R[-5]C[0]:R[-1]C[0])` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0025 | Staff/Payroll | `STAFF_CWS` | 244 | `G232` | `R[-2]C[0]+R[-3]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0026 | Staff/Payroll | `STAFF_CWS` | 244 | `G234` | `R[-2]C[0]+R[-8]C[0]+R[-18]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0027 | Staff/Payroll | `STAFF_CWS` | 244 | `G275` | `R[-7]C[0]+R[-16]C[0]+R[-25]C[0]+R[-34]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0028 | COGS/WC | `COGS_DB` | 240 | `E23` | `SUM(R[-2]C[0]:R[-1]C[0])` | `COGS_DB` | not in wave1 extract | **NOT_PORTED** |
| FF-0029 | COGS/WC | `COGS_DB` | 240 | `E35` | `R[-16]C[0]+R[-8]C[0]` | `COGS_DB` | not in wave1 extract | **NOT_PORTED** |
| FF-0030 | SalesMkt/Trip | `COSM_CHARTDAT` | 183 | `C33` | `'COSM_DB'!R[125]C[0]` | `COSM_DB` | not in wave1 extract | **PARTIALLY_PORTED** |
| FF-0031 | SalesMkt/Trip | `COSM_DB` | 183 | `C116` | `'STAFF_CWS'!R[190]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0032 | SalesMkt/Trip | `COSM_DB` | 183 | `C123` | `'STAFF_CWS'!R[192]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0033 | SalesMkt/Trip | `COSM_DB` | 183 | `C130` | `'STAFF_CWS'!R[194]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0034 | SalesMkt/Trip | `COSM_DB` | 183 | `C137` | `'STAFF_CWS'!R[196]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0035 | SalesMkt/Trip | `COSM_DB` | 183 | `C144` | `'STAFF_CWS'!R[198]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0036 | SalesMkt/Trip | `COSM_DB` | 183 | `C151` | `'STAFF_CWS'!R[200]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0037 | Staff/Payroll | `STAFF_CWS` | 183 | `G147` | `R[-8]C[0]+R[-67]C[0]+R[-95]C[0]+R[-118]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0038 | Staff/Payroll | `STAFF_CWS` | 183 | `G210` | `R[-7]C[0]+R[-16]C[0]+R[-34]C[0]+R[-43]C[0]+R[-25]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0039 | OPEX | `OPEX _CWS ` | 180 | `D9` | `SUM(R[-4]C[0]:R[-1]C[0])` | `OPEX _CWS ` | not in wave1 extract | **NOT_PORTED** |
| FF-0040 | OPEX | `OPEX _CWS ` | 180 | `D10` | `R[-1]C[0]-R[-1]C[-1]` | `OPEX _CWS ` | not in wave1 extract | **NOT_PORTED** |
| FF-0041 | Revenue | `REV-COGS_CHARTDAT` | 168 | `C29` | `'COGS_DB'!R[-14]C[2]` | `COGS_DB` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0042 | COGS/WC | `COGS-INVENTORY_CWS` | 128 | `C42` | `R[-8]C[0]-R[-4]C[0]` | `COGS-INVENTORY_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0043 | BalanceSheet | `FIN-BALANCE_CWS` | 127 | `E25` | `SUM(R[-2]C[0]:R[-1]C[0])` | `FIN-BALANCE_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0044 | COGS/WC | `COGS-INVENTORY_CWS` | 126 | `D30` | `R[17]C[-1]` | `COGS-INVENTORY_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0045 | BalanceSheet | `FIN-BALANCE_CWS` | 125 | `G10` | `SUM(R[-3]C[0]:R[-1]C[0])` | `FIN-BALANCE_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0046 | Staff/Payroll | `STAFF_CWS` | 125 | `S213` | `SUM(R[-1]C[-11]:R[-1]C[0])` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0047 | P&L | `FIN-P&L_CWS` | 122 | `D120` | `'REV-REVCALC_CWS'!R[-86]C[0]` | `REV-REVCALC_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0048 | P&L | `FIN-P&L_CWS` | 122 | `D122` | `SUM(R[-2]C[0]:R[-1]C[0])` | `FIN-P&L_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0049 | P&L | `FIN-P&L_CWS` | 122 | `D125` | `'REV-REVCALC_CWS'!R[-87]C[0]` | `REV-REVCALC_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0050 | P&L | `FIN-P&L_CWS` | 122 | `D154` | `SUM(R[-4]C[0]:R[-1]C[0])` | `FIN-P&L_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0051 | P&L | `FIN-P&L_CWS` | 122 | `D165` | `'STAFF_CWS'!R[64]C[3]+'STAFF_CWS'!R[129]C[3]+'STAFF_CWS'!R[212]C[3]+'STAFF_CWS'!` | `STAFF_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0052 | ChartFeed | `FIN_CHARTDAT` | 122 | `C42` | `+'FIN-P&L_CWS'!R[165]C[1]` | `FIN-P&L_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0053 | TechOps | `DEV_CWS` | 122 | `D15` | `SUM(R[-9]C[0]:R[-1]C[0])` | `DEV_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0054 | TechOps | `DEV_CWS` | 122 | `D57` | `SUM(R[-10]C[0]:R[-1]C[0])` | `DEV_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0055 | SalesMkt/Trip | `COSM_CHARTDAT` | 122 | `C16` | `'COSM_DB'!R[94]C[0]` | `COSM_DB` | not in wave1 extract | **PARTIALLY_PORTED** |
| FF-0056 | SalesMkt/Trip | `COSM_DB` | 122 | `C165` | `'STAFF_CWS'!R[212]C[4]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0057 | CAPEX | `CAPEX _CWS ` | 122 | `E9` | `SUM(R[-2]C[0]:R[-1]C[0])` | `CAPEX _CWS ` | not in wave1 extract | **NOT_PORTED** |
| FF-0058 | CAPEX | `CAPEX _CWS ` | 122 | `E12` | `'COSM_CWS'!R[34]C[-2]` | `COSM_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0059 | OPEX | `OPEX-M_CWS` | 122 | `E13` | `SUM(R[-4]C[0]:R[-1]C[0])` | `OPEX-M_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0060 | OPEX | `OPEX-M_CWS` | 122 | `E26` | `SUM(R[-3]C[0]:R[-1]C[0])` | `OPEX-M_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0061 | OPEX | `OPEX _CWS ` | 122 | `C38` | `SUM(R[-1]C[0])` | `OPEX _CWS ` | not in wave1 extract | **NOT_PORTED** |
| FF-0062 | Staff/Payroll | `STAFF_CWS` | 122 | `G48` | `R[-3]C[0]+R[-6]C[0]+R[-9]C[0]+R[-12]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0063 | Staff/Payroll | `STAFF_CWS` | 122 | `G76` | `R[-18]C[0]+R[-15]C[0]+R[-12]C[0]+R[-9]C[0]+R[-6]C[0]+R[-3]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0064 | Staff/Payroll | `STAFF_CWS` | 122 | `G135` | `R[-48]C[0]+R[-45]C[0]+R[-42]C[0]+R[-39]C[0]+R[-36]C[0]+R[-33]C[0]+R[-30]C[0]+R[-` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0065 | Staff/Payroll | `STAFF_CWS` | 122 | `G145` | `R[-10]C[0]+R[-69]C[0]+R[-97]C[0]+R[-120]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0066 | Staff/Payroll | `STAFF_CWS` | 122 | `G307` | `'COSM-BONUS_CWS'!R[-232]C[-2]` | `COSM-BONUS_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0067 | Staff/Payroll | `STAFF_CWS` | 122 | `G358` | `R[-7]C[0]+R[-16]C[0]+R[-25]C[0]+R[-34]C[0]+R[-43]C[0]+R[-52]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0068 | Staff/Payroll | `STAFF_CWS` | 122 | `G559` | `R[-414]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0069 | Staff/Payroll | `STAFF_CWS` | 122 | `G562` | `+R[-352]C[0]+R[-287]C[0]+R[-204]C[0]+R[-31]C[0]` | `STAFF_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0070 | SalesMkt/Trip | `COSM-BONUS_CWS` | 121 | `E41` | `SUM(R[-3]C[0]:R[-1]C[0])` | `COSM-BONUS_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0071 | CashFlow | `FIN-CASHFLOW_CWS` | 120 | `D57` | `R[1]C[-1]` | `FIN-CASHFLOW_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0072 | CashFlow | `FIN-CASHFLOW_CWS` | 120 | `D58` | `R[-1]C[0]+R[-3]C[0]` | `FIN-CASHFLOW_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0073 | SalesMkt/Trip | `COSM_CHARTDAT` | 120 | `D9` | `'FIN-P&L_CWS'!R[198]C[1]` | `FIN-P&L_CWS` | not in wave1 extract | **PARTIALLY_PORTED** |
| FF-0074 | SalesMkt/Trip | `COSM_CHARTDAT` | 120 | `D19` | `'REV-REVCALC_CWS'!R[22]C[1]` | `REV-REVCALC_CWS` | not in wave1 extract | **PARTIALLY_PORTED** |
| FF-0075 | SalesMkt/Trip | `COSM-BONUS_CWS` | 120 | `F67` | `SUM(R[-11]C[0]:R[-1]C[0])` | `COSM-BONUS_CWS` | not in wave1 extract | **NOT_PORTED** |
| FF-0076 | COGS/WC | `COGS_DB` | 120 | `E12` | `R[70]C[0]` | `COGS_DB` | not in wave1 extract | **NOT_PORTED** |
| FF-0077 | COGS/WC | `COGS_DB` | 120 | `E24` | `IF(R[-2]C[0]+R[-4]C[0]>0,(+R[-1]C[0]/(R[-2]C[0]+R[-4]C[0])),0)` | `COGS_DB` | not in wave1 extract | **NOT_PORTED** |
| FF-0078 | Revenue | `REV-COGS_CHARTDAT` | 120 | `C8` | `'REV-REVCALC_CWS'!R[26]C[2]` | `REV-REVCALC_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0079 | Revenue | `REV-COGS_CHARTDAT` | 120 | `C10` | `'REV-REVCALC_CWS'!R[28]C[2]` | `REV-REVCALC_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |
| FF-0080 | Revenue | `REV-COGS_CHARTDAT` | 120 | `C22` | `'FIN-P&L_CWS'!R[185]C[2]` | `FIN-P&L_CWS` | wave1 sheet in model | **PARTIALLY_PORTED** |

## Domain rollup

| Domain | Families | Literal formula cells |
|--------|---------:|----------------------:|
| Staff/Payroll | 8078 | 18,226 |
| CAPEX | 2023 | 4,638 |
| SalesMkt/Trip | 1548 | 16,740 |
| Revenue | 1134 | 4,724 |
| COGS/WC | 773 | 4,372 |
| OPEX | 343 | 3,047 |
| TechOps | 217 | 13,876 |
| BalanceSheet | 141 | 1,100 |
| Valuation | 71 | 523 |
| P&L | 56 | 4,494 |
| CashFlow | 33 | 1,116 |
| ChartFeed | 29 | 1,696 |
| Other | 13 | 599 |

## Notes

- Full family dump: `formula_families.json` (machine).
- Semantic naming (Revenue[t]=…) requires section-label pass — pending enrichment.
- STAFF_CWS alone dominates family count — see `STAFF_CWS_ANALYSIS.md`.
- **Inflation warning:** cross-sheet absolute pulls (`'STAFF_CWS'!R[k]C[j]` with different k) create many shape keys. Business families are fewer than **14,459**; top patterns (sum/product/link) are the portable units.
