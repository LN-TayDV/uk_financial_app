---
name: fn-sys-104-unit-test
description: >-
  Test fn-sys-104. Chưa có backend — FE-only. PASS = ma trận mock hoạt động đúng, QTV không bị
  thu hẹp.
---

# fn-sys-104 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-sys-104 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md
```

- Test chỉ FE — không có `src/test/java` cho màn này ở Phase 0/2.
- Verify cả 3 nút (Lưu/Hủy/Khôi phục mặc định) + rule QTV phản hồi đúng trên mock.
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
