# CBM Screen Architecture Audit

## RE-AUDIT ADDENDUM (2026-09-01)

Independently re-verified against `cbm001.a.vm.ts`, its `index.vue`, `cfo011.a.vm.ts`, and
`cbm-domain-desk.ts` directly (not against this document's own prose). Two corrections, full detail
in `EXCEL_TO_UK_MIGRATION_PLAN.md`:

1. **§3b's consolidation recommendation ("`cbm/101/a`'s live engine is the owner," `cfo/011/a` reads
   from it) is REJECTED.** `cfo011.a.vm.ts`'s header explicitly states *"Màn này KHÔNG cross-screen —
   không sửa file nào khác ngoài 3 file dưới `view/cfo/011/a/`"* — a live cross-screen read is exactly
   what this comment forbids, and wiring an editable what-if sandbox (`cbm/101/a`) into a screen that
   promises an immutable "100% EVIDENCED" historical record would corrupt that guarantee even where the
   underlying numbers currently agree. The duplication is real (confirmed) but the fix is not a merge —
   see `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`'s addendum and §C.3 correction.
2. **§3's "two confirmed duplications" undercounts by one.** `cbm001.a.vm.ts` has its own
   `ratioRows` (`rowsOfKind('annual-ratio')`) — a third, engine-native ratio computation, independent
   of both `cbm/005/a`'s frozen catalog and `func/001/a`'s canonical formulas. This document's own
   "architectural pattern" section above already spotted this cell ("relevant to §3 below") but §3
   never returns to it. Added as §3d below.

---

**Status: RESEARCH — NO CODE.** Per the task's explicit instruction, the CBM module
(`cbm/000/a`–`cbm/101/a`, 8 screens) is audited here as a candidate for KEEP/EXTEND/RESTRUCTURE/
SPLIT/MERGE/DEPRECATE **on its own merits**, not treated as the automatic final home for every
workbook capability simply because it already exists and is already an extraction of this exact
Excel file. Every finding below traces to a direct read of the screen's own `.vm.ts` source (cited
inline), not to the prior `11_EXCEL_TO_SCREEN_MAPPING.md`'s screen-name-level summary.

## Architectural pattern found across all 8 screens (context for every verdict below)

- `cbm/000/a` (`cbm000.a.vm.ts`) — a plain hub: reads `cbm-catalog.ts`'s `fleet`/`wavePlan`/
  `sheetCount`, routes to the other 7 via `navigateToScreenId`. Zero domain logic.
- `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/005/a`, `cbm/006/a` — **all five are a one-line
  subclass of the same abstract `CbmDomainDesk` class** (`cbm-domain-desk.ts`), differing only in
  `screenPath`. Confirmed by reading all five `.vm.ts` files directly: each is literally
  `export class CbmNNNA extends CbmDomainDesk { readonly screenPath = 'cbm/NNN/a'; }` — no
  screen-specific business logic exists outside the shared base class and the static catalog data it
  reads (`catalog.wave3.json` for tables, `charts.wave10.json` for charts).
- `cbm/001/a` (`cbm001.a.vm.ts`) — the one screen with genuine, screen-specific logic: 18 live SET
  drivers (`ref()`s bound to `CbmPilotEngine` inputs), a topological recompute engine
  (`cbm-pilot-engine.ts`), a `parityReport()` self-check, and — newly noted in this pass — its own
  `ratioRows` (`rowsOfKind('annual-ratio')`), meaning **the live engine already computes ratios
  itself** from the live 3-statement data, independent of both `cbm/005/a`'s frozen display and
  `func/001/a`'s canonical formulas. This is relevant to §3 below.
- `cbm/101/a` (`cbm101.a.vm.ts`) — the assumption registry: 180 cells grouped by `groupOrder`, 18
  marked `live` and wired to the same `CbmPilotEngine` instance `cbm/001/a` uses, `localStorage`-
  persisted (`cbm-assumptions-bridge.ts`), with explicit navigation to `cbm/001/a`/`cbm/000/a`/
  `cbm/006/a`.

## Per-screen audit

