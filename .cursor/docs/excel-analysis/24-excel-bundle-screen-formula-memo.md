# Memo — Excel sheet → bundle key → màn → #CT

> 2026-08-09 · hiện thực hóa dữ liệu (CBM DAG + dom.formula)

## Hai engine

| Engine | Input | Output | UI |
|--------|-------|--------|-----|
| CBM DAG (`pilot.bundle`) | assumptions live (24) | P&L/CF/BS/WC/valuation series | `cbm/001` (+ desks 002–006) |
| `dom.formula` #1–510 | params BCTC/GĐ | KPI số | CFO/CF/FUNC |

Excel **không** thay BCTC VN; là skeleton dự báo + nguồn extract.

## Map lõi

| Excel sheet | Bundle / key | Màn | #CT (nếu có) |
|-------------|--------------|-----|----------------|
| REV-SALES-FCAST / REV-REVCALC | `inp_fcast_*`, `pnl_m_revenue` | cbm/002, cbm/001 | — (đơn vị×giá) |
| OPEX / COSM / DEV | `inp_opex_*`, `inp_cosm_*`, `inp_dev_*` | cbm/003, cbm/101 | — |
| STAFF* (Exec live W12) | `inp_staff_*`, `pnl_m_payroll` | cbm/006, cbm/001 | — |
| CAPEX / AR / Inv / AP | `inp_capex_*`, `wc_*` | cbm/004, cbm/001 | CF/APAR DSO (# liên quan sau) |
| FIN-P&L / CASHFLOW / BALANCE | `pnl_*`, `cf_*`, `bs_*` | **cbm/001** | — |
| FIN-VALUE* | `val_cap_rate_*`, `val_npv_*` | cbm/001, cbm/005 | #62 NPV (lab) |
| FIN-STMT-ANALYSIS (ROE) | — (VN BCTC SoT) | **cfo/001** | **#30 DuPont** |
| (quick/cash ratio) | — | cf/001 | #22–25 (map formulas-map) |

## Luồng user

```text
xlsx (docs/excel/…) → extract scripts → runtime/*.json → view/cbm/*/
cbm/101 chỉnh live → localStorage bridge → cbm/001 CbmPilotEngine.setInputs → bảng/chart
cfo/001 mount → POST evaluate {formulaNumber:30, profitMargin, assetTurnover, equityMultiplier}
```

## API

- `GET /api/v1/cbm/runtime/pilot-bundle|assumptions|charts`
- `POST /api/v1/cbm/runtime/resolve-live-inputs`
- `POST …/ctx/func/formula/evaluate` → `FormulaEvaluateEngine`

## Residual

- W13: STAFF BizOps/Mkt/Tech FTE + COSM-BONUS; multi-year CF/BS
- FE vẫn nhúng JSON tĩnh; API runtime sẵn — chưa bắt buộc fetch
- Golden formula suites partial; CFO còn drivers mock Phase-0 (chỉ KPI ROE current qua #30)
- Server-side DAG recompute: chưa (client engine)
