# InsightService — Deep Audit

**Status: AUDIT ONLY — NO CODE, NO WIRING.** Phase 5 of the Backend↔Frontend Capability &
Provenance Audit. Based on a full, direct read of
`uk.fn/fn.ctx/func/app/insight/insight_app_service.py` (this session, prior to this audit round) —
not inferred, not assumed. Cross-checked here against the audit's stricter provenance questions.

## 1. Input

`InsightService` takes input from exactly two paths:
- **`importBulk(req)`** — a real ingestion method: accepts `{orgTaxId, periods: [{periodId, statements: {...}}]}`, validates (`hasDupontPack()`/`hasZPack()` field-completeness checks), and writes into `self.by_org[org][periodId]` as a `PeriodFact`. **This is a genuine write path — if called with real BCTC data, it would store real data.** Nothing in the frontend calls it today (confirmed in the original Reassessment pass).
- **`seedDemo(org)` / `seedCf(org)` / `seedApar(org)` / `seedCovenant(org)`** — called automatically on first construction (`__init__`) if no persisted snapshot is found on disk. These hardcode ~8 quarters of plausible-looking financials (`2024-Q4` → `2026-Q2`, e.g. `DT=140e9, LNST=14e9, TS=440e9...`) directly in Python source (`_putFull()`, `_demoPeriods()` static methods).

## 2. Data source

**Mixed, and this matters**: the *mechanism* is real (a JSON-file-persisted, in-memory dict keyed
by org→period, survives process restarts via `INSIGHT_STORE_PATH`) — but the *content* currently in
that store, on any fresh environment, is 100% the hardcoded `seedDemo()` values, because nothing
ever calls `importBulk()` with real data. This is precisely the "real code executing on demo data"
distinction the user's Phase 4 framing requires: **Capability = REAL. Data provenance = SEED_DEMO.**

## 3. Method-by-method audit

| Method | Computation | Input source | Output shape |
|---|---|---|---|
| `dupontRange(org, frm, to)` | Real: filters+sorts `PeriodFact`s by period range, computes profit margin/asset turnover/equity multiplier, calls `_evalScalar(30, ...)` — a **real Formula Evaluate call to `func/001/a`'s formula #30 (ROE)** | `self.by_org` (seeded) | **List** of `{periodId, profitMargin, assetTurnover, equityMultiplier, roe, certStatus}` — genuinely period-indexed |
| `zscoreRange(org, frm, to)` | Real: same filter/sort, computes X1-X5 + Z via a hardcoded BA-sourced weight formula (`6.56·X1+3.26·X2+6.72·X3+1.05·X4`) — **not** routed through the Formula Registry's #256/#257 (a documented, open BA-vs-catalog reconciliation gap, not this audit's concern) | Same | **List**, same shape as above, with Z-score fields |
| `roicRange` | Not directly exposed as a range method in the file as read — `_toRoic()` exists as a single-period helper, called from `homePulse()` for the *current* period only, not exposed as its own range endpoint | Same | Single-period only |
| `liquidity(org)` | Real: computes current/quick/cash ratio for the **most recent** period only (`facts[0]` after reverse-sort) | Same | Single-period snapshot, not a range |
| `covenant(org)` | Real, but its inputs (`icr`, `debtEbitda`, `dscr`) are themselves hardcoded in `_newCovenant()` — not derived from `PeriodFact` at all | Standalone seed dict, not the period store | Single current-state snapshot |
| `cfForecast(org)` / `cfLock(org)` | Real: `_newCf()` generates a 13-week `weeks` array via `bal = bal + thu - chi` — **this is a forward accumulation from fixed weekly thu/chi assumptions, i.e. a generated scenario, not an observed series** — confirms the same FORECAST-not-OBSERVED finding already made for `cf/002/a`'s frontend, now confirmed to exist at the backend layer too | Standalone seed, not the period store | 13-element forward array (FORECAST type, per `OBSERVATION_TYPE_ARCHITECTURE.md`) |
| `aparAging(org)` | Real method, but returns a **single current-period** `dso`/`dpo` scalar (`52`, `38`) plus static bucket/open-item lists from `_newApar()` — **confirmed: no period-indexed DSO/DPO history exists anywhere in this method**, consistent with the prior Reassessment's finding | Standalone seed, not the period store | Single-period scalar + snapshot lists — **not** a time series |
| `homePulse(org)` | Real: aggregates the above into HOME001's dashboard tiles, including one genuine Formula Evaluate call (`_evalScalar(30,...)` via `dupontRange`'s current row) | Composite of all the above | Single current-state snapshot |
| `explain(org, code, period)` | Real: returns a canned explanation card per formula code, sourced from the same period store | `self.by_org` | Single-period explanation object |
| `certify(req)` / `reopen(req)` | Real, **mutates `PeriodFact.cert_status` in place** — not an append-only audit log (a `certify` followed by a `reopen` leaves no trace that the certify ever happened, since `reopen()` overwrites `cert_status`/`certified`/`certified_by`/`certified_at` back to defaults) | `self.by_org` | Boolean/status result |
| `importBulk(req)` | Real ingestion write path, validated, functional | External caller (nothing calls it today) | Confirms/updates `self.by_org` |

