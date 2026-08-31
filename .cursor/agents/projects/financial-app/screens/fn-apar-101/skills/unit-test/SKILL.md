---
name: fn-apar-101-unit-test
description: >-
  Test fn-apar-101. Chưa có backend — FE-only, không có Gradle test{ScreenId} riêng. PASS = render đúng SPEC.
---

# fn-apar-101 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-apar-101 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md — hoặc dùng runScreenModelLifecycle()/
# createScreenModelLifecycleSpy() nếu Coder viết lifecycle spy cho ScreenModel
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed).
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
