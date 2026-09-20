# CURRENT CHECKPOINT

Date: 2026-09-02

**Screen count re-scoped**: `SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md` (new, 2026-09-02) concludes
the 37-screen plan below is over-fragmented relative to UK's own established per-module screen
density and proposes **24 screens** instead, mostly by executing merge candidates the by-screen
spec's own research pass already flagged but didn't act on. Read that doc before scaffolding any
new Group B+ screen — several of the "Next Task" items below (B01/B02, and the not-yet-reached
F/H/I/J/L/N groups) should be built in their MERGED shape directly, not built split-then-merged.
Also flags that Group A as shipped (4 screens: `SBIZ002A-005A`) should eventually consolidate to 3
— not urgent, current screens work correctly.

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

**Authoritative screen numbering**: `docs/research/SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`
(1863 lines, all 37 screens, group A–O). Always check this doc's numbering table (§1) BEFORE
creating a new `SBIZ0NNA` screen — the coarser `SMALL_BUSINESS_SCREEN_MAPPING.md` doc is
superseded by it and got this session's own numbering wrong once already (see "Errors" below).

## Current Phase
**Phase A: done.** **Phase B (Settings): Group A (Business Settings, A01–A05) done this session.**
Next: Group B (Recipe/BOM, B01–B02).

## Phase B, Group A — done this session
Five screens, one shared backend store (`SbizStore` — JSON-file-snapshot singleton, same pattern
as `InsightService`, not Django ORM — confirmed zero real ORM models exist anywhere in this repo):

| Screen | Program ID | Route | Owns |
|---|---|---|---|
| A01 Business Profile | `SBIZ002A` | `sbiz/002/a` | `business` (single record) |
| A02 Unit/Category Settings | `SBIZ003A` | `sbiz/003/a` | `units`, `categories` |
| A03 Product Master | `SBIZ001A` (pre-existing) | `sbiz/001/a` | localStorage, out of scope this session |
| A04 Material Master | `SBIZ004A` | `sbiz/004/a` | `materials` |
| A05 Supplier/Channel | `SBIZ005A` | `sbiz/005/a` | `suppliers`, `channels` |

Backend: `func/app/sbiz/sbiz_app_service.py` (`SbizStore`) + `func/ws/sbiz/sbiz_web_service.py`
(Ninja router, mounted at `/api/v1/sbiz` and the legacy-compat `ctx/func/sbiz` the FE actually
calls). 12 tests in `uk.core/tests/test_sbiz_api.py`, full `uk.core` suite green throughout.
Frontend: `view/sbiz/sbiz-api.ts` (ajax client, mirrors `finance-formula-api.ts`). All 4 new
screens (`SBIZ002A/003A/004A/005A`) wired into the existing "Doanh nghiệp nhỏ → Kinh tế vi mô" nav
group, in spec order, before the pre-existing `SBIZ001A`/`SBIZ009A`. MCP-verified live: every grid
renders its seeded rows, an edit round-trips through the real backend and flips provenance to
`USER_OBSERVED`, nav shows all 6 items in order, `sbiz/001/a` unaffected.

## Errors this session (read before repeating any of these)

1. **Numbering conflict, caught and fixed mid-session**: the first pass built ONE combined screen
   (`SBIZ002A` = Business + Material + Unit) before reading
   `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`'s numbering table closely — that doc reserves
   `SBIZ002A`/`SBIZ003A`/`SBIZ004A` for three DIFFERENT screens (A01/A02/A04). Caught before
   `SBIZ003A`/`004A` were built (which would have collided), fixed by splitting the combined
   screen apart. **Always check the numbering table in that spec doc's §1 before assigning a new
   `SBIZ0NNA` id** — do not re-derive numbering from the coarser `SMALL_BUSINESS_SCREEN_MAPPING.md`.

2. **Ninja routing convention** (from the previous session pass, still true): this codebase's FE
   `ajax()` helper **always sends POST**, regardless of read/write semantics — same convention as
   `insight_web_service.py` (every route is `@r.post`, reads use a default-instance Pydantic body).
   Never declare a `GET`/`POST` pair on the same path — the GET handler is unreachable from the FE.
   One POST-only path per action (`/materials` = read, `/materials/save` = write).

3. **PowerShell `Get-Content -Raw | Set-Content -Encoding utf8` corrupts Vietnamese text.** Used
   once mid-session to touch a file for Django's autoreloader and it mojibake'd every non-ASCII
   character (`—` → `â€"`, box-drawing `─` → `â"€`) because `Get-Content` without an explicit
   `-Encoding utf8` reads the wrong codepage on Windows. Recovered via `git checkout --` (the file
   was already committed) + re-applying the intended edit through the Edit tool instead. **Never
   use PowerShell `Get-Content`/`Set-Content` to touch a UTF-8 file with non-ASCII content** — use
   `touch` (Bash) or the Edit tool for a no-op/trivial change instead.

