# CURRENT CHECKPOINT

Date: 2026-09-02

## Mission framing (superseded the old Day-0..22 plan below)
This module is now scoped by the "MASTER IMPLEMENTATION PROMPT — UK HOME ARCHITECTURE + SMALL
BUSINESS MICROECONOMICS & OPTIMIZATION" directive: a unified Financial/Economic Decision
Intelligence System, built in strict phase order —
**A (repo audit + HOME) → B (Settings) → C (Input Data) → D (Data Display) → E (Calculation/
Analysis) → F (Scenario) → G (Optimization) → H (Sensitivity/Risk/Decision) → I (Time Series,
deferred until data matures)**. Core business chain: Product → Material/Resource → Recipe/BOM →
Production → Output → Revenue/Cost → Profit → Marginal Economics → Scenario → Optimization → Risk →
Decision. Load-bearing rules restated from that prompt (do not re-litigate these):
- REUSE/EXTEND before NEW; read real registry/routes/VMs/backend/Formula Registry before deciding.
- Settings (Phase B) = pure master data only — **no cost/price/transaction data in Settings**
  (that belongs in Input Data, Phase C).
- Backend (Python) owns validation/calculation/Formula evaluation/persistence — Vue never does
  critical business math in computed/hardcoded arrays.
- No god screen. Charts: table → `[Xem biểu đồ]` → modal, same dataset as the table, never
  auto-rendered.
- Provenance taxonomy (SEED_DEMO/USER_OBSERVED/...) — no silent fake-data fallback ever.

## Current Phase
**Phase A: done** (HOME's Grid→Group→Widget architecture + global notification shell — see the
Global Notification Widget work below, separate from SBIZ but a prerequisite the master prompt
required first). **Phase B: in progress.**

## Phase B (Settings) — done this session
- **Backend**: `func/app/sbiz/sbiz_app_service.py` (`SbizStore`) — a JSON-file-snapshot singleton
  matching this codebase's one proven persistence pattern (`InsightService`), **not** Django ORM
  (confirmed zero real ORM models exist anywhere in this repo). Owns `business` (profile),
  `materials` (master), `units` (master) — no Product master yet (see Next Task). Provenance
  flips SEED_DEMO→USER_OBSERVED per write. `func/ws/sbiz/sbiz_web_service.py` — Ninja router,
  mounted at both `/api/v1/sbiz` and the legacy-compat `ctx/func/sbiz` path the FE actually calls.
  9 tests in `uk.core/tests/test_sbiz_api.py`, full `uk.core` suite green (0 regressions).
- **Frontend**: `view/sbiz/sbiz-api.ts` (ajax client, mirrors `finance-formula-api.ts`) +
  **`SBIZ002A`** at `sbiz/002/a` — "Cài đặt: Doanh nghiệp, Nguyên liệu & Đơn vị". Business-profile
  form + 2 editable `nts-t-grid`s (Materials, Units), all round-tripping through the real backend.
  Registered in `programs.json`, wired into the existing "Doanh nghiệp nhỏ → Kinh tế vi mô" nav
  group (now 3 items: SBIZ002A, SBIZ001A, SBIZ009A).
- **Routing-convention finding (reusable for every future SBIZ/uk.fn Ninja router)**: this
  codebase's FE `ajax()` helper **always sends POST**, regardless of read/write semantics — same
  convention as `insight_web_service.py` (every route there is `@r.post`, including pure reads,
  via a default-instance Pydantic body). My first pass declared REST-style `GET`/`POST` pairs on
  the same path (`GET /materials` list vs `POST /materials` save) — the GET handler was
  unreachable from the FE, so "list" calls silently landed on the "save" handler with an empty
  body → 422 Unprocessable Entity. Fixed by making every route POST-only with one distinct path
  per action (`/materials` = read, `/materials/save` = write, `/materials/delete` = delete).
  **Apply this convention from the start for Phase C's routers — don't rediscover it.**
- MCP-verified live: seed rows render (3 materials, 5 units, business profile), "Thêm nguyên liệu"
  round-trips through the real backend and the new row shows "Đã nhập (USER_OBSERVED)", nav shows
  all 3 items under Doanh nghiệp nhỏ, `sbiz/001/a` unaffected, zero new console errors after the
  routing fix.
