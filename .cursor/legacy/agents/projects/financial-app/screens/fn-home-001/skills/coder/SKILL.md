---
name: fn-home-001-coder
description: >-
  Coder fn-home-001. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock tái tạo từ 5 màn
  nguồn đã bootstrap (CF-02/DATA-01/CFO-01/CFO-02/GOV-01) — KHÔNG BE.
---

# fn-home-001 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| Nạp mock (field init `Home001A`) | [§ Method-01](../../workflow-coder-map.md#method-01--nạp-mock-field-init-home001a) |
| `goTo(screenId)` / `certStatusTone` | § Method-02 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — HOME là `new-logic`, ngoài phạm vi.
- Mọi hằng số hiển thị **phải** đối chiếu đúng công thức/giá trị trong 5 file `.vm.ts` nguồn:
  `cf/002/a/cf002.a.vm.ts`, `data/001/a/data001.a.vm.ts`, `cfo/001/a/cfo001.a.vm.ts`,
  `cfo/002/a/cfo002.a.vm.ts`, `gov/001/a/gov001.a.vm.ts` — **không sửa** 5 file đó, chỉ đọc lại
  giá trị; ghi comment trỏ đúng file nguồn cho từng hằng số.
- R4 (công nợ — APAR) và G0 (chính sách vĩ mô) **chưa có màn bootstrap** → giữ
  `targetScreenId: undefined`, nút `disabled`, không gọi `navigateToScreenId`.
- Component/layout: tra `vue-ui-components/README.md` trước — dùng `app-dashboard-layout` +
  `app-metric-strip-layout`/`app-metric-card` (pattern `fov001/a/index.vue`); không tạo component
  mới nếu catalog đã có.
- Không đăng ký `ProgramsManager` — bước tiếp theo xử lý riêng theo yêu cầu user.

## Sau code

Review → test FE-only (test-matrix.md) PASS.
