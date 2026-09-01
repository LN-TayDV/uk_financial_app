# DSO Vertical Slice — Implementation Plan (Phase 1)

Status: **DRAFT — awaiting user approval**. No code written yet. Depends on
[DSO_DATA_MODEL_DECISION.md](DSO_DATA_MODEL_DECISION.md) (Option B — raw observations, derive on read)
being accepted as-is or amended first.

Scope lock, restated: this is *not* a data platform. One metric (DSO), one org, additive changes to
existing files only. DPO, eligibility gates, ADF/AR(1)/diagnostics, `DATA004_A`/`DATA006_A` rework, and
`func/ws/formula` stub fixes are explicitly out of scope (tracked separately).

---

## 1. Files to modify (no new modules, no new repository/service classes)

| File | Change |
|---|---|
| [insight_app_service.py](../../uk.fn/fn.ctx/func/app/insight/insight_app_service.py) | Add `source` field to `PeriodFact`; add `hasArDsoPack()`; add `_toDso()`; add `dsoRange()`; thread `source` through `importBulk()`, `_toSnapshot()`, `_loadFromDisk()`; tag `source="SEED_DEMO"` in `seedDemo()`/`_putFull()`; add minimal numeric/period-format validation in `importBulk()`. |
| [insight_web_service.py](../../uk.fn/fn.ctx/func/ws/insight/insight_web_service.py) | Add `POST /dso` (2-line handler, reuses existing `RangeBody` schema — no new Pydantic class needed since `ImportBody.periods` is already `list[dict[str, Any]]`, so `source` passes through the existing `/bctc/import` endpoint with zero schema change). |
| [apar001.a.vm.ts](../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.ts) | Remove `DSO_VALUES`, `buildDso24m()`, the fake `#17` round-trip in `refreshDsoSeriesFromFormula17()`. Replace with a real `dsoRange` fetch; add N=0/1/small/sufficient state computeds; guard `dsoDeltaMoM`/`dsoDeltaYoY`/`dsoCagr`/`ccc` against short arrays (currently `.at(-2)!`/`.at(-13)!` will throw or silently misbehave on N<2/N<13); no mock fallback on error. |
| [apar001.a.vm.test.ts](../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/001/a/apar001.a.vm.test.ts) | Rewrite DSO-related cases against the new API + N-state logic; remove any assertion tied to the old fake round-trip. |
| `apar/001/a/index.vue` | DSO tab: N-state banners (0/1/small/sufficient), a "Nguồn" (source/provenance) column or badge per row (`SEED_DEMO`/`MOCK_DERIVED` vs `USER_OBSERVED`/`DERIVED_FROM_OBSERVED`), explicit error banner on fetch failure (never silently render stale/mock data). |
| [gov001.a.vm.ts](../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/gov001.a.vm.ts) | Add `arInput`/`revenueInput` refs + `saveRealPeriodData()` method for the selected period. |
| [governance-api.ts](../../uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/gov/001/a/governance-api.ts) | Add a 4th method to the existing `governanceApi` object: `importPeriodStatements(periodId, statements, source, actor)` → wraps `/bctc/import`. Same plain-object shape established in Phase 0 for `mock.method` testability — no new file. |
| `gov/001/a/gov001.a.vm.test.ts` | Add tests for `saveRealPeriodData()`: success path (period appears with `source="USER_OBSERVED"`), backend-rejection path (no fake success — same discipline as the Phase 0 certify/reopen tests). |
| `gov/001/a/index.vue` + `gov001.a.style.css` | Minimal 2-field form ("Phải thu kỳ", "Doanh thu kỳ") + a save button, placed near the existing period selector. |

**New files: zero.** Everything above is an addition to a file that already exists and already owns the
adjacent responsibility (period lifecycle in `gov/001/a`, DSO display in `apar/001/a`, range-style
endpoints in `insight_web_service.py`).

---

## 2. Existing components reused (verified, not assumed)

- `PeriodFact` / `.insight-store.json` persistence — reused as-is, only an additive field.
- `POST /bctc/import` — reused as-is; `source` flows through the existing generic `dict[str, Any]` schema.
- `dupontRange`/`zscoreRange`/`roicRange` pattern — `dsoRange`/`_toDso` are new instances of the *same*
  pattern, not a new one.
