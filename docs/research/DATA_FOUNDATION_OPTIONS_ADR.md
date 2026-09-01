# DATA FOUNDATION OPTIONS — ADR

**Status: ARCHITECTURE DECISION — NO CODE.** Phase 7 + 10 of the audit, plus Option E and the
Horizontal-vs-Vertical question added mid-round. This is the terminal decision document for the
Backend↔Frontend Capability & Provenance Audit — synthesizes every prior document in this round.

## Priority Opportunity Matrix (Phase 10)

Scored per the user's explicit rule: **existing real capability + high screen impact + low
integration complexity** beats "most advanced/interesting capability."

| Opportunity | Existing Capability | Missing Link | Real Data? | Screens Impacted | Complexity | Priority |
|---|---|---|---|---|---|---|
| Wire `gov/001/a` to `certify()`/`reopen()` | `InsightService.certify/reopen` — real, tested, **MATCH**-verdict contract | One screen's API calls | No (state mechanism, not historical data) | 1 (but a structurally important one — every other screen's `certStatus` display depends on this being real) | **Low** | **P1** |
| Fix `func.ws.formula`'s 6 stub endpoints | `FormulaCalculationAppService`'s real, wired, unused methods | Router calls its own stub instead of the real method | No (still formula computation, not historical data) | Backend-only fix; frontend already calls the (currently-fake) path correctly, so this is a **zero-frontend-risk** change | **Low** | **P1** |
| Fix `cbm/*`'s self-duplicate | `func.ws.cbm`'s `/runtime/*`, serving identical JSON | 8 screens read the static file instead of the API | No (same seed content either way) | 8 | **Low** | **P2** (cosmetic/architectural cleanliness, not urgent) |
| Wire `cfo/102,103/a` to `covenant()` | Real, `MATCH`-verdict | Two screens' API calls | No | 2 | **Low** | **P2** |
| Wire `cfo/001,002/a` to `dupontRange()`/`zscoreRange()` | Real, `MATCH`/`PARTIAL_MATCH`-verdict, period-indexed | Two screens' API calls + provenance labeling | No — still `SEED_DEMO`, per the already-accepted classification | 2 (+ `home/001/a` indirectly, if it's later wired too) | Low-Medium | **P2** |
| Label all 14 MIXED screens' provenance | None needed — a shared UI component | The labeling component itself doesn't exist yet | N/A (transparency fix, not a data fix) | 14 | **Low** | **P1** (cheap, high honesty-value, zero architecture risk) |
| **Extend `aparAging()` into a real period-indexed DSO/DPO series + wire APAR001/002** | Partial — `InsightService`'s pattern (`PeriodFact`, range methods) is proven and reusable, but this specific series doesn't exist yet | A real, scoped backend method (new) + real capture path for the underlying AR ledger data over time | **This is the one opportunity that could produce genuinely OBSERVED data** | 2 directly (`apar/001,002/a`), 1 indirectly (`func/002/a`, as the first real econometric consumer) | **Medium** | **P1 — highest strategic priority despite being more expensive than the P1 quick wins above, because it's the only path to real data** |
| Build a unified ingestion/storage layer for all screens | None — greenfield | Everything | Eventually, broadly | All 72, eventually | **High** | **P3 — deferred until the APAR vertical slice validates what such a layer actually needs to look like** |
| Wire remaining `MISMATCH`/`MISSING` screens (`cfo/101/a`'s β, `cfo/003/a`'s Monte Carlo, GARCH-family consumers) | None | A market-data source that doesn't exist anywhere | No | Multiple, but contingent | **High**, and blocked regardless of effort | **P4 — not actionable until a separate market-data decision is made** |

## Option comparison

