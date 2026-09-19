# Excel Time-Series Candidate Matrix

**Status: RESEARCH — NO CODE.** Applies the same rigor as `docs/research/TIME_SERIES_CAPABILITY_MATRIX.md`
and `docs/research/DATA_ECONOMETRIC_READINESS.md` (already-established house standard, calibrated
against `docs/research/DSO_DATA_MODEL_DECISION.md`'s "raw observation, not fake history" discipline)
to every candidate series findable in the workbook. Per the task's explicit expectation, **most
verdicts here land at `NOT_APPLICABLE` or `INSUFFICIENT_DATA`** — this is the correct, honest outcome
given `EXCEL_DATA_FLOW_MAP.md`'s finding that the entire workbook is one static snapshot with an
ASSUMPTION-tier root layer, not an accumulating real-world history. Inflating any verdict to look
more actionable would contradict the task's own rule #4.

## Verdict definitions (reused from the task brief, applied consistently with the fleet's own matrix)

`ECONOMETRIC_READY` (sufficient frequency+N+quality+real observation) · `POTENTIAL` (plausible
business process, would be modelable if real data existed) · `INSUFFICIENT_DATA` (real-shaped
process, too little/no real data yet) · `NOT_APPLICABLE` (the series is not a historical/observed
process at all by construction — a snapshot, a forward scenario, or a static assumption).

## Candidate series found in the workbook

| Series | Sheet | Frequency | N (nominal) | Observation Type (per `EXCEL_DATA_FLOW_MAP.md`) | Economic meaning | Verdict |
|---|---|---|---:|---|---|---|
| Monthly headcount by department | `STAFF_CWS`/`STAFF_DB` | Monthly | 60 (5yr projection) | **FORECAST** (a forward hiring plan, not observed history) | Would be genuinely useful to model *if* it were realized headcount over time | **NOT_APPLICABLE** — the series runs forward from month 0, it is not a historical record; per `OBSERVATION_TYPE_ARCHITECTURE.md`, a FORECAST is never a fitting input regardless of its length |
| Monthly unit sales forecast | `REV-SALES-FCAST_CWS` | Monthly | 60 | **FORECAST** (derived from an ASSUMPTION-tier housing-starts input) | Demand forecasting is a genuine econometric domain (ARIMA/regression on real housing-starts data) | **NOT_APPLICABLE** for this workbook's own series (forward, assumption-seeded); the *housing-starts* macro series itself, if sourced from a real government statistics feed, would be **POTENTIAL** — but this workbook hardcodes 2 static yearly figures (650k/700k), not a real historical macro series |
| Monthly Net Income / Net Revenue | `FIN-P&L_CWS` | Monthly | 60 | **DERIVED** (from ASSUMPTION-tier root, forward-projected, not historical) | P&L trend analysis is a real analytical use case | **NOT_APPLICABLE** — a 60-month forward projection is not a historical series; this is the same category error `OBSERVATION_TYPE_ARCHITECTURE.md` already flagged for `CF002_A`'s forward scenario |
| Monthly Cash Balance (both scenarios) | `FIN-CASHFLOW_CWS` | Monthly | 60 (36 for no-invest branch) | **SCENARIO** (2 parallel forward paths) | Cash-runway analysis | **NOT_APPLICABLE** — SCENARIO is explicitly excluded as a fitting input by the taxonomy, same reasoning as `CF002_A`'s already-established verdict |
| 6 ratios (Current/Quick/AR-turn/Inv-turn/AP-turn/Margin/ROE) | `FIN-STMT-ANALYSIS_DB` | Monthly | 60 | **DERIVED** (2 removes from ASSUMPTION root) | Ratio-trend analysis is the single most standard corporate-finance time-series use case | **NOT_APPLICABLE** — same forward-projection issue; even setting that aside, this is one company's one hypothetical scenario, not a cross-sectional or real panel |
| Build-up discount rate (3 rounds) | `FIN-VALUE_DB` | Event-indexed (per funding round) | 3 | **ASSUMPTION** (hand-scored, not derived from any process) | Cost-of-capital-over-time is a real concept (term structure, risk repricing) | **NOT_APPLICABLE** — N=3, event-indexed not periodic, and every value is a typed judgment call, not an observation of anything — a textbook `CONTRACTUAL`/`ASSUMPTION` category error if fed to any model |
| Round-by-round NPV/ownership/dilution | `FIN-VALUE_CWS` | Event-indexed | 3-4 (rounds) | **DERIVED** (from ASSUMPTION + SCENARIO inputs) | Cap-table evolution over financing history | **NOT_APPLICABLE** — same reasoning, plus N is far below any model's floor regardless of type |
| Monthly Housing Starts (5yr, chart only) | `REV_CHART-SEASONAL` (chart series, not a calc-sheet series) | Monthly | 60 | **ASSUMPTION**-derived seasonal spread, not an independent macro series — confirmed by `07_CHART_REGISTRY.md`: sourced from `REV-SALES-FCAST_CWS`'s own seasonal-spread assumption, not an external housing-starts feed | The chart's *title* implies real macro history ("Past 5 Years") but the underlying cells are the workbook's own typed seasonality %, not sourced housing-starts data | **NOT_APPLICABLE** — a chart title claiming "past 5 years" over what is actually an ASSUMPTION-tier seasonal-spread pattern is worth flagging as potentially misleading if ever surfaced verbatim in the app (already noted as a minor UI-fidelity item in `12_GAP_ANALYSIS.md` #14's spirit, extended here) |

