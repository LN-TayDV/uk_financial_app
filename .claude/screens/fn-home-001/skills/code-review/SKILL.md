---
name: fn-home-001-code-review
description: >-
  Review fn-home-001. Barem: BA scope, no BE code, no rewrite, số liệu khớp 5 VM nguồn, test FE-only PASS.
---

# fn-home-001 — Review (Phase 3)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-home-001

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên business-analysis.md §2
- [ ] Mọi hằng số (ROE/Z-Score/DSCR/CF 13 tuần/tỷ lệ sẵn sàng/trạng thái chốt số) khớp đúng 5 file
  `.vm.ts` nguồn (`cf002`/`data001`/`cfo001`/`cfo002`/`gov001`) — không lệch số, không copy số minh
  hoạ SPA gốc cũ
- [ ] 5 file `.vm.ts` nguồn KHÔNG bị sửa (chỉ đọc lại giá trị)
- [ ] R4 (APAR)/G0 (macro) giữ `targetScreenId=undefined`, nút disabled, không
  `navigateToScreenId` giả
- [ ] Input Hub chỉ có đúng 4 pack thật của `data001.a.vm.ts` `buildMatrix()`, không bịa thêm
- [ ] Component tái dùng từ catalog (`app-dashboard-layout`, `app-metric-strip-layout`,
  `app-metric-card`), không tạo mới ngoài xác nhận
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
