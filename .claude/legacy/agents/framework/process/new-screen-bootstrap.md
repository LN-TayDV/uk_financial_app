# Phase 0 — Bootstrap agent cho màn hình mới

> **Phần của [standard-fix-process.md §2](./standard-fix-process.md#2-phase-0--màn-chưa-có-agent-bắt-buộc-không-được-nhảy-coder)**  
> **Gate:** [README.md](../README.md) G2 fail → **chỉ** làm file này.  
> **Cấm** Phase 1–4, **cấm đọc task để fix bug**, **cấm sửa code business** trước khi tick hết checklist.

---

## Khi nào kích hoạt

| Điều kiện | Hành động |
|-----------|-----------|
| Task có screen key (`com-demo-001`, …) | Tra registry |
| Folder `agents/projects/financial-app/screens/{screenId}/` **không tồn tại** hoặc status `planned` | **Bootstrap ngay** |
| Màn đã `ready` (vd. {ScreenId}) | Bỏ qua Phase 0 → vào BA |

---

## Checklist Phase 0 (agent tự thực hiện)

### 0.1 — Xác định Screen ID

- Từ user message, view path, hoặc screen key (`com-demo-001`)
- Folder agent: `screens/{screenKey}/` (giữ nguyên key, lowercase segments)

### 0.1b — **Code discovery (bắt buộc trước khảo sát thủ công)**

> Skill: `.claude/skills/screen-discovery/SKILL.md`  
> Method: [discovery/codebase-scan-method.md](../discovery/codebase-scan-method.md)  
> Manifest: [projects/financial-app/manifest.yaml](../../projects/financial-app/manifest.yaml)

1. Load `manifest.yaml` — xác định `feRoot`, `beRoot` (portable khi `.claude/skills/agents/` ở repo khác)
2. Chạy **nhánh dóng** FE + BE (script hoặc `rg` + Read)
3. Tạo `scan-report.md` từ [templates/scan-report.template.md](../templates/scan-report.template.md)
4. Trạng thái `partial`/`empty` → **hỏi user** trước khi viết doc

**Script uk.pr (Q-format only):** `discovery/scripts/scan-screen.sh` — financial-app dùng `rg` theo [manifest.yaml](../../projects/financial-app/manifest.yaml).

### 0.2 — Khảo sát codebase (điền từ scan report)

| Nguồn | Tìm gì |
|-------|--------|
| `uks.fe/src/pages/{module}/{num}/` | Page entry |
| `uks.fe/src/templates/{screen}/` | UI |
| `uks.fe/src/store/modules/{module}/` | Vuex |
| `uks.fe/src/api/endpoint.ts` | `// qmd005` |
| `uks.be/**/ws/**/*WebService.java` | `@Path` API |

Ghi: Method, Path, WebService, Finder/Handler, Domain, Entity, table.

**Bắt buộc:** điền [api-inventory.template.md](../templates/api-inventory.template.md) → `workflow.md` §1.6.  
**Đọc:** [uk-monorepo-api-conventions.md](../stack/uk-monorepo/uk-monorepo-api-conventions.md) — prefix `ctx/pr` vs `file/` vs `port/`.

### 0.3 — Tạo cấu trúc agent (barem bắt buộc)

Copy từ `framework/templates/` → `agents/projects/financial-app/screens/{screenId}/`:

```
.claude/skills/agents/projects/financial-app/screens/{screenId}/
├── AGENT.md                      ← templates/agent.template.md
├── workflow.md                   ← templates/workflow.template.md (điền khảo sát)
├── workflow-coder-map.md         ← templates/workflow-coder-map.template.md
├── workflow-fe-map.md            ← templates/workflow-fe-map.template.md
├── risk-matrix.md                ← templates/risk-matrix.template.md
├── test-matrix.md                ← templates/test-matrix.template.md
├── test-case-catalog.md          ← templates/test-case-catalog.template.md
├── business-analysis.md          ← templates/business-analysis.template.md
└── skills/
    ├── ba-requirements/SKILL.md  ← templates/skills/ba-requirements.template.md
    ├── coder/SKILL.md            ← templates/skills/coder.template.md
    ├── code-review/SKILL.md      ← templates/skills/code-review.template.md
    └── unit-test/SKILL.md        ← templates/skills/unit-test.template.md
```

Thay placeholder: `{SCREEN_ID}`, `{screenId}`, `{ScreenId}`, `{SCREEN_NAME_JA}`, …

**Tham chiếu mẫu hoàn chỉnh:** [screens/{screenId}/](../../projects/financial-app/screens/{screenId}/)

### 0.4 — Viết workflow.md (barem Phần 1–4)

Theo [templates/workflow.template.md](../templates/workflow.template.md):

- **Phần 1:** Tổng quan màn, UI, luồng, bản đồ API, Domain↔Entity, nguyên tắc Coder
- **Phần 2:** Mỗi API — tổng quan → Domain/Entity → luồng → field map → link coder-map
- **Phần 3:** Test matrix + `test{ScreenId}`
- **Phần 4:** Quy trình skill + GATE

### 0.5 — Viết risk-matrix.md

Theo [templates/risk-matrix.template.md](../templates/risk-matrix.template.md):

- Sơ đồ phụ thuộc API (domino)
- Bảng Risk ID ↔ lưu đồ node ↔ coder-map # ↔ BA/Coder
- Entity dùng chung

Mẫu: [screens/{screenId}/risk-matrix.md](../../projects/financial-app/screens/{screenId}/risk-matrix.md)

### 0.5b — Viết workflow-fe-map.md (FE layer)

Theo [templates/workflow-fe-map.template.md](../templates/workflow-fe-map.template.md):

- Page → Vuex → api → ENDPOINTS
- PG header / notPg / blob nếu có POST export-save
- Map DTO field ↔ `*.i.ts`

Mẫu: [screens/{screenId}/workflow-fe-map.md](../../projects/financial-app/screens/{screenId}/workflow-fe-map.md)

### 0.5c — Viết test-matrix.md (ma trận test theo thao tác)

Theo [operation-test-matrix-method.md](../testing/operation-test-matrix-method.md) + [templates/test-matrix.template.md](../templates/test-matrix.template.md):

- OP catalog từ luồng UI (≥ load, thao tác chính, cancel/error)
- TM-xx: bug dự đoán, Case ID, Risk ID, mức 🔴/🟠/🟡
- §3 regression trigger (fix scope → TM bắt buộc)
- Link từ `business-analysis.md` §7

Mẫu: [screens/{screenId}/test-matrix.md](../../projects/financial-app/screens/{screenId}/test-matrix.md)

### 0.5d — Test case catalog (agent — cấm Java)

Theo [agent-test-case-rule.md](../testing/agent-test-case-rule.md):

- Tạo `test-case-catalog.md` từ [templates/test-case-catalog.template.md](../templates/test-case-catalog.template.md)
- Mỗi TM trong `test-matrix.md`: đoạn D1–D6, Risk, loại unit/manual
- **Cấm** `*Test.java`, `ScreenTm.java` trong Phase 0

Mẫu: [screens/{screenId}/test-case-catalog.md](../../projects/financial-app/screens/{screenId}/test-case-catalog.md)

### 0.6 — Gradle + registry

- [ ] Thêm `test{ScreenId}` vào `uks.be/financial-app/build.gradle` (copy `test{ScreenId}`)
- [ ] Cập nhật [registry.md](../../projects/financial-app/registry.md): status → `ready`, link AGENT + workflow + coder-map

### 0.7 — Không làm trong Phase 0

- Không sửa business code (trừ user yêu cầu fix ngay)
- Không viết `*Test.java` (Phase 4 sau Coder)
- Không bỏ qua `workflow-coder-map.md` — đây là barem Coder bắt buộc

---

## Sau Phase 0

```
Phase 0 xong (agent màn ready)
    → Phase 1 BA (+ GATE user OK)
    → Phase 2 Coder (workflow-coder-map)
    → Phase 3 Review
    → Phase 4 Test (src/test + gradlew PASS)
```