## 4. Output shape — does it carry what a real dataset needs?

`dupontRange()`/`zscoreRange()` **do** carry a period index (`periodId`, string like `"2025-Q3"`)
and an implicit entity identifier (the `org` key, defaulting to a single hardcoded
`DEFAULT_ORG = "0123456789"` tax ID — i.e., **this store currently supports exactly one company**,
consistent with every other screen in the fleet). Units are implicit (VND for money fields, ratio
for others) — not machine-declared anywhere (no explicit unit metadata field). Frequency is
implicit from the period-ID string format, not a declared property. **Verdict: closer to a real
data contract than anything else found in this codebase, but still missing explicit
entity/unit/frequency metadata** that a production data layer would want.

## 5. Provenance verdict

| Field | Verdict |
|---|---|
| `dupontRange()` / `zscoreRange()` output | **SEED_DEMO** — real mechanism, demo content |
| `aparAging()` output | **SEED_DEMO**, and structurally **not a time series at all** (scalar only) |
| `cfForecast()` output | **SEED_DEMO + FORECAST type** — even if re-seeded with real assumptions, this method's own construction (`bal = bal + thu - chi`) generates a scenario, it does not observe history |
| `covenant()` output | **SEED_DEMO**, single-snapshot, not period-indexed at all |
| `certify()`/`reopen()` state changes | **REAL** (a real state transition happens when called) but **not append-only** — no audit trail of prior certify/reopen cycles |

## 6. API path — full trace

```
InsightService (func/app/insight/insight_app_service.py, real Python class)
        ↓
func.ws.insight router (func/ws/insight/*.py — mounts dupontRange/zscoreRange/etc. as endpoints)
  + func.ws.governance router (certify/reopen specifically)
        ↓
uk.core/config/api.py — mounted at /api/v1/insight and /nts.uk.fn.web/webapi/ctx/func/insight
        ↓
view/_shared/insight-api.ts — the ONE frontend client wrapper that knows these endpoints exist
        ↓
CONSUMERS: ZERO screens import this file (confirmed via repo-wide grep, this session, prior pass)
```

**The chain is complete and correct end-to-end except the very last link.** Every other layer
(service → router → registered API → client wrapper) is real, working infrastructure. The break is
specifically: no `.vm.ts` file anywhere imports `insight-api.ts`.

## 7. Integration quality — answered directly, as requested

**If CFO001/CFO002 are wired to `dupontRange()`/`zscoreRange()` right now:**

- **Does it eliminate mock duplication?** Yes, concretely — CFO001/CFO002 currently reimplement
  their own local DuPont/Z-Score arrays; wiring removes that duplicate logic and the risk of the
  two ever silently diverging.
- **Does it just move the mock from frontend to backend seed?** **Partially, and this must be
  stated honestly, not hidden.** The *displayed numbers* would still be seed-demo values, not
  production financials — wiring does not, by itself, create real data. A user looking at the
  screen before and after this change would see numbers change (from the frontend's own
  hand-authored mock to the backend's differently-hand-authored `seedDemo()` mock) but would still
  not be looking at anything real.
- **Does it create a better data contract?** **Yes, meaningfully** — even though the content is
  still demo, the *shape* becomes real: a genuine period-indexed store with a working
  `importBulk()` write path already exists and is already tested (via `certify`/`reopen`'s use of
  the same store). Once real BCTC is ever loaded (via `importBulk`, itself unwired to any frontend
  screen — `DATA002_A`'s import dialog is the natural, currently-disconnected candidate),
  CFO001/CFO002 would show real data with **zero further screen changes** — the wiring done now is
  exactly the wiring that would be needed later anyway.
- **Does it help Data Foundation or just create an illusion?** **Both risks are real, and the
  answer depends entirely on how it's communicated.** Done and labeled honestly (e.g. an explicit
  "kỳ dữ liệu: demo, chưa nạp BCTC thật" banner, or reusing `DATA001_A`'s existing readiness-matrix
  concept to show these periods as un-certified/demo), this is a **real architectural improvement
  with zero increase in how "real" the numbers look** — the mock-ness becomes MORE visible (a
  labeled demo period from a real store) rather than less (an anonymous hardcoded array that looks
  no different from real data to an unsuspecting user). Done without that labeling, it would be
  **worse than the status quo** — it would make demo data look more credible by association with
  "the backend," which is the exact illusion this whole audit round exists to prevent.

**Bottom-line verdict, stated plainly**: `InsightService` is a real, if narrow, piece of Data
Foundation infrastructure — the correct target for wiring work, **conditional on that wiring
shipping with explicit, visible demo/seed labeling**, never presented as a data-completeness win by
itself.
