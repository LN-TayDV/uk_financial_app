---
name: fn-cfo-008-coder
description: >-
  Coder fn-cfo-008. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-cfo-008 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock data | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-data) |
| Action handlers (BA §2.3) | § Method-01 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — CFO là `new-logic`, ngoài phạm vi.
- Field/tên biến trong VM phải khớp tên trong SPEC.md §5 (chuẩn bị sẵn cho lúc nối BE thật sau này).
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager` trừ khi user xác nhận riêng ở Phase 2 (ngoài phạm vi BA hiện tại nếu chưa nhắc).
- **Dùng đúng số liệu cross-reference ở business-analysis.md §10** — không bịa độc lập (đặc biệt WACC/thuế suất/số liệu TCTD/ngưỡng VB-15 dùng chung giữa các màn CFO trong cùng batch).
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/cf/101/a/` hoặc `view/sys/101/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] Báo Review theo skills/code-review/SKILL.md
