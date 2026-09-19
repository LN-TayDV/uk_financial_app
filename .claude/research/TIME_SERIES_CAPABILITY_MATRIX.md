# TIME-SERIES CAPABILITY MATRIX

Phases 3-4 of the audit brief. Derived from [`ECONOMETRIC_SCREEN_AUDIT.md`](ECONOMETRIC_SCREEN_AUDIT.md).
Levels assigned only where the screen's *actual* data supports them (per the brief's explicit rule:
a chart or a date field alone does not earn TS-1+).

**Level definitions** (as specified): **TS-0** no meaningful time-series capability (static) ·
**TS-1** time-aware (has dates/periods, little analytical function) · **TS-2** descriptive time-
series (trend/growth/change/rolling/historical comparison) · **TS-3** econometric time-series ready
(sufficient frequency+N+quality for real modeling) · **TS-4** model-ready (can support AR/MA/ARMA/
VAR/GARCH today).

**No screen in the fleet reaches TS-4** under the brief's own rule ("only assign when supported by
actual data") — every regular-frequency series tops out at N≤24 quarterly/monthly observations,
below every model's `minimum_observations.hard_floor` except FE-M-001/002/007 (Regression/NLS/ADF),
which are already wired into `func/002/a`, not into these source screens. TS-4 is reachable only
*through* `func/002/a` consuming a screen's series, never inside the source screen itself — this is
precisely the "model execution belongs in `func/002/a`, not duplicated across 10 screens" rule from
Phase 8 of the brief.

> **⚠ CORRECTION (2026-09-01)**: the N figures below (24, 12, 8, 13...) are **UI-displayed mock
> counts, verified to have no real backend behind them** — see
> [`REAL_DATA_READINESS_REASSESSMENT.md`](REAL_DATA_READINESS_REASSESSMENT.md). This table's
> `Level` column (TS-0..TS-4) therefore measures **semantic/domain potential**, re-labeled
> **TS-P0..TS-P4** below to make that explicit, not verified current data readiness. Per the user's
> Part 5/6 instruction, these two questions are now tracked as separate columns: "could this
> business phenomenon be modeled" (TS-P, domain-based, doesn't change with mock-vs-real) vs. "do we
> currently possess eligible real observations" (Actual Readiness — **`UNVERIFIED` for every screen
> in this table today**, since no real historical store has been confirmed for any of them except
> the two backend-only exceptions named in the Reassessment doc).

