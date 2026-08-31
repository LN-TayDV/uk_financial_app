# uk-monorepo — Discovery patterns (financial-app)

> Manifest: [projects/financial-app/manifest.yaml](../../../projects/financial-app/manifest.yaml)

---

## Screen key

| Screen key | View path (com) |
|------------|-----------------|
| `com-demo-001` | `uk.com/.../webapp/view/demo/001/a/` |
| `fn-{module}-{num}` | `uk.fn/.../webapp/view/{module}/{num}/a/` |

**Parse:** `{webapp}-{module}-{num}` → tìm trong manifest `webapps[].path`.

---

## Grep nhanh (repo root)

```bash
# View + VM
rg -l "demo/001" uk.com --glob "*.{vue,ts}"
rg "ScreenModel|\.vm\.ts" uk.com/com.web --glob "*.ts"

# vue-ui component
rg -l "NtsDatePicker" uk.vue/src/main/webapp/vue-ui

# Backend WS
rg -n "@RestController|@RequestMapping" uk.fn uk.com uk.core --glob "*WebService.java"

# Screen build tasks
./gradlew :uk.vue:listScreenBuildTasks
```

---

## Nhánh đặc biệt

| Pattern | Ghi chú |
|---------|---------|
| `vue-ui` change | Regression toàn hub — risk-matrix rộng |
| `screen-runtime` | Boot/routing — ít khi sửa cho bug UI |
| `ProgramsManager` | Navigation registry — sync sau thêm màn |
| `ports.json` | SSOT port dev |

---

*Method: [discovery/codebase-scan-method.md](../../discovery/codebase-scan-method.md)*
