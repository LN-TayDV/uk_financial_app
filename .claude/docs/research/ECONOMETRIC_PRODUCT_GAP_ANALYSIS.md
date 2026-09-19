# ECONOMETRIC PRODUCT GAP ANALYSIS

Phase 17 of the audit brief: after auditing all 72 screens, what capabilities are genuinely
missing that *cannot* be naturally placed inside an existing screen? Classified per the brief's
explicit decision order: **can it be integrated into an existing screen → sub-module → only then a
new screen.**

## Gaps that CAN be integrated into an existing screen (not new screens)

| Gap | Existing Screen | Why it fits there |
|---|---:|---|
| Live formula-evaluate calls replacing local re-derivation | CFO001/002/003/004/006/009, CF001/003, HOME001 | Pure wiring — the Formula Evaluate primitive and the exact formulas already exist; no new UI concept needed ([`FORMULA_INTEGRATION_MATRIX.md`](FORMULA_INTEGRATION_MATRIX.md)) |
| Trend-significance testing on existing series | APAR001/002_A | A single new link/button to `func/002/a`, pre-loaded — no new analytical surface on the source screen itself |
| Rolling-estimated β | CFO101_A | An optional toggle beside the existing manual β field |
| AR/ARMA forecast on cash-flow drivers | CF002_A | An "estimated" toggle beside the existing 3 deterministic scenarios |
| Percentile-scoring formula cataloging | CFO007_A | Add to Formula Registry, no screen change beyond calling it live |
| Aging-bucket logic de-duplication | DATA004_A ↔ APAR001/002_A | Shared implementation, not a new capability |
| Data-quality signal reaching the eligibility gate | DATA103_A → `func/002/a` (backend only) | Wire existing staleness flags into the eligibility gate's `data_quality` dimension — no new screen, not even new UI on DATA103_A itself |

## Gaps that CANNOT be integrated into an existing screen → belong as a sub-module or link, not a new top-level screen

| Gap | Where it belongs | Reasoning |
|---|---|---|
| Multi-series model execution (VAR, Granger, cointegration) spanning two different source screens' data (e.g. ROE × DSO) | `func/002/a`'s Multivariate tab (already exists, currently registry-only) | No single source screen owns both series — this is definitionally a `func/002/a`-only workflow, already correctly placed there per the approved architecture, not missing |
| Cross-screen provenance-tracked `time_series` sourcing (reading APAR001's own series *automatically* rather than pasting it manually into `func/002/a`) | A **sub-module of the data layer** (a `time_series` resolver service), not a screen | This is backend plumbing — extending the existing data-source taxonomy (per `FINANCIAL_ECONOMETRICS_ARCHITECTURE_SPEC.md` §2) with real cross-screen reads. No new screen; genuinely missing today (Phase A's disclosed scope decision) |
| STATISTICAL_DIAGNOSTICS formula category visibility in `func/001/a`'s catalog UI | `func/001/a`, additive category (already backend-complete, Phase A Deviation 1) | Not missing at the data/logic level — only a frontend catalog-append away |

## Gaps that genuinely require something beyond "link an existing screen" — evaluated against the New-Screen bar (nothing fits AND workflow is independent AND bolting on would hurt architecture)

**None identified that pass this bar today.** Every capability gap surfaced in this audit either
(a) integrates into an existing screen with a small, additive change, or (b) is a data-layer/
backend gap (missing market-data source, `MaxHistory` cap, cross-screen `time_series` resolver)
that no screen — new or existing — can fix by itself. This is the audit's central finding:

> **The system does not need a new screen. It needs its existing Formula Evaluate primitive wired
> up to more callers, its existing panel-length ceiling raised, and a handful of link buttons from
> its best-data screens into the model-execution workspace (`func/002/a`) that Phase A already
> built.**

This directly satisfies the brief's "Critical Architectural Rule" (no 72-screens-plus-72-duplicate-
econometric-screens) — the honest gap analysis, done rigorously, produces *zero* new-screen
recommendations, not because the exercise was cut short, but because the approved architecture
(Formula Registry + Model Registry + `func/002/a` as the single execution surface) was specifically
designed to make new screens unnecessary, and the fleet's actual data maturity (capped at N≤24,
one market-data source short of the GARCH/Fama-French/Variance-Ratio family) doesn't yet justify
building UI for capability the data can't support anyway.

## One genuine infrastructure gap, named for completeness (not a screen, not a sub-module — a prerequisite project)

**Market-data time-series ingestion** (daily/weekly price, return, or factor data) does not exist
anywhere in the 72-screen fleet. This blocks 8 of 23 models (the entire GARCH family, Fama-French,
Variance Ratio) permanently, regardless of any UI or screen work. This is explicitly **out of
scope** for a screen-upgrade audit — it's a data-sourcing decision for the user to make separately,
named here only so it isn't mistaken for a solvable-by-screen-design gap.
