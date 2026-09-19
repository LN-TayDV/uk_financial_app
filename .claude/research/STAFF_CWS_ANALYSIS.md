# STAFF_CWS — Deep Analysis (research R6)

- **Literal formula cells:** 16,867
- **Distinct formula families (shapes):** 7,823
- **Avg cells/family:** 2.2

## What this sheet is

Company-wide **payroll calculation engine**: roles × departments × months,
driven by hiring plan / salary factors on `STAFFPLAN_CWS` and rates/loads,
rolling into `STAFF_DB` / `STAFF_CHARTDAT` and ultimately P&L expense lines.

## Repetition axes (inferred from structure + prior inventory)

| Axis | Evidence |
|------|----------|
| Role / job row blocks | Large row count (572) with repeated templates |
| Month / year columns | Time drag-fill → high cells/family |
| Department sections | Exec / BizOps / S&M / TechOps in STAFF_DB charts |
| Comp components | Salary, tax, benefit load patterns (prior registry) |

## Top outbound dependencies (STAFF_CWS formulas reference…)

| Sheet | Hits |
|-------|-----:|
| `STAFFPLAN_CWS` | 3,563 |
| `COSM-BONUS_CWS` | 728 |

## Inbound (other sheets reference STAFF_CWS)

| Sheet | Hits |
|-------|-----:|
| `DEV_DB` | 8,793 |
| `COSM-TRIPPLAN_CWS` | 6,300 |
| `COSM_DB` | 2,198 |
| `COSM-BONUS_CWS` | 720 |
| `OPEX _CWS ` | 720 |
| `FIN-P&L_CWS` | 689 |
| `FIN_CHARTDAT` | 420 |
| `STAFF_CHARTDAT` | 420 |
| `STAFFPLAN_CWS` | 372 |
| `STAFF_DB` | 180 |

## Top formula families inside STAFF_CWS

| Cells | Rep cell | Shape (trunc) |
|------:|----------|---------------|
| 2074 | `G169` | `R[-2]C[0]+R[-1]C[0]` |
| 1830 | `G167` | `R[-2]C[0]*R[-1]C[0]` |
| 366 | `G27` | `SUM(R[-2]C[0]:R[-1]C[0])` |
| 295 | `I153` | `R[-8]C[0]-R[-8]C[-1]` |
| 244 | `G216` | `R[-2]C[0]+R[-4]C[0]` |
| 244 | `G226` | `SUM(R[-5]C[0]:R[-1]C[0])` |
| 244 | `G232` | `R[-2]C[0]+R[-3]C[0]` |
| 244 | `G234` | `R[-2]C[0]+R[-8]C[0]+R[-18]C[0]` |
| 244 | `G275` | `R[-7]C[0]+R[-16]C[0]+R[-25]C[0]+R[-34]C[0]` |
| 183 | `G147` | `R[-8]C[0]+R[-67]C[0]+R[-95]C[0]+R[-118]C[0]` |
| 183 | `G210` | `R[-7]C[0]+R[-16]C[0]+R[-34]C[0]+R[-43]C[0]+R[-25]C[0]` |
| 125 | `S213` | `SUM(R[-1]C[-11]:R[-1]C[0])` |
| 122 | `G48` | `R[-3]C[0]+R[-6]C[0]+R[-9]C[0]+R[-12]C[0]` |
| 122 | `G76` | `R[-18]C[0]+R[-15]C[0]+R[-12]C[0]+R[-9]C[0]+R[-6]C[0]+R[-3]C[0]` |
| 122 | `G135` | `R[-48]C[0]+R[-45]C[0]+R[-42]C[0]+R[-39]C[0]+R[-36]C[0]+R[-33]C[0]+R[-3` |
| 122 | `G145` | `R[-10]C[0]+R[-69]C[0]+R[-97]C[0]+R[-120]C[0]` |
| 122 | `G307` | `'COSM-BONUS_CWS'!R[-232]C[-2]` |
| 122 | `G358` | `R[-7]C[0]+R[-16]C[0]+R[-25]C[0]+R[-34]C[0]+R[-43]C[0]+R[-52]C[0]` |
| 122 | `G559` | `R[-414]C[0]` |
| 122 | `G562` | `+R[-352]C[0]+R[-287]C[0]+R[-204]C[0]+R[-31]C[0]` |
| 61 | `G25` | `R[-15]C[0]+R[-12]C[0]+R[-6]C[0]+R[-3]C[0]+R[-9]C[0]` |
| 61 | `G26` | `R[-3]C[0]+R[-6]C[0]+R[-12]C[0]+R[-15]C[0]+R[-9]C[0]` |
| 61 | `G168` | `'COSM-BONUS_CWS'!R[-97]C[-2]` |
| 61 | `G177` | `'COSM-BONUS_CWS'!R[-105]C[-2]` |
| 61 | `G186` | `'COSM-BONUS_CWS'!R[-113]C[-2]` |

## Web representation decision

| Question | Answer |
|----------|--------|
| Port every row to a Web grid? | **No** — AGGREGATED UI |
| Preserve in engine? | **Yes** — outputs feed P&L / charts |
| Current engine | Wave12 Exec FTE DAG partial; other depts **MISSING** (W13+) |
| UI today | `cbm/006` + `cbm/101` staff assumptions — not full STAFF_CWS |

## Status

**PARTIALLY_COVERED → engine material path COVERED for Exec→P&L; UI AGGREGATED (STAFF_CHARTDAT).**

Do not dump 16 867 rows to Web. Charts CH-020/CH-021 implemented.

