---
name: fn-cf-003-code-review
description: >-
  Review fn-cf-003. Barem: BA scope, no BE code, dual view giữ đủ (G4), test FE-only PASS.
---

# fn-cf-003 — Review (Phase 3)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-cf-003

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] **Đặc biệt kiểm tra:** cả `RANGE_5Y` và `FILING_2COL` đều tồn tại, `RANGE_5Y` đúng 5 cột năm
- [ ] `exportPdf()` luôn xuất FILING_2COL
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
