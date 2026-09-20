# CBM re-research memo (FIRDE lane — Knowledge first)

**SoT (immutable):** `.claude/docs/excel/Pro Excel Financial Modeling - Company Business Model - (CBM).xlsx`

## Knowledge (this pass)

- Fresh openpyxl scan: **42** worksheets, **21** chartsheets, **75 322** formula cells, **7 696** numeric constants.
- Heaviest calc mass: `STAFF_CWS` (16 867), `DEV_DB` (12 966), `COSM-TRIPPLAN_CWS` (7 984), `FIN-P&L_CWS` (4 494).
- Prior web chart extract (`charts.wave10`) covers **11** charts — **not** full Excel chart intelligence.
- Existing fleet `cbm/000–006` + `101` and `packages/cbm-model` are **partial ports** (waves 0–12); runtime README still lists W13+.

## Reasoning

Treating prior `excel-analysis` + wave flags as “done” would silently omit runway invest/no-invest charts, seasonality, inventory WC charts, staff dept charts, etc.

## Decision

Block UI “complete rebuild” claims until:

1. Chart completeness matrix closed (Recovered | N/A with reason)
2. Input classification registry refreshed
3. Validation report Excel vs engine for headline metrics

## Artifacts

`docs/cbm-research/` — catalog, coverage gate, chart registry start, traceability, IA proposal.