| Screen | Time Data | Frequency | N | Potential | Level | Recommended Upgrade |
|---|---|---|---:|---|---|---|
| CFO001_A DuPont | Yes | Quarterly | 8 | Medium | TS-2 | Add rolling 4Q avg ROE, feed series into func/002/a for trend-significance test |
| CFO002_A Z-Score | Yes | Quarterly | 12 | Medium | TS-2 | Same — rolling Z, link to func/002/a for AR(1) trend test once N≥20 |
| CFO003_A Capital Budgeting | No (forward-only) | — | — | Low | TS-1 | None — inherently a point-in-time appraisal tool |
| CFO004_A Strategy Cockpit | No | — | — | None | TS-0 | None |
| CFO005_A Debt/Credit Limits | No | — | — | None | TS-0 | None |
| CFO006_A M&A | No | — | — | None | TS-0 | None |
| CFO007_A Benchmark | Yes | Quarterly | 8 | Medium | TS-2 | Trend + peer-relative Δ already partially there; formalize CAGR |
| CFO008_A Growth Planning | No (1-step forecast) | — | — | Low | TS-1 | None — EFN is a formula, not a series |
| CFO009_A Payout Policy | No | — | — | None | TS-0 | None |
| CFO010_A CAPEX | Yes | Quarterly | 8 | Medium | TS-2 | Add Δ/growth columns (currently roll-forward only, no Δ shown) |
| CFO011_A Fundraising History | Yes (irregular) | Event-indexed | varies | Low | TS-1 | Irregular spacing — descriptive only, not econometric-ready |
| CFO101_A WACC/CAPM | No | — | — | High (see note) | TS-0 | **Not the screen's own data** — the *opportunity* is rolling-estimated β sourced from func/002/a (Priority 2 in the Integration Audit), not upgrading CFO101 itself |
| CFO102-104_A (settings) | No | — | — | None | TS-0 | None |
| CF001_A Cash Dashboard | Yes | Weekly | ~4-8 | Low | TS-1 | Too short/volatile for modeling; descriptive trend only |
| CF002_A Cash Forecast | Yes | Weekly | 13 | **High** | TS-2 → target TS-3 | See Phase 13 — strongest upgrade candidate in the fleet |
| CF003_A B03 Statement | Yes | Yearly | 5 | Low | TS-2 | N=5 too small for anything beyond trend display |
| CF004_A FX Hedge | No | — | — | None | TS-0 | None (would need a genuine FX rate time series, which doesn't exist) |
| CF101-103_A (settings) | No | — | — | None | TS-0 | None |
| APAR001_A AR Aging/DSO | Yes | Monthly | **24** | **High** | TS-2 → target TS-3 | Longest series in the fleet; real ADF/AR(1) candidate today via func/002/a |
| APAR002_A AP Aging/DPO | Yes | Monthly | **24** | **High** | TS-2 → target TS-3 | Same as APAR001 |
| APAR003_A Inventory | Yes | Quarterly | 8 | Medium | TS-2 | Standard trend/Δ |
| APAR101_A (settings) | No | — | — | None | TS-0 | None |
| DATA001_A Readiness Matrix | Yes | Quarterly | 10 | Low | TS-1 | Governance time index, not an analytical series |
| DATA002_A BCTC Viewer | Partial | Irregular | varies | Low | TS-1 | Per-import, not enforced-frequency |
| DATA002_B Import | No | — | — | None | TS-0 | None |
| DATA003_A Bank Ledger | Partial | Transaction-indexed | varies | Low | TS-1 | Not a regular-frequency series |
| DATA003_B Import | No | — | — | None | TS-0 | None |
| DATA004_A Open Items | Partial | Due-date indexed | varies | Low | TS-1 | Same as DATA003_A |
| DATA004_B Import | No | — | — | None | TS-0 | None |
| DATA005_A Forecast Drivers | Yes | Weekly | 13 | Medium | TS-2 | Feeds CF002; same upgrade path |
| DATA006_A Bulk Loader | Yes | Quarterly | ≤24 (cap) | **Structural** | TS-1 | **Not itself a modeling target — it is the ceiling that determines every OTHER screen's TS level.** Raising `MaxHistory` is the single highest-leverage data-layer change in the whole system (Phase 10). |
| DATA006_B Import | No | — | — | None | TS-0 | None |
| DATA101-103_A (settings) | No | — | — | None | TS-0 | None |
| CBM000_A Hub | No | — | — | None | TS-0 | None |
| CBM001_A Live Model | Yes (forward) | Model periods | multi-period projection | Low (forward, not historical) | TS-1 | Not applicable — projection engine, not a historical-estimation target |
| CBM002-006_A (viewers) | Yes (cached, static) | varies | varies | Low | TS-1 | Static cache — would need live recompute wiring before any TS upgrade is meaningful |
| CBM101_A (settings) | No | — | — | None | TS-0 | None |
| SYS101,103,104,106_A | No | — | — | None | TS-0 | None |
| SYS102_A Tax Roadmap | Yes (forward) | Yearly | 5 (forward) | Low | TS-1 | Forward roadmap, not historical |
| SYS105_A Period Selector | No | — | — | None | TS-0 | None (structural, not analytical) |
| FORM101_A Variable Registry | No | — | — | None | TS-0 | None |
| FUNC001_A Formula Library | Partial | N/A (array inputs, undated) | varies | Low | TS-1 | Arrays exist but carry no period index — not econometric-ready as-is |
| FUNC002_A Model Workbench | Yes (manual) | User-specified | user-specified | **N/A — this IS the TS engine** | — | Not scored — it is the consumer/execution layer, not a source screen |
| HOME001_A Dashboard | No (aggregates others) | — | — | None | TS-0 | None — by design (Section 8 of the Integration Audit: dashboards display, they don't compute) |
| GOV001_A Certification | No | — | — | None | TS-0 | None |

## Corrected view — Semantic Potential (TS-P) vs. Actual Data Readiness, for the screens this audit relies on

| Screen | TS-P (domain semantic potential, unaffected by mock data) | Actual Data Readiness (verified) | Basis |
|---|---|---|---|
| `APAR001_A`/`APAR002_A` | **TS-P3** (plausible stochastic, autocorrelated business process) | `UNVERIFIED` — no real backend series exists; `InsightService.aparAging()` returns only a current scalar | `REAL_DATA_READINESS_REASSESSMENT.md` |
| `CFO001_A` (DuPont) | TS-P2 (standard ratio trend) | `UNVERIFIED`, but **Level 2-3** on the Data Maturity Model — a real backend method (`dupontRange`) exists and holds seeded demo values, just unwired | Same |
| `CFO002_A` (Z-Score) | TS-P2 | `UNVERIFIED`, same Level 2-3 caveat (`zscoreRange`) | Same |
| `CFO007_A`, `CFO010_A`, `APAR003_A` | TS-P2 | `UNVERIFIED` — no backend method confirmed for these specifically | Same |
| `CF002_A` | TS-P1 at most (forward scenario, not an observed process) — **not TS-P2+, regardless of data reality**, because the underlying object (a projection) is definitionally not a historical series | `NOT_APPLICABLE` — there is nothing to verify; the object being asked about doesn't exist as history by construction | Same |
| `CFO101_A` | TS-P0 for the screen's own data (no time series involved at all — a single point-in-time parameter form); the *rolling-β technique* has real potential but needs data this screen doesn't hold | `NOT_APPLICABLE` for the same construction reason as CF002 | Same |
| `DATA006_A` | N/A — not a modeling target, a governance/intake control | `NOT_APPLICABLE` — verified to have no real ingestion pipeline behind it at all today | Same |

This two-column split is the direct fix for the error the user flagged: a screen can legitimately
score high on TS-P (the business concept is genuinely time-series-shaped) while scoring
`UNVERIFIED` or even `NOT_APPLICABLE` on Actual Readiness (no real data exists, or the object in
question was never a historical series to begin with). The original single-column `Level` conflated
these two questions.

## Summary counts

| Level | Count | Screens |
|---|---:|---|
| TS-0 | 33 | All pure-settings/config screens, dashboards, one-shot appraisal tools |
| TS-1 | 14 | Forward-only roadmaps, irregular/event-indexed data, static cached viewers, undated formula arrays |
| TS-2 | 10 | CFO001/002/007/010, CF002/003, APAR001/002/003, DATA005 |
| TS-3 (target, not yet reached) | 0 today, **3 realistic near-term** | APAR001, APAR002 (N=24, monthly), CF002 (N=13, weekly, already forward-looking) — see Phase 13 |
| TS-4 | 0 | Not reachable by any source screen alone under current `MaxHistory`; reachable only via `func/002/a` |

This distribution — a wide TS-0/TS-1 base, a real but small TS-2 middle, and zero screens at TS-3+
— is the honest empirical answer to Phase 19's maturity-model mapping, expanded in
[`FINANCIAL_ECONOMETRICS_SYSTEM_UPGRADE_PLAN.md`](FINANCIAL_ECONOMETRICS_SYSTEM_UPGRADE_PLAN.md).
