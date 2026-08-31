---
name: fn-cf-004-code-review
description: >-
  Review fn-cf-004. Barem: BA scope, no BE code, mock có case cảnh báo VB-17 thật, test FE-only PASS.
---

# fn-cf-004 — Review (Phase 3)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-cf-004

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Mock có ≥1 hợp đồng TCTD chưa xác minh (badge đỏ + banner test được)
- [ ] Không có code giả lập đồng bộ thật với fn-cf-103
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
