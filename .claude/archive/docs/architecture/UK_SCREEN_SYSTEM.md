# UK_SCREEN_SYSTEM

> Recovered model for the financial FN app: how screens compose from shell → layout → archetype → components.

---

## Composition stack

```text
Screen System (runtime bootstrap)
  └─ Application Shell (ScreenLayout)
       ├─ Header + Navigation (UiHeader + HeaderNavigationMenu)
       ├─ Function bar (UiFunctionBar — toolbar / footer slots)
       └─ Contents (UiContents → one-panel)
            └─ Content Layout (app-*-layout)
                 └─ Sections (tiles, metric strips, tabs, splits)
                      └─ Shared Components (nts-*, app-metric-*)
                           └─ Screen body (index.vue + *.vm.ts)
```

UK COM analog:

```text
master/base.xhtml
  └─ ui-master-header + ui-portal-menu
  └─ ui-master-content
       └─ #functions-area + #contents-area
            └─ nts* KO bindings + panels
```

---

## Screen System layer

**Responsibility:** Bootstrapping, routing, VM lifecycle, dialog host, navigation cache.

| Piece | File |
|-------|------|
| Mount pipeline | `screen-runtime/src/mvvm/shell/mount-screen.ts` |
| Bean registration | `screen-runtime/src/mvvm/registration/screen-bean.decorator.ts` |
| Layout registration | `screen-runtime/src/layout/register-screen-layouts.ts` |
| URL routing | `screen-runtime/src/url/screen-path-routing.ts` |
| Navigation tree | `screen-runtime/src/navigation/fetch-navigation-tree.ts` |
| Generated entries | `screen-runtime/.generated/{screen-id}/{variant}/index.html` |

Every business screen:

1. Defines `defineScreenRegistration({ path, layout: { screenTitle } })`
2. Exports `@Bean(REG) class Xxx extends ScreenModel`
3. Provides `index.vue` using `getModel('SCREENID')`
4. Is discovered by build → `.generated` HTML → gateway URL

---

## Shared Layout layer

### Shell (always)

`ScreenLayout.vue` maps UK regions:

| Slot / region | UK equivalent |
|---------------|---------------|
| `#header` default | `ui-master-header` |
| `header-navigation-menu` | `ui-portal-menu` |
| `ui-function-bar` (top) | `#functions-area` when toolbar slot present |
| `ui-contents` / `.one-panel` | `#contents-area` |
| `ui-function-bar` (bottom) | dialog/modal footer commands |
| `nts-error-dialog` | `kiban` error stack |

### Content (pick one per screen)

Use `FINANCIAL_LAYOUT_GUIDE` (`financial-layout-guide.ts`):

| When | Layout |
|------|--------|
| Default business page | `app-page-layout` |
| CRUD form + Save bar | `app-form-layout` |
| List + detail | `app-master-detail-layout` |
| Search + grid | `app-inquiry-layout` |
| Home / module hub KPIs | `app-dashboard-layout` |
| Table beside chart | `app-pair-layout` or `uk-app-split--table-chart` |
| Approval voucher | `app-approval-layout` |

---

## Archetype layer

Map user task → UK archetype (see `research/UK_SCREEN_ARCHETYPES.md`) → FN content layout.

| Task signal | UK archetype | FN primary layout |
|---------------|--------------|-------------------|
| Pick row, edit right | Master-Detail | `app-master-detail-layout` |
| Save master record | Form Entry | `app-form-layout` |
| Search then list | Search + List | `app-inquiry-layout` |
| Top commands + body | Functions + Contents | `app-page-layout` |
| Module entry cards | Hub Landing | `app-dashboard-layout` (FN extension) |
| Popup editor | Dialog Shell | `ScreenDialog` / `app-shell-dialog` |

**Rule:** Do not skip archetype — pick layout from task, not from visual mimicry.

---

## Shared Components layer

Categories (see `research/UK_COMPONENT_TAXONOMY.md`):

1. **Command** — `NtsButton`, `NtsLinkButton`, `NtsScreenHeader`, `ui-function-bar`
2. **Input** — `NtsComboBox`, `NtsNumberEditor`, `NtsFormLabel`, …
3. **Data display** — `NtsGridList`, `NtsTGrid`, `NtsChart`, `app-metric-card`
4. **Structure** — `NtsTabPanel`, `NtsAccordion`, `app-dashboard-tile`
5. **Feedback** — `NtsErrorDialog`, `ui-notification`, `NtsModal`

UK chrome fidelity tracked in `vue-ui/src/vue/style/uk-chrome-inventory.md` — shims must not override SoT control metrics.

---

## Screen layer (individual)

File triple:

```
view/{module}/{nnn}/{v}/
  index.vue          — template only; getModel('XXXNNN_V')
  {module}{nnn}.{v}.vm.ts   — ScreenModel + business state
  {module}{nnn}.{v}.style.css — width/cell layout only (no chrome override)
```

Optional: `*.vm.test.ts`, local `cm/` components, `_shared/` module helpers.

---

## How a new screen should compose

1. **Register** — `defineScreenRegistration` + `@Bean` with correct `path`
2. **Shell** — rely on `mountScreen` + `ScreenLayout` (do not re-build header)
3. **Pick content layout** — one from `FINANCIAL_LAYOUT_GUIDE`
4. **Place commands** — `#actions` (form), `NtsScreenHeader` (analytics), or `ScreenLayout` `#toolbar` for global strip
5. **Use nts-* components** — not raw HTML controls, unless UK uses plain table (Dupont matrix)
6. **Rebuild** — `npm run uk -- build` for screen; `npm run vite:common` for shared lib changes
7. **Smoke** — HOME + nav tree + new screen URL on `:8085`

---

## UK → FN region mapping (quick reference)

| UK `#functions-area` | FN |
|----------------------|-----|
| Save / Delete / Export buttons | `ui-function-bar` `#toolbar` OR inline toolbar in `app-page-layout` |
| `ntsLinkButton` jumps | `NtsLinkButton` + `navigateToScreenId` |

| UK `#contents-area` | FN |
|---------------------|-----|
| Full width form/grid | `app-page-layout` default slot |
| Left/right split | `app-master-detail-layout` or `uk-app-split` classes |

| UK `ui-portal-menu` | FN `HeaderNavigationMenu` |

---

## Related docs

- `architecture/DEV_STACK_CANONICAL.md` — run/rebuild baseline
- `research/UK_UI_SOURCE_MAP.md` — COM folder map
- `research/UK_SCREEN_ARCHETYPES.md` — pattern catalog
- `research/UK_COMPONENT_TAXONOMY.md` — component names
- `audit/CURRENT_SCREEN_VS_UK.md` — gap analysis
- `rebuild/SCREEN_REBUILD_PLAN.md` — recovery sequence
