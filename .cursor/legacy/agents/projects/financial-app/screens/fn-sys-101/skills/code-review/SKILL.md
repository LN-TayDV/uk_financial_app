---
name: fn-sys-101-code-review
description: >-
  Review fn-sys-101. Barem: BA scope, no BE code, field BB validate đúng, modal remap text tĩnh,
  test FE-only PASS.
---

# fn-sys-101 — Review (Phase 3)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-sys-101

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field bắt buộc (SPEC §5) được validate trước khi Lưu
- [ ] `NamTaiChinhBatDau` type number, chặn ngoài 1–12
- [ ] Modal cảnh báo remap chỉ text tĩnh, không navigate thật
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
