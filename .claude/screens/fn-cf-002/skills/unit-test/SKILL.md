---
name: fn-cf-002-unit-test
description: >-
  Test fn-cf-002. Chưa có backend — FE-only. PASS = render đúng SPEC + không side-effect cross-module.
---

# fn-cf-002 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-cf-002 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md
```

- Test chỉ FE — không có `src/test/java` cho màn này ở Phase 0/2.
- Verify riêng TM-04-* (E2): đọc code diff xác nhận không side-effect module khác, không chỉ quan sát UI.
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
