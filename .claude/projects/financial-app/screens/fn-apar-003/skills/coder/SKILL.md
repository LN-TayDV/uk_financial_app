---
name: fn-apar-003-coder
description: >-
  Coder fn-apar-003. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
  ⚠️ Sửa 4 file: 1 màn mới + 3 file cross-screen đã fe-built (data002/data102/apar001).
---

# fn-apar-003 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**, có 2 nhóm Method
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / mock Tồn kho + Turnover/DIO (màn mới) | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-mock-tồn-kho--tính-turnoverdio-màn-mới) |
| Đóng gap CCC cross-screen (3 file có sẵn) | [§ Method-02](../../workflow-coder-map.md#method-02--đóng-gap-ccc-cross-screen-️-sửa-3-file-đã-tồn-tại) |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — APAR là `new-logic`, ngoài phạm vi.
- Tồn kho/GVHB trong VM mới phải khớp `data002.a.vm.ts` (2026-Q1: 38 tỷ/199,5 tỷ; 2026-Q2: 40 tỷ/210 tỷ).
- **Sửa `data002.a.vm.ts`/`data102.a.vm.ts` chỉ được THÊM key/dòng mới — tuyệt đối không đổi/xoá key cũ.**
  Diff phải toàn dấu `+`, không có dấu `-` trên dòng đã tồn tại.
- **Sửa `apar001.a.vm.ts`:** đổi `vm.ccc` từ hard-code "N/A" sang tính thật `DSO(52) + DIO(16,9) −
  DPO(36) = 32,9 ngày` — không import chéo VM giữa `apar001` và `apar003` (mỗi VM tự mock, khớp số
  bằng tay, đúng pattern hiện có của toàn bộ module).
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager`.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern
  `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/apar/001/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] **Bắt buộc chạy OP-06 (regression `data002`/`data102`/`apar001`)** — không bỏ qua
- [ ] Báo Review theo skills/code-review/SKILL.md
