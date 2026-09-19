# 07 — Input Data Lifecycle Audit

**Status: RESEARCH — NO CODE CHANGED.** Cross-references `03`/`06`/`12` rather than re-deriving.

## Input classification, by what actually happens to the typed value

| Input shape | Where found | Fate |
|---|---|---|
| Real, validated, persisted | `SBIZ002-005A` grids/forms | `ajax()` → `SbizStore` JSON file — the only input in the app that survives a page reload via a backend |
| Real, persisted, wrong tier | `SBIZ001A` product grid | `localStorage` — survives reload, but browser-local only, no server round-trip, no cross-device/cross-user consistency |
| Real network call, real branching, no local persistence needed | `GOV001A` certify action | The "input" here is a button click on already-real data, not a typed value — included because it's the one real write-with-effect action outside SBIZ |
| Typed, "validated," discarded | All 18 BROKEN screens in `06_SETTINGS_CRUD_AUDIT.md` | In-memory array mutation, gone on reload, success toast shown regardless |
| Typed into a modal, never even locally applied correctly | `data/00{2,3,4,6}/b` import dialogs | `12_MODAL_AUDIT.md` — no validation at all, `imported:true` unconditional |
| Never typed by a user at all — hardcoded at module load | Every MOCK-classified screen in `03_SCREEN_REGISTRY.md` (CF×7, most of DATA/SYS/CFO) | N/A — there is no "input" stage for these screens' primary data; the number was never entered by anyone, it's a source-code constant |

## Where is business-rule validation actually implemented?

Per the sample traced in `06`/`12`: almost entirely **screen-local, in the `.vm.ts`**, not a shared
validation layer and not backend-enforced (since most saves never reach the backend to be validated
server-side). The two real-backend paths (`SbizStore`, `InsightService`) do have real Python-side
logic (e.g. `SbizStore.saveMaterial()`'s provenance-flip, type coercion), but no dedicated
"business rules engine" or shared validation module was found — validation is ad hoc, per function,
mixing required-field checks, numeric-range checks, and (rarely) uniqueness checks inconsistently
across the ~20 settings screens (`SBIZ001A` itself, per the 2026-09-01 fleet pass, has only a
`Number.isFinite` guard with no required-field or uniqueness check — a real gap even on a
partially-real screen).

## Raw vs. derived vs. configuration vs. master data — is the distinction respected?

Mostly yes at the type level (SbizMaterial/Unit/Category/Supplier/Channel are cleanly separated
entities in `SbizStore`), but `SBIZ001A`'s `SbizProduct` shape still mixes master-data fields (name)
with what should be Input-Data-tier fields (fixedCost/price/variableCost) — a known, previously
flagged scope tension (`SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md`), not resolved this session, not
unique to SBIZ (every settings screen with a "TODO BE" comment is implicitly in the same boat once
it gets a real backend — the type boundary between its "master data" fields and any future
transactional fields hasn't been tested yet).
