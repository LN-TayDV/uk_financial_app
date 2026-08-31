# Screen: {SCREEN_ID} — {SCREEN_NAME_JA}

> Entry point màn hình. **Giao task vào đây → agent chạy [standard-fix-process.md](../process/standard-fix-process.md) theo [bareme.md](../process/bareme.md).**

---

## Nhận task

```
1. standard-fix-process.md + bareme.md
2. workflow.md Phần 1 + API scope
3. BA → summary → ⛔ user OK
4. Coder → workflow-coder-map.md § API
5. Review → Test (gradle-test-guide.md — `test{ScreenId}` nếu có, không luôn bắt buộc)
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
| Barem | [rules/bareme.md](../process/bareme.md) |

---

## 4 phase + GATE

| Phase | Skill |
|-------|-------|
| BA | `.claude/skills/screen-ba/SKILL.md` |
| Coder | `.claude/skills/screen-coder/SKILL.md` + **workflow-coder-map** |
| Review | `.claude/skills/screen-review/SKILL.md` |
| Test | `.claude/skills/screen-unit-test/SKILL.md` (xem [gradle-test-guide.md](../stack/uk-monorepo/gradle-test-guide.md) — `test{ScreenId}` không bắt buộc cho mọi màn) |

---

## Phạm vi file (điền từ khảo sát)

### Frontend
- `{webappPath}/view/{module}/{num}/a/index.vue`
- `{webappPath}/view/{module}/{num}/a/{module}{num}.a.vm.ts`
- `uk.vue/src/main/webapp/vue-ui/src/` (component dùng chung, nếu bug ở đây)

### Backend
- `{module}` → `nts.uk.ctx.{ctx}.{dom,app,infra,ws}`

---

## Tài liệu

1. [standard-fix-process.md](../../../framework/process/standard-fix-process.md)
2. [workflow.md](./workflow.md)
3. [workflow-coder-map.md](./workflow-coder-map.md)
4. [business-analysis.md](./business-analysis.md)
5. [overview.md](../../overview.md)