| Option | Architectural Value | Real Data Value | Risk | Implementation Cost | Reusability | Mock Elimination | Econometric Readiness |
|---|---|---|---|---|---|---|---|
| **A — Wire existing orphan backends** | Medium-High | **Low** (targets are `SEED_DEMO`, not real) | Low | Low | Medium | Medium (~9 duplicate-logic fixes) | Low (doesn't touch the actual econometric targets) |
| **B — Build unified ingestion/storage first** | High (eventually) | High (eventually) | **High** (designed before any real usage pattern validates it — textbook premature abstraction) | High | High, *if* the design turns out right | High, eventually, slow to start | High, eventually |
| **C — Replace FE mocks with BE seed data broadly** | Low-Medium | **None** — seed is still not real | Medium (tempts forcing `MISMATCH` integrations, exactly what `DATA_CONTRACT_GAP_ANALYSIS.md` warns against) | Medium | Low | Superficial — moves the illusion, per the already-accepted `InsightService` finding, rather than removing it | None |
| **D — Hybrid incremental migration** | Medium-High | Low-Medium | Low-Medium | Low, spread over time | Medium | Medium, cumulative | Low near-term |
| **E — Vertical Slice Migration** | **High** | **High — the only option that produces real OBSERVED data anywhere in the system** | Medium (contained blast radius — one domain) | Medium | **High** — becomes the proven, replicable template for every other domain | Direct, for the chosen domain | **High, for the chosen domain — closes the entire audit's original purpose** |

## Horizontal-first vs. Vertical-first vs. Hybrid

| Criterion | Horizontal-first | Vertical-first (Option E) | Hybrid (E + cheap Option-A wins in parallel) |
|---|---|---|---|
| Learning speed | Low — no real feedback until broad infrastructure is finished | High — one real case validates or invalidates assumptions immediately | High |
| Architecture risk | **High** — infrastructure designed for 72 screens' needs before any one of them is proven real (premature abstraction) | Low — small, contained blast radius | Low-Medium |
| Mock elimination | Broad but shallow (labels/wiring across many screens, none reaching real data) | Narrow but genuine (one domain reaches real `OBSERVED` data) | Both — narrow-genuine plus broad-shallow |
| Reuse | Uncertain — built before any usage pattern is validated | **High** — the vertical slice becomes the template every other domain copies | High |
| Time to first real value | Slow | **Fast** | Fast (both tracks deliver quickly, independently) |
| Risk of premature abstraction | **High** | Low | Low |
| Migration complexity | High (touches everything at once) | Low (one domain) | Low-Medium |

**Verdict: Vertical-first, via Option E, wins decisively on the criteria that matter most for this
audit's actual goal** (real econometric readiness) **and on architecture risk** (premature
abstraction is a real, named danger the user was right to ask about). Pure horizontal-first is
rejected. The recommendation is the **Hybrid** row — not because it hedges, but because the cheap
Option-A wins (`gov/001/a`, the formula stub fix, provenance labeling) are genuinely independent of
the vertical slice, cost almost nothing, and shouldn't wait for it.

## Final Decision

**Adopt Option E (Vertical Slice Migration), with the P1 low-cost Option-A items run in parallel,
not as a substitute.**

**The chosen vertical slice: Accounts Receivable / DSO**, specifically `apar/001/a` (and, once
proven, `apar/002/a`'s DPO by direct replication of the same pattern). Chosen because it uniquely
satisfies every criterion simultaneously verified across this entire two-round audit:
- **Business value**: confirmed real and clear (`SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md` — a
  genuine, decision-relevant question: "is our collections behavior changing?")
- **Domain semantic potential**: confirmed genuinely stochastic/autocorrelated
  (`REAL_DATA_READINESS_REASSESSMENT.md` §6)
- **Architecture fit**: `InsightService`'s `PeriodFact`/range-method pattern is proven, real, and
  directly extensible to this exact need (`INSIGHT_SERVICE_DEEP_AUDIT.md`)
- **Econometric engine readiness**: FE-M-001/002/007 already real (Phase A); FE-M-004 (AR(1)) is
  Model-Registry-specified and waiting only on real data, not new architecture
  (`FINANCIAL_ECONOMETRICS_SYSTEM_UPGRADE_PLAN.md`)
- **Contract status**: honestly a `MISMATCH` today (`aparAging()` returns a scalar, not a series) —
  meaning the vertical slice's *first real task* is exactly the scoped backend extension already
  identified, not a leap into the unknown

**The vertical slice chain to build** (still no code — this names the chain the next implementation
round, once separately approved, should follow):
```
Real AR ledger data capture (over time — this cannot be shortcut; requires deciding how/where
  monthly-realized AR balances get captured, likely via data/002_A or data/004_A's existing
  but currently-orphaned import path)
        ↓
Extend InsightService with a real period-indexed DSO/DPO series method (new, scoped)
        ↓
Wire apar/001/a to it, replacing the mock seed, with explicit provenance labeling throughout
  the transition (never silently "upgrading" a mock display to look real)
        ↓
Accumulate real periods over real elapsed time (no shortcut exists)
        ↓
Once enough real periods exist to clear func/002/a's eligibility gate: link apar/001/a → func/002/a
  → real AR(1)/ADF estimation on genuinely OBSERVED data — the first such result in this system's
  history
```

**What this explicitly does NOT authorize**: no fake historical data, no lowering of
`minimum_observations` floors to force early eligibility, no premature unified ingestion layer for
all 72 screens, no wiring of `MISMATCH`/`MISSING`-verdict screens as if they were `MATCH`. The P1
Option-A items (gov/001, formula stub fix, provenance labeling) may proceed in parallel as
independent, low-risk, already-fully-specified cleanups — everything else in the Priority
Opportunity Matrix stays at its stated priority tier, unstarted, pending future separate approval.

---

**Per the Implementation Gate: this concludes the Backend↔Frontend Capability & Provenance Audit.**
No code, no `InsightService` wiring, no mock replacement, no new API, no refactor follows from this
document. Awaiting review of the full document set — the System Map, the Broken Connections
(Path A-G), the True Data Maturity (4-axis matrix), and this Recommended Migration Strategy —
before any implementation begins.
