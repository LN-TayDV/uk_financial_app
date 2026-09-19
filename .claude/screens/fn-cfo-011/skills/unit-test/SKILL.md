---
name: fn-cfo-011-unit-test
description: >-
  Test fn-cfo-011. Chưa có backend — FE-only, không có Gradle test{ScreenId} riêng.
  PASS = render đúng BA, số liệu khớp CHÍNH XÁC Excel, banner USD/giả định đủ, git diff chỉ 3 file mới.
---

# fn-cfo-011 — Unit Test (Phase 4)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)

```bash
# Chưa có task Gradle riêng cho fn-cfo-011 (không có Java code)
# Kiểm tra thủ công theo test-matrix.md — hoặc dùng runScreenModelLifecycle()/
# createScreenModelLifecycleSpy() nếu Coder viết lifecycle spy cho ScreenModel
```

- Test chỉ FE (`index.vue` + `*.vm.ts`) — không có `src/test/java` cho màn này ở Phase 0/2.
- Agent verify theo checklist test-matrix.md §2 (manual/observed).
- **Bắt buộc verify riêng TM-03-01/02** (banner USD + nhãn "(giả định)") — đây là rủi ro hiểu-nhầm
  nghiêm trọng nhất của màn này, không phải chi tiết phụ.
- **Bắt buộc verify TM-05-02** (`git diff --stat` chỉ có 3 file mới dưới `view/cfo/011/a/`) — màn này
  không được phép cross-screen, khác `fn-apar-003`/`fn-cfo-010`.
- PASS → báo "Phase 4 PASS — chờ user xác nhận giao hàng" | FAIL → quay Coder.
