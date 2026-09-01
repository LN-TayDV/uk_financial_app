# CURRENT CHECKPOINT

Date: 2026-09-01

## Current Phase
Day 9 COMPLETE (Break-even — audited existing `sbiz/009/a` slice against the fuller G01 spec and
EXTENDED the gaps; did not rewrite the shipped slice, per the directive). Next: Day 1 (Business/Unit
Settings — genuinely new, no existing screen owns this).

## Completed
- Day 0 (research/audit): `SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md`, `_DOMAIN_MODEL.md`,
  `_SCREEN_MAPPING.md`, `_FORMULA_MODEL.md`, `_OPTIMIZATION_MODEL.md`, `_SCENARIO_RISK_MODEL.md`,
  `_DATA_PROVENANCE.md`, `_IMPLEMENTATION_PLAN.md` — all 8 written with file:line citations, verified
  real (not inferred): real Django+ninja backend exists (`uk.core/config/api.py`) but persistence is
  almost entirely absent; Formula Registry `#137/#138/#396` already registered and callable with zero
  backend change; `scipy.optimize` already in production use (no PuLP/or-tools); no repo-wide
  provenance taxonomy exists yet; LAW.md confirmed as the UK screen-convention SSOT.
- `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` — a background agent was dispatched to produce the full
  ~37-screen (groups A–O) spec this directive requires; **status of that agent's output was not yet
  confirmed as of this checkpoint** — the next session MUST check whether that file exists and is
  complete before assuming it's done (see "Next Task" below).
- **`sbiz/001/a`** (`SBIZ001A`, real code, not a plan) — product cost settings: name/fixedCost/price/
  variableCost per product, editable `nts-t-grid`, localStorage-backed
  (`view/sbiz/sbiz-products.ts`), per-FIELD SEED_DEMO→USER_OBSERVED provenance. Registered in
  `programs.json`, reachable at `http://127.0.0.1:8085/view/sbiz/001/a`, has a passing
  `.vm.test.ts` (7 tests).
- **`sbiz/009/a`** (`SBIZ009A`, real code) — break-even: product combo → `[TÍNH BREAK-EVEN]`
  (button-triggered, never auto-runs) → real HTTP call to `postFormulaEvaluate` (#137/#138/#396,
  not mocked) → KPI strip + `[Xem biểu đồ]` → `TableChartModal`, same result dataset as the table.
  Live-verified: CM=17.000₫, CMR=48,6%, BE units=470,59, BE revenue=16.470.588₫ — hand-checked
  correct. Chart line crosses zero exactly at the BE quantity. Has a passing `.vm.test.ts`.
- VM regression suite baseline: **42/45 file PASS**, same 3 pre-existing unrelated failures
  (`cf/102/a`, `cf/103/a`, `home/001/a`) — unchanged by any SBIZ work so far.
- CBM-side work this session (separate from SBIZ, already stable, not part of this module): CBM
  group converted to `nts-grid`/`nts-t-grid`, `CbmDomainDesk` shared base class removed per explicit
  user instruction (each CBM screen now stands alone), border-radius/row-height shared-CSS bugs
  fixed at the component level (benefits every `nts-grid` fleet-wide).

## In Progress
Nothing mid-edit. Day 9 extension is finished, rebuilt, and live-verified (both the normal case and
the edge case, see MCP Verification below).

## Next Task
1. **`docs/research/SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` is now complete** (1863 lines, all 37
   screens, confirmed by this session). One correction was applied at its top: the agent's research
   pass read `sbiz/009/a` as lacking `currentQuantity`/`marginOfSafety`/status (proposing a separate
   "G02" screen, `SBIZ018A`, to add them) — but that gap was closed the same day, directly inside G01,
   concurrently with the agent's research. **Do not build `SBIZ018A` / a separate G02 screen** — read
   the correction note at the top of that doc before trusting any G01/G02 reference in it. Reconcile
   `sbiz/001/a`'s field coverage against that doc's A03 entry next (known gap: no Product Code/
   Category/Active/Status fields yet, see Known Issues).
2. Start Day 1 — Business Settings + Unit Settings. Both are genuinely NEW (confirmed absent in the
   Screen Mapping doc and by this session's own direct source reads — no existing `sbiz` or other
   screen owns business-identity or unit-conversion master data). Scaffold under `sbiz/0NN/a`
   (pick the next free number in the `SBIZ00N` series — 001 and 009 are taken; check the spec doc's
   proposed numbering once available before picking, to stay consistent with its scheme rather than
   inventing a conflicting one).
3. Then continue the Day 0→22+ order (Product Master → Material Master → Recipe/BOM → Cost → ...).

