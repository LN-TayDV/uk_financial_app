# CBM Workbook Coverage Report (Phase gate)

## Gate status — Research before Implementation

| Checkpoint | Status |
|------------|--------|
| Excel SoT untouched | PASS |
| Fresh sheet inventory | PASS (this scan) |
| Formula cell counts per sheet | PASS |
| Named ranges listed | PASS |
| Chartsheets listed | PASS |
| openpyxl chart objects | PARTIAL (undercount risk) |
| Cell semantic classification A–I | PENDING |
| Formula semantic registry | PENDING (reuse+verify prior `03`) |
| Full dependency map | PENDING |
| Validation Excel vs web engine | PENDING |
| UI rebuild | **BLOCKED** until classification + formula registry verified |

## Gap vs prior `excel-analysis`

| Area | Prior claim | Fresh scan | Action |
|------|-------------|------------|--------|
| Worksheets | 42 | 42 | Reconcile names |
| Chartsheets | 21 | 21 | Reconcile titles |
| Formula cells | ~templates in `03` | 75,322 literal | Template collapse still required |
| Web fleet waves 0–12 | claimed done | UI exists | Re-validate parity; do not assume complete |

## Next research steps (ordered)

1. Raw XML chart pass (fix openpyxl undercount) → finalize `CHART_REGISTRY.md`
2. Cell classification pass → `INPUT_REGISTRY.md` / `DATA_CATALOG.md`
3. Cross-sheet dependency extract → `DEPENDENCY_MAP.md`
4. Diff prior `03-formula-registry` vs fresh literal counts → `FORMULA_REGISTRY.md`
5. Parity: `packages/cbm-model` + pilot.bundle vs Excel cached values → `VALIDATION_REPORT.md`
6. Only then: IA + UI gaps in `uk.fn/view/cbm`
