# SEMANTIC SCREEN & DATA CONTRACT AUDIT

**Status: AUDIT — NO CODE.** Answers the user's reframed question: not "what mock values does this
screen show," but **"what business concept does this screen represent, and what would its data
contract need to be if the system had real data behind it?"**

**Scope note**: business domain/purpose for all 72 screens is unchanged from
[`ECONOMETRIC_SCREEN_AUDIT.md`](ECONOMETRIC_SCREEN_AUDIT.md) — mock-vs-real data does not change
what a screen is *for*. This document adds the new required columns (Part 1: business-question
framing; Part 2: data contract) **only for the screens where the mock-data correction actually
changes a prior conclusion** — the ~15 screens this audit previously made a time-series or
econometric-readiness claim about. The other 57 screens (settings/CRUD/import dialogs, static
viewers, one-shot appraisal tools) were already classified `TS-0`/`NO CHANGE`/`Do-Not-Upgrade` for
**structural** reasons (no temporal dimension in the business concept itself, e.g. an entity
profile or a threshold-CRUD form) that have nothing to do with whether today's display value is
mock or real — that classification is unaffected and not repeated here.

## Part 1 — Screen Semantic Audit (business-question framing, no mock-value inference)

| Screen | Business Concept | Business Question | Primary Entity | Primary Metrics | Decision Supported |
|---|---|---|---|---|---|
| `APAR001_A` | Customer collections behavior | "Are we collecting receivables on schedule, and is that changing?" | The company's aggregate receivables book | DSO, aging-bucket distribution | Collections-process intervention, credit-policy review |
| `APAR002_A` | Supplier payment behavior | "Are we paying on schedule, and is that changing?" | The company's aggregate payables book | DPO, aging-bucket distribution | Payment-timing/working-capital policy |
| `APAR003_A` | Inventory efficiency | "Is inventory moving faster or slower than before?" | The company's inventory | Turnover, DIO | Procurement/production planning |
| `CFO001_A` | Profitability decomposition | "What is driving our return on equity — margin, efficiency, or leverage?" | The company as a whole | ROE and its DuPont components | Strategic focus (margin vs. asset efficiency vs. capital structure) |
| `CFO002_A` | Distress/default risk | "How close are we to financial distress, and is that changing?" | The company as a whole | Z-Score, covenant headroom | Risk-mitigation urgency, lender communication |
| `CFO007_A` | Competitive positioning | "How do we compare to peers on key ratios?" | The company vs. peer set | 8 benchmarked ratios | Strategic-gap identification |
| `CFO010_A` | Capital intensity | "How is our fixed-asset base evolving?" | The company's PP&E | Gross/Net PP&E, reinvestment ratio | CAPEX planning |
| `CFO101_A` | Cost of equity capital | "What return do shareholders require, and what does that imply for our WACC?" | The company's capital structure | CAPM-derived Re, WACC | Investment hurdle-rate setting |
| `CF002_A` | Near-term liquidity | "Will we have enough cash over the next 13 weeks under different scenarios?" | The company's cash position | Weekly balance path, breach flag | Emergency financing timing, working-capital action |
| `CF003_A` | Statutory cash-flow reporting | "Where did our cash come from and go, over the reporting history?" | The company as a whole | OCF/CFFI/CFFA | Regulatory filing, historical liquidity narrative |
| `DATA001_A` | Data governance readiness | "Is our data complete enough to trust the analysis built on it?" | Every BCTC pack × period | Readiness %, blocking/stale/gap flags | Gating whether a period can be certified/analyzed |
| `DATA006_A` | Historical data intake | "How much history can/should we load into the system?" | The BCTC panel as a whole | `MaxHistory` per grain | Data-ingestion scoping |
| `GOV001_A` | Period certification | "Is this period's data final and trustworthy enough to report on?" | One period | Certification status | Governance sign-off, downstream gating |
| `HOME001_A` | Executive situational awareness | "What needs my attention right now, across the whole business?" | The company as a whole | Aggregated KPI + risk flags | Where to look next (routes to the relevant detail screen) |
| `func/002/a` | Statistical/econometric estimation | "What does the data itself say about a relationship or dynamic — not what does a formula assert?" | Any eligible time series the system holds | Model coefficients, diagnostics, forecasts | Whether to trust a data-driven answer over an assumed one |

## Part 2 — Data Contract Audit (what SHOULD be consumed, not what mock currently is)

