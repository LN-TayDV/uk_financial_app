# BACKEND ↔ FRONTEND COVERAGE MATRIX

**Status: AUDIT ONLY — NO CODE.** Phase 6, plus the user's mid-round 4-axis requirement (Axes 1-3
requested originally as a single 0-5 score; the user's follow-up correctly replaced that with four
independent axes to prevent exactly the "collapse to REAL" error already made once this session).
**The single 0-5 score originally specified in Phase 6 is superseded by the four axes below, per
the user's explicit later instruction** — this document delivers the four-axis version only.

## Axis definitions

- **Axis 1 — Code Maturity**: `NONE` (no logic) · `PROTOTYPE` (partial/stubbed logic) ·
  `EXECUTABLE` (genuine, correct computation, verified) · `INTEGRATED` (genuine computation AND
  properly wired into the fleet's shared infrastructure, e.g. reusing the Formula Registry)
- **Axis 2 — Connection Maturity**: `DISCONNECTED` (zero network calls) · `PARTIAL` (some real
  calls, some local/mock, or silent fallback) · `END_TO_END` (fully wired, no gaps)
- **Axis 3 — Data Maturity**: `MOCK` (fabricated, no realism claimed) · `SEED_DEMO` (hand-authored
  but plausible, served through real code) · `PERSISTED_DEMO` (seed data that survives restarts via
  real persistence) · `OBSERVED` (genuinely real-world sourced, even if manually entered) ·
  `VALIDATED` (observed AND quality-checked)
- **Axis 4 — Decision Maturity**: `DISPLAY_ONLY` (shows a number, nothing more) · `DESCRIPTIVE`
  (trend/comparison framing) · `DIAGNOSTIC` (flags a condition — risk, breach, gap) · `ANALYTICAL`
  (supports exploring a question, e.g. a what-if) · `DECISION_SUPPORT` (directly informs a
  specific, named business decision)

## Full matrix (72 screens, grouped where verified scores are identical)

| Screen(s) | Code Maturity | Connection Maturity | Data Maturity | Decision Maturity | Provenance | Broken Link | Recommended Action |
|---|---|---|---|---|---|---|---|
| `func/001/a` | INTEGRATED | END_TO_END | MOCK (caller-dependent) | DECISION_SUPPORT | CALLER-DEPENDENT | None | KEEP; close Deviation 1 (#511-519 catalog visibility) |
| `func/002/a` | INTEGRATED | END_TO_END | OBSERVED (user-supplied, labeled) | DECISION_SUPPORT | USER-SUPPLIED, labeled | None | KEEP; expand model coverage per approved roadmap |
| `home/001/a` | EXECUTABLE | PARTIAL | MOCK | DIAGNOSTIC | UNLABELED SEED/MOCK MIX | PATH-F (silent fallback, no provenance label) | Wire to `InsightService.homePulse()` (already implements this exact aggregation server-side) + add provenance labeling |
| `cfo/001/a`, `cfo/007/a`, `cfo/008/a` (ROE/DuPont-adjacent, real #30/#17 calls) | EXECUTABLE | PARTIAL | MOCK | DIAGNOSTIC | UNLABELED | PATH-F | Wire to `InsightService.dupontRange()`; add provenance label |
| `cfo/002/a` (Z-Score, real #261 call) | EXECUTABLE | PARTIAL | MOCK | DIAGNOSTIC | UNLABELED | PATH-F | Wire to `InsightService.zscoreRange()`; add provenance label |
| `cfo/003/a` (real #62-67 calls) | EXECUTABLE | PARTIAL | MOCK | DECISION_SUPPORT | UNLABELED | PATH-F | Add provenance label; genuine decision tool once real cash-flow inputs exist |
| `cfo/004/a`, `cfo/006/a` (real #88 calls) | EXECUTABLE | PARTIAL | MOCK | ANALYTICAL | UNLABELED | PATH-F | Add provenance label |
| `cfo/005/a` (real #146 call) | EXECUTABLE | PARTIAL | MOCK | DESCRIPTIVE | UNLABELED | PATH-F | Add provenance label |
| `cfo/009/a` (real #53 call) | EXECUTABLE | PARTIAL | MOCK | ANALYTICAL | UNLABELED | PATH-F | Add provenance label |
| `cfo/101/a` (real #89/90 calls) | EXECUTABLE | PARTIAL | MOCK | ANALYTICAL | UNLABELED | PATH-F | Add provenance label; remains Tier-C for rolling-β (market data gap, unrelated to this fix) |
| `apar/001/a`, `apar/002/a` (real #17/19 calls) | EXECUTABLE | PARTIAL | MOCK | DESCRIPTIVE | UNLABELED | PATH-F | The flagship candidate — extend `InsightService` with a real DSO/DPO series method, wire here, label provenance |
| `cfo/010/a`, `cfo/011/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK, disclosed in code comments only (not UI) | PATH-D | Low priority — no backend counterpart exists yet to wire to |
| `cfo/102/a`, `cfo/103/a`, `cfo/104/a` | NONE (pure CRUD) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-D / PATH-E (102,103 duplicate `covenant()`) | 102/103: wire to `InsightService.covenant()`; 104: low priority, no backend exists |
| `cf/001/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK | PATH-D | Low priority |
| `cf/002/a` | EXECUTABLE (real projection logic, just local) | DISCONNECTED | MOCK, structurally FORECAST | DECISION_SUPPORT (liquidity planning) | MOCK/FORECAST | PATH-E (duplicates `cfForecast()`) | **Do not** wire to fit an econometric model (per the already-approved reasoning) — but wiring the *scenario logic itself* to the real `cfForecast()` backend (still a FORECAST, not an OBSERVED fix, but removes the duplicate logic) is a legitimate, separate, low-risk cleanup |
| `cf/003/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK | PATH-D | Low priority |
| `cf/004/a` | PROTOTYPE | DISCONNECTED | MOCK | DIAGNOSTIC | MOCK | PATH-D | Low priority — real upgrade blocked on market-data gap anyway |
| `cf/101,102,103/a` | NONE (CRUD) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-D | No change needed — settings screens |
| `apar/003/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK | PATH-E (duplicates `aparAging()`) | Low priority relative to APAR001/002 |
| `apar/101/a` | NONE (CRUD) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-E (duplicates `aparAging()`) | Low priority |
| `data/001/a` | PROTOTYPE | DISCONNECTED | MOCK | DIAGNOSTIC (readiness flags) | MOCK | PATH-D | Ironically the screen most conceptually *about* data quality is itself disconnected from any real data — worth flagging as notable, not urgent |
| `data/002/a`, `data/002/b` | PROTOTYPE | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-D | Real candidate for the eventual real `importBulk()` write path — currently disconnected from it entirely |
| `data/003/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK, deliberately synced to `cf/001/a`'s mock | PATH-E (duplicates `liquidity()`) | Low priority |
| `data/004/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK | PATH-E (duplicates `aparAging()`) | Low priority |
| `data/005/a` | PROTOTYPE | DISCONNECTED | MOCK | DESCRIPTIVE | MOCK | PATH-D | Low priority |
| `data/006/a` | PROTOTYPE (validation rule only) | DISCONNECTED | MOCK/N/A | DISPLAY_ONLY | MOCK | PATH-D | **Not** a Data Foundation lever, per the already-approved correction — genuinely low priority as a *screen*; the real gap is the absent `importBulk()`-based ingestion UI entirely, a different, larger, unscoped project |
| `data/101,102,103/a` | NONE (CRUD) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-D | No change needed |
| `cbm/000-006/a`, `cbm/101/a` | EXECUTABLE (client-side DAG engine, `cbm/001/a` specifically) / PROTOTYPE (the read-only viewers) | DISCONNECTED (reads static JSON, not the API) | SEED_DEMO (from a real source document) | ANALYTICAL (`cbm/001/a` specifically — a real what-if tool) / DISPLAY_ONLY (the viewers) | SEEDED-FROM-REAL-SOURCE-DOCUMENT | PATH-E (self-duplicate — ignores its own backend router) | Point the FE at `func.ws.cbm`'s `/runtime/*` endpoints instead of importing the JSON files directly — removes the duplicate-of-self pattern, low risk since the content is identical either way |
| `sys/101-106/a` | NONE (CRUD) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-D | No change needed |
| `form/101/a` | NONE (registry CRUD) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK | PATH-D | No change needed |
| `gov/001/a` | NONE (checklist UI only) | DISCONNECTED | MOCK | DECISION_SUPPORT (gates certification) | MOCK | PATH-E (references the InsightService metric set by name, computes none of it) + orphan from real `certify()`/`reopen()` | **Notable**: the real `certify()`/`reopen()` backend already exists and works — wiring this screen to it would be a genuine, real state-management fix, distinct from (and arguably more foundational than) any econometric concern |
| `demo/001/a-o` (15) | N/A (reference catalog) | DISCONNECTED | MOCK | DISPLAY_ONLY | MOCK, intentional | PATH-D, by design | No change — correctly out of scope |

## What this matrix makes visible that a single 0-5 score would have hidden

- **`cf/002/a` and `gov/001/a` both score `DECISION_SUPPORT` on Axis 4** despite being fully
  `DISCONNECTED` on Axis 2 and `MOCK` on Axis 3 — a single collapsed score would have buried this;
  the four-axis view makes clear these are **high business-importance, zero-data-maturity**
  screens, a distinct and arguably more urgent risk profile than a low-importance screen with the
  same data gap.
- **The 14 MIXED screens all cluster at `EXECUTABLE`/`PARTIAL`/`MOCK`** — genuinely more code- and
  connection-mature than the 46 pure-mock screens, but **not** more data-mature. Under a naive
  single score these would likely have scored higher across the board than, say, `gov/001/a`,
  which is exactly backwards given `gov/001/a`'s real, working, wirable backend vs. the MIXED
  screens' architecturally-dead-end mock params.
- **`cbm/001/a` is the only screen scoring `ANALYTICAL` on Axis 4 while sourcing `SEED_DEMO` data
  from a real extracted source document** — a meaningfully different, more credible provenance
  class than the 46 screens' pure invention, worth distinguishing when this audit's findings feed
  future prioritization.
