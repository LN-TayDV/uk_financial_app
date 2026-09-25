# Screen: {SCREEN_ID} — {SCREEN_NAME_JA}

> Entry point màn hình. **Giao task vào đây → agent chạy [task-intake.md](../../../../framework/process/task-intake.md) theo [bareme.md](../../../../framework/bareme.md).**

---

## Nhận task

```
1. task-intake.md + bareme.md
2. workflow.md Phần 1 + API scope
3. BA → summary → ⛔ user OK
4. Coder → workflow-coder-map.md § API
5. Review → test{ScreenId} PASS
```

---

## Registry

| Mục | Giá trị |
|-----|---------|
| Screen ID | `{SCREEN_ID}` |
| Folder | `{screenId}/` |
| Status | **ready** (sau Phase 0) |
| Workflow | [workflow.md](./workflow.md) |
| Coder map | [workflow-coder-map.md](./workflow-coder-map.md) |
| Barem | [rules/bareme.md](../../../../framework/bareme.md) |

---

## 4 phase + GATE

| Phase | Skill |
|-------|-------|
| BA | `skills/ba-requirements/` + `framework/skills/ba/` |
| Coder | `skills/coder/` + `framework/skills/coder/` + **workflow-coder-map** |
| Review | `skills/code-review/` + `framework/skills/review/` |
| Test | `skills/unit-test/` + `./gradlew test{ScreenId}` |

---

## Phạm vi file (điền từ khảo sát)

### Frontend
- `uks.fe/src/pages/...`
- `uks.fe/src/templates/{screenId}/`
- `uks.fe/src/store/modules/...`

### Backend
- `{module}` → `{package}`

---

## Tài liệu

1. [task-intake.md](../../../../framework/process/task-intake.md)
2. [workflow.md](./workflow.md)
3. [workflow-coder-map.md](./workflow-coder-map.md)
4. [business-analysis.md](./business-analysis.md)
5. [overview.md](../../overview.md)