- **Dev-server gotcha re-confirmed**: `npm run uk -- build` (no flags) short-circuits before
  rebuilding `dist-runtime/common.bundle.js` if layer-3 (per-screen prod-entry) fails for ANY
  screen — and layer-3 has a **pre-existing, unrelated** failure on `cbm/000-006/101` +
  `sbiz/009` (`sbiz-kpi-strip.vue: インライン style は Vite ビルドを使用してください`, not caused by
  this session's work, not yet fixed). Use `npm run uk -- build --bundle --force` to rebuild just
  the shared runtime bundle without being blocked by that unrelated failure. Also: `npm run dev`'s
  own startup codegen can leave `routing-graph.generated.ts` newer than the last `common.bundle.js`
  build — if a brand-new screen throws `"[Bean] path ... chưa có trong routing catalog"` even
  though `programs.json`/`sync` look right, it means the bundle is stale relative to the routing
  graph — rebuild with `--bundle --force`, then a real `location.reload()` (SPA soft-nav reuses
  the already-imported ES module, so a plain re-navigate isn't enough to pick up a new bundle).

## Next Task (Phase B continuation, then Phase C)
1. Add **Product master** to `SbizStore`/`sbiz_web_service.py` (name/category/defaultUnitCode —
   master data only, no cost) — this is the other half of the Screen Mapping doc's `SBIZ002A` row
   ("Material + Product + Recipe/BOM entry"); this session shipped Material+Unit only, Product+BOM
   deferred. Decide whether it lives on the same `sbiz/002/a` screen (adds a 3rd grid) or a new
   `sbiz/003/a` — check `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`'s numbering scheme first.
2. Recipe/BOM entry (product↔material qty lines) — genuinely new, no existing precedent.
3. Then Phase C proper: Fixed-cost/Variable-cost line-item entry, Sales entry, Production/batch
   entry — per the Screen Mapping doc's `SBIZ003A/004A/005A`.
4. Known pre-existing gap, not yet reconciled: `sbiz/001/a`'s product rows (name/FC/price/VC) are
   narrower than `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`'s fuller field list — reconcile once
   Product master (step 1) exists, since `sbiz/001/a` itself mixes Settings-shaped product identity
   with Input-Data-shaped cost/price (a scope conflict with the master prompt's Phase B/C split
   that pre-dates this session's stricter reading of "no transaction data in Settings" — flag to
   the user before restructuring an already-shipped, tested screen).

## Screens Completed
- SBIZ001A — `sbiz/001/a` — Product cost settings (pre-existing, localStorage-backed, out of scope
  this session; known scope tension with the master prompt's Settings/Input-Data split, see above).
- SBIZ002A — `sbiz/002/a` — **new this session.** Business/Material/Unit settings, backend-persisted.
- SBIZ009A — `sbiz/009/a` — Break-even analysis (pre-existing, unchanged this session).

## Backend Completed
- `func/app/sbiz/` + `func/ws/sbiz/` — new this session (see above). Formula Registry: no new
  formulas needed for Settings (pure master data, no calculation).

## Tests
- `uk.core/tests/test_sbiz_api.py` — 9 tests, all passing.
- Full `uk.core` pytest suite — green, 0 regressions, both before and after the routing-convention
  fix.
- VM regression suite baseline is now **43/45** (not 42/45 as this doc's previous revision said) —
  a separate HOME rewrite earlier this session fixed the `home/001/a` VM test; the 2 remaining
  known-unrelated failures are `cf/102/a` and `cf/103/a`. No new VM test was added for `sbiz002.a`
  this session (not yet written — consider adding one next session, matching `sbiz001.a.vm.test.ts`'s
  shape: lifecycle, seed provenance, edit-flips-provenance, add/remove row).

## Blockers
None architectural. The `sbiz-kpi-strip.vue` inline-style build failure (pre-existing, affects
`cbm/*` + `sbiz/009` in the prod-entry layer-3 build only, not the dev server) is a known nuisance
for the full `npm run uk -- build` pipeline — not fixed this session, workaround documented above.

## Resume Instruction
Continue Phase B per "Next Task" above (Product master → Recipe/BOM → Phase C entry screens), one
vertical slice per commit, MCP/browser-verified before each commit — per the master prompt's "no
DONE without browser evidence" rule. Do not ask the user to continue; only stop for a genuine
irreversible-conflict/data-loss/security/unresolvable-ambiguity blocker.
