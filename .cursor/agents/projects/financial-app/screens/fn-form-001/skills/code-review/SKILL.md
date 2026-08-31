---
name: fn-form-001-code-review
description: >-
  Review fn-form-001. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-form-001 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-form-001

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên SPEC.md §5
- [ ] Catalog công thức khớp `formulas-map.md` — không có công thức bịa thêm
- [ ] Số liệu Tính thử khớp `data002.a.vm.ts`/`sys102.a.vm.ts`
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/cf/101/a/`/`view/gov/001/a/`
- [ ] `npm run uk -- sync` đã chạy — routing catalog có `form/001/a`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