| Screen | Entity | Variable | Definition | Unit | Frequency | Time Dimension | Historical Requirement | Granularity | Source Type | Observed/Derived/Forecast | Required/Optional |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `APAR001_A` | Company | DSO | Days Sales Outstanding, computed from AR balance & credit sales | days | Monthly | TIME SERIES | ≥24 months for AR(1)/ADF to be meaningful (per Model Registry `recommended` floors) | Company-level aggregate | Internal ledger (AR sub-ledger) | DERIVED (from OBSERVED AR balance + sales) | Required for any econometric use |
| `APAR002_A` | Company | DPO | Days Payable Outstanding | days | Monthly | TIME SERIES | Same as DSO | Company-level | Internal ledger (AP sub-ledger) | DERIVED | Required |
| `APAR003_A` | Company | Inventory turnover, DIO | COGS/Avg-Inventory-based | ratio, days | Quarterly | TIME SERIES | ≥8-12Q for any trend confidence | Company-level | Internal ledger (inventory) | DERIVED | Required |
| `CFO001_A` | Company | DT/LNST/TS/VCSH → ROE + components | Revenue/net income/assets/equity → DuPont ratios | VND, ratio | Quarterly | TIME SERIES | ≥20Q for `recommended`-tier OLS/AR use, ≥8Q usable-with-caveat | Company-level | BCTC (statutory filing) | OBSERVED (BCTC line items) → DERIVED (ratios) | Required |
| `CFO002_A` | Company | WC/RE/EBIT/VCSH/NO/TS → Z-Score | Distress-score inputs | VND, ratio | Quarterly | TIME SERIES | Same as CFO001 | Company-level | BCTC | OBSERVED → DERIVED | Required |
| `CFO007_A` | Company + peer set | 8 benchmark ratios, peer P25/P50/P75 | Cross-sectional comparison | ratio | Quarterly | TIME SERIES (own) + CROSS-SECTIONAL (peer) | Own: ≥8Q; peer: needs a defined refresh cadence and provenance, currently unspecified | Company + peer-set level | BCTC (own) + external benchmark provider (peer, **source not yet identified**) | OBSERVED/DERIVED (own) — peer provenance **unverified in this audit, flagged as a genuine open contract gap** | Peer data required, provenance TBD |
| `CFO010_A` | Company | PP&E gross/net, depreciation | Fixed-asset roll-forward | VND | Quarterly | TIME SERIES | ≥8Q | Company-level | BCTC | OBSERVED → DERIVED | Required |
| `CFO101_A` | Company + market | β, Rf, Rm | CAPM inputs | ratio, % | Weekly/monthly (for β estimation) | TIME SERIES (β estimation) / ASSUMPTION (Rf) | β: ≥60 obs recommended (Model Registry FE-M-003 floor, same asset-pricing data class) | Company return series + market index return series | **External market data — does not exist in this system today** | OBSERVED (returns, once sourced) → ESTIMATED (β) | Rf/Rm: required now (as ASSUMPTION); β estimation: blocked pending real source |
| `CF002_A` | Company | Weekly cash inflow/outflow | Realized (not projected) cash movement | VND | Weekly | TIME SERIES (if captured) — **currently FORECAST/SCENARIO only, not captured as history at all** | Would need ≥10-15 weeks minimum for AR(1), realistically 52+ for any seasonality read | Company-level | Bank ledger (`DATA003_A`) is the only plausible internal source of *realized* weekly cash — **not currently wired to capture this as a retained series** | Currently FORECAST/SCENARIO; would need a new OBSERVED capture path | The historical-capture capability itself is a **new, unscoped requirement**, not optional if this screen is ever to support real modeling |
| `DATA001_A` | Every BCTC pack | Readiness %, blocking/stale/gap flags | Governance metadata about other screens' data | %, flag | Quarterly | TIME SERIES (governance layer) | N/A — this is itself a monitoring layer, not a modeling target | Pack × period | Internal (computed from the other screens' real ingestion status once they have one) | DERIVED (from governance rules) | Required infrastructure, not itself a data-contract gap |
| `DATA006_A` | BCTC panel | `MaxHistory` per grain | Intake-scope validation rule | count | N/A (config) | N/A | N/A | Global (per grain) | Internal config — **currently has no real ingestion pipeline behind it at all** (§ finding in `REAL_DATA_READINESS_REASSESSMENT.md`) | ASSUMPTION (a config value, not data) | The real gap here is not `MaxHistory`'s *value* but the **absence of any real ingestion pipeline for it to gate** |
| `GOV001_A` | One period | Certification status | Governance sign-off state | enum | Per-period | EVENT | N/A | Period-level | Internal (real, `InsightService.certify()`/`reopen()` — confirmed working backend, though mutate-in-place, not append-only history) | OBSERVED (a real state change, when it happens) | Already functioning as designed |
| `HOME001_A` | Company | Aggregated KPI tiles | Cross-screen summary | mixed | Current only | SNAPSHOT | N/A (dashboard, not a modeling target) | Company-level | Aggregates whatever its source screens provide — **currently mock-on-mock**, will improve automatically once source screens (CFO001/002, APAR001/002) are wired to real data | Mixed (whatever its sources are) | N/A |
| `func/002/a` | Any eligible series | Whatever the user selects | N/A — a generic execution surface, not an owner of any specific business data | N/A | Any | N/A | Per-model (`minimum_observations` in the Model Registry — already correctly specified) | Per-series | User-entered (Phase A) or, eventually, a real `time_series` reference into another screen's real store | Must be OBSERVED (or DERIVED-from-OBSERVED) per `OBSERVATION_TYPE_ARCHITECTURE.md` — **not currently enforced by the eligibility gate, a named future hardening item** | N/A |

## Open data-contract gaps surfaced by this pass (not previously named)

1. **`CFO007_A`'s peer-benchmark data provenance is genuinely unknown** — the prior audit assumed
   "externally supplied P25/P50/P75" without verifying a source. This is a real, standalone open
   question, independent of the mock-data correction's other findings — flagged here for the first
   time.
2. **No screen in the fleet captures *realized* weekly cash movement as a retained series** —
   `CF002_A`'s forward scenario and `CF001_A`'s live dashboard snapshot are the closest things, and
   neither retains history. This is a genuinely new capability requirement, not a config change,
   and is the specific missing piece that would need to exist before CF002 could ever legitimately
   support model-based forecasting.
3. **The eligibility gate does not yet enforce Observation Type** — a `FORECAST` or `CONTRACTUAL`
   series could technically be pasted into `func/002/a` and pass the existing 7-dimension gate
   today (it checks frequency/size/shape/gaps/quality, not *kind*). This is the structural fix named
   in `OBSERVATION_TYPE_ARCHITECTURE.md`'s closing section — not implemented now, named as a future
   hardening item so it isn't lost.
