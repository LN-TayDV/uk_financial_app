# Workflow 1 — Discovery & BA

> Nguồn: `screen-discovery` + `screen-ba` (B1–B4, B6, B8, GATE).
> Canonical rule: [`../RULES.md`](../RULES.md).

---

## 1. Khi nào chạy

- User nêu **screen key** màn chưa `ready` trong registry
- User nói: "quét màn", "lên kế hoạch", "bootstrap"
- Mọi task gắn Screen ID (bug, feature, điều tra) chưa rõ scope

---

## 2. Đọc trước

1. `KHÔNG-CÒN (C-08)manifest.yaml`
2. `codebase-scan-method.md`
3. `discovery-patterns.md`
4. `KHÔNG-CÒN (C-08)registry.md`

---

## 3. Phase 0 — Discovery

### D1 — Parse screen key

Format `{webapp}-{module}-{num}`:

| Key | View |
|-----|------|
| `fn-ffr-001` | `uk.fn/.../view/ffr/001/a/` |
| `com-demo-001` | `uk.com/.../view/demo/001/a/` |

Không khớp `manifest.yaml` → **hỏi user, không đoán**.

### D2 — Quét

| Nhánh | Việc |
|-------|------|
| view | `index.vue`, `*.vm.ts` |
| vue-ui | component dùng chung (nếu lỗi ở component) |
| BE | `*WebService.py` / ctx app/dom |
| build | task list, uk CLI |

### D3 — `scan-report.md`

Template: `scan-report.template.md`
Lưu: `KHÔNG-CÒN (C-08)screens/{screenKey}/scan-report.md`

### D4 — User OK → Phase 0 bootstrap

`new-screen-bootstrap.md`

**Cấm trong Phase 0:** sửa code production · tạo test file · tự kết luận màn "ready" hoặc task "xong".

---

## 4. Phase 1 — BA (B1–B9)

> BA **không viết code, không commit.**
> Process đầy đủ: `task-intake.md`

### B1 — Xác nhận yêu cầu

- Screen ID, route, thao tác UI
- Task là **bug** hay **enhancement**?
- Repro steps (nếu bug)
- Thiếu thông tin → **hỏi user**, không đoán

### B2 — Summary (2–4 câu)

> "User muốn … vì … Hiện tại … nên cần …"

User đọc phải gật đầu "đúng ý tôi".

### B3 — Bug & mong muốn

| | Nội dung |
|---|----------|
| **Hiện trạng / bug** | Đang sai gì? message lỗi? data sai? |
| **Mong muốn** | Sau fix phải thế nào? |

### B4 — Deliverable

Liệt kê cụ thể, xác định được khi nào task xong:

- [ ] API trả đúng field X
- [ ] Không còn lỗi tại …
- [ ] Export đúng format …
- [ ] FE hiển thị …

### B5 — Scope kỹ thuật

- API (method, path) — đối chiếu workflow màn
- Layer DDD: WS → App → Dom → Infra
- **Files được phép sửa** — tối thiểu, ước lượng vùng dòng
- **Out of scope** — file/layer cố ý không đụng

### B6 — Phân loại

| Loại | Coder được làm? |
|------|-----------------|
| `bug-fix` | ✅ sửa chỗ hỏng |
| `enhancement` | ✅ trong scope có sẵn |
| `new-logic` | ⛔ **KHÔNG** — user tự code / hướng dẫn |

### B7 — Acceptance criteria

Given / When / Then — test được.

### B8 — UI Research & Decision Traceability (khi task chạm UI)

Task chạm `.vue` / `.vm.ts` (render/binding) / `.style.css` / `.scss` / component mới / layout / navigation →
**bắt buộc** điền BA §10 theo `ui-research-standard.md` §2 — kể cả bug 1 dòng CSS.
Ghi `"N/A — lý do"` cho mục không áp dụng; **không được để trống bảng**.

Không chạm UI → bỏ qua B8.

### B9 — ⛔ GATE

In BA output + hỏi xác nhận.

| User trả lời | Hành động |
|--------------|-----------|
| OK / đúng / proceed | → [`implementation.md`](./implementation.md) |
| Sửa / chưa đúng | Sửa BA, hỏi lại |
| `new-logic` chưa có hướng dẫn | **Dừng** — chờ user |

**Không chuyển Coder khi chưa OK** (trừ user nói trước "làm luôn không cần confirm").

---

## 5. BA output template

```markdown
# BA — {SCREEN_ID} — {title}

## 1. Summary
## 2. Bug / hiện trạng
- **Đang xảy ra:** …
- **Kỳ vọng:** …
## 3. Đầu ra mong muốn
- [ ] …
## 4. Scope kỹ thuật
| API | Layer | notificationKey |
## 5. Files được phép sửa
- `path` — lý do
## 6. Out of scope
## 7. Acceptance criteria
- Given … When … Then …
## 8. Phân loại
- [ ] bug-fix | [ ] enhancement | [ ] new-logic
## 9. Rủi ro & matching
- Risk ID: …
- 🔒 không đụng: …
## 10. UI Research & Decision Traceability (khi chạm UI — B8)
- Decision table: Decision | Source (R#) | Finding | Applied where | Status
- Deviation log cho mọi NOT APPLIED / DEVIATION
- Quy mô: UI re-engineering lớn / bug-fix nhỏ
  - Nếu **lớn**: 9 nguồn external + TGrid Capability Matrix + Element classification
  - Nếu **nhỏ**: xác nhận 1 dòng — element sửa vẫn đúng zone cũ, không đổi owner

---
**⛔ Xác nhận:** BA đã đúng chưa?
```

---

## 6. Không làm

- Không viết / sửa code production
- Không commit
- Không bỏ qua GATE
- Không mở rộng scope "tiện tay"
- **Không coi sự tự tin của mình là đã được duyệt** — chỉ câu trả lời rõ ràng của user mới mở gate
