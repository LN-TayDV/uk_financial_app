# System Data Backbone (FINAL)

**Status: RESEARCH — READ-ONLY, NO CODE CHANGED.** Third-pass gate review. Corrects and finalizes
`SYSTEM_CANONICAL_DATA_GRAPH.md` and `SYSTEM_BACKBONE.md` with one new, load-bearing finding: the
dependency ranking in the prior gate ("Settings persistence is the most important dependency") is
**incomplete** — re-examined against the directive's own ranking criteria (leverage, not ease), the
correct answer is **Transaction Capture**, not Settings. See §3.

## 1. Two backbones, confirmed to be real and separate

**Backbone A — SBIZ**: `SbizStore` (JSON-file singleton) → `sbiz-api.ts` (`ajax()`) →
`SBIZ002-005A`. Fully real, live-verified (`19_E2E_USER_JOURNEYS.md`).

**Backbone B — Formula/Analytics/Notification**: `FormulaEvaluateEngine` (real) +
`EconometricsRunStore`/Model Registry (real, honestly gated) + `notification-service-state.ts`
(real mechanism). Independently real, independently verified.

**Where the bridge is missing, precisely**: Backbone B's analytical engines are stateless
calculators — they compute correctly on whatever input they're given, but own no data themselves.
Backbone A is the only place in the app that owns real, persisted, queryable data. **The bridge
that doesn't exist is: nothing outside SBIZ writes real business data into anything Backbone B's
engines could read.** This isn't a wiring bug between two finished systems — it's that Backbone B
has no real *domain* to sit on top of yet, anywhere outside SBIZ. Confirmed: 21 screens call
Backbone B's formula engine (`03_SCREEN_REGISTRY.md`), and every one of them supplies its own
independently-fabricated input, because there is no third backbone (real transactional domain data)
for them to read from instead.

**Strategy per subsystem, per the review directive's §7 test**: `SbizStore`, `FormulaEvaluateEngine`,
`EconometricsRunStore`/Model Registry, `notification-service-state.ts` are all **CONNECT** targets
(real, reusable, just need more callers). `InsightService`'s `aparAging()`/`cfForecast()`/
`covenant()` are **NOT** — they are themselves stubs (confirmed by direct source read,
`SYSTEM_CANONICAL_DATA_GRAPH.md` §1) and must not be treated as reusable real infrastructure. Calling
them "CONNECT" targets would repeat the exact mistake this gate exists to catch.

## 2. Final architecture diagram — every box replaced with the real component, or MISSING

```
CONFIGURATION                    fixtures.py overlay (CFO/Sys, non-durable) / MISSING (CF/APAR/Data/Form)
      ↓
MASTER DATA                      SbizStore (REAL) / MISSING (Company/Customer/Supplier outside SBIZ)
      ↓
TRANSACTION DATA                 MISSING — no Invoice/Receivable/Payable/BankTransaction entity
      ↓                          exists anywhere (TRANSACTION_CAPTURE_GAP_FINAL.md)
VALIDATION                       Ad hoc per-screen (PARTIAL) — no shared validation layer
      ↓
PERSISTENCE                      JSON-file singleton pattern (REAL, proven, 3x) / overlay (FAKE-durability)
      ↓                          / in-memory ffr repos (FAKE-durability, also orphaned)
DOMAIN SERVICES                  SbizStore, InsightService (PARTIAL — periods/certify real,
      ↓                          aging/forecast/covenant are stubs), EconometricsRunStore (REAL)
ANALYTICS ENGINE                 FormulaEvaluateEngine (REAL, 2 dispatch gaps), Model Registry
      ↓                          (REAL, honestly gated), 6 dedicated capital-structure routes (FAKE,
      ↓                          real engine exists elsewhere, T-003)
DERIVED DATA / KPI               REAL when fed real input (SBIZ, Econometrics); fake-input-shaped
      ↙    ↓    ↘                 everywhere else
   TABLE CHART DASHBOARD          REAL mechanism (nts-t-grid/nts-chart/KPI-strip), inherits upstream
   ↓     ↓      ↓                 reality per screen
      REPORT                     FAKE (mislabeled CSV/txt, real-lineage of whatever's on screen)
      ↓
      ALERT                      REAL mechanism, 4/7 codes FAKE content (ALERT_TRUST_FINAL.md)
      ↓
 NOTIFICATION STORE               REAL (`notification-service-state.ts`)
      ↓
     USER
```

## 3. Corrected dependency ranking (challenges the prior gate's conclusion)

The prior gate ranked Settings Persistence as the most important dependency. Re-ranked here against
the directive's own 7 criteria, weighting leverage over cost per its explicit instruction:

| Rank | Dependency | Downstream consumers | Screens unlocked | Analytics unlocked | Fake-paths genuinely eliminated | Centrality | Cost | Rework risk |
|---|---|---|---|---|---|---|---|---|
| **1** | **Transaction Capture** (Invoice/Receivable/BankTransaction) | AR/AP aging (4 screens), Cash Forecast (1-3), Covenant's real ratio inputs, Liquidity's real ratio inputs — **the entire APAR+CF+part-of-CFO cluster** | ~6-8 | AR/AP aging, DSO/DPO, Cash Forecast, Liquidity, Covenant (partial) — 5 of the 12 named analytics capabilities | **Fully** — this is the only fix that makes these 5 capabilities genuinely real, not just de-duplicated | **Highest** — this is the entity every stub method in `InsightService` was built anticipating | High | Medium (new domain, but follows the proven `SbizStore` shape) |
| 2 | Settings Persistence (WACC specifically) | 4 screens (`CFO001,003,004,006A`) | 4 | WACC-dependent valuation/capital-budgeting calcs | Fully, for WACC specifically — no transaction-capture blocker exists for this one | Medium — narrower reach, CFO-module-only | Low | Low |
| 3 | Settings Persistence (the other 14 settings screens) | Mostly 0-1 real consumers each (`06`'s ORPHAN findings) | Up to 14, but low value per screen | Minimal (Sys/Form/Data settings have no confirmed analytics consumer at all) | Partial (fixes CRUD-honesty, doesn't unlock new analytics) | Low | Low | Low |
| 4 | Real report engine | 0 new screens (inherits whatever's already real) | 0 | 0 | 0 (labels only) | Low | Medium | Low |

**Why the correction**: the prior gate's ranking implicitly weighted implementation cost (#6 in the
directive's own list) more heavily than centrality/leverage (#1-5), which the directive explicitly
says not to do. Re-ranked strictly by leverage, Transaction Capture wins because it is the one
dependency that would make the app's **highest-visibility, highest-risk cluster** (the exact 4
alerts flagged P0 in `ALERT_TRUST_FINAL.md`) genuinely real, not just less duplicated — no amount
of Settings-tier work touches that cluster at all.

**This does not mean start with Transaction Capture as the literal first commit** — see
`FINAL_IMPLEMENTATION_ORDER.md`'s Phase 0/1 split: the P0 alert-honesty fix (T-001, unaffected by
this ranking, purely a severity/label change) and the Settings/WACC slice remain valuable,
low-risk, immediate parallel work. The correction is about **which dependency the FIRST NEW
vertical slice should prove**, not about discarding cheaper, still-valuable work.
