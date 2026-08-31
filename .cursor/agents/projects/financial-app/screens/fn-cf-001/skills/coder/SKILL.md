---
name: fn-cf-001-coder
description: >-
  Coder fn-cf-001. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-cf-001 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock data | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-data) |
| `selectAccount(id)` | § Method-01 |
| `exportExcel()` | § Method-01 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — CF là `new-logic`, ngoài phạm vi.
- Không đụng `uk.fn/fn.ctx/ffr`.
- Field/tên biến trong VM phải khớp tên trong SPEC.md §5 (chuẩn bị sẵn cho lúc nối BE thật sau này).
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager` trừ khi user xác nhận riêng ở Phase 2 (ngoài phạm vi BA hiện tại nếu chưa nhắc).

## Sau code

Review → test FE-only (test-matrix.md) PASS.
