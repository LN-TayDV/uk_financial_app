# PFL_SCREEN_COVERAGE_MATRIX

> Updated 2026-11-10 follow-up: PFL-002a NOT_FOUND UI implemented; PFL domain `vue-tsc` clean (`src/views/pfl` 0 errors); `vitest run src/views/pfl` **8 files / 99 tests PASS**. Browser/E2E visual still **BLOCKED**.

## Registry/route vs artifact cross-check

| Screen ID | Business purpose (SPEC/registry) | Domain owner | Entity (SPEC/domain) | Data source | SPEC | Vue implementation | Route | Components/tabs/modals | Interaction (observed) | Test coverage | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PFL-001a | Portfolio list/overview dashboard (SPEC §1/§4.1 M-05 dashboard; registry says list pending) | PFL / Portfolio Management | Portfolio, pending orders context | MOCK/DERIVED in prototype VM; SPEC DTO/domain refs | `screens/PFL/001/a/SPEC.md` | `prototype/src/views/pfl/001/a/index.vue` + vm/css/tests | `/view/pfl/001/a` `PFL001A` meta mainEntry | Table, filters, KPI, create/edit modal flow refs | List, filter, nav to detail (per impl/tests pattern) | `pfl001.test.ts`, `pfl001.component.test.ts` — not re-run fully in this pass except vitest glob earlier context? `vitest run src/views/pfl` included passed files; confirm in report | PARTIAL/MOCK |
| PFL-002a | Portfolio detail: KPI, overview/performance/allocation inline; positions/transactions tabs (implementation embeds 002c/002d inline) | PFL | Portfolio, Position, Transaction, Performance/Allocation VOs | MOCK in VM (`initPortfolioData`, charts/perf fixtures) | `screens/PFL/002/a/SPEC.md` | `views/pfl/002/a/index.vue, pfl002.vm.ts, pfl002.style.css` | `/view/pfl/002/a?portfolioId=` `PFL002A` | Tabs; embeds `<Pfl002c embedded/>`, `<Pfl002d embedded/>`; delete modal; edit via `Pfl002bModal` modalHost | Tab switch, edit modal, delete confirm, rebalance nav `ANL002A`, export, period chips | `pfl002.test.ts`, `pfl002a.component.test.ts` — 1 FAIL (expects NOT_FOUND UI state missing) | PARTIAL/MOCK; **SPEC-vs-impl mismatch** (see gap register) |
| PFL-002b | Create/edit portfolio (modal/form) | PFL | Portfolio | MOCK local/prototype | `screens/PFL/002/b/SPEC.md` (+ domain/entity/i18n/html) | `views/pfl/002/b/index.vue, vm, css` (opened by 002a modalHost) | `/view/pfl/002/b` `PFL002B` also registered; 002a uses modal component import | Modal form fields/validation (impl not deeply changed this pass) | Save emits payload consumed by 002a; close/cancel | Not directly run in this pass | PARTIAL/MOCK |
| PFL-002c | Positions/holdings analysis | PFL / BC-14 | Position, PositionSummaryVO, Security ref (SEC) | MOCK `PositionService.listPositions` (fixed `_portfolioId` unused before? code shows portfolioId read from route in view; service ignores param) | `screens/PFL/002/c/SPEC.md` (+ domain/entity/i18n/html) | `views/pfl/002/c/index.vue, pfl002c.vm.ts, css` | `/view/pfl/002/c?portfolioId=` `PFL002C`; **also embedded in 002a** | Filter symbol/gain, sort, table (FinoraTable), add/edit/delete modals, toolbar, KPI strip, provenance notice | Add/edit/delete modal CRUD local; filter/sort; row select; export/bulk placeholders toast; retry; back button hidden in embedded CSS | No dedicated PFL-002c test files found | PARTIAL/MOCK; **route contract mismatch** |
| PFL-002d | Transactions list/filter/export | PFL / BC-14 | Transaction, TransactionFilterVO | MOCK `TransactionService.listTransactions` | `screens/PFL/002/d/SPEC.md` (+ domain/entity/i18n/html) | `views/pfl/002/d/index.vue, pfl002d.vm.ts, css` | `/view/pfl/002/d?portfolioId=` `PFL002D`; **also embedded in 002a** | Filters (type/date/search), table, detail panel, KPI strip, export, clear filters, toast/provenance | Filter/apply/clear, row detail panel, export (mock/blob path in VM not fully audited), retry | No dedicated PFL-002d test files found | PARTIAL/MOCK; **route contract mismatch** |
| PFL-002e | Position detail (drill from 002c) | PFL / BC-14 | Position, related transactions | SPEC exists; prototype impl present | `screens/PFL/002/e/SPEC.md` | `views/pfl/002/e/index.vue, vm, css, tests` | `/view/pfl/002/e` `PFL002E` meta parent `PFL002C` | Detail grid, tabs/history per SPEC | Not revalidated interactively | `pfl002e.test.ts`, `pfl002e.component.test.ts` (in vitest glob results passed) | PARTIAL/MOCK |
| PFL-002f | Transaction detail (drill from 002d) | PFL / BC-14 | Transaction | SPEC exists; prototype impl present | `screens/PFL/002/f/SPEC.md` | `views/pfl/002/f/index.vue, vm, css, tests` | `/view/pfl/002/f` `PFL002F` meta parent `PFL002D` | Detail grid, edit/delete per SPEC | Not revalidated interactively | `pfl002f.test.ts`, `pfl002f.component.test.ts` (passed in glob run) | PARTIAL/MOCK |
| PFL-003a | (prototype only in views/pfl/003; no SPEC found under `screens/PFL/003`) | UNKNOWN | UNKNOWN | MOCK | **MISSING** in `screens/PFL/003` | `views/pfl/003/a/*` | Route not listed in scanned PFL router section? (inventory shows 003 files exist) — **UNVERIFIED** | — | — | none found | DOMAIN_GAP/SPEC_GAP |
| PFL-004a | (prototype only; no SPEC under `screens/PFL/004`) | UNKNOWN | UNKNOWN | MOCK | **MISSING** | `views/pfl/004/a/*` | **UNVERIFIED** | — | — | none found | DOMAIN_GAP/SPEC_GAP |

