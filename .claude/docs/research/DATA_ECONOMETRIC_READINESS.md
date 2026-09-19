# DATA LAYER — ECONOMETRIC READINESS

Phase 10 of the audit brief. Dataset-centric, not screen-centric — several screens share the same
underlying dataset (e.g. every CFO screen ultimately reads the same BCTC panel that `DATA002_A`/
`DATA006_A` manage), so classifying per-screen would duplicate the same verdict dozens of times.

**Classification**: `READY` (usable for real estimation today, as-is) · `CONDITIONALLY_READY`
(usable with a disclosed caveat — small-sample banner, approximate critical values, etc.) ·
`INSUFFICIENT` (real gap: frequency, depth, or quality) · `NOT_APPLICABLE` (not a time-series
dataset by nature).

| Dataset | Owning Screen(s) | Frequency | Historical Depth | Versioning | Missing/Duplicate Obs | Data Quality Flags | Classification |
|---|---|---|---|---|---|---|---|
| Quarterly BCTC panel (DT/LNST/TS/VCSH/WC/EBIT/NO/…) | DATA002_A, DATA006_A (source); consumed by CFO001/002/007/010, HOME001 | Quarterly | ≤24 quarters, capped by `MaxHistory` | None — single current snapshot per period, no explicit dataset-version field | Not systematically checked for gaps (per-import, not enforced-frequency) | `DATA001_A`'s readiness matrix flags blocking/stale/gap at the *pack* level, not the *series* level | **CONDITIONALLY_READY** — sufficient for OLS/NLS (n≥6-8 workable), insufficient for anything needing n≥30 without raising `MaxHistory` |
| AR aging / DSO series | APAR001_A | Monthly | **24 months** (longest in fleet) | None | Not explicitly checked | Same governance layer as above | **CONDITIONALLY_READY** — best dataset in the fleet; still short of most models' `recommended` floor (20-50), fine for AR(1)/ADF with disclosed caveat |
| AP aging / DPO series | APAR002_A | Monthly | 24 months | None | Not explicitly checked | Same | **CONDITIONALLY_READY** — same as DSO |
| Inventory turnover/DIO | APAR003_A | Quarterly | 8 quarters | None | Not explicitly checked | Same | **INSUFFICIENT** — n=8 is below even the most permissive `hard_floor` for anything beyond a 2-point OLS |
| 13-week cash forecast | CF002_A, DATA005_A | Weekly | 13 weeks | Lock/version status exists (`lockStatus`) — the **only dataset in the fleet with an explicit version/lock concept** | Not applicable (generated, not observed) | N/A — forward scenario, not historical observation | **CONDITIONALLY_READY for AR(1) on the underlying driver series** (once separated from the scenario-multiplier layer); the *forecast itself* is deterministic scaling, not an observed series to model |
| Z-Score component panel | CFO002_A | Quarterly | 12 quarters | None | Not explicitly checked | None | **INSUFFICIENT** — n=12 below floor for anything but the simplest OLS |
| DuPont component panel | CFO001_A | Quarterly | 8 quarters | None | Not explicitly checked | None | **INSUFFICIENT** — n=8, same issue |
| CBM live-model projection | CBM001_A-006_A | Model-defined multi-period | Forward-looking, not historical | Implicit via assumption set version (`cbm101` 18 live assumptions) | N/A — projected, not observed | N/A | **NOT_APPLICABLE** — this is a forecast output, not an estimation input; econometric models consume *observed* history, not another model's projection |
| Formula-evaluate cash-flow arrays (`cashFlows`/`cashFlows2`/`cashFlows3`) | FUNC001_A (~15% of the 510 formulas) | Undated array | Formula-specific, typically 3-10 elements | None | N/A | No date/period attached at all | **INSUFFICIENT** — structurally cannot be treated as a time series without a period index, which the Formula Evaluate contract doesn't carry |
| Peer benchmark percentiles (P25/P50/P75) | CFO007_A | Quarterly | 8 quarters, externally supplied | None | Externally sourced — no internal quality check | Unknown provenance (external) | **INSUFFICIENT** — both short and of unverified external quality |
| Bank/cash ledger | DATA003_A | Transaction-indexed | Varies | None | Reconciliation variance is checked, but not gap/frequency | Reconciliation diff exists as a quality signal | **INSUFFICIENT** — not a regular-frequency series at all |
| Open AR/AP items | DATA004_A | Due-date indexed | Varies | None | Not checked | None | **INSUFFICIENT** — same reason |

## Cross-cutting data-layer findings (answering Phase 10's checklist directly)

| Checklist item | Current state |
|---|---|
| Data frequency | Enforced inconsistently — some screens assume quarterly, some monthly, some weekly, with no shared frequency metadata field on the underlying panel |
| Historical depth | Physically capped at `DATA006_A`'s `MaxHistory` (≤24) fleet-wide; **this is the single highest-leverage data-layer change available** — raising it doesn't need new screens, just changes what every existing TS-2 screen and every `func/002/a` eligibility check can see |
| Observation count | Never explicitly surfaced to the user as a first-class concept today — `func/002/a`'s eligibility gate is the *first* place in the fleet that makes "n=8 is too few" a visible, structured fact rather than an implicit limitation |
| Data versioning | Only `CF002_A`'s lock status qualifies as real versioning; everything else is "current state," overwritten on each import — this is a genuine gap for the Model Run Record's `data_source_refs` provenance requirement (Architecture Contract point 6) once cross-screen `time_series` sourcing is eventually wired |
| Date alignment | No shared period-alignment guarantee across screens (each screen's `.vm.ts` hard-codes or independently derives its own period labels) |
| Missing observations | Only checked at the governance/pack level (`DATA001_A`), never at the individual-series level a model would need |
| Duplicate observations | Not checked anywhere |
| Data quality | `DATA001_A`/`DATA103_A` provide a real, existing staleness/certification concept — correctly identified in the Architecture Spec as the thing `func/002/a`'s eligibility gate's `data_quality` dimension should eventually integrate with (not yet wired, Phase A limitation) |
| Variable naming/units/currency | Consistent within the BCTC canonical-field convention (`DATA102_A`'s 16-field mapping registry) — this part is actually in good shape |
| Corporate actions/restatements | Not modeled anywhere in the fleet — out of scope for econometrics work specifically, a pre-existing gap |
| Quarter/year alignment | Handled adequately for display (period-label strings), not formalized as a machine-checkable temporal index |

## Bottom line

**The data layer's single biggest constraint is `MaxHistory`, not any screen's UI.** Every
`CONDITIONALLY_READY` verdict above becomes meaningfully stronger the moment that cap is raised —
and every `INSUFFICIENT` verdict for a currently-short panel (DuPont, Z-Score, inventory) becomes
`CONDITIONALLY_READY` too, without touching a single screen. This is why Phase 20's roadmap treats a
`MaxHistory` increase as a **Foundation-phase, not a later-phase**, action — it's the one change
that upgrades multiple screens' econometric readiness simultaneously.
