# DATA PROVENANCE AUDIT

**Status: AUDIT ONLY — NO CODE.** Phase 4 of the audit — the central distinction this entire audit
round exists to enforce: **REAL CODE ≠ REAL DATA.** A service can be genuinely, verifiably real as
*executable logic* while everything it operates on is seeded, mocked, or fabricated. Every
capability from [`BACKEND_CAPABILITY_INVENTORY.md`](BACKEND_CAPABILITY_INVENTORY.md) is scored on
both axes independently below — never collapsed into one "REAL" verdict.

## Provenance classification, applied capability-by-capability

Per [`OBSERVATION_TYPE_ARCHITECTURE.md`](OBSERVATION_TYPE_ARCHITECTURE.md)'s taxonomy
(OBSERVED/DERIVED/ESTIMATED/FORECAST/SCENARIO/ASSUMPTION/CONTRACTUAL), extended here with **SEEDED**
(a value hardcoded by a developer to look like OBSERVED data, served through real code) as the
single most common provenance class found in this codebase.

| Capability | Code reality | Data provenance | Combined, honest verdict |
|---|---|---|---|
| `func.dom.formula` (510+9 formulas) | **REAL** — genuine closed-form computation, verified via known-answer pytest | Depends entirely on caller-supplied `params` — the engine itself has **no** provenance of its own; it's a pure function | **Capability = REAL. Data provenance = CALLER-DEPENDENT** — the engine cannot be blamed or credited for what feeds it; every one of the 14 MIXED screens feeds it SEEDED params |
| `func.dom.econometrics` (23-model registry, OLS/NLS/ADF real) | **REAL** — verified via known-answer tests + live browser | User-typed at request time — **ASSUMPTION-class input, not OBSERVED**, but honestly disclosed as such (Phase A's manual-entry scope decision, labeled) | **Capability = REAL. Data provenance = USER-SUPPLIED, HONESTLY LABELED** — the one capability in the repo where provenance and disclosure match |
| `func.app.insight.InsightService` (`dupontRange`, `zscoreRange`) | **REAL** — genuine period-filter/sort/compute logic, real `DupontCalculator`/`ZScoreCalculator` domain functions underneath | `seedDemo()` — hardcoded in Python source, **SEEDED**, though genuinely period-indexed (not a single scalar) | **Capability = REAL. Data provenance = SEEDED.** Confirmed, matches the user's own accepted classification from the prior round. |
| `InsightService.aparAging()` | **REAL** method, but structurally returns only a current-period scalar | `_newApar()` — **SEEDED**, and structurally **not even a series** regardless of provenance | **Capability = REAL but narrow. Data provenance = SEEDED, single-point.** Cannot become a time series without a code change first, not just a data change. |
| `InsightService.cfForecast()` | **REAL** accumulation logic (`bal = bal + thu - chi`) | `_newCf()` — **SEEDED** thu/chi assumptions, and the *output itself* is structurally **FORECAST**, not OBSERVED, by construction | **Capability = REAL. Data provenance = SEEDED input, FORECAST output** — cannot ever become OBSERVED data no matter how the seed is replaced, because the method computes a projection, not a history |
| `InsightService.covenant()` | **REAL** passthrough | `_newCovenant()` — **SEEDED**, single current-state snapshot, not period-indexed at all | **Capability = REAL. Data provenance = SEEDED, non-temporal.** |
| `ffr.app.cashflow` DDD stack | **REAL** — genuine layered domain logic, real period arithmetic and running-balance computation | `Fake*Repository` seeded via a bit-exact Java-`Random`-parity PRNG, keyed by string hashcode | **Capability = REAL, sophisticated. Data provenance = SEEDED (algorithmically, not hand-typed — a distinct sub-class worth naming: PROCEDURALLY-SEEDED).** In-memory only, resets on process restart — even the seed doesn't persist. |
| `func.ws.formula`'s capital-structure/scenario routes (6 endpoints) | **MOCK** — literal hardcoded stub math in the router itself, despite a real engine existing right next to it | N/A — the "computation" itself is fabricated, not just its input | **Capability = MOCK. Data provenance = N/A (fabricated at the compute layer, not just the data layer)** — the one case in this audit where the fabrication happens one layer higher than usual |
| `func.ws.cbm`'s `/runtime/*` | **SEED_DATA** — real file-read logic, zero computation | Static JSON bundle files, Excel-extracted (`"extractedAt": "2026-08-09"`) | **Capability = thin passthrough. Data provenance = SEEDED-FROM-REAL-SOURCE-DOCUMENT** — a genuinely distinct, more credible sub-class: these bundles were extracted from an actual Excel financial model, not invented from nothing, even though they're static and unwired to any live source now |
| `func.ws.cbm`'s `/extract` | **REAL** — genuine `openpyxl` xlsx parsing on real uploaded input | Whatever the user uploads — genuinely **OBSERVED**, if used | **Capability = REAL. Data provenance = OBSERVED (conditional on real use)** — structurally the second-strongest finding in the repo after `func/002/a`, undermined only by having zero frontend caller (PATH-G) |
| The 14 MIXED screens' local seed params (DuPont components, WACC inputs, Merton DD inputs, etc.) | N/A — these are pure data, not code | Hardcoded literals, explicitly commented in several cases as illustrative ("KHÔNG bịa lại" labels notwithstanding — the label asserts internal consistency with a BA spec, not real-world observation) | **Data provenance = SEEDED**, uniformly, across all 14 |
| The 46 pure-mock screens' data | N/A | Hardcoded literals or generator functions | **Data provenance = MOCK** (no claim of realism attempted, unlike SEEDED which at least tries to look plausible) |

## The REAL CODE ≠ REAL DATA rule, stated as a standing audit principle

**No future document in this codebase's history should describe a capability as "production-ready"
or "real" based on code review alone.** Every classification above required checking **both**
questions independently:
1. Does this code, given real input, compute a correct and meaningful result? (Code Maturity)
2. Is the input it currently receives actually real? (Data Maturity)

A "yes" to (1) says nothing about (2), and the reverse also holds (`func/002/a`'s user-entered data
is genuinely real input to a real engine, satisfying both — proving the two axes are independent,
not that one implies the other). This is formalized as Axis 1 (Code Maturity) and Axis 3 (Data
Maturity) in [`BACKEND_FRONTEND_COVERAGE_MATRIX.md`](BACKEND_FRONTEND_COVERAGE_MATRIX.md).

## Summary counts

| Data provenance class | Count of capabilities/screens |
|---|---:|
| OBSERVED (conditional on real use — capability exists, not yet exercised with real data) | 1 (`func/ws/cbm`'s `/extract`) |
| USER-SUPPLIED, honestly labeled | 1 (`func/002/a`) |
| SEEDED (hand-authored, period-indexed, real store) | 2 (`InsightService.dupontRange`/`zscoreRange`) |
| SEEDED (hand-authored, single-scalar or non-temporal) | 3 (`aparAging`, `covenant`, and by extension most of `func.ws.cfo`'s settings passthroughs) |
| PROCEDURALLY-SEEDED (algorithmic, PRNG-based) | 1 cluster (`ffr.app.cashflow`) |
| SEEDED-FROM-REAL-SOURCE-DOCUMENT (static, Excel-extracted) | 8 screens (`cbm/000-006,101`) |
| SEEDED, local to a screen (the MIXED pattern's params) | 14 screens |
| MOCK (no realism attempted) | 46 screens |
| N/A — fabricated at the compute layer, not the data layer | 6 endpoints (`func.ws.formula`'s scenario stubs) |
| Reference/out-of-scope | 15 screens (`demo/*`) |

**Not one dataset in the entire 72-screen fleet is currently OBSERVED in active use.** The closest
candidates — `func/002/a`'s user-entered series and `func.ws.cbm`'s `/extract` — are both real
*capabilities* for accepting OBSERVED data, neither of which has been exercised with a real dataset
yet. This is the provenance audit's single, unambiguous headline finding.
