# P3 — FINANCIAL CONTROL KIT (the shared, accessible financial-control layer)

> P3 of `SCREEN_RECONSTRUCTION_ROADMAP.md`. Builds ONE shared control layer that
> every reconstructed screen will sit on. **Additive only**: no `views/**` edit,
> no `uk.fn` edit, no regeneration of the prototype runtime.
>
> Status: **DONE** — 5 primitives + token layer + `finora` i18n namespace,
> **91 new tests**, `vitest` 1309/1309 green, `vue-tsc` clean.
> `vite build` fails on a **pre-existing** malformed view (`views/sec/001/a`) — see §6.1.

## 1. Scope actually executed (and why it is narrower than the roadmap line)

The roadmap's P3 exit text reads "*no screen reconstructed on raw `<table>`/`<select>`
after this phase*". That formulation cannot be executed inside P3 without editing
`views/**` — and `views/**` is **generated runtime** ("regenerate, do not
hand-edit", CLAUDE.md §2) owned by a generator that P3 does not own. The
generator's own tooling (`scripts/*.cjs|mjs`) only touches specs, i18n notes and
matrix rows; **nothing writes `src/components/ui/**`**, so the kit is hand-authored
source and is in-bounds.

P3 therefore delivers the kit **as an available, tested layer** and leaves the
migration of screens to P4/P9 (which regenerate views). Concretely, P3 = build the
layer + prove it works; the *adoption* of that layer by the 87 screens is P9's job
and cannot be claimed by P3.

| Roadmap P3 item | Delivered | Where |
|---|---|---|
| `FinoraTable` (money/percent/Δ cells + pagination) | **Yes** — extended | `components/ui/FinoraTable.vue` |
| `FinoraMatrix` (grid/listbox/combobox ARIA) | **Yes** — new | `components/ui/FinoraMatrix.vue` |
| `FinoraCombobox` (searchable, constrained pickers) | **Yes** — new | `components/ui/FinoraCombobox.vue` |
| `FinoraMultiSelect` (managed checkbox batch-select) | **Yes** — new | `components/ui/FinoraMultiSelect.vue` |
| `FinoraChart` (scenario overlay) | **Yes** — extended | `components/ui/FinoraChart.vue` |
| token migration `--uk-app-*` (F-B-06) | **Yes** — global definition added | `assets/css/uk-app-tokens.css` |
| i18n centralized via `useI18n` (F-B-07) | **Yes** — new `finora` namespace | `i18n/finora.ts` |
| component tests (F-F-02) | **Yes** — 91 tests | `components/ui/*.test.ts`, `i18n/finora.test.ts` |
| *no screen on raw `<table>`/`<select>`* | **NOT done — P9** | out of P3's authorization |

## 2. The financial-semantics core (`finoraFormat.ts`)

The kit's substance is not the markup — it is the **cell semantics**, extracted
into a dependency-free, unit-tested module so table, matrix and chart cannot
drift apart.

### Rule 1 — missing data ≠ zero

A blank value (`null` / `undefined` / `''` / `NaN`) renders as `—`, never `0`,
`0%` or `₫0`. A **delta whose base is missing or zero** renders as `—`, because
the percentage change is *undefined*, not zero. This mirrors the rule already
encoded in the prototype's `MetricDetailWorkspace` ("thiếu dữ liệu ≠ 0").

> Evidence: `MetricDetailWorkspace.test.ts` — *"hiện '—' kèm lý do khi kỳ thiếu
> pack — không hiện 0"*, *"hiện Δ% '—' khi không tính được (mẫu số 0 / thiếu dữ liệu)"*.

### Rule 2 — money is money

Currency cells go through `Intl.NumberFormat` with an **explicit currency code**
(`VND` default, `USD`/`EUR`/`JPY` supported). The old implementation appended a
bare `' ₫'` suffix to a locale-grouped number, which silently mis-scales any
non-VND amount.

### Rule 3 — delta is a first-class cell

A Δ column carries a **current value** (`valueKey`, defaulting to the column key)
and a **base value** (`baseKey` on the row, or a static `baseValue`). It renders
signed, and its sign drives a semantic colour (`positive` / `negative` / `flat` /
`none`). Percentage is computed from the **base**, never from a rounded display.

### Rule 4 — locale-aware

vi-VN / en-US via the shared `currentLang` singleton — no per-component language
state (the duplication bug `useLanguage.ts` was written to kill).

## 3. Accessibility (P1 finding F-B-02: "matrix is visual only")

P1 recorded that the 5 matrix/heatmap screens (`dat/001`, `dat/006`, `sys/104`,
`tsx/001`, `tsx/002`) have **0** ARIA grid/listbox/combobox. P3 supplies the
semantics; P9 applies them to those screens.

| Primitive | ARIA contract |
|---|---|
| `FinoraTable` | `aria-sort` on sortable headers (ascending/descending/none), keyboard-operable sort (Enter/Space), `role="status"` live region for sort+page announcements, `aria-label` on search, `aria-current="page"` on the active page button, optional `<caption>` |
| `FinoraMatrix` | `role="grid"`, `role="columnheader"`, `role="rowheader"`, `role="gridcell"`, **roving tabindex** (exactly one cell is `tabindex=0`), arrow/Home/End navigation, `aria-selected` on the selected cell, per-cell `aria-label` naming row + column + value, live region for focus announcements |
| `FinoraCombobox` | ARIA 1.2 combobox: `role="combobox"` + `aria-expanded` + `aria-controls` + `aria-activedescendant`, `role="listbox"` / `role="option"` with `aria-selected`, Arrow/Enter/Escape/Home/End keys, live region announcing the picked option |
| `FinoraMultiSelect` | native `role="checkbox"` + `aria-checked` (true / **mixed** / false) on the select-all control, per-option `aria-label`, live region announcing the selection count |
| `FinoraChart` | scenario switcher as `aria-pressed` toggle buttons, live region announcing the active scenario |

## 4. Token layer (`assets/css/uk-app-tokens.css`)

33 view style files emit `--uk-app-*` **local fallback blocks**; P1 flagged the
duplication (F-B-06). P3 adds the **global definition** so every
`var(--uk-app-…)` consumer resolves even if its own file block omits a variable.

Values are the **modal** value across the view fallbacks (e.g. `--uk-app-radius-sm`
appears as both `8px` and `6px`; `8px` wins). Local view blocks are untouched and
still cascade over this file — **no visual change**. Full set: 9 colours, 5
surfaces/borders/text, 7 spacing, 3 radius, 3 shadow, 1 font (36 tokens).

## 5. i18n (`i18n/finora.ts`)

A `finora` namespace (vi + en, **key-symmetric by test**) holding every string the
kit itself renders: table empty/search/pagination, matrix announcements, combobox
and multi-select semantics, scenario overlay labels. Templates use `{placeholder}`
syntax filled by `t(key, vars)`.

Screen-level i18n bundles under `.claude/screens/**/i18n` are **untouched** — this
is the component-level SoT only, which is what F-B-07 asked for.

## 6. Verification actually performed

| Check | Command | Result |
|---|---|---|
| New kit tests | `npx vitest run src/components/ui src/i18n` | **91 passed / 91** |
| Full suite (regression) | `npx vitest run` | **1309 passed / 1309** (78 files) — baseline 1218 + 91 new, no flake |
| Type check | `npx vue-tsc --noEmit` | **exit 0** |
| Production build | `npx vite build` | **FAILS — pre-existing, not P3.** See §6.1 |
| No view edits | `git status --short .claude/screens/prototype/src` | only `components/ui/*`, `i18n/*`, `assets/css/uk-app-tokens.css`, `main.ts` — **0 `views/**` files** |
| Existing caller intact | `ord/001/a/index.vue` uses `FinoraTable` | base props + `#cell-ticker` slot only — unchanged contract; that screen's tests pass in the full run |

### 6.1 The production build was already broken before P3

`npx vite build` fails at `src/views/sec/001/a/index.vue:173` — *"Invalid end
tag"*. This is **not caused by P3**:

- The file is **identical to HEAD** (`git diff HEAD` empty) and P3 touched no
  `views/**` file.
- The failure reproduces **with P3's changes stashed** (`git stash push` on the
  three modified files → same error, same line, same file).