- `_evalScalar()` — reused to call Formula `#16` then `#17`, exactly as `_toRoic()` already chains `#122`→`#234`.
- `governanceApi` object + `ajax('fn', 'ctx/func/insight/...')` compat-router path — reused from Phase 0,
  same reason it was needed there: `func.ws.governance` has no compat route, `func.ws.insight` does.
- Phase 0's "apply the mutation response directly, don't rely solely on a refetch" discipline — reused for
  `saveRealPeriodData()`.
- Phase 0's `formulaProvenanceNote` shared component — reused/extended for the DSO provenance badge styling
  if visually consistent; not a hard requirement, a nice-to-have consistency win.

---

## 3. Database changes

None in the schema-migration sense (no SQL DB exists here — persistence is the JSON snapshot). The only
change is a new key (`source`) inside the existing `PeriodFact` → snapshot dict shape. **Backward
compatible by construction**: `_loadFromDisk()` will read `ps.get("source") or "SEED_DEMO"` — any
pre-existing `.insight-store.json` written before this change loads fine, its periods are (correctly)
treated as `SEED_DEMO` since that's what they in fact are.

## 4. API changes

- `POST /bctc/import` (`/nts.uk.fn.web/webapi/ctx/func/insight/bctc/import`): **no contract-breaking
  change** — `source` is an optional new key inside each `periods[i]` dict, already untyped (`dict[str, Any]`).
  Add server-side validation (new): reject a period whose `periodId` doesn't match `^\d{4}-Q[1-4]$`, or
  whose numeric statement values are negative — return them in a `rejected: [{periodId, reason}]` array
  in the response (additive to the existing `{imported, skippedCertified, gaps}` response shape).
