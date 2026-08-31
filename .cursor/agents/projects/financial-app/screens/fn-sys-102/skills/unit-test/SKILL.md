---
name: fn-sys-102-unit-test
description: >-
  Test fn-sys-102. Chưa có backend — FE-only. PASS = bảng thuế TNDN mock hoạt động đúng, readonly
  đúng năm.
---

# fn-sys-102 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-sys-102 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md
```

- Test chỉ FE — không có `src/test/java` cho màn này ở Phase 0/2.
- Verify bảng thuế TNDN: readonly/editable đúng năm, validate % 0–50.
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
