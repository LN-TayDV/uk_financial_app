---
name: fn-gov-001-coder
description: >-
  Coder fn-gov-001. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-gov-001 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock ma trận kỳ | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-ma-trận-kỳ) |
| `certifySingle()` / `confirmReopenSingle()` | § Method-02 |
| `wizardMatrix` / `applyPreset()` / `runBulkCertify()` | § Method-03 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — GOV là `new-logic`, ngoài phạm vi.
- Ma trận kỳ trong wizard **phải** dùng lại đúng spine 10-quý của `fn-data-001` (không sửa
  `data001.a.vm.ts`, chỉ tái tạo cùng giá trị trong `gov001.a.vm.ts`).
- Field/tên biến trong VM phải khớp tên trong SPEC.md §5 (chuẩn bị sẵn cho lúc nối BE thật sau này).
- Component/layout: tra `vue-ui-components/README.md` trước — dùng `app-approval-layout` cho tab
  đơn, `nts-wizard` cho tab dải kỳ; không tạo component mới nếu catalog đã có.
- Không hiện mã công thức `#NN` cạnh tên KPI trong danh sách đóng băng (án lệ đã fix ở `fn-cf-001`).
- Không đăng ký `ProgramsManager` — bước tiếp theo xử lý riêng theo yêu cầu user.

## Sau code

Review → test FE-only (test-matrix.md) PASS.
