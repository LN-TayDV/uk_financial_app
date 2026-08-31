---
name: fn-apar-002-coder
description: >-
  Coder fn-apar-002. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-apar-002 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock AP + bucket + lịch 7N | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-ap--tính-bucket--lịch-7n) |
| Action handlers (BA §2.5) | § Method-01 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — APAR là `new-logic`, ngoài phạm vi.
- **Không tạo lệnh chi/đề xuất EXP thật** (SPEC §8 rule 1).
- Số liệu AP trong VM phải khớp `data004.a.vm.ts` (4 hoá đơn, tổng 45 tỷ ₫, dpd/bucket tính động).
- %CK sớm khớp bảng ở `fn-apar-101` (2%/1,5%/1%/0%).
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager`.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/data/004/a/` hoặc `view/cfo/001/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] Báo Review theo skills/code-review/SKILL.md
