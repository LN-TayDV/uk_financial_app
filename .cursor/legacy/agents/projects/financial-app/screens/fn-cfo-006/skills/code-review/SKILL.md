---
name: fn-cfo-006-code-review
description: >-
  Review fn-cfo-006. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-cfo-006 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-cfo-006

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên SPEC.md §5
- [ ] Component tái dùng từ catalog, không tạo mới ngoài xác nhận
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/cf/101/a/`/`view/sys/101/a/`
- [ ] Số liệu cross-reference khớp business-analysis.md §10 (WACC/thuế suất/TCTD/ngưỡng VB-15…)
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
