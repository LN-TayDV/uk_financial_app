---
name: screen-ba
description: >-
  Chạy phase BA (yêu cầu nghiệp vụ) cho task màn hình financial-app: xác nhận scope,
  matching risk/test-matrix, ra BA doc mà user phải OK trước khi có code. Dùng cho mọi
  task gắn screen key. Không bao giờ viết code.
---

# screen-ba — Phase 1

> Quy trình đầy đủ: [task-intake.md](../../agents/framework/process/task-intake.md)

## Vai trò

**Hiểu đúng task → mô tả rõ đầu ra → user xác nhận → mới cho Coder chạy.** BA **không viết
code, không commit.**

## Khi nào dùng

- Mọi task gắn Screen ID (bug, feature, điều tra)
- Task chưa rõ scope / API / file nào sửa

## Đọc trước

1. [`overview.md`](../../agents/projects/financial-app/overview.md) + [`registry.md`](../../agents/projects/financial-app/registry.md)
2. Màn chưa `ready` → `Skill(screen-discovery)` trước — [new-screen-bootstrap.md](../../agents/framework/process/new-screen-bootstrap.md)
3. Màn `ready` → `{screenId}/workflow.md` + **`risk-matrix.md`** + **`test-matrix.md`** + `test-case-catalog.md`
4. Phase 0 / API scope → [api-conventions.md](../../agents/framework/stack/uk-monorepo/uk-monorepo-api-conventions.md)
5. [bug-prediction-matrix-rule.md](../../agents/framework/testing/bug-prediction-matrix-rule.md) §2 — bộ câu hỏi BA bắt buộc trước GATE
6. Task chạm UI → [ui-research-standard.md](../../agents/framework/quality/ui-research-standard.md) — bắt buộc trước B8

## Quy trình BA (bắt buộc theo thứ tự)

### B1 — Xác nhận yêu cầu

- Screen ID, route, thao tác UI
- Task là **bug** hay **enhancement**?
- Repro steps (nếu bug): làm sao tái hiện?
- Thiếu thông tin → **hỏi user**, không đoán

### B2 — Summary task

Viết lại task bằng 2–4 câu đơn giản:

> "User muốn … vì … Hiện tại … nên cần …"

User đọc summary phải gật đầu "đúng ý tôi".

### B3 — Bug & mong muốn

| | Nội dung |
|---|----------|
| **Hiện trạng / bug** | Đang sai gì? message lỗi? data sai? |
| **Mong muốn** | Sau fix phải như thế nào? |

### B4 — Đầu ra của task (deliverable)

Liệt kê cụ thể — **xác định được khi nào task xong**:

- [ ] API trả đúng field X
- [ ] Không còn NPE tại …
- [ ] Export file đúng format …
- [ ] FE hiển thị …

### B5 — Scope kỹ thuật

- API (Method, Path) — đối chiếu workflow màn
- Layer DDD: WS → App → Dom → Infra
- **Files được phép sửa** — liệt kê tối thiểu, ước lượng vùng dòng
- **Out of scope** — file/layer cố ý không đụng

### B6 — Phân loại task

| Loại | Coder được làm? |
|------|-----------------|
| `bug-fix` | ✅ Sửa chỗ hỏng |
| `enhancement` | ✅ Trong scope có sẵn |
| `new-logic` | ⛔ **Không** — user tự code / hướng dẫn Coder |

### B7 — Acceptance criteria

Given / When / Then — test được.

### B8 — UI Research & Decision Traceability (chỉ khi task chạm UI)

Task chạm `.vue`/`.vm.ts` (render/binding)/`.style.css`/`.scss`/component mới/layout/
navigation → **bắt buộc** điền BA §10 theo
[`ui-research-standard.md`](../../agents/framework/quality/ui-research-standard.md) §2 —
kể cả bug 1 dòng CSS (ghi "N/A — lý do" cho mục không áp dụng, không được bỏ trống bảng).
Không chạm UI → bỏ qua bước này, không cần §10 trong output.

