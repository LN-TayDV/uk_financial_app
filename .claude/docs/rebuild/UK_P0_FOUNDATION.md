# UK P0 Foundation — shared grammar (Phase 6)

> Status: **DONE** · 2026-08-29 · `APPROVE_PLAN: true`  
> Scope: shared tokens + CSS only · **no fleet screen rewrites**

## 1. Delivered

| Item | Location |
|------|----------|
| Tokens `--uk-app-action-height` / `--uk-app-action-gap` / `--uk-app-form-label-width` | `vue-ui/.../theme/_uk-app-emit-preset.scss` |
| Mixins `uk-app-actions-row` · `uk-app-form-row` | `vue-ui/.../theme/_uk-app-primitives.scss` |
| `#functions-area > .button-group` flex host | `uk-app-components.scss` |
| `.fn-actions` / `--halves` / `--hub` / `__main` / `__support` | `uk-app-components.scss` |
| `.uk-app-form-row` · `.uk-app-value-cell` | `uk-app-components.scss` |
| Layout guide pattern map | `screen-runtime/.../financial-layout-guide.ts` |
| Chart→Modal helper (design) | §4 below |

## 2. `#functions-area-bottom`

Already supported by AT-parity shell:

- `shared/_functions-area.layout.scss` mixins
- `UiFunctionBar` `position="bottom"`
- Dialog shim modal footer

FN screens should Teleport footer actions there for Pattern **G** / **M7** — no new chrome invent.

## 3. Ban list (enforced by RULES + this foundation)

| Ban | Why |
|-----|-----|
| Chip / button-tab instead of `nts-tab-panel` | Breaks Pattern tab grammar |
| Per-screen `button { height: … }` ≠ `var(--uk-app-action-height)` | BTN-HEIGHT-001 |
| `!important` / negative margin / absolute field place / override `.nts-input` | CSS cure |
| Re-declare `.fn-actions` in `view/**/*.css` | SoT is `uk-app-components` |
| Patch `routing-graph.generated.ts` | Stack law |

## 4. Chart helper (design-only — code in fleet wave)

**Rule (Pattern A/B list):**

```text
Table toolbar (top-right)
  [Biểu đồ] → ntsModal / ScreenDialog
    → chart bound to SAME table dataSource
```

**Do not** stack a permanent chart under the table for that pattern.

**Exceptions (MD justification required):**

| Pattern | Exception |
|---------|-----------|
| **J** Pair | Table‖Chart 50\|50 via `app-pair-layout` |
| **F** Hub | Mini-viz inside dashboard tile |
| **I** Report | Statement charts under report matrix OK (e.g. CF003) |

**Future helper (P2 → Phase D shipped):** `<table-chart-modal>` in screen-runtime — see `UK_PHASE_D_DATA_STATUS.md`.

## 5. Rebuild

After CSS / export change:

1. `npm run vite:common` (uk.vue hub)
2. `npm run uk -- build {module} --force` for touched screens
3. Hard-refresh browser

**Also fixed (AUTO_BUILD unblock):** re-export `withScreenLoading` / `showScreenLoading` / `hideScreenLoading` / `createChartOptions` from `vue-ui/src/index.ts` — required named exports for `common.bundle.js` assert.
