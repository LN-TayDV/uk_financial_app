---
name: fn-gov-001-code-review
description: >-
  Review fn-gov-001. Barem: BA scope, no BE code, no rewrite, test FE-only PASS.
---

# fn-gov-001 — Review (Phase 3)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-gov-001

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên SPEC.md §5
- [ ] Ma trận kỳ khớp đúng spine 10-quý `fn-data-001` (2024-Q3 "Trống")
- [ ] Rule block (Thiếu/Lỗi) thật sự disable nút, không chỉ cảnh báo UI
- [ ] Mở lại (single/dải) bắt buộc lý do — không cho xác nhận khi rỗng
- [ ] Bulk certify partial success không rollback kỳ đã OK
- [ ] Component tái dùng từ catalog (`app-approval-layout`, `nts-wizard`), không tạo mới ngoài xác nhận
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
