# PFL_GAP_REGISTER

> Full-chain revalidation gaps. Statuses: `OPEN`, `BLOCKED`, `RISK_ACCEPTED_NOT_SET`, `INFO`. Severity: `HIGH/MEDIUM/LOW`.

| ID | Area | Item | Evidence | Impact | Status | Severity |
|---|---|---|---|---|---|---|
| GAP-PFL-001 | Source/formula | Full PDF extraction not done for cost basis/FIFO-vs-VWAP, realized gain proportional lot method, fees/taxes/corporate actions/FX, allocation/NAV edge cases | Phase A: only inventory+KB partial | Financial correctness unverified beyond fixtures/SPEC text | OPEN | HIGH |
| GAP-PFL-002 | SPEC vs UI behavior | PFL-002a invalid `portfolioId`/NOT_FOUND: component test expects `Không tìm thấy danh mục` + no KPI + back action; implementation renders normal UI from VM init data | `pfl002a.component.test.ts` failing; `views/pfl/002/a/index.vue` no not-found branch | User/error-state correctness; test suite red | OPEN | HIGH |
| GAP-PFL-003 | SPEC vs architecture | PFL-002a SPEC §4.2/§4.5 models Positions/Transactions as child page navigation to PFL-002c/PFL-002d; implementation embeds `<Pfl002c embedded/>`/`<Pfl002d embedded/>` inline and comments acknowledge mismatch | SPEC read; 002a template/script + 002c/d embedded props/CSS | Context contract, deep-link/restoreOnBack, standalone parity semantics diverge; needs product/arch decision | OPEN | HIGH |
| GAP-PFL-004 | Route contract | PFL-002c/d SPEC deep-links `/portfolios/:id/positions|transactions`; prototype router uses `/view/pfl/002/c|d?portfolioId=`; registry docs also legacy-style paths | SPEC §3, router, SCREEN_REGISTRY | Deep-link compatibility/documentation drift | OPEN | MEDIUM |
| GAP-PFL-005 | Data provenance | SEC current price, order pending counts, ORD/ANL/SEC cross-domain data not wired; all displayed as fixtures/mock/local | PFL domain design refs SEC; prototype VMs use static/mock services | Production truthfulness risk if mock not labeled everywhere | OPEN | HIGH |
| GAP-PFL-006 | Test coverage | No component/VM tests for PFL-002b/c/d; PFL-002a has 1 failing spec-alignment test | `views/pfl/002/*` test inventory; vitest run | Regressions in embedded/standalone/modals/filters unguarded | OPEN | MEDIUM |
| GAP-PFL-007 | Domain-wide TS | `vue-tsc` still fails in `views/pfl/003/a`, `views/pfl/004/a` (9 errors) | type-check output | PFL domain not type-clean | OPEN | MEDIUM |
| GAP-PFL-008 | Visual/E2E | No browser run: embedded/standalone, tab rapid switch, responsive, sticky/scroll, overflow, focus/keyboard, modal stacking, dropdown/date picker behavior unverified | Environment constraint in this pass | Layout/interaction regressions possible | BLOCKED | HIGH |
| GAP-PFL-009 | Calculation completeness | Corporate actions, FX, fee/tax lot handling, settlement/trade date semantics, allocation Σ+cash=100%, divide-by-zero guards, benchmark data source — not evidenced in prototype | SPEC/domain partial; prototype fixtures omit | Financial domain completeness gap | OPEN | HIGH |
| GAP-PFL-010 | SPEC completeness/consistency | 002a has rich §36 sections/SDL; 002c/d include §36A/§36B/§36D tables; need full semantic parity with implementation (esp. embedded mode not specified as implemented behavior). 002b modal+route dual mode; PFL-003/004 prototype have no SPEC in `screens/PFL` | Artifact inventory | Traceability and implementation intent drift | OPEN | MEDIUM |
| GAP-PFL-011 | Legal/tax trace | `knowledge/references/legal/*` relevance to portfolio/investment reporting/tax not mapped to PFL | Phase A | Compliance/traceability unknown | OPEN | MEDIUM |
| GAP-PFL-012 | i18n/encoding runtime | UTF-8 preserved in edits; no full vi/en key parity audit or runtime leakage check for all PFL screens | static review only | Localization regressions possible | OPEN | LOW |
| GAP-PFL-013 | Delete semantics | PFL-002a test expects `status INACTIVE` after delete confirm; SPEC mentions soft delete/mock in places — ensure consistent business rule and audit trail labeling | `pfl002a.component.test.ts` + SPEC/impl behavior | Data lifecycle ambiguity | OPEN | MEDIUM |

## Closed in this pass (evidence)
| ID | Fix | Evidence |
|---|---|---|
| FIX-PFL-TS-001 | PFL-002a: removed unused `livePositions/transactions` imports, unused `tabId` param in `isNavTab` | `views/pfl/002/a/index.vue`; `vue-tsc` no `src/views/pfl` errors |
| FIX-PFL-TS-002 | PFL-002c/d: `defineProps` marked used via `_props`/`void _props` to satisfy `noUnusedLocals` while keeping template `embedded` behavior | `views/pfl/002/c/index.vue`, `d/index.vue`; `vue-tsc` clean for PFL |
| FIX-PFL-NF-001 | PFL-002a: added SPEC-aligned `NOT_FOUND` UI state (`t('PFL002A_96')`, no KPI strip, back action) driven by existing `vm.notFound` from `initPortfolioData` | `views/pfl/002/a/index.vue` imports `notFound`, renders `.error-state` with back `goBack()`; `PFL002a_96` exists in VM i18n vi/en; `vitest src/views/pfl/002/a` 28/28 PASS; all PFL vitest 99/99 PASS |
| FIX-PFL-TS-003 | PFL-003a/004a: removed unused imports/vars, fixed malformed `errorMessagedebugger` expose, fixed TS2367 empty-state type narrowing (`hasData` computed), fixed declaration order/duplicates in 004a, kept MOCK analytics wiring | `views/pfl/003/a/{index.vue,pfl003a.vm.ts}`, `views/pfl/004/a/{index.vue,pfl004a.vm.ts}`; `vue-tsc` no `src/views/pfl` errors |

## Updated required decisions (do not auto-resolve)
1. **002a child tabs (GAP-PFL-003):** implementation embeds `Pfl002c/Pfl002d` inline (comment cites SPEC mismatch). Either update SPEC/registry/context contract/tests to document approved embed+standalone dual-mode, or restore navigation-only child behavior. Do not silently change architecture.
2. **Route canonical form (GAP-PFL-004):** SPEC deep-links `/portfolios/:id/positions|transactions` vs router `/view/pfl/002/c|d?portfolioId=`. Canonicalize across SPEC/registry/router/links.
3. **Financial formulas/provenance (GAP-PFL-001/005/009):** confirm VWAP/FIFO/lot method, realized gain with fees/taxes/settlement/trade date, corporate actions, FX, allocation Σ+cash/NAV guards, SEC price provenance before production labeling.
4. **002b/c/d test coverage (GAP-PFL-006):** add VM/component tests for modals, filters, embedded/standalone behavior, export placeholders marked MOCK.
5. **SPEC completeness (GAP-PFL-010):** PFL-003/004 have prototype implementations but no SPEC/domain/entity under `screens/PFL/003,004` in inventory; classify and author or mark domain gap.