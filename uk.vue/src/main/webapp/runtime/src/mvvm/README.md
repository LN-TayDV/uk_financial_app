# MVVM â€” runtime core

> Product: [MVVM.md](../../docs/MVVM.md) Â· Platform: [ARCHITECTURE.md](../../docs/ARCHITECTURE.md)

## Layers

| MVVM | Folder |
|------|--------|
| Registration | `registration/` â€” `@Bean`, registry |
| ViewModel | `view-model/` â€” `ScreenModel`, `getModel` |
| View | `view/loaders/` â€” load `index.vue` |
| Shell | `shell/` â€” `mountScreen`, `initCommon` |
| Lifecycle | `lifecycle/` |
| Constraints | `constraints/` â€” `vm.cst` |
| Assets | `assets/` â€” cache, manifest |

Presentation (View UI): `../layout/`, `../dialog/`  
Platform: `../url/`, `../navigation/`

## Pipeline

`pipeline.ts` â€” registration â†’ view-load â†’ view-model â†’ shell â†’ lifecycle

## Public API (View)

- `getModel(screenId)` â€” **duy nháº¥t** cÃ¡ch láº¥y VM trong `index.vue`
- `vm.setupView()` â€” provide/inject (hub/catalog); codegen tá»± inject
- `@Bean` + `defineScreenRegistration` â€” metadata; khÃ´ng dÃ¹ng `registerBean`

## Internal (khÃ´ng export @common/screen)

- `createScreenVm` â€” gá»i khi evaluate `@Bean`
- `prepareModalScreenVm` / `recreateScreenVm` â€” modal registerOnly

