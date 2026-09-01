# DSO Data Model Decision — Phase 1 Vertical Slice

Status: **DRAFT — awaiting user approval**. No code written yet. This document exists to satisfy the
user's Phase-1 gate: "trước khi coding, TRACE current domain, then decide raw-vs-derived before any
schema/table/API is created."

---

## 1. Domain trace (evidence, not assumption)

Traced before proposing anything new, per the user's explicit requirement.

| Layer | What exists today | File |
|---|---|---|
| Period-indexed persistence | `PeriodFact` — one instance per `(org, periodId)`, holds an arbitrary `statements: dict[str, float]`, already carries `AR` and `DT` (revenue) keys for all 6 seeded quarters (2024-Q4 → 2026-Q2), plus `cert_status`/`certified`/`certified_by`/`certified_at`. JSON-snapshot persisted to `.insight-store.json`. | [insight_app_service.py:106-138](../../uk.fn/fn.ctx/func/app/insight/insight_app_service.py:106) |
| Bulk write path (real, reachable, already exists) | `InsightService.importBulk(req)` → `POST /bctc/import` (mounted on both `router` and `compat_router`, so reachable from the frontend's `ajax()` helper). Accepts `periods: list[{periodId, statements: dict}]`, skips certified periods, tracks `gaps` for periods missing the Dupont pack. **No provenance/source field today** — every period, whether from `seedDemo()` or a real import, looks identical once stored. | [insight_web_service.py:58-60](../../uk.fn/fn.ctx/func/ws/insight/insight_web_service.py:58), [insight_app_service.py:192-220](../../uk.fn/fn.ctx/func/app/insight/insight_app_service.py:192) |
| Established range/derive pattern (already used 3×) | `dupontRange()`, `zscoreRange()`, `roicRange()` all follow the same shape: iterate `orgMap()` sorted by period, call a `_toXxx(f)` per-fact deriver, filter by `hasXxxPack()` gate, return `missing: true` when inputs are absent. Nothing is pre-computed or persisted — every call re-derives from `PeriodFact.statements` live. `_toRoic()` in particular composes **two** Formula Evaluate calls (`_evalScalar(122,...)` then `_evalScalar(234,...)`), proving multi-step canonical composition is already the house style. | [insight_app_service.py:263-283](../../uk.fn/fn.ctx/func/app/insight/insight_app_service.py:263), [insight_app_service.py:544-595](../../uk.fn/fn.ctx/func/app/insight/insight_app_service.py:544) |
| DSO today (what's actually wrong) | `aparAging()` returns **one static snapshot** with `dso: 52` — a literal constant in `_newApar()`, not derived from `AR`/`DT`, not period-indexed. Frontend `apar001.a.vm.ts` separately hardcodes a 24-month `DSO_VALUES` array and round-trips it through Formula #17 backwards (`turnover = 365/mockDso`) to fake a "live" call. Neither path touches `PeriodFact.AR`/`PeriodFact.DT`. | [insight_app_service.py:336-348](../../uk.fn/fn.ctx/func/app/insight/insight_app_service.py:336), [apar001.a.vm.ts:140-152, 269-292](../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.ts:140) |
| Canonical DSO formula (already exists, verified signature) | `#16 receivableTurnover(sales, accountsReceivable) = sales / accountsReceivable`, `#17 daysSalesOutstanding(receivableTurnover) = 365 / receivableTurnover`. Two-step composition, exactly the `_toRoic()` pattern. `#18/#19` are the DPO equivalents but key on `cogs`, and `PeriodFact` has no COGS field today — **DPO is explicitly out of scope for this decision**, tracked as a follow-on once a COGS field exists. | [native/ratios.py:19-40](../../uk.fn/fn.ctx/func/dom/formula/native/ratios.py:19), [formula_evaluate_phase1.py:74-81](../../uk.fn/fn.ctx/func/dom/formula/eval/formula_evaluate_phase1.py:74) |
| Existing "manual entry" UI candidates | `DATA004_A` — invoice-level AR/AP aging, fully mock, **wrong granularity** (individual invoices, not period AR/Revenue totals; would need a real invoice ledger + aggregation layer to feed period totals — out of Phase-1 scope). `DATA006_A` — mock upload-preview dialog, confirmed non-functional (no real API) in an earlier audit this session. **Neither fits.** `GOV001_A` — already real (Phase 0), already period-indexed, already the screen that shows `readiness`/`certStatus` per period and calls `InsightService` for real. This is the closest fit: same lifecycle family as `importBulk`/`certify`/`reopen`, all owned by the same period-workbench screen already. | [data004.a.vm.ts](../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/004/a/data004.a.vm.ts) |

**Conclusion of the trace:** no new repository, no new database, no new persistence framework is needed.
`PeriodFact` + `.insight-store.json` + `/bctc/import` already do everything Section 3/7 of the user's
brief asks to check for. The only real gaps are: (1) no provenance/source tag on a period's raw fields,
(2) no period-indexed DSO deriver/endpoint, (3) no UI surface to enter a real AR+Revenue pair.

---

## 2. Raw vs Derived — the required architectural decision

### Option A — Store DSO directly (as a number, per period)

A DSO value typed in or computed once and saved as-is (`{period, dso: 52.3}`).

### Option B — Store raw observations, derive DSO dynamically via Formula Evaluate

Persist `AR` and `DT` (revenue) per period in `PeriodFact.statements` (already the existing shape).
Compute DSO on every read via `#16` → `#17`, exactly like `_toRoic()`/`_toDupont()`/`_toZscore()` do
today. Nothing DSO-shaped is ever written to disk.

### Option C — Store raw observations **and** persist the derived DSO with provenance

Like B, but after deriving DSO, also write `{period, dso, formulaVersion, derivedAt}` back to storage
as a cached/materialized value.

### Evaluation

| Criterion | A — Store DSO directly | B — Derive on read | C — Store raw + persist derived |
|---|---|---|---|
| Auditability | Poor — no way to recover what AR/Revenue produced this number, or whether it was ever real | Strong — the only stored facts are the raw inputs; DSO is always reproducible from them | Strong for the raw part, but the cached DSO can silently drift from its inputs if not invalidated correctly — a second thing to keep honest |
| Reproducibility | None — recomputing requires the raw data anyway, defeating the point of "storing DSO" | Perfect by construction — same inputs + same formula version = same output, always | Perfect until the cache goes stale (formula version bump, late correction to AR/Revenue) |
| Storage | Marginally less (1 float vs 2) | Slightly more (2 floats) — irrelevant at this scale (single org, single-digit period count) | Most (2 floats + cache metadata) |
| Performance | Fastest read | One extra formula-engine call per period per read — trivial at Phase-1 scale (≤24 periods, single-tenant demo); would matter at production multi-tenant scale, not here | Fast read (cache hit) but adds a write-invalidation problem Phase 1 doesn't need |
| Formula Registry compatibility | Bypasses it entirely — DSO could be typed by hand, never touching `#16`/`#17` | Full compliance — DSO can *only* exist as a Formula Evaluate output | Full compliance for the derive step, but the cache is a second source of truth that can diverge from the Registry if the formula changes |
| Data lineage | Broken — a stored DSO number carries no trace of AR/Revenue that made it | Clean — AR and Revenue are the only things that exist; DSO's lineage is definitionally "whatever #16→#17 computes from them right now" | Clean at write time, but requires an explicit invalidation/versioning discipline to stay clean over time |
| Econometric compatibility (future) | Worst — an eligibility/diagnostics layer would only ever see the derived number, never the underlying AR/Revenue series it might actually want to test (e.g. for a structural break in AR specifically) | Best — raw AR and Revenue series are available for the analytical layer to inspect directly, in addition to the derived DSO | Same access as B, plus an extra materialized artifact the analytical layer has no real use for at this stage |

### Decision: **Option B**

Not chosen for ease of implementation — chosen because:
1. It is the **existing, established pattern** in this exact service (`dupontRange`/`zscoreRange`/`roicRange` already work this way — Option B is zero-deviation from house architecture, Option C would introduce a second, inconsistent pattern next to it).
2. Phase 1's own stated end-goal (Section 14 of the user's brief: raw observations must be able to feed an eligibility gate later) is satisfied *only* by keeping the raw AR/Revenue series first-class — a materialized DSO number in Option C doesn't help an eligibility gate that wants to inspect the raw AR series for missingness/outliers.
3. Performance is not a real concern at this scale (confirmed: 6 periods today, low double digits at most for a single demo org) — Option C's only real advantage (avoiding repeated formula calls) is solving a problem that doesn't exist yet.

If a real multi-tenant, high-period-count deployment later makes re-derivation measurably expensive,
Option C becomes worth revisiting — but that is a future, evidence-driven decision, not a Phase-1 one.

---

## 3. Observation model (minimal, reusing existing shapes)

Per the user's Section 4/5/6 requirements, mapped to what already exists vs what's minimally new:

| Required field | Reused from existing | New (minimal) |
|---|---|---|
| entity | `orgTaxId` (already on every `InsightService` call) | — |
| period | `periodId` (already on `PeriodFact`) | — |
| metric | implicit by dict key (`AR`, `DT`) | — |
| value | `PeriodFact.statements[key]: float` | — |
| unit | implicit (VND, consistent with all other `PeriodFact` fields) | documented, not a new field — matches existing convention (no other `PeriodFact` field carries an explicit unit tag either) |
| frequency | implicit from `periodId` shape (`YYYY-Qn`) | — |
| observation_type | — | **new**: `source: str` on `PeriodFact`, one of `"USER_OBSERVED"` \| `"SEED_DEMO"` |
| provenance / source | — | same `source` field, surfaced through `_toStatus()`/new `_toDso()` as `observationType` |

No `DSORepositoryV2`, no new table, no new service class. `source` is a single additive string field on
the existing `PeriodFact`, threaded through `importBulk()` (optional, defaults to `"USER_OBSERVED"` when
present in a request; existing/loaded periods without the field default to `"SEED_DEMO"` for backward
compatibility with today's `.insight-store.json`).

### Observation-type semantics for DSO specifically (Section 5/6 of the user's brief)

DSO is never itself `OBSERVED` — it is always `DERIVED`, because it is always the output of `#16`→`#17`.
What varies is **what it was derived from**:

- Both `AR` and `DT` for the period have `source = "USER_OBSERVED"` → DSO provenance = **`DERIVED_FROM_OBSERVED`** (honestly real).
- Either `AR` or `DT` has `source = "SEED_DEMO"` (today: all 6 existing periods) → DSO provenance = **`MOCK_DERIVED`** (explicitly not real, per the user's Section 6 rule — a mock input never becomes a real output just because a real formula ran on it).
- Either field missing entirely for a period → that period is `missing: true` (existing `hasXxxPack()` pattern), contributes to `N` as an absent observation, never filled/interpolated.

This satisfies Section 5's requirement to distinguish "user manually entered DSO" from "DSO derived from
BCTC" — in this design there is no manual-DSO-entry path at all (per Section 6's explicit preference),
so that branch of the taxonomy is simply unused for Phase 1, not built.

---

## 4. What is explicitly NOT part of this decision

- DPO — blocked on a COGS field not existing in `PeriodFact` yet; same pattern applies once it does, tracked as a follow-on, not built now.
- Any eligibility/ADF/AR(1)/diagnostics logic — Phase 1 stops at "clean series exists and is queryable," per the user's Section 14.
- Any change to `DATA004_A`, `DATA006_A`, `MaxHistory`, or the Formula Registry's `func/ws/formula` stub endpoints (separate workstream, per the user's Section 18).
