# Barem chuẩn — Screen Agent (mọi màn hình)

> **Gate agent:** [README.md](./README.md) — G1–G5 trước khi nhận task fix.  
> **Quy trình fix chuẩn:** [standard-fix-process.md](./process/standard-fix-process.md) — agent **bắt buộc** tuân thủ.

---

## 1. Quy tắc vàng

| # | Quy tắc |
|---|---------|
| 1 | Task có Screen ID **≠ màn `ready`** → **Discovery** → **Phase 0: tạo agent mới** |
| 2 | **Không code business** trước khi có `agents/projects/financial-app/screens/{screenId}/workflow.md` |
| 3 | Mọi task: **BA → ⛔ user OK → Coder → Review → Test** |
| 4 | Coder: **hỏng ở đâu sửa ở đó** — **cấm refactor màn chưa bug** ([test-case-philosophy.md](./testing/test-case-philosophy.md)) |
| 6 | Sửa/thêm rule agent → **đồng bộ S1–S12** — không sót file |
| 7 | **Chỉ user** báo giao hàng — agent cấm tự kết luận task xong |

---

## 2. Bộ tài liệu bắt buộc mỗi màn (`ready`)

Mỗi màn **ready** phải có folder `.cursor/agents/projects/financial-app/screens/{screenId}/`:

```
{screenId}/
├── AGENT.md                    ← Entry point — giao task vào đây
├── workflow.md                 ← Tổng quan → chi tiết API, Domain↔Entity
├── workflow-fe-map.md          ← **FE:** page → Vuex → api → header → blob
├── workflow-coder-map.md       ← **BE:** lưu đồ, I/O, 🔒/⚠️/✅
├── risk-matrix.md              ← **Rủi ro BA + Coder matching lưu đồ/API**
├── test-matrix.md              ← OP → TM-xx bug dự đoán
├── test-case-catalog.md        ← **TM từng đoạn D1–D6 — nguồn test case agent**
├── business-analysis.md        ← Nghiệp vụ sâu
└── skills/
    ├── ba-requirements/SKILL.md
    ├── coder/SKILL.md
    ├── code-review/SKILL.md
    └── unit-test/SKILL.md
```

| File | Ai dùng | Nội dung tối thiểu |
|------|---------|-------------------|
| `AGENT.md` | User + agent | Link task-intake, workflow, coder-map, 4 phase |
| `workflow.md` | BA, Coder, Review | Phần 1 tổng quan + Phần 2 API + **§1.6 API inventory** |
| `workflow-fe-map.md` | **Coder FE/BE** | Vuex, ENDPOINTS, PG header, blob, message |
| `workflow-coder-map.md` | **Coder BE** | Mỗi API: mermaid, I/O, bảng khối code |
| `risk-matrix.md` | **BA + Coder + Review** | Risk ID, API domino, matching lưu đồ |
| `test-matrix.md` | **BA + Coder + Test** | OP catalog, TM-xx bug dự đoán |
| `test-case-catalog.md` | **Test + Review** | D1–D6 per TM — [unit-test-vigilance.md](./testing/unit-test-vigilance.md) |
| `business-analysis.md` | BA, Coder | Rủi ro Entity, case chưa log, §7 link test-matrix |
| `skills/*` | Từng phase | Extends `framework/skills/` + override màn |

**Template:** `framework/templates/` — copy khi Phase 0.

**Mẫu hoàn chỉnh:** [screens/{screenId}/](./).

---

## 3. Quy trình task (barem end-to-end)

Chi tiết: [task-intake.md](./process/task-intake.md)

```
[Nhận task + Screen ID]
        │
        ├─ registry status ≠ ready? ──► Phase 0 Bootstrap (tạo agent màn)
        │
        ▼
Phase 1 BA ──► summary, bug, deliverable, files scope
        │
        ▼
⛔ GATE user OK?
        │
        ▼
Phase 2 Coder ──► đọc workflow-fe-map + workflow-coder-map § API → surgical fix
        │
        ▼
Phase 3 Review ──► scope, no rewrite, no 🔒
        │
        ▼
Phase 4 Test ──► gradlew test{ScreenId} PASS
```

---

## 4. Barem từng phase

### Phase 0 — Bootstrap màn mới

Checklist: [process/new-screen-bootstrap.md](./process/process/new-screen-bootstrap.md)

### Phase 1 — BA

- Output 9 section (+ **§10 UI Research** nếu task chạm UI — [ui-research-standard.md](../quality/ui-research-standard.md)) + **⛔ xác nhận user**
- Template: `framework/skills/screen-ba/SKILL.md`
- Không code

### Phase 2 — Coder

| Bước | Hành động |
|------|-----------|
| 1 | Đọc `workflow.md` Phần 1 + § API task |
| 2 | Đọc **`workflow-fe-map.md`** nếu bug UI/export/header |
| 3 | Đọc **`workflow-coder-map.md`** § API — lưu đồ, I/O, 🔒 |
| 4 | Chỉ sửa file/vùng trong BA §5 |
| 5 | Không đụng 🔒 — không regression cả màn |
| 6 | Logic mới → **dừng**, chờ user |

Skill: `framework/skills/screen-coder/SKILL.md`

### Phase 3 — Review

- BA scope ✓ | surgical ✓ | no 🔒 ✓
- Skill: `framework/skills/screen-review/SKILL.md`

### Phase 4 — Test

- `src/test/java/**/{screenId}/`
- Chạy `./gradlew test{ScreenId}` — PASS = xong
- Skill: `framework/skills/screen-unit-test/SKILL.md`

---

## 5. Barem workflow.md (cấu trúc chuẩn)

| Phần | Nội dung |
|------|----------|
| **1** | Tổng quan màn: UI, luồng, bản đồ API, Domain↔Entity, nguyên tắc Coder |
| **2** | Từng API: tổng quan → Domain/Entity → luồng → field map → link coder-map |
| **3** | Test tổng hợp, ma trận sửa ↔ test |
| **4** | Quy trình skill khi nhận task |

Template: [templates/workflow.template.md](./templates/workflow.template.md)

---

## 6. Barem workflow-coder-map.md (Coder)

Mỗi API **bắt buộc** có:

1. **Lưu đồ** (mermaid) — WS → App → Dom → Infra  
2. **Input / Output** — contract từng tầng  
3. **Bảng ý nghĩa khối code** — cột `Sửa bug`: ✅ / ⚠️ / 🔒  
4. **Khối 🔒** — liệt kê rõ (side-effect order, PK, filter master, …)

Template: [templates/workflow-coder-map.template.md](./templates/workflow-coder-map.template.md)

---

## 7. Gradle test task

Thêm vào `uks.be/financial-app/build.gradle` (copy `test{ScreenId}`):

```gradle
tasks.register('test{Qmd005}', Test) {
    filter { includeTestsMatching '*qmd005*' }
}
```

Aggregate root task `test{ScreenId}` dependsOn module tasks.

---

## 8. Registry

Sau Phase 0: cập nhật [registry.md](../registry.md) → `ready`, link docs.

---

## 9. Cách giao task

```
@.cursor/agents/projects/financial-app/screens/{screenId}/AGENT.md
{mô tả bug / yêu cầu}
```

Agent tự: tra registry → bootstrap nếu cần → BA → GATE → Coder → Review → Test.