4. **Two dev-server staleness traps, both re-encountered this session (documented previously, but
   worth restating since they bit again on the *second* new-screen batch, not just the first)**:
   - **New screen directory created after the FE dev-proxy started** → Vite's `@view/*` alias list
     (computed once at proxy startup from the screen registry) doesn't include it →
     `Failed to resolve import "@view/sbiz/00N/a/..."`. Fix: kill the `dev-proxy.cjs` process
     (`netstat -ano | grep :8085` → the node PID, NOT its parent → `Stop-Process -Force`) and
     `npm run dev` again from `uk.vue/src/main/webapp`. A plain rebuild is not enough — the
     alias list is resolved at process boot, not per-request.
   - **`npm run uk -- build` (no flags) rebuilds `common.bundle.js` in the SAME pass its later
     "screens" layer (per-screen prod-entry) fails on** — and that layer has a **pre-existing,
     unrelated** failure on `cbm/000-006/101` + `sbiz/009`
     (`sbiz-kpi-strip.vue: インライン style は Vite ビルドを使用してください`). Use
     `npm run uk -- build --bundle --force` to rebuild just the runtime bundle without being
     gated on that unrelated failure. After rebuilding, a plain SPA re-navigate is NOT enough to
     see the new bundle (the already-imported ES module is reused) — force a real
     `location.reload()`.

5. **New backend NEW — a local `.sbiz-store.json` (gitignored, dev-only) written by an EARLIER
   session/turn before a new collection was added will silently keep that collection empty
   forever** — `_loadFromDisk()` returns `True` as soon as `business`/`materials`/`units` are
   present, so it never falls through to `_seed()`, and `snap.get("categories") or []` on an old
   snapshot is just `[]`. Symptom: a brand-new grid (e.g. Categories, Suppliers, Channels) renders
   with headers but zero rows, even though the Python seed code clearly has rows, and the backend
   endpoint returns `200 OK` with an empty list (not an error — easy to miss). Fix: delete
   `uk.core/.sbiz-store.json` (safe — gitignored, dev-only) and trigger one more Django autoreload
   (`touch` a `.py` file in `func/app/sbiz/` or `func/ws/sbiz/`) so `_seed()` runs fresh. **Any
   future session adding a new top-level collection to `SbizStore` should expect this and check
   for it immediately** rather than assuming the new code is broken.

## Next Task (Phase B, Group B, then Phase C)
1. **Group B — Recipe/BOM** (`SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` §5): B01 Recipe (BOM) Entry
   → `SBIZ006A`/`sbiz/006/a` (master-detail: product picker + BOM line grid, `materialId`/qty/unit,
   positive-qty + no-duplicate-material validation) — genuinely new, no existing precedent. B02 BOM
   Cost Rollup → `SBIZ007A`/`sbiz/007/a` (reads B01 + A04 material costs, Σ qty×unitCost, no direct
   input fields of its own).
2. **A03 extension** (not yet done, flagged as a real gap): `sbiz/001/a`'s `SbizProduct` type is
   missing `code`/`category`/`active`/`unit` fields the spec's A03 entry requires — spec says
   **"Yes — extend, do not replace"**. This is real, shipped, tested code on localStorage (not the
   new backend) — extending it is in scope for Group A/B but was not done this session; do it
   before or alongside B01, since B01 needs a real product↔unit reference.
3. Then Phase C proper: Fixed-cost/Variable-cost line-item entry (`SBIZ008A`, C01), Sales entry,
   Production/batch entry — see the spec doc's §3 summary table for the remaining Group C–D ids.

## Screens Completed
- SBIZ001A — `sbiz/001/a` — Product cost settings (pre-existing, localStorage-backed; needs the A03
  extension above).
- SBIZ002A — `sbiz/002/a` — Business Profile (A01). New this session.
- SBIZ003A — `sbiz/003/a` — Unit of Measure & Category Settings (A02). New this session.
- SBIZ004A — `sbiz/004/a` — Material Master (A04). New this session.
- SBIZ005A — `sbiz/005/a` — Supplier/Channel Settings (A05). New this session.
- SBIZ009A — `sbiz/009/a` — Break-even analysis (pre-existing, unchanged).

## Backend Completed
- `func/app/sbiz/` + `func/ws/sbiz/` — `SbizStore` now owns 6 collections: `business`, `materials`,
  `units`, `categories`, `suppliers`, `channels`. Formula Registry: no new formulas needed for
  Settings (pure master data, no calculation).

## Tests
- `uk.core/tests/test_sbiz_api.py` — 12 tests, all passing.
- Full `uk.core` pytest suite — green, 0 regressions, checked after every slice this session.
- VM regression suite baseline: **43/45** (2 known-unrelated failures: `cf/102/a`, `cf/103/a`). No
  new VM tests added for the 4 new SBIZ screens this session — consider adding them next session,
  matching `sbiz001.a.vm.test.ts`'s shape (lifecycle, seed provenance, edit-flips-provenance,
  add/remove row).

## Blockers
None architectural. The `sbiz-kpi-strip.vue` inline-style build failure (pre-existing, layer-3
prod-entry only, not the dev server) remains unfixed — workaround documented above (§4).

## Resume Instruction
Continue Phase B Group B per "Next Task" above (A03 extension → B01 Recipe/BOM → B02 Cost Rollup →
Phase C), one vertical slice per commit, MCP/browser-verified before each commit — per the master
prompt's "no DONE without browser evidence" rule. Read `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`'s
relevant `## N. Group X` section in full before building each screen — it has the exact field
list, validation rules, and dependency graph already worked out. Do not ask the user to continue;
only stop for a genuine irreversible-conflict/data-loss/security/unresolvable-ambiguity blocker.
