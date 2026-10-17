# SYSTEM_BASELINE — Finora Prototype Baseline (2026-10-17)

> **Scope of this baseline**: `.claude/screens/prototype/` — a Vue 3 + TypeScript prototype (5,180 files).
> The project root also contains a separate production stack (`uk.core` + `uk.fn` + `uk.vue`) which is
> NOT in scope for Finora quality work. Finora is the financial-app prototype; production is the
> product. This file establishes the truth about the prototype only.

---

## 1. Repository structure (verified)

| Path | Type | Notes |
|---|---|---|
| `.claude/screens/prototype/` | Vue 3 + TS prototype (5,180 files) | **SCOPE of all Finora work** |
| `.claude/screens/uk-html/` | 13 standalone HTML pattern references | Reference for SDL |
| `.claude/screens/{ACC,ANL,APA,…}/` | 63 unique screen contexts w/ SPEC.md | Step-3 design artifacts |
| `uk.core/`, `uk.fn/`, `uk.vue/` | Production stack | **OUT OF SCOPE** (protected) |
| `phase0_inventory.txt` | 41 Damodaran xls + 4 xlsx inventory | Reference (not used in prototype) |
| `.claude/work/diagnostics/` | p0-navigation, p1-stub, p2-mock | Prior round evidence (PASS) |
| `.claude/step3/` | This baseline + future planning artifacts | WRITE TARGET |

**Immutability**: `.claude/screens/**` is reference only; **runtime SoT for screens** is
`.claude/screens/prototype/src/router/index.ts` + the Vue views themselves.

## 2. Authoritative sources (provenance order)

| Concern | Path | Authority |
|---|---|---|
| Runtime routes | `.claude/screens/prototype/src/router/index.ts` | **CANONICAL for navigation** |
| Runtime views | `.claude/screens/prototype/src/views/**/*.vue` + `.vm.ts` | **CANONICAL for behavior** |
| Screen registry | `.claude/screens/prototype/src/navigation/screen-tree.ts` | Parent/child chain |
| i18n | per-VM `i18n = { vi, en }` object + `useLanguage` composable | **CANONICAL for translations** |
| SPEC.md | `.claude/screens/{CTX}/{NNN}/{v}/SPEC.md` | Design intent only (reference) |
| MATRIX.md | `.claude/screens/MATRIX.md` | Step-3 status (uk-review PASS) |
| SCREEN_GAP_MATRIX.md | `.claude/step3/SCREEN_GAP_MATRIX.md` | Already-existing gap analysis |
| Tests | `.claude/screens/prototype/src/views/**/*.test.ts` | Vitest 2.1.9, happy-dom |
| Build | `npm run build` → 82 chunks, 5.0M dist | Vue 3 / Vite 5 |

## 3. Screen inventory (verified by file count)

| Subsystem | Views | Routes | Notes |
|---|---|---|---|
| ACC | 8 | 8 | Cash flow, accounts, transactions |
| ANL | 2 | 2 | Analytics dashboard, rebalance |
| APA | 5 | 5 | AP/AR analysis, configuration |
| CAS | 5 | 5 | Cash management, B03 report |
| CFN | 6 | 6 | DuPont, Z-Score, WACC, covenants |
| DAT | 10 | 10 | Data management (DAT-104A in SPEC, missing view per SCREEN_GAP_MATRIX) |
| FRM | 4 | 4 | Formula library (FRM-001A has defects per SCREEN_GAP_MATRIX) |
| GOV | 2 | 2 | Period close (GOV-002A missing SPEC per SCREEN_GAP_MATRIX) |
| HOM | 1 | 1 | Home dashboard |
| ORD | 3 | 3 | Order list, detail, create modal |
| PFL | 5 | 5 | Portfolio (PFL-003a, PFL-004a missing — see SCREEN_AUDIT_MANIFEST) |
| SEC | 4 | 4 | Securities, chart, watchlist |
| SET | 7 | 7 | Settings (4 SPECs missing per SCREEN_GAP_MATRIX) |
| SYS | 7 | 7 | System config |
| TAX | 2 | 2 | Tax management, reports |
| TSX | 8 | 8 | Time-series workspace, heatmap, comparison |
| UID | 2 | 2 | KPI panel, period selector |
| auth + screens | 2 | 0 | Not registered in router (auth + screens/) |
| **Total** | **81 views** | **80 routes** | 1 view (DAT-104A) is missing |

**Empty screens** (verified): PFL/003/a and PFL/004/a directories exist but no `index.vue` or
`.vm.ts`. Discovered via `find views/pfl/ -name "*.vue"`: only 001, 002/a, 002/b, 002/c, 002/d
have files. **Confirmed: PFL-003a and PFL-004a are NOT in router** (no `pfl/003/a` route in
`router/index.ts`).

## 4. Test infrastructure (verified)

