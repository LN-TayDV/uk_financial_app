# screen-runtime — Architecture

> SSOT cho layer ② (runtime màn hình UK monorepo). Chi tiết MVVM: [MVVM.md](./MVVM.md).

## Nguyên tắc

1. **Mọi màn hình qua `@Bean`** — metadata, lifecycle, layout, constraints; không walk `view/` lúc runtime.
2. **Kiến trúc MVVM** — `src/mvvm/` là core runtime; product code: `*.vm.ts` (ViewModel) + `index.vue` (View).
3. **Routing Singleton** — `screenRoutingCatalog` khởi tạo lúc `initCommon`; toàn bộ path từ sync; navigate tra catalog O(1); Bean VM lazy load.
4. **Path SSOT** — `src/url/screen-paths.ts`.
5. **Entity scan chỉ infra** — `build/screen-discovery`, `build/codegen`.

## MVVM layer map

| MVVM | Folder | Trách nhiệm |
|------|--------|-------------|
| **Registration** | `src/mvvm/registration/` | `@Bean`, `defineScreenRegistration`, registry, auto-bootstrap |
| **ViewModel** | `src/mvvm/view-model/` | `ScreenModel`, `getModel`, bindings, modal base |
| **View** | `src/mvvm/view/loaders/` + `layout/` + `dialog/` | Load `index.vue`; presentation shells |
| **Shell** | `src/mvvm/shell/` | `mountScreen`, `initCommon` — compose layout + lifecycle host |
| **Lifecycle** | `src/mvvm/lifecycle/` | init → mount → unmounted → destroy |
| **Constraints** | `src/mvvm/constraints/` | `vm.cst.*` |
| **Assets** | `src/mvvm/assets/` | cache, manifest, perf |
| **Platform** | `src/url/`, `src/navigation/` | `routing-graph` (lookup/URL), `routing-navigate` (program nav), `view-path-navigate` (soft/hard contract) |
| **Types** | `types/` | `@generated` — xem [types/README.md](../types/README.md) |

## Pipeline (main screen)

```
*.vm.ts @Bean
  → registration (registry + registerScreenView)
  → view/loaders (index.vue)
  → view-model (getModel + mountScreenView)
  → shell (mountScreen + ScreenLayout)
  → lifecycle (init → mount → destroy)
```

Chi tiết: `src/mvvm/pipeline.ts`, `src/mvvm/README.md`.

## Luồng sync (infra)

```
ProgramsManager.java          @Bean (*.vm.ts)
  programId, pPath, webAppId    path, screenId, layout, registerOnly
         │                              │
         └──────── buildSyncCatalog() ──┘
                        │
                        ▼  npm run uk -- sync
              routing-graph.generated.ts   ← ROUTING_GRAPH (path SSOT)
              screen-dev-loaders.generated.ts   ← dev import() only
              screen-bean-ids.d.ts
              screen-asset-manifest.json
```

**Quy tắc:** dev không khai báo `programId` / `programPath` trong `@Bean`. Thêm màn menu → sửa `ProgramsManager.java` + `@Bean` cùng path; chạy sync.

## Verify gate

`node build/cli/verify-architecture.cjs`