## PFL-002a/c/d focused checks (Phase E/F/G - code-level; no browser)

| Check | PFL-002a | PFL-002c | PFL-002d | Status |
|---|---|---|---|---|
| Standalone route exists | Yes `/view/pfl/002/a` | Yes `/view/pfl/002/c` | Yes `/view/pfl/002/d` | VERIFIED (router) |
| Embedded mode implemented | N/A (host) embeds 002c/002d | `props.embedded` + `.embedded` CSS hides back, reduces padding, transparent bg | same pattern | VERIFIED (code) |
| portfolioId from route/query | Yes, watched, `initPortfolioData` | Yes, reads query, watches; defaults `pf-001` | Yes, reads query, watches; defaults `pf-001` | VERIFIED (code) |
| Data loading on tab switch/mount | Tabs inline; overview/perf/allocation use VM data; 002c/002d load on their mount | `loadData` on mount/watch | `loadData` on mount/watch | PARTIAL — embedded remount behavior not browser-verified |
| No duplicate title/back in embedded | Host has title; embedded children hide back via CSS | Back hidden when `.embedded`; `ScreenTemplate title` passed empty when embedded? uses `:title="embedded ? '' : t(...)"` | same | VERIFIED (code) / visual UNVERIFIED |
| Nested scroll/width/spacing | Tab panels render components | `.embedded` removes min-height/padding/background | `.embedded` similar | PARTIAL — needs browser |
| NOT_FOUND/portfolioId invalid | SPEC references NOT_FOUND; **template has no explicit not-found state** (renders with `livePortfolio` from VM init) | Not specified same way | Not specified | **FAIL vs 002a test/spec intent** (component test expects `Không tìm thấy danh mục`) |
| Modal delete confirm | Present, reset on mount/watch | Add/edit/delete modals present | Detail panel; delete not prominent in snippet read | VERIFIED code / PARTIAL |
| i18n key leakage | Uses `t()` | Uses `t()` | Uses `t()` | PARTIAL (runtime not checked) |
| Provenance labeling | SPEC/VM mention MOCK; UI not fully audited for badges on all KPIs | Has `PFL002C_PROV_NOTICE` + evidence badges in template areas seen | Has provenance notice | PARTIAL |
| Actions produce response | Edit/delete/rebalance/export wired to VM/modalHost | Add/edit/delete local VM + toast; export/bulk placeholder toast | Filter/export/retry/detail select wired | PARTIAL/MOCK; backend UNVERIFIED |

## CSS/visual (Phase F - static)
- PFL-002a/c/d use scoped styles (`pfl002.style.css`, `pfl002c.style.css`, `pfl002d.style.css`) with design tokens/variables (`--space-*`, `--border`, `--card-bg` etc.).
- Embedded rules exist for 002c/002d; 002a has tab-panel/card/chart/table layout classes (not fully audited line-by-line).
- **Not verified:** hover/focus/active/disabled, responsive breakpoints, sticky headers/overflow, alignment regressions, cross-domain leakage — **BLOCKED (no browser run)**.

## Interactions (Phase G - static/code)
Actions observed: tab chips, period chips, edit modal, delete confirm, export, rebalance nav, filter inputs/selects, sort buttons, row click/select, add/edit/delete position modals, transaction filters/detail, retry. All appear to have handlers; many outcomes are MOCK/local/toast. **No E2E/browser interaction proof.**

## TypeScript / tests (Phase H partial)
- `vue-tsc --noEmit`: **0 errors in `src/views/pfl/002`** after targeted fixes; **9 errors remain in `src/views/pfl/003,004`** (out of requested 002a-d focus but in PFL domain) — **FAIL (domain-wide)**.
- `npx vitest run src/views/pfl`: **7 files passed, 1 failed**; **98 passed, 1 failed**. Failure: `pfl002a.component.test.ts > shows the not-found state for an unknown portfolioId` — implementation does not render expected not-found message/back action as test specifies. **FAIL**.