## Cross-check against the fleet's own equivalent series (why nothing here beats the fleet's existing verdicts)

Every candidate above has a same-domain counterpart already assessed in
`TIME_SERIES_CAPABILITY_MATRIX.md`/`REAL_DATA_READINESS_REASSESSMENT.md`:

| Workbook series | Fleet counterpart | Fleet's own verdict (already established, not re-derived) | Comparison |
|---|---|---|---|
| Ratio trend (6 ratios) | `CFO001_A`/`CFO002_A`/`APAR001-003_A` | `UNVERIFIED` (mock seed, no real backend series) | Fleet's mock data is at least *labeled* as illustrative in code comments and has a real backend method (`dupontRange`/`zscoreRange`) architecturally ready to hold real data (Level 2-3 per the Data Maturity Model) — the workbook's ratio series has **no** such backend path at all, since it's a static file, not even a mock-with-a-real-path. **The fleet's own mock data is, if anything, a stronger starting position than this workbook's.** |
| DSO/DPO-shaped roll-forwards | `APAR001_A`/`APAR002_A` | `UNVERIFIED`, but `TS-P3` semantic potential (`REAL_DATA_READINESS_REASSESSMENT.md` §5-6 — the fleet's strongest domain candidate) | The workbook's `REV-AR_CWS`/`COGS-INVENTORY_CWS` roll-forwards are DERIVED from a FORECAST, never approaching even the fleet's own mock-data starting point |
| Cash-flow scenario path | `CF002_A` | `NOT_APPLICABLE`/`TS-P1` (a forward scenario is definitionally not history, per taxonomy) | Identical category, identical verdict — the workbook's cash-flow scenario is architecturally the same object as `CF002_A`'s, just a different specific projection |

**No workbook-derived series should be prioritized over the fleet's own existing (already
`UNVERIFIED`-tier) candidates for any future real-data-ingestion effort** — the workbook's series are
uniformly at or below the fleet's own honest floor, since none of them have even a mock-but-wired
backend path (`InsightService`'s `dupontRange()`/`zscoreRange()`, per
`REAL_DATA_READINESS_REASSESSMENT.md`) the way two of the fleet's own screens already do.

## Summary counts

| Verdict | Count | Series |
|---|---:|---|
| `ECONOMETRIC_READY` | 0 | none |
| `POTENTIAL` | 0 (1 conditional, external to this workbook) | Real housing-starts macro data, if sourced from an external statistics feed — not present in this workbook, noted only for completeness |
| `INSUFFICIENT_DATA` | 0 | (this workbook has no series that is real-but-thin; every series is either FORECAST/SCENARIO/ASSUMPTION by construction, which is a stronger disqualifier than "thin real data" — see next row) |
| `NOT_APPLICABLE` | 8 of 8 candidate series | Every series found — forward projections, event-indexed assumptions, or scenario branches, none of which are historical OBSERVED-or-DERIVED-from-OBSERVED sequences |

**This 8-of-8 `NOT_APPLICABLE` result is the correct, expected outcome, not a gap in this analysis.**
The workbook is, by its own nature (a single-scenario planning/teaching model, confirmed in
`01_WORKBOOK_INVENTORY.md`), structurally incapable of producing an econometric-ready series — every
value in it is either a typed assumption or a deterministic projection from one. This finding should
not be read as "the workbook needs more historical tabs added" (that would misunderstand what the
file is) but as confirmation that **any future econometric-readiness work in this app must come from
real, accumulating, period-indexed company data** (the `InsightService`/`PeriodFact` path already
identified as the one real pattern in `DSO_DATA_MODEL_DECISION.md`), never from this workbook, no
matter how it is re-extracted or re-displayed.
