# Analytics Canonicalization Plan

**Status: RESEARCH — NO CODE CHANGED.** Supersedes `09_ANALYTICS_ENGINE_AUDIT.md` §4's "connect,
don't build" framing with the correction from `SYSTEM_CANONICAL_DATA_GRAPH.md` §1.

## Corrected finding, restated precisely

`InsightService.aparAging()` / `.cfForecast()` / `.covenant()` are hardcoded-stub methods
(`_newApar()`/`_newCf()`/`_newCovenant()`, self-flagged `"stubApp": True`), not real computations
with zero callers. `.liquidity()` is genuinely partial (real math, but the `PeriodFact` data it
would run on is itself never populated by any called import path). **This means "connect the 4
duplicate screens to `InsightService`" is a CANONICALIZE move (reduce 5 fake sources to 1), not a
CONNECT-to-something-real move.** Both are worth doing, in this order, for a reason stated below —
conflating them would misrepresent progress.

## Per-capability canonicalization table

| Capability | Current reimplementers | Real algorithm exists? | Real data source exists? | Classification |
|---|---|---|---|---|
| AR/AP aging, DSO/DPO | `APAR001A`, `APAR002A`, `APAR003A`, `DATA004A` (4 independent) + `InsightService.aparAging()` (a 5th, stub) | YES — Formula `#17`/`#19` (real, used correctly by 2 of 4 screens already) | **NO** — no real invoice/transaction entity exists anywhere in this app | **CANONICALIZE** (5→1 fake source) now; **IMPLEMENT** (real invoice capture + real aging computation) later, blocked on Input/CRUD phases for a transaction entity that doesn't exist yet |
| Cash forecast | `CF002A` + `InsightService.cfForecast()` (a 2nd, stub) | Partial — no dedicated forecast formula in the catalog, `CF002A`'s own scenario-multiplier logic is the closest thing to an "algorithm" and is itself ad hoc | **NO** — no real bank-transaction entity exists | **CANONICALIZE** now (make `InsightService.cfForecast()` the one seed, stop `CF002A` computing its own); **IMPLEMENT** later |
| Covenant | `CFO002A` (own hardcode) + `CFO102A` (`MOCK_COVENANTS`, a 2nd, unread) + `InsightService.covenant()` (a 3rd, stub) | YES — the covenant ratios themselves (ICR/DSCR/Debt-EBITDA) are standard, could be computed from real financials once those exist | **NO** — same blocker | **CANONICALIZE** (3→1) now, and additionally wire `CFO102A`'s settings screen as the actual editor of that one canonical seed (closing the `DISCONNECTED_CONFIGURATION` finding from `06` at the same time) |
| Z-Score | `CFO002A`'s inline weights | YES — catalog `#256`/`#257`, real, unused | N/A (weights are constants, not a data-source problem) | **CONNECT** — this is the one case in this table where the real thing already exists and just needs to be called; no data-source blocker |
| Break-even (project-level, 3 variants) | `CFO003A`'s inline arithmetic | NO — not cataloged | N/A (inputs are project-specific, already typed by the user on this screen) | **IMPLEMENT** (register 3 new Formula IDs), then **CONNECT** `CFO003A` to them |
| WACC/capital-structure input | `CFO001/003/004/006A` (4 independent), `CFO101A` (the intended, real-within-session owner) | YES — `#88`, already correctly shared | Partially — `CFO101A`'s saved value is real within a process lifetime (`fixtures.py` overlay) | **CONNECT** (4 screens should read `CFO101A`'s value instead of their own copy) + **REPAIR** (`CFO101A`'s own persistence needs to survive a restart, per Phase B of `22_IMPLEMENTATION_PLAN.md`) |
| Capital-structure/scenario optimization | `func/ws/formula/formula_web_service.py`'s 6 dedicated routes (hardcoded stub) vs. the real engines reachable via generic `/evaluate` | YES — real, already wired into `FormulaCalculationAppService` | YES (caller supplies it) | **REPAIR** (point the dedicated routes at the existing real engine — the cheapest, lowest-risk item in this whole document, backend-only, zero frontend change) |

## The corrected target architecture (fan-out diagram, per the review directive's requested shape)

```
                    CANONICAL ANALYTICS ENGINE
              (Formula Registry + Econometrics Registry)
                             │
              ┌──────────────┼──────────────┐
              ↓              ↓              ↓
         WACC (#88)     DSO/DPO (#17/19)   Z-Score (#256/257)
              │              │              │
    ┌─────────┼───────┐      │              │
    ↓         ↓       ↓      ↓              ↓
CFO001A   CFO003A  CFO006A  APAR001A     CFO002A (fix: stop
    │         │       │       │              inline weights)
    └─────────┴───────┴───────┴──────────────┘
                       ↓
              (all read CFO101A's real
               WACC-input seed, not
               their own local copy)
                       ↓
                  Dashboard/KPI
                       ↓
                  Report (once real)
                       ↓
                     Alert
```

**NOT the current architecture** (per-screen independent algorithm/input duplication):
```
CFO001A → own mock input → #88          APAR001A → own mock aging
CFO003A → own mock input → #88          APAR002A → own mock aging
CFO006A → own mock input → #88          APAR003A → own mock aging
                                         DATA004A → own mock aging
                                         InsightService → own mock aging (a 5th copy, uncalled)
```

## Sequencing (feeds `22_IMPLEMENTATION_PLAN.md` Phase G/L)

1. **REPAIR** the capital-structure/scenario dedicated routes (cheapest, zero dependency, do first).
2. **CONNECT** `CFO002A`'s Z-Score to catalog `#256`/`#257` (cheapest real-data win, no backend
   change needed — this is a documented pending BA decision though, per `09`§3, needs a decision
   before code, not purely engineering).
3. **CONNECT** `CFO001/003/004/006A` to `CFO101A`'s real (session-durable, pending Phase B's
   durability repair) WACC seed instead of their own copies.
4. **CANONICALIZE** covenant (3→1) and wire `CFO102A` as its real editor.
5. **CANONICALIZE** AR/AP aging (5→1) and cash forecast (2→1) — reduces duplication and gives a
   single injection point for real data later, but does **not** make the data real; label the UI
   honestly during this interim state (see `ALERT_TRUST_RECONSTRUCTION.md`).
6. **IMPLEMENT** real transaction-capture entities (invoices, bank transactions) — the actual fix
   for items 5's underlying fakeness — sequenced after Input/CRUD phase work, not before.
