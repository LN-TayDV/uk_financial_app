# Screen Agent Framework — Gate (portable)

> **Folder `framework/`** = copy sang **mọi dự án UK** (financial-app, uk.at, …).  
> Instance dự án: `.claude/skills/agents/projects/{projectId}/`  
> Skill entry: `.claude/skills/screen-agent/SKILL.md`

---

## ⛔ Gate G1–G5 (trước mọi task fix)

| # | Điều kiện | ✓ |
|---|-----------|---|
| G1 | Screen ID xác định (hoặc đã hỏi user) | |
| G2 | `projects/{projectId}/registry.md` → status **`ready`** | |
| G3 | Tồn tại `screens/{screenId}/AGENT.md` | |
| G4 | Đủ barem: workflow, fe-map, coder-map, risk-matrix, test-matrix, test-case-catalog, business-analysis, skills×4 | |
| G5 | Cách verify test cho màn đã rõ (`test{ScreenId}` nếu màn có task Gradle riêng; nếu chưa, `npm test`/module test — xem [gradle-test-guide.md](./stack/uk-monorepo/gradle-test-guide.md), **không** bắt buộc như uk.pr, không block Phase 0) | |

**G2 fail** → [discovery/README.md](./discovery/README.md) quét codebase → [process/new-screen-bootstrap.md](./process/new-screen-bootstrap.md) — **cấm** BA/Coder.

**G2 pass** → [process/standard-fix-process.md](./process/standard-fix-process.md) Phase 1.

---

## Cấu trúc `framework/`

| Thư mục | Nội dung |
|---------|----------|
| [discovery/](./discovery/) | Quét codebase — manifest, nhánh dóng, scan report |
| [process/](./process/) | Phase 0→4, barem, task intake |
| [testing/](./testing/) | Test philosophy, matrix, catalog, bug predict, vigilance |
| [quality/](./quality/) | Skill Governance (ưu tiên mở rộng trước khi tạo skill mới), sync S1–S13, delivery gate, code style, standards gap |
| [stack/](./stack/) | Adapter stack — `uk-monorepo/`, … |
| [templates/](./templates/) | Bootstrap màn mới |

---

## Bộ doc đọc theo thứ tự

| # | File |
|---|------|
| 1 | [process/standard-fix-process.md](./process/standard-fix-process.md) |
| 2 | [process/bareme.md](./process/bareme.md) |
| 3 | [testing/test-case-philosophy.md](./testing/test-case-philosophy.md) |
| 4 | [testing/bug-prediction-matrix-rule.md](./testing/bug-prediction-matrix-rule.md) |
| 5 | [testing/agent-test-case-rule.md](./testing/agent-test-case-rule.md) |
| 6 | [quality/agent-sync-and-delivery.md](./quality/agent-sync-and-delivery.md) |
| 7 | Stack: [stack/uk-monorepo/uk-monorepo-api-conventions.md](./stack/uk-monorepo/uk-monorepo-api-conventions.md) |

Skills: `.claude/skills/screen-{agent,discovery,ba,coder,review,unit-test}/`

---

## Portable — dự án mới

```
1. Copy `.claude/skills/` + `.claude/skills/agents/framework/` + `AGENTS.md`
2. Tạo `.claude/skills/agents/projects/{projectId}/registry.md` + overview.md
3. Phase 0 → screens/{screenId}/ từ templates/
4. Sửa stack/ hoặc thêm stack/{newStack}/
```

**Chỉ user** xác nhận **giao hàng** — agent cấm tự kết luận xong task.

---

*financial-app instance: [../projects/financial-app/registry.md](../projects/financial-app/registry.md)*
