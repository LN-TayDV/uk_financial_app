---
name: fn-cfo-010-unit-test
description: >-
  Test fn-cfo-010. Chưa có backend — FE-only, không có Gradle test{ScreenId} riêng.
  PASS = render đúng BA + roll-forward khớp công thức cả 8 dòng + regression data002/data102 (EBIT/LNST/CF không đổi) đều PASS.
---

# fn-cfo-010 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-cfo-010 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md — hoặc dùng runScreenModelLifecycle()/
# createScreenModelLifecycleSpy() nếu Coder viết lifecycle spy cho ScreenModel
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed).
- **Bắt buộc verify riêng OP-06** — mở lại `fn-data-002`, `fn-data-102` sau khi Coder sửa 2 file đó,
  xác nhận: (1) field/dòng cũ còn nguyên, (2) **EBIT/Lợi nhuận sau thuế (B02) và tổng dòng `II.`
  (B03) giá trị giống hệt trước khi sửa** — đây là điểm rủi ro cao nhất của task này, nếu 2 subtotal
  này bị đổi thì mọi màn khác dùng chúng (Dupont, Z-Score...) sẽ sai theo.
- **Verify `git diff --stat` không có `cfo004.a.vm.ts`/`index.vue`** — xác nhận file đó hoàn toàn
  không bị đụng.
- PASS (cả màn mới + regression `data002`/`data102` + xác nhận `cfo004` không đổi) → báo "Phase 4
  PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
