---
name: screen-discovery
description: >-
  Quét codebase financial-app cho một screen key chưa `ready` trong registry, tạo
  scan-report trước khi bootstrap Phase 0. Dùng khi màn ở trạng thái planned, hoặc user
  yêu cầu quét/lên kế hoạch/bootstrap một màn.
---

# screen-discovery — Phase 0

## Khi nào dùng

- User nêu **screen key** màn chưa `ready` (vd. `com-demo-001`)
- User: "quét màn", "lên kế hoạch", "bootstrap agent"

## Đọc trước

1. [`manifest.yaml`](../../agents/projects/financial-app/manifest.yaml)
2. [codebase-scan-method.md](../../agents/framework/discovery/codebase-scan-method.md)
3. [discovery-patterns.md](../../agents/framework/stack/uk-monorepo/discovery-patterns.md)
4. [registry.md](../../agents/projects/financial-app/registry.md)

## Quy trình

### D1 — Parse screen key

Format: `{webapp}-{module}-{num}`

| Key | View (com) |
|-----|------------|
| `com-demo-001` | `uk.com/.../view/demo/001/a/` |
| `fn-ffr-001` | `uk.fn/.../view/ffr/001/a/` |

Không khớp `manifest.yaml` → hỏi user, không đoán.

### D2 — Nhánh dò

| Branch | Việc |
|--------|------|
| view | `index.vue`, `*.vm.ts` |
| vue-ui | component dùng chung (nếu bug component) |
| BE | `*WebService.java`, ctx app/dom |
| build | `listScreenBuildTasks`, uk CLI |

```bash
rg -l "demo/001" uk.com --glob "*.{vue,ts}"
rg -l "NtsDatePicker" uk.vue/src/main/webapp/vue-ui
rg -n "@RestController" uk.fn uk.com --glob "*WebService.java"
```

Pattern đầy đủ: `discovery-patterns.md`.

### D3 — scan-report.md

Template: [scan-report.template.md](../../agents/framework/templates/scan-report.template.md)
Lưu: `.cursor/agents/projects/financial-app/screens/{screenKey}/scan-report.md`

### D4 — User OK → Phase 0

[new-screen-bootstrap.md](../../agents/framework/process/new-screen-bootstrap.md)

## Cấm

- Sửa code production trong lúc discovery
- Tạo test file trong Phase 0
- Tự kết luận màn "ready" hoặc task "xong" — chỉ user xác nhận qua delivery gate (`CLAUDE.md`)
