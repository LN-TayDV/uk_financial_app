---
name: fn-form-101-code-review
description: >-
  Review fn-form-101. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-form-101 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-form-101

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] 14 biến khớp field flat `data002.a.vm.ts`/`sys102.a.vm.ts`
- [ ] `saveVariable()` validate đủ rule 1/2, `deleteVariable()` chặn đúng rule 3
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/cf/101/a/`
- [ ] `npm run uk -- sync` đã chạy — routing catalog có `form/101/a`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
