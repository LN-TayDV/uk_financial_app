---
name: fn-apar-003-code-review
description: >-
  Review fn-apar-003. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
  ⚠️ Kiểm tra riêng: diff data002/data102 chỉ thêm không đổi; apar001 CCC đúng + không phá test cũ.
---

# fn-apar-003 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-apar-003

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM màn mới khớp tên business-analysis.md §2.1
- [ ] Tồn kho/GVHB khớp `data002.a.vm.ts` (Σ 2 kỳ thật, ±0₫)
- [ ] **Diff `data002.a.vm.ts`/`data102.a.vm.ts` chỉ có dòng `+` — không có dòng `-` nào trên key/dòng cũ**
- [ ] **`apar001.a.vm.ts` CCC = "32,9 ngày", đúng công thức DSO+DIO−DPO; toàn bộ TM-01-* cũ của
      `apar001` vẫn PASS (chạy lại thủ công, không chỉ tin diff nhỏ)**
- [ ] 6/8 dòng bảng xu hướng có badge "Minh hoạ" rõ ràng, 2 dòng thật không có
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/apar/001/a/`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS, **bao gồm OP-06 regression**
- [ ] Không đụng 🔒 trong coder-map (`data004.a.vm.ts`, `apar002.a.vm.ts`, BE)
