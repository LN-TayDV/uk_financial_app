# CLAUDE.md — runtime hygiene

Ãp dá»¥ng cho `runtime/**` vÃ  codegen routing liÃªn quan. Gate script:
`build/cli/verify-architecture.cjs`.

## Cáº¥m

- **Shim `@deprecated`** â€” migrate caller sang API má»›i rá»“i **xÃ³a** file/export. KhÃ´ng giá»¯
  alias "má»™t release".
- **Import/file dÆ°** â€” khÃ´ng import symbol khÃ´ng dÃ¹ng, khÃ´ng re-export chá»‰ Ä‘á»ƒ tÆ°Æ¡ng thÃ­ch ngÆ°á»£c.
- **`program-routing.ts`** â€” Ä‘Ã£ xÃ³a. Lookup â†’ `routing-graph.ts`; navigate â†’
  `routing-navigate.ts`; soft nav â†’ `navigation/view-path-navigate.ts`.
- **Duplicate routing logic** â€” path string chá»‰ á»Ÿ `url/screen-paths.ts`; lookup chá»‰ qua
  `ROUTING_GRAPH` / `routing-graph.ts`.
- **`screenIdFromPath` á»Ÿ runtime** â€” chá»‰ dÃ¹ng lÃºc build (`parse-screen-bean.cjs`); runtime
  dÃ¹ng `resolveRoutingByPath` / `resolveBeanScreenId`.
- **`import.meta.glob`** trong `runtime/src` â€” entity scan thuá»™c vá» `build/screen-discovery/`.

## MVVM layer map

```
registration/ â†’ view-model/ â†’ view/loaders â†’ shell â†’ lifecycle
url/          â†’ routing-graph, routing-navigate, screen-paths
navigation/   â†’ view-path-navigate (in-app vs hard nav)
```

## API báº¯t buá»™c

| Layer | DÃ¹ng | Cáº¥m |
|---|---|---|
| Registration | `defineScreenRegistration`, `@Bean`, `registerScreenModel` | `registerBean` (dead) |
| ViewModel | `class extends ScreenModel`, `getModel(screenId)` | `getBean`, `getBeanVm` |
| View | `index.vue` bind `vm.*`; codegen inject `getModel` | Business logic trong View |
| Shell | `mountScreen` / auto-bootstrap tá»« `*.vm.ts` | Gá»i `mountBean` thá»§ cÃ´ng (trá»« test/catalog) |
| Modal | `registerOnly: true`, `ScreenModal`, `prepareModalScreenVm` | Singleton VM cho modal |

## Sau khi sá»­a gÃ¬ trong nÃ y

```powershell
cd uk.vue/src/main/webapp
node build/cli/run-runtime-tests.cjs
node build/cli/verify-architecture.cjs
```

`verify-architecture` fail náº¿u: tá»“n táº¡i `program-routing.ts`, `@deprecated` trong
`runtime/src/**/*.ts`, hoáº·c cÃ³ import `program-routing`.