- `POST /dso` (new, `/nts.uk.fn.web/webapi/ctx/func/insight/dso`, mirrors `/dupont`/`/zscore`/`/roic`
  exactly): body = existing `RangeBody` (`orgTaxId`, `from`, `to`). Response = list of
  `{periodId, missing, dso, ar, revenue, observationType, certStatus}` — raw `ar`/`revenue` included
  specifically so provenance survives to the frontend (per the user's Section 10 requirement), not just
  the derived number.

## 5. Frontend changes

Summarized in the file table above. The behavioral contract for `apar/001/a`'s DSO tab:

| State | Condition | UI |
|---|---|---|
| Loading | fetch in flight | spinner/skeleton, no stale data shown |
| Error | fetch failed | explicit error banner, **no fallback to any array of numbers** |
| N = 0 | fetch succeeded, zero periods with both `AR` and `DT` present | "Chưa có quan sát DSO nào." — no chart, no table rows |
| N = 1 | exactly one period | "1 quan sát — chưa đủ để phân tích xu hướng." — value shown, chart/MoM/YoY/CAGR suppressed, not computed |
| Small N (2 ≤ N < some minimum, e.g. 8) | — | series shown (table + chart), explicitly labeled "chưa đủ cho phân tích thống kê/econometric" — this is a **display-only** threshold note, not a hardcoded econometric eligibility gate (that gate is a separate, later workstream per Section 14) |
| Sufficient N | — | series shown normally |

Every row additionally carries its `observationType` (`DERIVED_FROM_OBSERVED` or `MOCK_DERIVED`) so the
table itself never implies real history where none exists.

## 6. Tests

**Backend** (extend the existing `InsightService` pytest file — locate via `uk.core`'s test discovery,
likely `func/app/insight/tests/` or similar, confirm exact path before writing):
- `hasArDsoPack()` true/false cases.
- `_toDso()` — correct `#16`→`#17` composition against a known AR/DT pair; `missing: true` when AR or DT absent; `observationType` correctly reflects input `source` (both observed → `DERIVED_FROM_OBSERVED`; either seed → `MOCK_DERIVED`).
- `dsoRange()` — empty org (N=0), single period (N=1), mixed-provenance periods.
- `importBulk()` — `source` defaults to `USER_OBSERVED` when omitted by caller but explicitly provided; existing seeded periods keep `SEED_DEMO` after a reload; new validation rejects negative values and malformed `periodId`, returns them in `rejected`, does not silently drop or coerce them.
- `_loadFromDisk()` backward compatibility — a snapshot file without `source` keys loads with `SEED_DEMO` default, no crash.

**Frontend** (`apar001.a.vm.test.ts`, `gov001.a.vm.test.ts`):
- `mock.method` the new `dso-api.ts` object (same object-export pattern as `governance-api.ts`, required because `node:test`'s `mock.method` cannot patch a namespace-imported ESM function post-bundle — this was already discovered and fixed once this session, do not reintroduce the broken pattern).
- N=0/N=1/error states render the correct computed flags (not the DOM directly — VM-level per this repo's existing test convention).
- `saveRealPeriodData()` — success applies the response directly (Phase 0's direct-update-first discipline); backend rejection surfaces the real reason via `getDialogService().alertError()`, never a fabricated success.

**Integration** (manual, live browser — this repo has no automated integration-test runner beyond the VM
unit tests and backend pytest, confirmed from Phase 0's own verification approach):
data → service → API → VM, traced live exactly as Phase 0 traced `gov/001/a`'s certify/reopen.

**Browser** (live, per the user's Section 15 "Browser" requirement):
1. Open `gov/001/a`, enter a real AR + Revenue for a period not yet certified, save.
2. Open `apar/001/a`, confirm the DSO tab now shows that period with `observationType = DERIVED_FROM_OBSERVED`.
3. Reload — confirm persistence (same pattern as Phase 0's `.insight-store.json` file-level check).
4. Kill the backend / force a 500 — confirm `apar/001/a` shows the error state, not a silently-rendered fallback.
5. Confirm the pre-existing 6 seed periods still show `observationType = MOCK_DERIVED`, not conflated with the new real one.

## 7. Acceptance gates (must all pass before Phase 1 is declared done)

Directly from the user's Section 15/16, restated as checkable gates:

- [ ] A real AR+Revenue observation entered via `gov/001/a` persists to `.insight-store.json` with `source="USER_OBSERVED"`.
- [ ] `GET`-equivalent `/dso` returns that period with `observationType="DERIVED_FROM_OBSERVED"`.
- [ ] `apar/001/a` displays it, sourced from the API, not a local array.
- [ ] Provenance (`observationType`, raw `ar`/`revenue`) is visible at the API response and the UI — not dropped at any layer.
- [ ] API failure never triggers a mock/fallback render.
- [ ] N is computed as the actual count of non-missing period observations — never padded, interpolated, or hardcoded to 24.
- [ ] Duplicate-period import (re-submitting the same period) updates it, does not create a second entry.
- [ ] Invalid period (bad format) and negative-value submissions are rejected with a reason, not silently coerced.
- [ ] Missing periods (e.g. a gap quarter never submitted) are absent from the series, never filled.
- [ ] The pre-existing 6 seed periods remain visibly `MOCK_DERIVED` after this change — never silently reclassified as real.
- [ ] Zero regressions in the existing VM suite (same 3 pre-existing unrelated failures as every prior phase this session: `cf/102/a`, `cf/103/a`, `home/001/a` — confirm nothing new joins that list).
- [ ] Zero change to `DATA006_A`, `MaxHistory`, `func/002/a`, the econometrics module, or `func/ws/formula` stubs.

## 8. Rollback strategy

Every change is additive:
- `source` on `PeriodFact` has a safe default and is backward-compatible with any existing snapshot file — no migration, no data loss risk either direction.
- `/dso` is a new endpoint; reverting it removes a capability, breaks nothing else (`/apar/aging` and every other existing endpoint are untouched).
- Frontend changes are confined to `apar/001/a` (DSO tab only — the aging tab/grid is untouched) and an additive form on `gov/001/a` (existing certify/reopen/readonly-fields UI untouched).
- If anything regresses: `git revert` the frontend commit restores the old mock-array behavior immediately (no backend dependency); `git revert` the backend commit removes `/dso` and the validation addition, `PeriodFact.source` simply stops being read/written going forward (existing data unaffected since the field is optional-with-default throughout).

---

## Open question for the user before implementation starts

The "small N" display threshold in Section 5 above (I used 8 as a placeholder) is a **UI copy choice**,
not an econometric eligibility threshold (that's explicitly a separate, later gate per Section 14). Any
reasonable number is fine since it doesn't gate anything — flagging so it isn't mistaken for a
statistically-derived cutoff.
