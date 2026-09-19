# CBM runtime artifacts (Wave 0 → 12)

Machine-readable extract from  
`docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`  
(**do not delete** — SoT for re-extract; scripts resolve this path).

UI must consume engine/catalog/charts series — do not hardcode Excel numbers in Vue.

Runtime API (fn.ctx): `GET /api/v1/cbm/runtime/{pilot-bundle|assumptions|charts|meta}`.  
SET→MAIN bridge: `cbm-assumptions-bridge.ts` (localStorage) until FE loads bundles from API.

## Fleet map (UK-style MAIN)

| Path | Code | Role |
|------|------|------|
| `cbm/000/a` | MAIN-CBM-00 | Hub / mục lục |
| `cbm/001/a` | MAIN-CBM-01 | Statements + valuation **live** + FIN_CHARTDAT |
| `cbm/002/a` | MAIN-CBM-02 | Demand & Revenue (catalog + charts) |
| `cbm/003/a` | MAIN-CBM-03 | Cost structure (catalog + charts) |
| `cbm/004/a` | MAIN-CBM-04 | Capital & WC (catalog + charts) |
| `cbm/005/a` | MAIN-CBM-05 | Valuation & Ratios (catalog; live on 001) |
| `cbm/006/a` | MAIN-CBM-06 | Staff & Trip (heavy section + STAFF_CHARTDAT) |
| `cbm/101/a` | SET-CBM-01 | Giả định mô hình (SET master) |

## Wave plan

| Wave | Status | Scope |
|------|--------|--------|
| 0–1 | done | model/snapshot + P&L pilot |
| 1.1–2.2 | done | Forecast DAG → NI → CF YR1 cash (`pilot.bundle` v4) |
| **3** | **done** | Full-sheet **catalog** + fleet desks 000/002–005 |
| **4** | **done** | Live OPEX-M → P&L Expense/NI → CF (`pilot.bundle` v5) |
| **5** | **done** | Live AR / Inv / AP + CAPEX → CF/BS (`pilot.bundle` v6) |
| **6** | **done** | CAP RATE + NPV + ownership + ratios; Rev/NI chart (`pilot.bundle` v7) |
| **7** | **done** | STAFF payroll leaves + trip → P&L; SET `cbm/101` (`pilot.bundle` v8) |
| **8** | **done** | Catalog completeness: heavy sections, period detect, desk `006` (`catalog` wave8) |
| **9** | **done** | SET full input registry → `assumptions.bundle` + `cbm/101` live|frozen |
| **10** | **done** | `*_CHARTDAT` → `charts.wave10` + `nts-chart` on 001–004/006 |
| **11** | **done** | COSM/DEV/OPEX leaves → P&L live (`pilot.bundle` v9) |
| **12** | **done** | STAFF **Exec** FTE DAG (STAFFPLAN×FTE×rate → P&L) (`pilot.bundle` v10, 24 inputs) |

Next: **W13** other STAFF depts FTE (BizOps/Mkt/Tech) + COSM-BONUS; multi-year CF/BS. Chartsheets excluded.

## Pipeline

```text
xlsx → extract_cbm_wave0.py → model.wave1.json
     → export_snapshot_wave1.py → snapshot.wave1.json
     → build_pilot_bundle.py → pilot.bundle.json (live 001)
     → extract_cbm_catalog.py → catalog.wave3.json (fleet 000/002–006)
     → build_assumptions_bundle.py → assumptions.bundle.json (SET 101)
     → extract_cbm_charts.py → charts.wave10.json (nts-chart desks)
```

## Commands

```powershell
python docs/excel-analysis/runtime/scripts/build_pilot_bundle.py
python docs/excel-analysis/runtime/scripts/smoke_pilot_engine.py
python docs/excel-analysis/runtime/scripts/extract_cbm_catalog.py
python docs/excel-analysis/runtime/scripts/smoke_catalog_wave3.py
python docs/excel-analysis/runtime/scripts/build_assumptions_bundle.py
python docs/excel-analysis/runtime/scripts/smoke_assumptions_wave9.py
python docs/excel-analysis/runtime/scripts/extract_cbm_charts.py
python docs/excel-analysis/runtime/scripts/smoke_charts_wave10.py
```

## Files

| File | Role |
|------|------|
| `pilot.bundle.json` | Live topo DAG for `cbm/001` (v10 / W12) |
| `assumptions.bundle.json` | SET registry (167 + **24 live**) for `cbm/101` |
| `catalog.wave3.json` | Cached series for domain desks (wave8 schema) |
| `charts.wave10.json` | CHARTDAT series → Vue `nts-chart` (11 charts / 5 screens) |
| `model.wave1.json` / `snapshot.wave1.json` | Wave 0/1 compiler artifacts |
| `parity.pilot.json` | Static parity checks |

## Related audit docs

`../01-workbook-inventory.md` … `../23-*.md` — narrative SoT; runtime JSON for code.
