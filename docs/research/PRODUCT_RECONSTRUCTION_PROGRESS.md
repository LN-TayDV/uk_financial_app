# PRODUCT RECONSTRUCTION — Master Checkpoint

**Status: DAY 1 COMPLETE.** This is the top-level checkpoint for the "Financial Product
Reconstruction, Integration & Full-Fleet Audit" directive (arrived 2026-09-01, after the SBIZ
vertical-slice work already checkpointed separately). This directive is a superset of everything
before it — read this file first in any new session; it points to the narrower checkpoints
(`SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md`, `DAILY_SYSTEM_HEALTH.md`,
`docs/research/daily/DAILY_2026-09-01.md`) for detail already captured there.

**Honesty note, stated up front:** this directive's own §0-39 describes a multi-week (realistically
multi-month) product-reconstruction effort across a ~57-96 screen fleet (57 in `programs.json` as of
this checkpoint; the codegen tool separately reports higher counts including non-`programs.json`
sub-screens — reconcile the exact number as part of Day 1, don't assume either figure). No session
can complete "FULL-FLEET PRODUCT AUDIT + SCREEN CONNECTION GRAPH + CAPABILITY OWNERSHIP MAP +
BUILD/CSS/RUNTIME AUDIT + DATA/FORMULA/BACKEND LINEAGE AUDIT" as one atomic action. Per the
directive's own §32 (daily execution, DONE/PARTIAL/BLOCKED/NEXT, checkpoint-and-stop), this file
tracks real day-by-day progress — never claim more than what a session actually measured.

## What already exists and should NOT be redone from scratch

- **SBIZ domain**: fully researched already (8 companion docs + `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`,
  37 screens specified). Two real screens shipped (`sbiz/001/a`, `sbiz/009/a`), committed
  (`0685891`, `5fab9b6`). This directive's Day 1 inventory should INCLUDE the SBIZ domain by
  reference to those docs, not re-audit it from zero.
- **CBM domain**: audited/refactored earlier this session (nts-grid conversion, `CbmDomainDesk`
  removed per explicit user instruction — each CBM screen now stands alone). Committed. Two shared
  bugs fixed at the component level (border-radius on the grid/tree family; a `border-collapse` gap
  in `nts-grid-list` under-sizing every `:rows="N"` grid). Historical docs:
  `CBM_SCREEN_ARCHITECTURE_AUDIT.md`, `CBM_CHART_INTERACTION_SPEC.md`,
  `EXCEL_TO_UK_MIGRATION_PLAN.md`, `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` (all pre-date this
  directive — read them, don't re-derive).
- **One confirmed live bug already fixed today**: `sys/105/a` crashed on fresh mount (reactive-proxy/
  getter interaction, see `sys105.a.vm.ts`'s inline comment and commit `5fab9b6`) — found via a user-
  reported console dump, not a systematic sweep. This is real evidence that **HTTP-200 reachability
  (already verified for all 57 registered screens today) does NOT mean a screen actually renders** —
  Day 1's runtime audit must check actual client-side render/console health per screen, not just
  routing.
- **NOT yet done, anywhere**: a fleet-wide screen connection graph, capability ownership map, CSS
  primitive inventory, or backend/formula lineage audit for the CFO/CF/AP-AR/DATA/Econometrics/
  Valuation/Settings domains (everything outside SBIZ/CBM). This is the real Day 1 gap.

## Day 1 (COMPLETE)

Dispatched to a background research agent (pure inventory/audit, no code changes); ran to
completion after one rate-limit interruption (resumed via SendMessage, same pattern as the two
earlier agents this session). Delivered both named files, verified read in full this session:

- **`docs/research/PRODUCT_FLEET_INVENTORY.md`** (338 lines) — screen-count reconciliation
  (75 disk/codegen vs. 57 `programs.json`, gap = 14 DEMO sub-screens + 4 `registerOnly` DATA
  upload stubs, fully explained mechanically, not guessed), per-module tables for FUNC/APAR/CF/
  CFO/DATA/FORM/GOV/HOME/SYS/DEMO (65 screens), a real `navigateToScreenId`-grep-based connection
  graph with KEEP/CONNECT classification (no MERGE/DEPRECATE candidates found), and a first-pass
  status tally over the 47 Program-ID'd non-SBIZ/CBM screens: **2 HEALTHY, 17 NEEDS_FIX, 15 MOCK,
  13 UNWIRED**.
- **`docs/research/PRODUCT_CAPABILITY_OWNERSHIP_MAP.md`** (345 lines) — Break-even/Z-Score/
  DSO-DPO/WACC/Cash-Flow/Revenue/Cost/Profit/Working-Capital ownership, with file:line evidence.

**Headline finding**: `CFO003_A` (`cfo003.a.vm.ts:304-306`) independently computes 3 break-even
variants from hardcoded constants, with zero connection to `SBIZ009A`'s canonical `#137/#138/#396`
pipeline — confirmed as *not* a delete-one-keep-other case (different business questions:
project-level capital budgeting vs. per-product CVP) but *is* a genuine Formula-Registry-Candidate
gap (none of the 3 variants have a catalog ID today). Second-tier: DSO/DPO/aging has a 3-deep
duplication stack (`APAR001/002/003_A` + `DATA004_A` each reimplement aging-bucket logic; the real
`InsightService.aparAging()` has zero callers anywhere in the 70-screen non-CBM/SBIZ fleet) — the
single richest duplication concentration found. Notably, the directive's own named worst case
("CFO hardcodes Revenue, Data hardcodes Revenue") was checked directly (§6-9 of the ownership map)
and **not found** to occur for Revenue/Cost/Profit/Working-Capital specifically — real duplication
in this fleet is concentrated in Break-even, Z-Score, and DSO/DPO instead, and mostly takes the
shape of "shared formula, independently-fabricated input" rather than "shared formula, reimplemented
inline" (only 2 confirmed cases of the latter: CFO002's Z-Score weights, CFO003's break-even).

## Next Task
1. **Day 2** per the directive's own suggested (non-binding) schedule: build/codegen/routing
   stabilization — start from the one concrete build-health finding already on record
   (`DAILY_SYSTEM_HEALTH.md`'s `[verify-ports] FAILED` — missing `fn` environment properties files,
   deliberately not fixed yet, see that doc for why).
2. Lowest-risk, highest-value remediation candidates now on record for a future slice (not started):
   - Uncomment the already-written, already-correct `navigateToScreenId` calls in `CFO007_A`
     (`cfo007.a.vm.ts:259,263,267`) and `CFO008_A` (`cfo008.a.vm.ts:193,198`) — their target
     screens (CFO001/002/005) are live today, so the original blocking condition looks satisfied;
     verify what (if anything) depends on the disabled state before flipping.
   - Wire `CFO002_A`'s Z-Score display to the existing catalog `#256`/`#257` instead of its inline
     6.56/3.26/6.72/1.05 weights — flagged as already a documented, deliberate ADR pending BA
     reconciliation, not a silent oversight; don't flip without that reconciliation.
   - Point `APAR001_A`/`APAR002_A`/`DATA004_A` at the real, already-working
     `InsightService.aparAging()` instead of their 3 independent aging-bucket reimplementations.
3. Do NOT re-run the SBIZ-specific or CBM-specific research already done — extend/reference it.
4. Do NOT re-run the Day-1 fleet inventory — it's done; extend it only if a later pass finds it
   stale (e.g. after screens are actually remediated).

## Day 2 (started)

Picked the lowest-risk item off Day 1's own CONNECT list: `CFO007_A`'s and `CFO008_A`'s nav buttons
were real and rendered but wired to no-op VM stubs ("chưa bootstrap" TODOs) whose targets (`CFO001_A`,
`CFO002_A`, `CFO005_A`) are in fact live and registered. Implemented the 4 real `navigateToScreenId`
calls, live-verified all 4 in the browser (screenshots + `window.location.href` checks + console-error
check), committed (`1885baf`). Left `goToTsHub` alone — its named target `HOME00_A` isn't a real
registered screen (the closest match, `HOME001_A`, is a different kind of screen — an executive
dashboard, not a time-series hub), so wiring it would just be a new bug, not a fix.

While verifying live, discovered the local dev **backend was not actually startable at all** this
session — `uk.core/.venv` didn't exist, so `npm run uk -- run` was silently timing out on the BE leg
every time. Root-caused and fixed (see `DAILY_SYSTEM_HEALTH.md`'s 2026-09-02 entries) — also finally
resolved the long-open `[verify-ports] FAILED` "nuance": the Java/Spring backend was formally retired
(Mandate B3/Wave 5), so that check is validating a dead subsystem, not a real gap in the live Django
path. Both findings documented, committed (`d8c2fc6`).

**Practical note for future sessions in this checkpoint chain**: the dev stack (Django :8082 + Vite/
gateway :8085) is now running and healthy as of this checkpoint — `npm run uk -- run --no-open` from
`uk.vue/src/main/webapp` starts cleanly in ~4s now that the venv exists locally. If a future session
finds it broken again (e.g. venv wiped by a clean/reset), re-run: `python -m venv uk.core/.venv` then
install both `uk.core/requirements.txt` and `uk.fn/fn.ctx/requirements-formula.txt` into it.

## Blockers
None architectural. Real, ongoing operational constraint: this repository has multiple concurrent
Claude Code sessions actively committing to it (confirmed multiple times today via oddly-named
commits like "fix formar code" from a peer session, one of which — `35d4fc1` — introduced the
`sys/105/a` crash fixed today). Any remediation touching shared/global files (CSS primitives, build
config, `ScreenModel`/reactive-wrapping internals) should check `git log`/`git status` immediately
before editing, every time, not just once per session.
