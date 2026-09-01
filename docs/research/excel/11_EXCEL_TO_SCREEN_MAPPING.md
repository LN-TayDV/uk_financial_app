# 11 — Excel → 72-Screen Mapping

Screen inventory and capability facts below are taken directly from
`docs/research/SYSTEM_SCREEN_AUDIT.md` (72-screen audit, read from each screen's `index.vue` +
`*.vm.ts`) — screen names/routes are not invented. Formula-Registry facts are taken directly from
`uk.fn/fn.ctx/func/dom/formula/inventory.md` and `formula_catalog.py`.

## Headline finding — the app already has a sister build of this exact workbook

Before mapping capability-by-capability: **the CBM module (`cbm/000/a`–`cbm/101/a`, 8 screens) is
already a working extraction of this exact Excel file.** Confirmed, not inferred:

- `uk.fn/fn.web/.../view/cbm/cbm-catalog.ts` header comment: *"CBM Wave 3 — catalog helpers (Excel
  cache → fleet desks)"*.
- `uk.fn/fn.web/.../view/cbm/101/a/assumptions.bundle.json`'s `source` field is literally
  `"Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx"`.
- `catalog.wave3.json` (`schemaVersion: cbm-catalog-wave8`, `sheetCount: 38`) maps every one of the
  38 non-meta worksheets (42 worksheets − 4 teaching/meta sheets = 38 — exact match) into one of 6
  desk screens:

| CBM screen | Excel sheets it already extracts |
|---|---|
| `cbm/002/a` (Demand & Revenue) | COGS-PRICE-MARGIN_CWS, COGS_DB, REV-COGS_CHARTDAT, REV-REC-MAINT_CWS, REV-REVCALC_CWS, REV-SALES-FCAST_CWS, REV_DB |
| `cbm/003/a` (Cost structure) | COSM-BONUS_CWS, COSM_CHARTDAT, COSM_CWS, COSM_DB, DEV_CHARTDAT, DEV_CWS, DEV_DB, OPEX _CWS, OPEX-CAPEX_CHARTDAT, OPEX-M_CWS, OPEX-Y_DB, STAFFPLAN_CWS, STAFF_CHARTDAT, STAFF_DB |
| `cbm/006/a` (Staff & Trip) | COSM-TRIPCALC_CWS, COSM-TRIPPLAN_CWS, STAFF_CWS |
| `cbm/004/a` (Capital & WC) | CAPEX _CWS, CAPEX-DEP_CWS, CAPEX-FA_CWS, CAPEX-FA_DB, COGS-INVENTORY_CWS, REV-AR_CWS |
| `cbm/005/a` (Valuation & Ratios) | FIN-M-SCHEDULE_DB, FIN-STMT-ANALYSIS_DB, FIN-VALUE_CWS, FIN-VALUE_DB |
| `cbm/001/a` (Financial statements, live) | FIN-BALANCE_CWS, FIN-CASHFLOW_CWS, FIN-P&L_CWS, FIN_CHARTDAT |