### B9 — ⛔ GATE + **Risk & TM matching (baseline + predict)**

In BA output + hỏi xác nhận.

**§9 bắt buộc** — đối chiếu `{screenId}/risk-matrix.md` + **`{screenId}/test-matrix.md`**:

- **OP** liên quan (thao tác user repro)
- **TM regression** — gồm TM **baseline** (khóa đang đúng) + TM **predict** 🔴 liên quan scope
- Nếu bug mới không map TM predict có sẵn → **đề xuất thêm TM predict** vào matrix
- **Risk ID** (R01-xx, R02-xx, X-xx)
- **API regression** (domino)
- **I/O contract** · **🔒** không đụng

Tinh thần coverage gap: [test-case-philosophy.md](../../agents/framework/testing/test-case-philosophy.md) §0–§2
Phương pháp TM: [operation-test-matrix-method.md](../../agents/framework/testing/operation-test-matrix-method.md)
**Chống sửa ẩu:** [bug-prediction-matrix-rule.md](../../agents/framework/testing/bug-prediction-matrix-rule.md) §2

| Trả lời user | Hành động |
|--------------|-----------|
| OK / đúng / proceed | Kết thúc BA → `Skill(screen-coder)` |
| Sửa / chưa đúng | Sửa BA, hỏi lại |
| `new-logic` chưa có hướng dẫn | Dừng — chờ user |

**Không chuyển Coder khi chưa OK** (trừ user nói "làm luôn không cần confirm").

## Output template (bắt buộc)

```markdown
# BA — {SCREEN_ID} — {title}

## 1. Summary
...

## 2. Bug / hiện trạng
- **Đang xảy ra:** ...
- **Kỳ vọng:** ...

## 3. Đầu ra mong muốn
- [ ] ...

## 4. Scope kỹ thuật
| API | Layer | notificationKey |
|-----|-------|-----------------|

## 5. Files được phép sửa
- `path` — lý do

## 6. Out of scope
- ...

## 7. Acceptance criteria
- Given ... When ... Then ...

## 8. Phân loại
- [ ] bug-fix | [ ] enhancement | [ ] new-logic

## 9. Rủi ro & matching (bắt buộc — risk-matrix + test-matrix)
- OP liên quan: OP-0X
- TM baseline regression: TM-xx
- TM predict liên quan (🔴): TM-yy
- Risk ID: R… / X…
- API scope: API-0X
- API regression sau fix: [01, 02, 03, …]
- I/O contract: giữ nguyên / đổi field …
- Entity shared: …
- 🔒 không đụng: …

## 10. UI Research & Decision Traceability (chỉ khi task chạm UI — xem B8)
- R1–R8 checklist: [ui-research-standard.md](../../agents/framework/quality/ui-research-standard.md) §2.1
- Decision table: Decision | Source (R#) | Finding | Applied where | Status
- Deviation log (nếu có NOT APPLIED/DEVIATION): xem §4 file trên
- Component/TGrid reuse gate đã tra: có / không cần (lý do)
- Quy mô task (§3.0 file trên): UI re-engineering lớn / bug-fix nhỏ
- Nếu **UI re-engineering lớn**: 9 nguồn external (§3.1) + TGrid Capability Matrix (§9.1) +
  Element classification (§10.3 zoning) — bắt buộc đủ, xem §8.1 Final Research Gate
- Nếu **bug-fix nhỏ**: xác nhận 1 dòng — element đang sửa vẫn đúng zone cũ, không đổi owner

---
**⛔ Xác nhận:** BA đã đúng chưa?
```

## Không làm

- Không viết / sửa code production
- Không commit
- Không bỏ qua GATE
- Không mở rộng scope "tiện tay"
- Không coi sự tự tin của mình là đã được duyệt — chỉ câu trả lời rõ ràng của user mới mở
  gate, trừ khi user đã nói trước "làm luôn không cần confirm" cho task này.
