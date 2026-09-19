# UK_UI_SOURCE_MAP

> **Source truth (read-only):**  
> `C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp`

## Top-level view modules (COM)

Folders directly under `view/` (sample from filesystem):

| Prefix | Examples | Notes |
|--------|----------|-------|
| `ccg` | Portal, header, shared graph | Shell + navigation (`ccg/015/com/portal/`) |
| `cas`, `cmm`, `cps`, `cdl`, `cpg` | HR / personnel domains | High MD + form density |
| `cli`, `cmf`, `elm` | Lists, elements | Search/list patterns |
| `kcp`, `kal` | Shared trees/lists | `kcp/share/tree.ts` |
| `wizard` | Multi-step flows | `wizard/component/*` |
| `share` | Cross-module models | `view/share/model.js` |
| `common` | System errors | `common/error/*` |
| `sample`, `test` | Non-production | Exclude from archetype law |

**Corpus scale:** ~5,500 files under `view/` (561+ `index.xhtml` screens in prior inventory).

## Screen path convention (UK COM)

```
view/{module}/{screenNo}/{variant}/index.xhtml
view/{module}/{screenNo}/{variant}/{module}{screenNo}.{variant}.vm.ts|js
view/{module}/{screenNo}/{variant}/{module}{screenNo}.{variant}.style.css
```

- **module** — 3-letter program id (`cas`, `cps`, `cmm`, …)
- **screenNo** — zero-padded numeric (`001`, `010`, `018`)
- **variant** — single letter screen mode (`a` main, `b` sub, `c` dialog branch, …)

URL pattern: `/view/{module}/{screenNo}/{variant}/index.xhtml`

Financial FN product mirrors this under `uk.fn/.../view/` with Vue entry `index.vue` + `*.a.vm.ts`.

## Master templates (`webapp/master/`)

| File | Purpose | Key regions |
|------|---------|-------------|
| `base.xhtml` | Standard authenticated shell | `ui-master-notification`, `ui-master-header`, `ui-master-content`, `ui-portal-menu`, `kiban` error |
| `base-login.xhtml` | Login shell | Header without full portal |
| `masterpage.xhtml` | Minimal KO wrapper | `#master-wrapper` / `#master-content` |
| `dialog.xhtml` | Modal shell | Extends `base.xhtml`; content only in `#master-content` |
| `dialogsidebar.xhtml` | Dialog + sidebar | Sidebar navigator variant |
| `sidebarpage.xhtml` | Sidebar workspace | `#sidebar` + `.sidebar-content` table layout |
| `sidebar.xhtml` | Sidebar fragment | Used by sidebarpage |
| `freelayout.xhtml` | No standard chrome | Rare full-bleed |
| `noheader.xhtml` | Content without header | Embedded views |

Evidence — `base.xhtml`:

```xml
<div data-bind="ui-master-notification" class="hidden"></div>
<div data-bind="ui-master-header"></div>
<div data-bind="ui-master-content">
    <ui:insert name="content" />
</div>
<div data-bind="ui-portal-menu"></div>
```

## In-screen layout regions (inside `content`)

Observed across COM screens (grep corpus):

| Region ID / class | Role | Frequency signal |
|-------------------|------|------------------|
| `#functions-area` | Top command strip (Save, Delete, Export, links) | ~404 screens |
| `#contents-area` | Primary scrollable body | ~465 screens |
| `#left-area` / `#content-left` | Master pane | MD screens |
| `#content-right` / `#right-area` | Detail pane | MD screens |
| `.panel.panel-frame` | Section frame | Hub + form blocks |
| `#sidebar-area` | Left module nav | `sidebarpage.xhtml` |

## Navigation / shell integration

| Asset | Path | Role |
|-------|------|------|
| Portal menu | `view/ccg/015/com/portal/portal.js` | Loaded in `base.xhtml` `<head>` |
| Portal CSS | `view/ccg/015/com/portal/portal.css` | Mega-menu chrome |
| Header widgets | `view/ccg/020/a`, `view/ccg/003/a` | Preloaded in `base.xhtml` |
| Binding | `data-bind="ui-portal-menu"` | KO portal mount point |

Financial Vue port equivalent:

- `ScreenLayout.vue` → `ui-master-layout` + `ui-header` + `HeaderNavigationMenu`
- `fetch-navigation-tree.ts` → `POST …/webapi/navigation/tree`

## Shared / reusable view code

| Path | Contents |
|------|----------|
| `view/share/` | Shared KO models |
| `view/ccg/share/` | CCG VM/service, graph/chart helpers, dialog starters |
| `view/kcp/share/` | Tree/list utilities (`tree.ts`, `list.ts`) |
| `view/{module}/{screen}/shr/` | Screen-family shared bases (e.g. `cmm/018/shr/`) |
| `view/{module}/{screen}/cm/` | Screen-local components (e.g. `cps/020/a/cm/`) |

## Screen composition entry pattern

Typical `index.xhtml`:

```xml
<ui:composition template="/master/base.xhtml">
    <ui:define name="htmlHead">
        <com:scriptfile path="cps010.a.vm.js"/>
        <com:stylefile path="cps010.a.style.css"/>
    </ui:define>
    <ui:define name="content">
        <div id="functions-area">…commands…</div>
        <div id="contents-area">…body…</div>
    </ui:define>
</ui:composition>
```

Dialog screens use `template="../../../../master/dialog.xhtml"` (e.g. `cdl/034/c`, `ccg/015/r`).

## Key exemplar screens (cited in archetypes)

| Path | Pattern |
|------|---------|
| `view/cas/001/a/index.xhtml` | Master-detail + `ntsGridList` + `#functions-area` |
| `view/cps/010/a/index.xhtml` | Search condition editor + dual listbox |
| `view/cps/018/a/index.xhtml` | Hub landing — panel grid + redirect buttons |
| `view/cmm/018/x/index.xhtml` | Multi-variant screen family |
| `view/ccg/015/j/index.xhtml` | Full base shell + rich content |
| `view/elm/004/b/index.xhtml` | Functions + contents minimal |

## Product comparison roots

| Tree | Role |
|------|------|
| `financial-app/uk.fn/.../view/` | FN business screens (Vue + `@Bean`) |
| `financial-app/uk.vue/.../screen-runtime/` | Shell, layouts, MVVM bootstrap, navigation |
| `financial-app/uk.vue/.../vue-ui/` | `nts-*` / `ui-*` component port from UK KO |

## What is NOT in UK COM source

These exist only in the **financial FN Vue stack** (document separately):

- `defineScreenRegistration`, `@Bean`, `ScreenModel`
- `app-page-layout`, `app-dashboard-layout`, … (16 content layouts)
- `ScreenLayout.vue` wrapper (maps to `base.xhtml` regions)
- `HeaderNavigationMenu.vue` (maps to `ui-portal-menu` + navigation API)

Do not claim UK COM has dashboard KPI layouts — corpus shows **hub/task** (`cps/018`) not Grafana-style KPI walls.
