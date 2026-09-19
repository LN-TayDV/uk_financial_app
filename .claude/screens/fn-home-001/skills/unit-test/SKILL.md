---
name: fn-home-001-unit-test
description: >-
  Test fn-home-001. Chưa có backend — FE-only, không có Gradle task{ScreenId} riêng. PASS = render
  đúng SPEC + số liệu khớp 5 VM nguồn.
---

# fn-home-001 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-home-001 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md — hoặc dùng runScreenModelLifecycle()/
# createScreenModelLifecycleSpy() nếu Coder viết lifecycle spy cho ScreenModel
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed), đối chiếu thêm số liệu với 5 file
  `.vm.ts` nguồn (`cf002`/`data001`/`cfo001`/`cfo002`/`gov001`).
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
