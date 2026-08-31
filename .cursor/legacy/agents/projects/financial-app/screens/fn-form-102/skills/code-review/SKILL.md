---
name: fn-form-102-code-review
description: >-
  Review fn-form-102. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-form-102 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-form-102

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] 5 công thức mẫu + `compute()`/`buoc()` khớp `form001.a.vm.ts` cùng mã công thức
- [ ] Giá trị mặc định khớp `data002.a.vm.ts PERIOD_VALUES['2026-Q2']`
- [ ] `chonCongThuc()` reset đúng `giaTriBien`/`ketQuaKyVong`/`ketQuaThucTe`/`logTungBuoc`/`daChayThu`/`errorMessage`
- [ ] `chayThu()` chặn đúng khi thiếu biến; `passFail` dùng đúng `EPSILON_PERCENT = 0.5`
- [ ] `luuTestCase()` chặn khi `daChayThu = false`
- [ ] Chỉ `.css`, không có file `.scss` mới; không có `*.prod-entry.ts` tạo tay
- [ ] Golden pattern `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` đúng convention
- [ ] `npm run uk -- sync` đã chạy — routing catalog có `form/102/a`
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
