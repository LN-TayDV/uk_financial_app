---
name: fn-siif-001-unit-test
description: >-
  Test fn-siif-001. Chưa có backend — FE-only, không có Gradle task{ScreenId} riêng. PASS = render
  đúng SPEC + port đúng index.html + 5 quy tắc SPEC §8 thoả mãn.
---

# fn-siif-001 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-siif-001 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md — hoặc dùng runScreenModelLifecycle()/
# createScreenModelLifecycleSpy() nếu Coder viết lifecycle spy cho ScreenModel
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed), đối chiếu thêm số liệu với
  `fn-screen/spa/MAIN-SIIF-00/index.html`.
- Xác nhận riêng 5 quy tắc SPEC §8 (rule 1/2/3/4/5) — đây là tiêu chí PASS quan trọng nhất, không
  chỉ "render không lỗi".
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