| Screen | Verdict | Reasoning |
|---|---|---|
| `cbm/000/a` | **KEEP** | Pure navigation hub, zero duplicated logic, correctly scoped — nothing to restructure |
| `cbm/001/a` | **KEEP + EXTEND** | The module's one genuine value-add (live recompute, parity-checked). EXTEND = complete Wave 13 (remaining STAFF depts, multi-year CF/BS — already the team's own next planned step per `catalog.wave3.json.wavePlan`, not a new initiative) + add the explicit balance-check formula the source workbook itself lacks (`EXCEL_MODEL_FORENSICS.md` Model 1) + apply the chart-modal RESTRUCTURE (§C.4) |
| `cbm/002/a` | **KEEP + EXTEND + RESTRUCTURE(chart)** | Legitimate, distinct domain (demand/revenue) and no overlap with any non-CBM screen found — EXTEND = wire more of the 7 forecast live-driver cells (currently 3/7 per `05_ASSUMPTION_REGISTRY.md` Part C) |
| `cbm/003/a` | **KEEP + EXTEND + RESTRUCTURE(chart)** | Same reasoning, cost-structure domain — EXTEND = more of the `dev`/`cosm`/`opex` groups' live wiring |
| `cbm/004/a` | **KEEP + EXTEND + RESTRUCTURE(chart)** | Same reasoning, capital/WC domain — EXTEND = more of the `capex`/`wc` groups' live wiring |
| `cbm/005/a` | **RESTRUCTURE (data-source consolidation) + RESTRUCTURE(chart)** | See §3 — this screen genuinely duplicates `func/001/a`'s canonical ratios; recommendation is to change its *data source*, not its screen identity — see decision detail below |
| `cbm/006/a` | **KEEP + EXTEND + RESTRUCTURE(chart)** | Same reasoning, staff/trip domain — EXTEND = Wave 13's remaining STAFF departments |
| `cbm/101/a` | **KEEP + EXTEND (become shared source)** | Correctly the one true SETTING screen for all of CBM; EXTEND = no new UI on this screen itself, but it must become the canonical source `cfo/011/a` reads from instead of `cfo/011/a` maintaining its own third hardcoded copy — see §3 |