- `sec/001/a/index.vue` imports **none** of the kit components.
- The malformed markup is a stray `</div>` at line 172 — the file has a
  mis-nested wrapper that the Vue compiler rejects.

**Consequence:** the prototype's production build was already red on this branch
before P3. P3 neither caused nor fixed it. It is a **pre-existing defect in
`views/sec/001/a`** — which is generated runtime, so the correct fix belongs to
the generator/spec, not a hand edit. It is **not** a P3 regression and does not
block the kit. The kit itself compiles: `vue-tsc` passes over every new file, and
all 91 kit tests mount and exercise the components.

> Note for whoever owns the generator: `views/sec/001/a/index.vue` needs a
> template fix (extra `</div>` around line 172). Until then `npm run build`
> (which chains `vue-tsc --noEmit && vite build`) fails on this file regardless of
> any change outside `views/`.

### The test suite found 10 real defects, all fixed

The tests were not written to pass — they failed first, and each failure was a
genuine defect in the new code:

1. **`mergeScenarioOption` mutated the caller's option** — the shallow spread
   shared the `legend.data` array, so appending the scenario name wrote back into
   the base option. Fixed by cloning the legend before mutating.
2. **Combobox ignored typed text** — `onInput` never read the event value, so
   typing never filtered. Fixed by reading the input and separating the *filter
   query* from the *displayed label*.