- `cbm/001/a` additionally has a **live recompute DAG engine** (`cbm-pilot-engine.ts`, "18 true live
  SET drivers," a `parityReport()` self-check against the Excel cached values) covering P&L→CF→BS→
  valuation for a subset of drivers — confirmed by reading `cbm001.a.vm.ts` directly (not the audit
  doc). Build history in `catalog.wave3.json.wavePlan`: W9 assumptions registry, W10 charts, W11
  "COSM/DEV/OPEX → P&L live," W12 "STAFF Exec FTE DAG," **W13 "other STAFF depts FTE + COSM-BONUS;
  multi-year CF/BS" is explicitly marked `(planned)`, i.e. not yet done.**
- The 21 chartsheets are already extracted into `cbm/charts.wave10.json` ("W10: CHARTDAT → charts
  .wave10 + nts-chart desks (done)").
- **However**, `docs/research/BACKEND_CAPABILITY_INVENTORY.md` (independent backend audit) found
  `func.dom.cbm` **does not exist** — CBM has no backend domain package, only a router
  (`func/ws/cbm/cbm_web_service.py`) that serves static JSON bundles. The entire CBM build today is
  a **frozen frontend artifact of one Excel snapshot**, not a live backend-recomputed model.

**Practical consequence for this mapping:** for the ~38 sheets CBM already covers, the correct
action is almost never NEW — it is UPGRADE (make more of the 162 frozen assumption cells live,
per `05_ASSUMPTION_REGISTRY.md`) or REUSE (the ratios/NPV are already canonical elsewhere). NEW is
justified only where no existing screen — CBM or otherwise — owns the domain responsibility, per
the task's Section XXII rule (existing screen can't own it, link insufficient, upgrade insufficient).
None of the capabilities found in this workbook meet that bar; every one below maps to an
existing screen.

## Master mapping table

| Excel capability | Source sheet(s) | Matching screen(s) | Action | Justification |
|---|---|---|---|---|
| 3-statement linkage (P&L→CF→BS, monthly, 60mo) | FIN-P&L_CWS, FIN-CASHFLOW_CWS, FIN-BALANCE_CWS | `cbm/001/a` (live engine) | **UPGRADE** | Already the *exact* domain owner (confirmed live DAG engine mirroring these 3 sheets with a parity check); gap is completeness (W13 "planned", not "done") not existence |
| Ratio analysis: Current/Quick/AR-turn/Inv-turn/AP-turn/Profit Margin/ROE | FIN-STMT-ANALYSIS_DB | `func/001/a` (Formula #11,12,14,16,18,22,25) | **REUSE** | Verified canonical in `FormulaCatalog`/`inventory.md` — every one of the workbook's 6 ratios already has a numbered, tested, backend-evaluatable formula. Also displayed (frozen) in `cbm/005/a`. Building a second copy would duplicate the registry |
| DuPont ROE / extended ratio decomposition | (not in workbook — workbook only has flat ROE) | `cfo/001/a` (Phân tích Dupont) | **REUSE / N/A** | The app's CFO001_A already has 3-factor + 5-factor DuPont, which is *strictly richer* than anything in the workbook; nothing to import |
| DCF / NPV valuation of cash-flow stream | FIN-VALUE_CWS (`=NPV(rate/12,...)`) | `func/001/a` (Formula #62 NPV; also a dedicated NPV scenario tool) and `cfo/003/a` (full DCF/NPV/IRR/MIRR/PI capital-budgeting workbench) | **REUSE** | Both a canonical formula and a full workbench already exist and are strictly more capable (Monte Carlo, break-even, real options) than the workbook's single NPV formula |
| Build-up-method discount rate (Rf + size premium + 15 risk factors) | FIN-VALUE_DB | `cfo/011/a` (Lịch sử Gọi vốn & Cơ cấu Sở hữu — "build-up cost-of-capital" is explicitly in its existing capability list per the screen audit) | **UPGRADE / LINK** | CFO011_A already targets this exact method by name (audit: *"build-up method is a standard venture cost-of-capital technique (screen is presentational)"*). Also feeds `cbm/101/a`'s assumption registry (18 valuation-group cells already extracted). No new screen justified — CFO011_A is the domain owner; it needs its build-up calc made computational (currently presentational per the audit), not a duplicate screen |
| Founder/investor cap-table dilution + exit-return waterfall | FIN-VALUE_CWS | `cfo/011/a` (same screen — "Dilution stacked-bar, post-money trend, ROI(x)" already listed) | **UPGRADE / LINK** | Same screen already visualizes dilution and ROI(x); the workbook's per-round algebraic dilution formulas (`=D47/(1-G52)-D47` etc.) would extend, not replace, CFO011_A's existing chart |
| Headcount-driven staffing cost buildup | STAFF_CWS, STAFFPLAN_CWS, DEV_CWS, COSM_CWS, OPEX _CWS | `cbm/003/a`, `cbm/006/a` | **KEEP (frozen display) → UPGRADE (make live)** | Already extracted and displayed; only 18 of 180 assumption cells are wired live (see `05_ASSUMPTION_REGISTRY.md`) |
| Unit-based revenue forecast (housing-starts driven) | REV-SALES-FCAST_CWS, REV-REVCALC_CWS | `cbm/002/a` | **KEEP (frozen display) → UPGRADE (make live)** | Already extracted; forecast-cell edits (`inp_fcast_capacity`, `inp_mix_m10/11/12`) are among the 18 live drivers already |
| Inventory / AP roll-forward | COGS-INVENTORY_CWS | `cbm/004/a` | **KEEP → UPGRADE** | Already extracted; working-capital deltas partially live (`inp_ap_delta_m12`, `inp_inv_delta_m12`) |
| CAPEX / depreciation roll-forward | CAPEX _CWS, CAPEX-DEP_CWS, CAPEX-FA_CWS | `cbm/004/a`; also `cfo/010/a` (CAPEX & Tài sản cố định — "Gross/Net PP&E roll-forward, reinvestment ratio") | **REUSE / LINK** | CFO010_A already does PP&E roll-forward generically across the app's own BCTC data; CBM004_A already shows the Excel-specific version. No new screen |
| Chart visualizations (21 charts) | all `*_CHARTDAT` sheets + 21 chartsheets | `cbm/*` desk screens via `charts.wave10.json` | **REUSE** | Already extracted ("W10 ... done") |
| Company milestone schedule (dates only, no formulas) | FIN-M-SCHEDULE_DB | *(no screen — see below)* | **NO CLEAN MATCH — not a finance capability** | Static project-milestone calendar (product-dev/engineering task dates), not a financial calculation; out of the corporate-finance domain this app targets. Not proposing a NEW screen — a Gantt/milestone tracker is a PM-tool capability, not a finance one, and CBM005_A already displays the sheet's dates as-is under "Valuation & Ratios" (frozen, harmless) |
| Statement schema / canonical field mapping | (implicit — every sheet's row-label convention) | `data/102/a` (Mapping chỉ tiêu & quy tắc validate — "16-field canonical mapping") | **N/A** | The app's own BCTC schema is independent of and unrelated to this workbook's row-label conventions; no mapping needed since CBM already reads the workbook natively via its own bundle format |
| Formula variable → BCTC-field dictionary | (implicit) | `form/101/a` (Quản lý Biến số Hệ thống) | **N/A** | Same reasoning — this workbook's inputs are venture-model assumptions, not BCTC statement fields; no overlap to register |
| Certification / period lock of KPIs | (not in workbook) | `gov/001/a` (Chốt số kỳ phân tích) | **N/A** | Workbook has no governance/certification concept; if CBM ratios are ever promoted to "real" KPIs feeding GOV001, that is a downstream integration decision, not a mapping from this workbook |

## Screens with genuinely no workbook counterpart (confirming the negative)

Checked and confirmed **not** applicable to anything in this workbook: `cf/*` (cash-flow
forecasting/hedging — workbook has no 13-week rolling forecast or FX hedge concept), `apar/*`
(aging buckets/DPD — workbook's AR/AP are simple roll-forwards, no aging), `data/*` (data
governance — workbook is a single static file, not a multi-period intake pipeline), `sys/*` (system
settings — no analog), `home/001/a` (executive dashboard — no analog, though it could theoretically
surface CBM's 18 live drivers someday; out of scope for this documentation pass), `demo/*` (UI
pattern catalog — not a finance concept at all).

## Bottom line

**Zero NEW screens are justified.** Every real financial capability in this workbook (ratios, NPV,
build-up discount rate, cap-table dilution, 3-statement linkage, staffing/revenue/capex cost
buildup, charts) already has an owning screen — either the CBM module (which already *is* this
workbook, frozen) or the pre-existing Formula Registry / CFO / APAR modules (which are already
*richer* than the workbook in every ratio/valuation dimension checked). The only real work
implied by this audit is **UPGRADE work inside CBM** (more live drivers, W13 completion) and
**LINK work between CBM101's build-up-rate cells and CFO011_A's presentational build-up UI** — both
detailed in `12_GAP_ANALYSIS.md` and `14_IMPLEMENTATION_PRIORITY.md`.