## Screens Completed
- SBIZ001A — `sbiz/001/a` — Product cost settings (minimal: name/FC/price/VC only — does NOT yet
  cover full A03's Product Code/Category/Active/Status fields from the newest brief; that gap is
  real and should be reconciled once `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`'s A03 entry is read).
- SBIZ009A — `sbiz/009/a` — Break-even analysis, NOW INCLUDING the Day 9 extension: current-quantity
  input, margin of safety, units-above-break-even, PROFITABLE/AT_BREAK_EVEN/LOSS status, and the
  NO-ECONOMIC-BREAK-EVEN (`INVALID`) edge case when price ≤ variable cost — verified live in both the
  normal case (qty=600 → "CÓ LÃI", margin of safety 21,6%) and the edge case (variableCost forced
  above price → red "KHÔNG CÓ ĐIỂM HÒA VỐN KINH TẾ", only the negative CM shown, no chart/BE numbers).

## Screens Modified
- `sbiz/009/a/sbiz009.a.vm.ts` — added `currentQuantity`, `breakEvenStatusOf()` (pure, exported,
  directly unit-tested), `statusLabel`, extended `BreakEvenResult`/`kpiItems`/`calculate()` for the
  INVALID short-circuit (CM≤0 → skip #137/#396 entirely, never compute a nonsensical BE quantity).
- `sbiz/009/a/index.vue` — added the current-quantity input, status banner (green/red), invalid-reason
  text, and hid the chart trigger/table-chart-modal when status is INVALID (nothing meaningful to
  chart).
- `sbiz/009/a/sbiz009.a.style.css` — `.sbiz009-a-status`/`.is-profit`/`.is-loss`/
  `.sbiz009-a-invalid-reason`/`.sbiz009-a-field--qty` rules.
- `sbiz/009/a/sbiz009.a.vm.test.ts` — added a `breakEvenStatusOf` describe block (4 cases: no
  quantity entered → neutral not a false claim, above/below/exactly at break-even).

## Backend Completed
- None new. Reusing existing, already-shipped Formula Evaluate endpoint
  (`ctx/func/formula/evaluate`, dispatches to `#137/#138/#396`) — zero backend code written or
  needed for the break-even slice, confirmed in the Formula Model doc.

## Formula Registry
- No new formulas registered yet. `#137 breakEvenQuantity`, `#138 contributionMargin`,
  `#396 breakevenRevenue` reused as-is. Margin-of-safety (`(current − BE) / current`) is a trivial
  client-side derivation from already-fetched formula outputs, not itself registered as a new
  formula ID — reconsider if a later screen needs it server-side too.

## Tests
- `sbiz001.a.vm.test.ts` — 7 tests, all passing (lifecycle, seed provenance, editField persist +
  provenance flip, invalid-input rejection, add/remove product, grid shape).
- `sbiz009.a.vm.test.ts` — 3 tests, all passing (lifecycle, initial state, selectProduct) — the
  network-calling `calculate()` path is not unit-tested (matches this codebase's existing convention
  for every other formula-calling VM, e.g. `cbm/005/a` has no test either) — verified live instead.
- Full VM suite: 42/45, baseline unchanged.

## MCP Verification
- `sbiz/001/a`: live-loaded, seed row renders correctly, note text renders. Editable-grid
  double-click-to-edit interaction is flaky under browser automation (pre-existing TGrid quirk, also
  present in `cbm/101/a` — not a defect introduced by this screen) — persistence/provenance logic
  verified via unit test instead, not blocked on this UI quirk.
- `sbiz/009/a` normal case: live-loaded, qty=600 entered, `[TÍNH BREAK-EVEN]` clicked, result shows
  green "CÓ LÃI (trên điểm hòa vốn)", CM=17.000₫, CMR=48,6%, BE units=470,59, BE revenue=16.470.588₫,
  units above BE=129,41, margin of safety=21,6% — hand-verified correct. Chart modal opens with the
  same dataset, crosses zero at the right quantity.
- `sbiz/009/a` INVALID edge case: forced variableCost(40.000) > price(35.000) via localStorage,
  reloaded, calculated — correctly shows red "KHÔNG CÓ ĐIỂM HÒA VỐN KINH TẾ", a plain-language reason,
  only the negative CM (5.000₫ loss) in the KPI strip, no BE units/revenue/chart — exactly the "no
  nonsensical break-even number" behavior the brief requires. Seed data reset afterward.

## Known Issues
- TGrid editable-cell double-click interaction unreliable under automated browser control (not
  browser-only — believed to affect real mouse use too in edge cases, but unconfirmed; flagged, not
  fixed, out of scope for this module — it's a shared `uk.vue` component behavior, not SBIZ-specific).
- `sbiz/001/a`'s product fields are narrower than the newest brief's full A03 spec (no Product Code/
  Category/Active status yet) — real gap, not yet reconciled against
  `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md`.

## Blockers
- None architectural. Two background research/spec agents were dispatched this session
  (Phase 0 research — confirmed completed; screen-by-screen spec — dispatch confirmed, completion
  NOT yet confirmed as of this checkpoint).

## Git State
This repo has git (contrary to earlier session assumption of no-git) but is **shared with at least
one concurrent peer Claude Code session** actively committing unrelated "LAW.md Round 4/5 UK-standard
redo" work directly to `master`. A prior background-agent worktree conflict this session was resolved
by discarding the agent's uncommitted work per explicit user choice ("peer session wins"). **Do not
assume exclusive ownership of `master` — check `git log -5` and `git status` for concurrent changes
before any destructive git operation, and do not force-overwrite peer commits.**
No commits have been made for the SBIZ work yet (not explicitly requested by the user this session —
per this session's standing git-safety rule, only commit when asked, though this directive's §17 asks
for per-slice commits going forward — confirm with a `git status`/`git diff` review before the first
SBIZ commit, and use commit messages matching this directive's example style, e.g.
`feat(sbiz): add product master`).

## Resume Instruction
**Superseded/broadened by a later directive this same day** — see
`docs/research/daily/DAILY_2026-09-01.md` for the current, authoritative daily-loop process (system
health audit → priority ranking → ONE primary objective, not just "continue the SBIZ day plan"
in isolation). Read that file first; it points back here for SBIZ-specific detail. Do not ask the
user whether to continue — proceed autonomously per both directives, and only stop to ask if a
genuine irreversible-conflict/data-loss/security/unresolvable-ambiguity blocker is hit.
