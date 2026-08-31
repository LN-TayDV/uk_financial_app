---
name: fn-cfo-011-coder
description: >-
  Coder fn-cfo-011. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
  Màn KHÔNG cross-screen — chỉ tạo 3 file mới, không sửa file nào khác.
---

# fn-cfo-011 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock lịch sử gọi vốn | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-lịch-sử-gọi-vốn-evidenced-100) |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — CapTable là `new-logic`, ngoài phạm vi.
- **Số liệu §2.2/§2.3 business-analysis.md copy CHÍNH XÁC** — đây là dữ liệu EVIDENCED 100%, không
  được làm tròn khác, không tính lại theo công thức riêng.
- **Banner "USD, thời điểm sáng lập — không phải định giá hiện tại" phải hiển thị cố định** — đọc BA
  §1.2 để hiểu vì sao đây là yêu cầu bắt buộc, không phải tuỳ chọn.
- **"Exit" luôn kèm nhãn "(giả định)"**.
- **KHÔNG sửa file nào khác** — chỉ tạo 3 file mới dưới `view/cfo/011/a/`.
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager`.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern
  `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/apar/003/a/`/`view/cfo/010/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] **Bắt buộc chạy TM-05-02 (`git diff --stat` chỉ có 3 file mới)**
- [ ] Báo Review theo skills/code-review/SKILL.md
