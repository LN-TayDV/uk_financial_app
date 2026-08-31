---
name: fn-cf-002-code-review
description: >-
  Review fn-cf-002. Barem: BA scope, no BE code, no cross-module side-effect, test FE-only PASS.
---

# fn-cf-002 — Review (Phase 3)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-cf-002

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] **Đặc biệt kiểm tra:** không có code ghi/đọc state module HOME/GOV thật — E2 chỉ badge local
- [ ] Số liệu mock 13W không lặp lại bug số học đã ghi ở SPEC §12
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