**Zero DEPRECATE, zero SPLIT.** No screen mixes unrelated business domains, workflows, or permission
boundaries (`cbm/002-006/a` are each scoped to exactly one of the workbook's module groupings, per
`catalog.wave3.json`'s own sheet-to-screen map, already cited in `11_EXCEL_TO_SCREEN_MAPPING.md`) —
none meet the GOD_SCREEN_RISK bar that would justify a SPLIT, and none are redundant enough to
warrant outright removal (each surfaces a genuinely distinct set of workbook sheets, confirmed by the
per-screen sheet lists already established in `11_EXCEL_TO_SCREEN_MAPPING.md`'s master table).

## §3 — Does any CBM capability duplicate `cfo/*`/`cf/*`/`data/*`, and what should consolidate?

This is the task's specific instruction: check explicitly, don't assume CBM is the final home.
**Two confirmed duplications found, both already summarized in `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`
§C.2/§C.3 — restated here from the CBM side of the relationship, with the consolidation
recommendation:**

### 3a. `cbm/005/a`'s 6 ratios duplicate `func/001/a`'s canonical Formula Registry entries

`cbm/005/a` is a generic `CbmDomainDesk` reading `catalog.wave3.json`'s `FIN-STMT-ANALYSIS_DB` block
— a frozen Excel cache of the same 6 ratios (`#11,12,14,16,18,22,25`) already verified canonical in
`func/001/a` (`10_KPI_REGISTRY.md`). **Consolidation recommendation: `func/001/a` is the owner.**
`cbm/005/a` should not disappear (it still legitimately shows this workbook's *specific* cached
values as a labeled historical snapshot of the source Excel file — a defensible thing to keep
showing, per §C.1's "different entity" reasoning in the mapping doc) but it should stop being an
independent second *source of truth* for the ratio formulas themselves; a reader should be able to
tell "this is a frozen copy of the workbook's own numbers" from "this is a live computation," which
today it cannot.

### 3b. `cfo/011/a`'s build-up rate & cap-table duplicate `cbm/101/a`'s live engine (the headline finding of this audit)

Verified directly from `cfo011.a.vm.ts` (full detail in `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`
§C.3): `cfo/011/a` independently hardcodes `FIN-VALUE_DB`/`FIN-VALUE_CWS`'s exact discount rates
(75.5%/48.0%/25.0%) and cap-table history ($870,906 → $2,672,187 → $10,333,757 → $25,025,373), with
its own code-level provenance comments citing the same Excel rows `cbm/101/a`'s
`assumptions.bundle.json` already extracts and `cbm/001/a`'s engine already computes live
(`val_cap_rate_r1`, `val_npv_r1`). **This is the reverse direction of the duplication risk the task
brief anticipated (CBM absorbing everything) — here it is a non-CBM screen (`cfo/011/a`) that
independently re-implemented CBM's own already-live data**, apparently because whoever built
`cfo/011/a` needed these exact figures and did not know (or could not easily discover) that
`cbm/101/a` already held them live.

**Consolidation recommendation: `cbm/101/a`'s live engine is the owner.** `cfo/011/a` keeps its own
screen (a real, distinct business question — "fundraising history & ownership," per
`SEMANTIC_SCREEN_DATA_CONTRACT_AUDIT.md`-style framing — that legitimately deserves its own UI,
context banner, and export action, none of which CBM's desk pattern provides) but should read its
four constant blocks (`CAPITAL_HISTORY_ROWS`, `EXIT_SCENARIO_ROWS`, `BUILD_UP_ROWS`, and the 4 KPI
cards) from `cbm/101/a`'s engine metrics instead of maintaining its own copy. This requires the
Formula-Registry-level `NEW` build-up-method formula (`EXCEL_FORMULA_FORENSICS.md`) to exist first,
so both screens ultimately trace to one canonical calculation rather than `cfo/011/a` simply pointing
at `cbm/101/a`'s equally-uncanonical live numbers (moving from "3 independent copies" to "2 copies,
one of them live" would be a partial fix, not the real one).

> **[RE-AUDIT 2026-09-01 — REJECTED.]** `cfo011.a.vm.ts`'s own header comment reads, one paragraph
> above the "SỐ LIỆU CANONICAL" text this audit quoted: *"Màn này KHÔNG cross-screen — không sửa file
> nào khác ngoài 3 file dưới `view/cfo/011/a/`"* — an explicit developer-authored scope lock that a
> live read from `cbm/101/a` would directly violate, alongside the already-quoted "KHÔNG được tính lại
> theo công thức riêng." This audit's recommendation would have implementers break an explicit,
> in-file instruction. It is also semantically wrong: `cbm/101/a`'s engine is a **live, user-editable
> what-if sandbox**; `cfo/011/a`'s banner promises a **"100% EVIDENCED," non-dismissible, immutable
> historical record**. These are different mutability contracts around the same numbers, not the same
> capability duplicated — classify as **LEGITIMATE_SNAPSHOT**, not TRUE_DUPLICATION. **Corrected
> recommendation: keep both screens fully independent, no cross-screen read either direction.** The
> Formula-Registry `NEW` build-up-method entry is still worth adding (so `cbm/101/a`'s engine stops
> inline-computing the summation), but its only consumer should be `cbm/101/a`/`cbm/001/a` — never
> `cfo/011/a`. See `EXCEL_TO_UK_MIGRATION_PLAN.md` §B for the full resolution.

### 3c. No other CBM↔non-CBM duplication found

Checked and confirmed clean: `cbm/004/a`'s CAPEX/inventory/AR figures vs. `cfo/010/a`/`apar/001-003_A`
(different entity, not duplication — §C.1 of the mapping doc); `cbm/006/a`'s staffing cost vs. any
`cf/*`/`data/*` payroll concept (none exists in those modules — confirmed via `SYSTEM_SCREEN_AUDIT.md`,
no payroll/staffing capability anywhere outside CBM); `cbm/001/a`'s 3-statement engine vs.
`data/002/a`'s BCTC viewer (different data — one is this Excel file's projection, the other is the
app's real/mock BCTC intake, no overlap).

### 3d. `cbm/001/a`'s own `ratioRows` — a third, previously unresolved ratio source [added 2026-09-01]

`cbm001.a.vm.ts`'s `readonly ratioRows = computed(() => this.rowsOfKind('annual-ratio'))`, rendered
as the "Tỷ số tài chính" table in `cbm/001/a`'s `index.vue` directly under the Valuation block, is a
**third** independent ratio computation — engine-native, derived from `CbmPilotEngine`'s own live
metric bundle, distinct from both `cbm/005/a`'s frozen catalog copy (§3a) and `func/001/a`'s canonical
formulas. This document's own opening section already flagged the cell ("relevant to §3 below") but
§3 as originally written never returned to it — a real gap in this audit, not a considered exclusion.

**Recommendation (new):** unlike `cfo/011/a`, this one probably *should* stay engine-native — it is
the live 3-statement engine checking its own derived output, structurally different from a frozen
read — but "probably should stay" is not the same as "needs no decision." Two concrete options for the
implementation backlog (`EXCEL_TO_UK_MIGRATION_PLAN.md` P1): (a) add a `parityReport()`-style assertion
that `ratioRows`' values equal `func/001/a`'s `#11/12/14/16/18/22/25` evaluated on the same engine
output, or (b) have `cbm/001/a` call the Formula Registry directly for these 7 rows instead of an
inline `annual-ratio` metric kind, eliminating the third implementation outright. Either closes the
gap; leaving it unresolved (this document's original state) does not.

## Navigation registration — a factual observation, not a task item

A direct read of `uk.fn/fn.web/.../view/_registry/programs.json` (293 lines, 48 total screen
entries) found only **`CBM000_A`** registered (`path: "cbm/000/a"`, line 258) — `cbm/001/a` through
`cbm/006/a` and `cbm/101/a` do not appear as `programId` entries in this file as currently checked
out. The task brief states this access/registry issue was already fixed this session; this document
records only what the file on disk shows at the time of this read, without drawing a conclusion or
taking any action on it — per the task's explicit instruction, `programs.json` is out of scope to
touch or investigate further here.

## Summary

| Category | Count | Screens |
|---|---:|---|
| KEEP (no change needed) | 1 | `cbm/000/a` |
| KEEP + EXTEND | 6 | `cbm/001/a`, `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/006/a`, `cbm/101/a` |
| RESTRUCTURE (data-source consolidation) | 1 | `cbm/005/a` (ratio truth → `func/001/a`) |
| RESTRUCTURE (chart interaction, cross-cutting, see `CBM_CHART_INTERACTION_SPEC.md`) | 6 | `cbm/001/a`–`cbm/006/a` (all except `cbm/000/a`, `cbm/101/a` — neither has a chart section) |
| SPLIT | 0 | none |
| MERGE (screen-level) | 0 | none — the two duplications found (§3a/3b) are data-source consolidations, not screen merges; both screens keep their own distinct UI |
| DEPRECATE | 0 | none |

**Bottom line:** all 8 CBM screens earn their place. The real finding of this audit is not "which CBM
screen should die" but **"which non-CBM screen (`cfo/011/a`) accidentally re-built what CBM already
has live"** — a materially more actionable and more surprising result than a straightforward
KEEP/DEPRECATE sweep would have produced, and the reason this document exists as a distinct
deliverable rather than being folded into the main Excel mapping document.

**[RE-AUDIT 2026-09-01]** That finding's *diagnosis* (the duplication exists) holds up under
independent source verification. Its *prescription* (MERGE by live-wiring `cfo/011/a` to `cbm/101/a`)
does not — `cfo011.a.vm.ts`'s own explicit scope-lock comment forbids it, and the mutability mismatch
between a live sandbox and a promised-immutable historical record makes the merge wrong even setting
the comment aside. Corrected resolution: LEGITIMATE_SNAPSHOT, keep both screens fully independent. A
second, smaller duplication (`cbm/001/a`'s own `ratioRows`, §3d) was also newly resolved this pass —
this document had spotted it but never closed the loop.
