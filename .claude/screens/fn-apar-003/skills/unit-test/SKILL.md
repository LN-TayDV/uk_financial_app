---
name: fn-apar-003-unit-test
description: >-
  Test fn-apar-003. Chưa có backend — FE-only, không có Gradle test{ScreenId} riêng.
  PASS = render đúng BA + regression 3 màn cross-screen (data002/data102/apar001) đều PASS.
---

# fn-apar-003 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-apar-003 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md — hoặc dùng runScreenModelLifecycle()/
# createScreenModelLifecycleSpy() nếu Coder viết lifecycle spy cho ScreenModel
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed).
- **Bắt buộc verify riêng OP-06** — mở lại `fn-data-002`, `fn-data-102`, `fn-apar-001` sau khi Coder
  sửa 3 file đó, xác nhận không có regression (field/dòng cũ còn nguyên, `apar001` CCC = số thật).
- PASS (cả màn mới + 3 màn regression) → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL →
  quay Coder.
