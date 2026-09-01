# MOCK ELIMINATION STRATEGY

**Status: AUDIT ONLY — NO CODE.** Phase 8. Not a big-bang rewrite, per the user's explicit
instruction — mock data is classified by *why it exists*, and each class gets its own disposition.
Not every mock needs to disappear; several serve a legitimate purpose and should be **kept, but
explicitly labeled and isolated**, exactly as instructed.

## Type classification

| Type | Definition | Disposition | Instances found |
|---|---|---|---|
| **TYPE A — Pure visual placeholder** | Exists only to make a UI component non-empty during development; carries no claim of business meaning | **KEEP** | `demo/*` (15 screens) — explicitly a UI-pattern reference catalog, correctly mock by design |
| **TYPE B — Demo domain data** | Plausible-looking business numbers, hand-authored to demonstrate a screen's intended behavior, with no backend path | **QUARANTINE** (keep functioning, but make its mock status visible in the UI, not just in source comments) | The 46 pure-mock screens (`cfo/010,011,102-104`; `cf/001,003,004,101-103`; `data/001-006,101-103`; `sys/101-106`; `form/101`; `gov/001`; `apar/003,101`) |
| **TYPE C — Mock replacing an existing backend capability** | A screen independently reimplements logic that a real backend service already provides | **MIGRATE** (wire to the real service — this is the lowest-risk, highest-value category, since the target already exists and is tested) | `cf/002/a`↔`cfForecast()`, `cfo/102,103/a`↔`covenant()`, `apar/003,101/a`+`data/004/a`↔`aparAging()`, `data/003/a`↔`liquidity()`, `gov/001/a`↔`certify()/reopen()`, `cbm/*`↔its own `/runtime/*` router, and the inverse case: `func.ws.formula`'s 6 stub endpoints↔`FormulaCalculationAppService` |
| **TYPE D — Temporary synthetic data for an unfinished data source** | Stands in for a real data source that genuinely doesn't exist yet anywhere (not even as a backend seed) | **KEEP, but flag as blocked** (nothing to migrate to until a market-data or weekly-cash-actuals capture project is scoped) | `cfo/101/a`'s β assumption, `cf/002/a`'s underlying weekly-actuals gap (distinct from the `cfForecast()` migration above — the *scenario logic* can migrate to the real backend today; the *historical basis* for a future real forecast cannot, because it doesn't exist anywhere yet) |
| **TYPE E — Test fixture** | Data specifically shaped for automated test assertions (not this audit's concern — screen-level UI mock, not test fixture) | **KEEP** | None found conflated with UI mock in this audit — the codebase's real test fixtures (pytest `tests/`, VM test files) are correctly separate from the screen-level mock data audited here |

## The 14 MIXED screens — a distinct disposition, not covered by A-E cleanly

These don't fit neatly into Type B (their formula computation is real) or Type C (they don't
duplicate a backend capability — they correctly call the real Formula Evaluate API). Their issue is
narrower and different: **the mock is in the *input parameters*, and the result is presented with
no provenance label distinguishing "computed from real data" from "computed from a mock fallback
after the network call failed."** Disposition: **MIGRATE the input parameters** where a real
backend counterpart exists (the 3-4 screens with an `InsightService` equivalent — `cfo/001,002/a`
and `apar/001,002/a`), **QUARANTINE with explicit labeling** everywhere else (add a visible
"tham số minh hoạ, chưa có dữ liệu thật" badge next to the result, matching the disclosure
principle already established for `func/002/a`'s manual-entry mode).

## Sequencing (small, reviewable batches, not a rewrite)

1. **TYPE C migrations first** — lowest risk, real targets already exist and are tested
   (`InsightService`'s methods, `certify()/reopen()`, `FormulaCalculationAppService`'s 6 unused
   methods, `func.ws.cbm`'s own API). Each is a single screen (or single router, for the formula
   case) pointed at an existing endpoint instead of local logic — no new backend code needed for
   most of these.
2. **MIXED-screen provenance labeling** — a shared UI treatment (one small component/pattern),
   applied to all 14 screens, independent of any data migration — pure honesty, zero risk.
3. **TYPE B quarantine labeling** — same shared UI treatment extended to the 46 pure-mock screens,
   lower urgency since there's no live network call to mislabel, but still worth doing for
   consistency once the pattern exists.
4. **Everything else (Type A, D, E)** — no action required.

This sequencing directly answers the "not a big-bang rewrite" requirement: step 1 alone
(Type C migrations) closes 9+ of the audit's most concrete findings using only already-existing
backend code, and step 2 (labeling) is a single shared component reused everywhere rather than
72 individual fixes.
