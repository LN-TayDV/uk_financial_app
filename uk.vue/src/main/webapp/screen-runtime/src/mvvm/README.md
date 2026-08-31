# MVVM — screen-runtime core

> Product: [MVVM.md](../../docs/MVVM.md) · Platform: [ARCHITECTURE.md](../../docs/ARCHITECTURE.md)

## Layers

| MVVM | Folder |
|------|--------|
| Registration | `registration/` — `@Bean`, registry |
| ViewModel | `view-model/` — `ScreenModel`, `getModel` |
| View | `view/loaders/` — load `index.vue` |
| Shell | `shell/` — `mountScreen`, `initCommon` |
| Lifecycle | `lifecycle/` |
| Constraints | `constraints/` — `vm.cst` |
| Assets | `assets/` — cache, manifest |

Presentation (View UI): `../layout/`, `../dialog/`  
Platform: `../url/`, `../navigation/`

## Pipeline

`pipeline.ts` — registration → view-load → view-model → shell → lifecycle

## Public API (View)

- `getModel(screenId)` — **duy nhất** cách lấy VM trong `index.vue`
- `vm.setupView()` — provide/inject (hub/catalog); codegen tự inject
- `@Bean` + `defineScreenRegistration` — metadata; không dùng `registerBean`

## Internal (không export @common/screen)

- `createScreenVm` — gọi khi evaluate `@Bean`
- `prepareModalScreenVm` / `recreateScreenVm` — modal registerOnly
