# PROTOTYPE FAILURE ANALYSIS — P1 (root-cause categories A–G)

> Scope: why the prototype's *layout & component composition* is not financial-grade, per
> user redirect 2026-11-05 ("screen design phải nghiên cứu lại layout, bố trí component —
> table, matrix, combobox, checkbox…"). Forensic, evidence-linked, no code changes.
> Evidence = `grep`/`ls` counts re-verified 2026-11-05 + file reads; counts in
> `PROJECT_BASELINE.md` §4–§5.

## A — Structural / consistency (registry vs disk)
| ID | Root cause | Evidence |
|---|---|---|
| F-A-01 | Three stale inventories, none synced to disk (REGISTRY 75/63, MATRIX 83/68, LAYOUT 75/63 vs disk **87/72**) | §1 reconciled counts |
| F-A-02 | 5 groups on disk unregistered (AUTH/001, DAT/007, DAT/200–202) | `comm` disk-vs-MATRIX |
| F-A-03 | 1 registry row missing on disk (SYS/107) | MATRIX row 59 vs `ls SYS/` = 101–106 only |
| F-A-04 | Naming violation: `views/auth/index.vue` flat vs `<ctx>/<NNN>/<v>/` tree convention | `find views -name index.vue` |

## B — Layout & control composition (**primary, per user**)
| ID | Root cause | Evidence (count) |
|---|---|---|
| F-B-01 | **Tables hand-rolled everywhere** — 63 views raw `<table>`, shared `FinoraTable.vue` used by 1 | §4 census |
| F-B-02 | **No accessible matrix/heatmap primitive** — 5 screens (dat/001, dat/006, sys/104, tsx/001, tsx/002) claim "matrix/heatmap" but **0 `role="grid"` / `listbox` / `combobox`** | §4 census |
| F-B-03 | **`<select>` used as combobox** — 49 views native select; no typeahead/autocomplete primitive for security/period pickers (financial UIs need searchable + constrained pickers) | §4 census |
| F-B-04 | **Checkbox batch-select unmanaged** — 20 views `type="checkbox"`, no shared multi-select/selection-state, no `aria-multiselectable` | §4 census |
| F-B-05 | **Charts bespoke** — inline `<svg>` ×4, `FinoraChart` used 12×; no shared data-chart/axis/scenario overlay | §4 |
| F-B-06 | **CSS token debt** — 68/87 style files legacy `--primary`/`--bg`, only 37 on `--uk-app-*` | §5 |
| F-B-07 | **i18n not centralized** — ~70 `.vm.ts` carry private `t()` while `useI18n` exists (84 views import `useLanguage`) | LAYOUT §6.3 + import census |
| F-B-08 | **Tabs ad-hoc** — 69 views tab UI, 0 shared `role="tablist"`; PFL-002 (6 tabs), SEC-002 (4), CFN mix distinct content in flat tabs | census + LAYOUT §6.1 |

## C — Data / state
| ID | Root cause | Evidence |
|---|---|---|
| F-C-01 | **~60 screens are MOCK (phantom live data)** | P7 evidence + `mocks/` dirs (accounts/orders/portfolio/securities) |
| F-C-02 | State machine missing — only basic loading/loaded, no INITIAL→…→SAVED/ERROR | LAYOUT §6.3 |
| F-C-03 | Context contracts defined in SPEC §14 not implemented in prototype | LAYOUT §6.2 |

## D — Domain / navigation
| ID | Root cause | Evidence |
|---|---|---|
| F-D-01 | AppSidebar routes broken, don't match router paths | LAYOUT §6.2 + SOURCE_MAP §4.1 |
| F-D-02 | Breadcrumb hardcoded in `ScreenTemplate`, not synchronized | LAYOUT §6.2 |
| F-D-03 | 12 contexts (ACC ANL CAS CFN FRM ORD PFL SEC SET TAX TSX UID) have **no runtime domain model** (0 classes) — chain ends at design-intent + FormulaCatalog | s4 §8A.1 (only `ffr` is runtime-verified) |
| F-D-04 | ORD semantics: `ORD/001` "lệnh BUY/SELL" but runtime `ffr.dom.order.FinancialOrder` = "đơn vị tổ chức", not trade orders → **domain↔screen name/semantic mismatch** | ORD SPEC §1 vs s4 §8A.1 |

## E — Component / shared-control reuse
| ID | Root cause | Evidence |
|---|---|---|
| F-E-01 | 5 shared UI components (`FinoraTable/Chart/Metrics`, `MetricDetailWorkspace`, `BusinessModeSelector`) but **only 21/87 views import any** `components/ui|tsx` | import census |
| F-E-02 | No shared form-control kit (input/checkbox/radio/select/combobox/date) — each screen reinvents | F-B-03/04 |

## F — Testing / regression guard
| ID | Root cause | Evidence |
|---|---|---|
| F-F-01 | 1218 tests pass but **71 test files for 87 views** — coverage skews to TSX/SYS; mock screens lightly tested | `find -name *.test.ts` |
| F-F-02 | No component-contract tests for table/matrix/combobox (there is no shared component to test) | F-E-01 |

## G — Financial-domain fit (layout layer)
| ID | Root cause | Evidence |
|---|---|---|
| F-G-01 | Pattern↔purpose mismatch: PFL-001 list-not-dashboard · CFN-001–004 one pattern for 4 analyses · ANL-001 mixed tabs · ACC-001 statement-as-list · TSX-001 matrix-not-ARIA | LAYOUT §6.1 |
| F-G-02 | Financial number semantics (currency/%/bps/negative/missing/zero/estimated) not enforced at layout level (no shared money/percent cell renderer beyond `FinoraTable` `format`) | FINANCIAL_PATTERN_CATALOG §19.1 intent vs 1-view adoption |

## P3 status against these findings (2026-11-05)

P3 built the shared control layer these findings describe. **The findings are not
closed — the layer now exists but no screen has adopted it** (adoption is P9, and
`views/**` is generated runtime that P3 must not hand-edit). See
`audit/FINANCIAL_CONTROL_KIT.md`.

| ID | P3 state | Evidence |
|---|---|---|
| F-B-01 | **KIT READY** — `FinoraTable` extended (money/percent/Δ + ARIA); 63 raw `<table>`s still un-migrated → P9 | `components/ui/FinoraTable.vue` |
| F-B-02 | **KIT READY** — `FinoraMatrix` (grid/columnheader/rowheader/gridcell + roving tabindex); the 5 matrix screens still un-migrated → P9 | `components/ui/FinoraMatrix.vue` |
| F-B-03 | **KIT READY** — `FinoraCombobox` (ARIA 1.2 combobox, constrained by default); 49 raw `<select>`s still un-migrated → P9 | `components/ui/FinoraCombobox.vue` |
| F-B-04 | **KIT READY** — `FinoraMultiSelect` (`aria-checked` true/mixed/false); 20 raw checkboxes still un-migrated → P9 | `components/ui/FinoraMultiSelect.vue` |
| F-B-05 | **KIT READY** — `FinoraChart` gains scenario overlay (pure merge helper + toggle); bespoke inline SVGs remain → P9 | `components/ui/finoraScenario.ts` |
| F-B-06 | **PARTIALLY** — global `--uk-app-*` definitions added (36 tokens); view-local fallback blocks still duplicated → P9 | `assets/css/uk-app-tokens.css` |
| F-B-07 | **PARTIALLY** — `finora` i18n namespace (vi/en, key-symmetric, tested) centralizes the kit's own strings; ~70 screen `.vm.ts` still carry private `t()` → P9 | `i18n/finora.ts` |
| F-E-02 | **PARTIALLY** — form-control kit now has table/matrix/combobox/multi-select; input/radio/date still missing | `components/ui/` |
| F-F-02 | **CLOSED** — 91 component-contract tests for the kit | `components/ui/*.test.ts` |
| F-G-02 | **CLOSED at the layer** — money/percent/Δ semantics enforced by `finoraFormat.ts` (missing ≠ 0, explicit currency code, sign-driven tone), unit-tested | `components/ui/finoraFormat.ts` |
| F-G-03 | Reconciliation/variance layouts (dat/003, tsx/002b heatmap, cas/002 scenario) lack the comparison-matrix primitive they need | F-B-02 |

## Summary — 3 systemic causes
1. **No shared financial-control kit** (table/matrix/combobox/checkbox/money-cell) → every screen hand-rolls (F-B-01..05, F-E).
2. **Registry/prototype drifted apart** (5 unregistered, 1 missing, naming outliers) (F-A).
3. **Mock-first, no state machine / a11y semantics** → screens "render" but aren't financial-grade or reconstructable (F-C, F-B-02/07).
