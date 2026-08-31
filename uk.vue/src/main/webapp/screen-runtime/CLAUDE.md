# CLAUDE.md — screen-runtime hygiene

Áp dụng cho `screen-runtime/**` và codegen routing liên quan. Gate script:
`build/cli/verify-architecture.cjs`.

## Cấm

- **Shim `@deprecated`** — migrate caller sang API mới rồi **xóa** file/export. Không giữ
  alias "một release".
- **Import/file dư** — không import symbol không dùng, không re-export chỉ để tương thích ngược.
- **`program-routing.ts`** — đã xóa. Lookup → `routing-graph.ts`; navigate →
  `routing-navigate.ts`; soft nav → `navigation/view-path-navigate.ts`.
- **Duplicate routing logic** — path string chỉ ở `url/screen-paths.ts`; lookup chỉ qua
  `ROUTING_GRAPH` / `routing-graph.ts`.
- **`screenIdFromPath` ở runtime** — chỉ dùng lúc build (`parse-screen-bean.cjs`); runtime
  dùng `resolveRoutingByPath` / `resolveBeanScreenId`.
- **`import.meta.glob`** trong `screen-runtime/src` — entity scan thuộc về `build/screen-discovery/`.

## MVVM layer map

```
registration/ → view-model/ → view/loaders → shell → lifecycle
url/          → routing-graph, routing-navigate, screen-paths
navigation/   → view-path-navigate (in-app vs hard nav)
```

## API bắt buộc

| Layer | Dùng | Cấm |
|---|---|---|
| Registration | `defineScreenRegistration`, `@Bean`, `registerScreenModel` | `registerBean` (dead) |
| ViewModel | `class extends ScreenModel`, `getModel(screenId)` | `getBean`, `getBeanVm` |
| View | `index.vue` bind `vm.*`; codegen inject `getModel` | Business logic trong View |
| Shell | `mountScreen` / auto-bootstrap từ `*.vm.ts` | Gọi `mountBean` thủ công (trừ test/catalog) |
| Modal | `registerOnly: true`, `ScreenModal`, `prepareModalScreenVm` | Singleton VM cho modal |

## Sau khi sửa gì trong này

```powershell
cd uk.vue/src/main/webapp
node build/cli/run-runtime-tests.cjs
node build/cli/verify-architecture.cjs
```

`verify-architecture` fail nếu: tồn tại `program-routing.ts`, `@deprecated` trong
`screen-runtime/src/**/*.ts`, hoặc có import `program-routing`.
