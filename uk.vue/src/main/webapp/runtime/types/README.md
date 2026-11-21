# runtime/types â€” contract (build sync)

> Codegen â€” **khÃ´ng sá»­a tay**. `npm run uk -- sync`

## NguyÃªn táº¯c (khÃ´ng hack path)

| Quy táº¯c | LÃ½ do |
|---------|--------|
| **Path khai bÃ¡o 1 láº§n** | `ROUTING_GRAPH[].path` trong `routing-graph.generated.ts` |
| **Runtime tra Singleton** | `screenRoutingCatalog` â€” khÃ´ng import graph trá»±c tiáº¿p tá»« product code |
| **KhÃ´ng registry trÃ¹ng** | Cáº¥m `SCREEN_DEV_LOADER_PATHS`, `program-registry`, path map codegen riÃªng |
| **Type path suy ra** | `UkScreenBeanPathMap` = map `ROUTING_GRAPH` â†’ `UkScreenBeanMap` (`ambient.d.ts`) |

## File

| File | Vai trÃ² |
|------|---------|
| `routing-graph.generated.ts` | **SSOT** â€” `ROUTING_GRAPH`, `ROUTING_BUILD_MODULES` |
| `screen-dev-loaders.generated.ts` | Dev-only `import(@view/*)` â€” Record key khá»›p graph (khÃ´ng pháº£i SSOT path) |
| `screen-bean-ids.d.ts` | `UkScreenBeanMap` â€” screenId â†’ VM (`@view/...` import) |
| `ambient.d.ts` | `UkScreenBeanPathMap` derived + vue-ui env |

## Luá»“ng

```
ProgramsManager.java + @Bean
    â†’ buildSyncCatalog() (1 pass)
    â†’ routing-graph + dev-loaders + screen-bean-ids
initCommon â†’ screenRoutingCatalog.initialize()
User action â†’ screenRoutingCatalog.getByPath / getByProgramId
```

## Tham chiáº¿u

- [../docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md)
- Agent: `.claude/skills/uk-design/implementation/ui-stack.md` Â§8 (MVVM / Routing)

