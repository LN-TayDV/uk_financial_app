# screen-runtime/types — contract (build sync)

> Codegen — **không sửa tay**. `npm run uk -- sync`

## Nguyên tắc (không hack path)

| Quy tắc | Lý do |
|---------|--------|
| **Path khai báo 1 lần** | `ROUTING_GRAPH[].path` trong `routing-graph.generated.ts` |
| **Runtime tra Singleton** | `screenRoutingCatalog` — không import graph trực tiếp từ product code |
| **Không registry trùng** | Cấm `SCREEN_DEV_LOADER_PATHS`, `program-registry`, path map codegen riêng |
| **Type path suy ra** | `UkScreenBeanPathMap` = map `ROUTING_GRAPH` → `UkScreenBeanMap` (`ambient.d.ts`) |

## File

| File | Vai trò |
|------|---------|
| `routing-graph.generated.ts` | **SSOT** — `ROUTING_GRAPH`, `ROUTING_BUILD_MODULES` |
| `screen-dev-loaders.generated.ts` | Dev-only `import(@view/*)` — Record key khớp graph (không phải SSOT path) |
| `screen-bean-ids.d.ts` | `UkScreenBeanMap` — screenId → VM (`@view/...` import) |
| `ambient.d.ts` | `UkScreenBeanPathMap` derived + vue-ui env |

## Luồng

```
ProgramsManager.java + @Bean
    → buildSyncCatalog() (1 pass)
    → routing-graph + dev-loaders + screen-bean-ids
initCommon → screenRoutingCatalog.initialize()
User action → screenRoutingCatalog.getByPath / getByProgramId
```

## Tham chiếu

- [../docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md)
- Agent: `.claude/skills/uk-design/implementation/ui-stack.md` §8 (MVVM / Routing)
