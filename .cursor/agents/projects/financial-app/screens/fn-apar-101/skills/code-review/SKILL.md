---
name: fn-apar-101-code-review
description: >-
  Review fn-apar-101. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-apar-101 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-apar-101

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên SPEC.md §5
- [ ] Tên đối tác khớp `data004.a.vm.ts`, dùng `<datalist>` (không input tự do)
- [ ] 2 tab tách panel riêng, không hiện cùng lúc
- [ ] CRUD (Sửa/Thêm/Lưu/Hủy) wire thật, giống `cf101.a.vm.ts`
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern CRUD đúng `view/cf/101/a/`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
