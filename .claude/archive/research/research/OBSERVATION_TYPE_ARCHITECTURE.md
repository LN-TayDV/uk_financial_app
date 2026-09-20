# OBSERVATION TYPE ARCHITECTURE

**Status: REFERENCE ARCHITECTURE — NO CODE.** Defines the classification every data element in the
system (real or future) must be tagged with, per the user's Part 3/4 requirement, so that
"a series of numbers" is never treated as one undifferentiated thing. This directly prevents the
error found in `REAL_DATA_READINESS_REASSESSMENT.md`: `CF002_A`'s 13-week array and `APAR001_A`'s
24-month array were both loosely called "time series," but they are structurally different classes
of data — one is a self-generated forward scenario, the other is a hand-authored illustrative
stand-in for a not-yet-captured historical process. Treating them the same is exactly what let the
mock-data error happen.

## Part 3 — Observation Type Classification

| Type | Definition | Examples found in this audit | Can it be used to *fit* (estimate) a model? |
|---|---|---|---|
| **OBSERVED** | A value actually measured/recorded at a point in the past, from a real external process (a transaction, a statement filing, a market print) | *None verified as real production data yet* — the intended eventual content of `InsightService`'s period store once fed real BCTC | **Yes — this is the only type a model should ever be fit to.** |
| **DERIVED** | Computed deterministically from OBSERVED values via a known formula | Financial ratios (DSO, ROE, Z-Score) — *derived, once their OBSERVED inputs are real* | Yes, but only once its OBSERVED inputs are real — a DERIVED value computed from mock OBSERVED inputs is still mock |
| **ESTIMATED** | The output of a statistical model fit to OBSERVED (or DERIVED-from-OBSERVED) data — carries uncertainty (standard errors, confidence) | `func/002/a`'s OLS coefficients, AR(1) parameters (once real) — Model Run Record outputs | N/A — this is model *output*, not model *input* (feeding an ESTIMATED value back into another model as if it were OBSERVED would silently compound uncertainty without saying so — a future guardrail to keep in mind, not yet a concrete gap) |
| **FORECAST** | A point prediction for a future period, produced either by a model (statistical forecast) or by a rule (deterministic projection) | CF002's 13-week cash path (rule-based/deterministic FORECAST, confirmed — see below), a future AR(1) forecast of DSO (statistical FORECAST, once real) | **No — a forecast is an output, never an input to fit a model on.** This is the exact rule CF002_A violated in the original audit's over-eager classification. |
| **SCENARIO** | One of several alternative FORECASTs under different assumptions, not a single best estimate | CF002's "Cơ sở / Lạc quan / Thận trọng" three scenarios, CFO003's Monte Carlo paths | Same as FORECAST — never a fitting input |
| **ASSUMPTION** | A value a user asserts rather than measures or estimates, used as a model/formula parameter | CFO101's manually-typed β, CFO004's WACC inputs, CBM101's 18 live assumptions | Never a fitting input; can be a formula *parameter* (that's what Formula Evaluate is for) |
| **CONTRACTUAL / DETERMINISTIC** | A value fixed by an external agreement or schedule, not subject to randomness at all | DATA005_A's loan repayment schedule, recurring-expense drivers feeding CF002 | **Never appropriate to model statistically** — there is no stochastic process to estimate; treating a loan schedule as an AR(1) candidate would be a category error regardless of sample size (the exact critique applied to part of CF002's driver data in the Architecture Challenge Review) |

## Part 4 — Temporal Semantics

Two orthogonal classifications every data element needs, kept separate because they answer
different questions (*what kind of thing is this* vs. *how often does it recur*):

### Structural type
| Type | Definition | Examples |
|---|---|---|
| **STATIC** | No time dimension at all | Entity profile fields (`SYS101_A`), locale settings |
| **EVENT** | Occurs at an irregular, business-triggered moment, not a fixed cadence | Fundraising rounds (`CFO011_A`), invoice due dates (`DATA004_A`) |
| **PERIODIC** | Recurs on a fixed cadence but is evaluated once per occurrence, not accumulated as a series in the UI | Tax-rate roadmap entries (`SYS102_A`) |
| **TIME SERIES** | A genuine ordered sequence of period-indexed OBSERVED (or DERIVED-from-OBSERVED) values, intended for trend/model use | The *intended* future state of DuPont/Z-Score/DSO panels once real — **not** their current mock state |
| **SNAPSHOT** | A single current-state read, no history retained | `CF001_A`'s cash dashboard (confirmed weekly figures are a live read, not an accumulating history) |
| **FLOW** | A quantity measured *over* a period (revenue, cash movement) | DT/LNST (income-statement flow fields) |
| **STOCK** | A quantity measured *at* a point in time (balance) | TS/VCSH/NO (balance-sheet stock fields) |

### Frequency
`Daily` (none in the fleet today — the market-data gap) · `Weekly` (CF002's forward scenario;
would apply to real cash actuals once captured) · `Monthly` (APAR001/002's intended DSO/DPO
cadence) · `Quarterly` (the BCTC-native cadence — DuPont, Z-Score, CAPEX, inventory, B03) ·
`Annual` (SYS102's tax roadmap) · `Irregular`/`Event-driven` (DATA003/004's ledger/open-items,
CFO011's funding rounds).

## Why this taxonomy is a first-class architecture requirement, not documentation nicety

The eligibility gate (`func/002/a`, Phase A) already has a `variable_shape` dimension
(`level`/`return`) — this taxonomy is a **strict superset** that should extend it once real data
sourcing (Phase E of the prior roadmap) is built: a `time_series` data-source reference should
carry its Observation Type and Structural Type as metadata, and the eligibility gate's existing
`transformation_validity` / `stationarity_precondition` dimensions should refuse to accept
`FORECAST`, `SCENARIO`, `ASSUMPTION`, or `CONTRACTUAL` types as model-fitting input outright,
independent of whatever sample size or frequency check they might otherwise pass. This is a
concrete, scoped enhancement to name for a future phase (not implemented now, per the current
Implementation Gate) — it is the structural fix that makes the CF002-style error architecturally
prevented rather than merely caught by manual review next time.
