---
name: fn-apar-001-coder
description: >-
  Coder fn-apar-001. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-apar-001 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock AR + bucket | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-ar--tính-bucket) |
| Action handlers (BA §2.4) | § Method-01 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — APAR là `new-logic`, ngoài phạm vi.
- Số liệu AR trong VM phải khớp `data004.a.vm.ts` (5 hoá đơn, tổng 50 tỷ ₫, dpd/bucket tính động).
- DSO kỳ hiện tại = 52 ngày, khớp `cfo007.a.vm.ts`.
- CCC hiển thị "N/A" — không bịa DIO.
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager`.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/data/004/a/` hoặc `view/cfo/007/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] Báo Review theo skills/code-review/SKILL.md
