---
name: fn-cfo-010-code-review
description: >-
  Review fn-cfo-010. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
  ⚠️ Kiểm tra riêng: roll-forward đúng công thức cả 8 dòng; EBIT/LNST/CF đầu tư (data002) không đổi;
  cfo004 hoàn toàn không bị đụng.
---

# fn-cfo-010 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-cfo-010

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM màn mới khớp tên business-analysis.md §2.1
- [ ] Net PP&E/CAPEX khớp `data002.a.vm.ts` (2 kỳ thật, ±0₫)
- [ ] **Roll-forward đúng công thức cho CẢ 8 DÒNG** — tự tính lại ít nhất 2-3 dòng minh hoạ để verify,
      không chỉ tin 2 dòng thật
- [ ] **Diff `data002.a.vm.ts`: `EBIT`/`Lợi nhuận sau thuế` (B02) và tổng dòng `II.` (B03) giá trị
      giống hệt trước khi sửa** — so sánh trực tiếp, đây là điểm rủi ro cao nhất
- [ ] Dòng "TSCĐ (nguyên giá − hao mòn)" trong B01 không bị đổi
- [ ] **`git diff --stat` KHÔNG có `cfo004.a.vm.ts`/`index.vue`**
- [ ] 6/8 dòng bảng roll-forward có badge "Minh hoạ" rõ ràng, 2 dòng thật có badge "Thật"
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/apar/003/a/`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS, **bao gồm OP-06 regression (đặc biệt TM-06-02/03)**
- [ ] Không đụng 🔒 trong coder-map (`cfo004.a.vm.ts`, `apar00*.a.vm.ts`, BE)