- **Runner**: Vitest 2.1.9 (Vite 5 compatible)
- **Env**: happy-dom
- **Config**: `vitest.config.ts` at prototype root
- **Aliases**: `@` → `./src`, `#` → `./src/types`
- **Pattern**: `src/**/*.test.ts`, `src/**/*.test.tsx`, `src/**/*.test.vue`
- **Existing test files (4)**: `acc/002/a/acc002.test.ts` (15), `acc/102/a/acc102.test.ts` (16),
  `ord/001/a/ord001.test.ts` (8), `ord/002/a/ord002.test.ts` (7). **46/46 PASS per manifest**.

## 5. Defect indicators (file-level evidence)

| Signal | Count | Source |
|---|---|---|
| `console.log` calls in views | 17 | grep across `src/views/**` |
| `alert(...)` in templates/vms | 41 | grep across `src/views/**` |
| `router.push` calls (real navigation) | 5 | grep (low for 80 routes) |
| Hardcoded Vietnamese text in templates | 127 lines | grep `>[A-ZÀÁ…][a-zA-Zà-ỹ ]+<` |
| `t('KEY')` i18n calls | 2025 | grep |
| MOCK/placeholder annotations | many | grep — most are comments, but several `chart-echarts` divs labeled "Chart placeholder" are real |
| Files with `null` subdirectory | 2 (ord/001/a, plus one in pfl) | file system |
| Screens in SCREEN_AUDIT_MANIFEST noted as "clean" | 61 / 81 | prior round |
| Screens fixed in prior round | 20 (15 mock-handlers + 3 copy-paste + 1 i18n + 1 empty) | prior round |

**Read this carefully**: many of the 127 "hardcoded Vietnamese text" hits are inside
`<th>`, `<td>`, `<div class="kpi-card__label">`, etc. — not all of these are user-facing
labels. The number is an upper bound; precise impact must be re-measured per screen.

## 6. Prior round outcome (cited, not yet re-verified)

- **P0 Navigation**: 80/80 routes + sidebar tree expansion → PASS (`vue-tsc` + `vite build`)
- **P1 Stub functions**: 19 → 0, all wired → PASS
- **P2 i18n Tier 1**: 13 strings fixed in 5 screens (ACC-001a, ACC-002a, ACC-102a, APA-101a, APA-102a) → PASS
- **P2 ECharts migration**: REMAINING (chart-placeholder divs in templates)
- **P2 Mock data centralization**: 1 done (ORD002B); 48 screens have 205+ hardcoded strings remaining
- **P3 Polish**: partial (transitions, a11y CSS); aria-label auto-fix aborted
- **Test coverage**: 4 files / 46 tests (only ACC×2 and ORD×2)

## 7. Toolchain & commands (verified from AGENTS.md)

| Action | Command |
|---|---|
| BE dev (Django :8082) | `cd uk.core && .venv\Scripts\python manage.py runserver 8082` |
| FE dev (Vue :8085) | `cd .claude/screens/prototype && npm run dev` (uses `vite`) |
| FE type-check | `npx vue-tsc --noEmit` |
| FE build | `npm run build` |
| FE tests | `npx vitest run` (per `vitest.config.ts`) |
| Kill ports | `npm run kill:be` / `npm run kill:fe` |

## 8. Scope of authority

- **CAN modify**: `.claude/screens/prototype/src/**` (Vue views, VMs, tests, i18n)
- **CAN modify**: `.claude/screens/prototype/src/router/index.ts` (route registration)
- **CANNOT modify** (per CLAUDE.md §3): `.claude/screens/**/SPEC.md`,
  `.claude/screens/uk-html/**`, `.claude/screens/MIGRATION_CHECKPOINT.md`,
  `.claude/screens/REGISTRY.md`, `.claude/screens/SOURCE_MAP.md`
- **CANNOT touch** (per CLAUDE.md §6): `uk.core/**`, `uk.fn/**`, `uk.vue/**`, application code

## 9. Known limitations of this baseline

- **No runtime test performed in this round.** I did not boot `npm run dev` or run `vue-tsc`.
  The 46/46 PASS figure is from `SCREEN_AUDIT_MANIFEST.md` and must be re-verified before any
  P0 acceptance.
- **The 127 hardcoded-text count is heuristic**, not audited. Many hits are non-user-facing
  (column header candidates, tooltip text candidates, English-language placeholders).
  Per-screen audit required.
- **`auth/` and `screens/` views** are not registered in router. They may be utility views
  or dead code. Cannot determine from inventory alone.
- **SCREEN_GAP_MATRIX.md was generated against an older inventory** (2026-10-12). Some
  findings (e.g. ACC-001A empty tab, FRM-001A defects) may be partially addressed by the
  P2 round (numeric alignment touched ACC-001a). **Re-verification required** before
  committing to fix tasks based on these.
- **Vue 3 + TypeScript** project, not the production Python DDD stack. Do not import
  domain artifacts from `uk.fn/fn.ctx/**` into prototype views.
