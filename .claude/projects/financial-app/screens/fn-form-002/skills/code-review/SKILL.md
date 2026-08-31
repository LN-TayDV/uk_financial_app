---
name: fn-form-002-code-review
description: >-
  Review fn-form-002. Barem: BA scope (THIN/DEFER MVP), no BE code, no rewrite, test FE-only PASS.
---

# fn-form-002 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-form-002

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Không có editor kéo-thả đầy đủ vượt scope THIN/DEFER
- [ ] `KNOWN_VARIABLES` khớp `form101.a.vm.ts`
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng `view/cf/101/a/`
- [ ] `npm run uk -- sync` đã chạy — routing catalog có `form/002/a`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