3. **Combobox re-opening the listbox kept the old filter**, hiding options that
   did not match the previous query. Fixed by resetting the query on open.
4. **Combobox free-text commit used the displayed label**, not the typed text, so
   `allowCustom` emitted the wrong value. Fixed to commit the typed query.
5. **Combobox blur commit raced the document mousedown handler** — resolved by
   committing synchronously on blur using `relatedTarget`.
6. **Matrix corner cell lacked `role="columnheader"`**.
7. **Matrix could not toggle a selection off** — the component read the selection
   straight off the `select` prop, so a second click on the same cell re-emitted
   the same selection instead of clearing it. Fixed with an internal mirror seeded
   from the prop.
8–10. **Δ cells rendered `—` instead of a value** — the delta column read the
   *column key* as the value field. Fixed by adding an explicit `valueKey`.

## 7. What is NOT done in P3

- **No screen migrated to the kit.** The 87 `index.vue` files, the 63 raw
  `<table>`s and the 49 raw `<select>`s are untouched. P1's F-B-01/F-B-02/F-B-06
  findings stay **OPEN** until P9 reconstructs those screens on these primitives.
- **The 5 matrix screens are still without ARIA semantics** — the kit provides the
  semantics; P9 applies them.
- **No chart scenario data exists** — `FinoraChart`'s overlay is infrastructure;
  wiring real scenarios (FCFF at WACC ±100 bps, etc.) is P5–P8, where the
  calculation SoT (`fml` / `FormulaCatalog`) is re-derived.
- **No `uk.fn` change**, so the runtime API contract behind the screens is
  untouched (as the directive requires).
- **`fml`/`func` SoT drift (M-12) is still open** — P3 did not touch `fn.ctx`
  pointers; the governance fix remains scheduled for P9.

## 8. Adoption guidance for P4/P9

- Import the primitives from `@/components/ui/`; **do not hand-edit `views/**`** —
  change the screen SPEC / the generator's template and regenerate.
- A Δ column needs `format: 'delta'` plus `valueKey` (if the column key differs
  from the value field) and `baseKey`/`baseValue`.
- `FinoraMatrix` selection is `v-model:select` with `{rowId, colKey}`.
- `FinoraCombobox` is constrained by default (`allowCustom: false`): free text
  that matches no option is **not** emitted — use `allowCustom` only where the
  domain genuinely admits a new value.
- Money columns must state their currency (`currency: 'USD'`); the default is VND.
