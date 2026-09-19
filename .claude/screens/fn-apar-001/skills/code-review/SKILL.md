---
name: fn-apar-001-code-review
description: >-
  Review fn-apar-001. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-apar-001 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-apar-001

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên SPEC.md §5
- [ ] Số liệu AR khớp `data004.a.vm.ts` (Σ 5 bucket = 50 tỷ ₫); DSO hiện tại = 52 khớp `cfo007.a.vm.ts`
- [ ] CCC = "N/A", không bịa DIO
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/data/004/a/`/`view/cfo/007/a/`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
