---
name: fn-siif-001-code-review
description: >-
  Review fn-siif-001. Barem: BA scope, no BE code, no rewrite, rule 1/2/3/4/5 SPEC §8 implement đúng,
  6 màn con no-op, test FE-only PASS.
---

# fn-siif-001 — Review (Phase 3)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md)

## Bổ sung fn-siif-001

- [ ] Không có file Java/ctx module BE mới nào trong diff
- [ ] Field VM khớp tên business-analysis.md §2
- [ ] Dữ liệu 3 nước (Indonesia/Serbia/Mexico) + 5 layer + 5 chain khớp đúng nguyên văn `index.html`
  — không lệch số, không bịa thêm nước/loại dự án
- [ ] `index.html` KHÔNG bị sửa (chỉ đọc lại giá trị)
- [ ] Badge "Prototype thăm dò — chưa MVP" hiển thị trên header (SPEC §4)
- [ ] **Rule 1:** không có ô "Điểm tổng" cộng dồn 5 layer
- [ ] **Rule 2:** Layer 4 (Địa kinh tế) không có ký tự `%`
- [ ] **Rule 3:** mọi chain hiển thị kèm icon 🔶/🔷 + tooltip
- [ ] **Rule 4:** Layer 2 ghi rõ "ước lượng chuyên gia" khi nguồn Delphi/khảo sát
- [ ] **Rule 5:** đổi 1 trong 3 dropdown thật sự đổi bottleneck chart + 5 card + chain list tại chỗ
  (không reload, không phải nút trang trí)
- [ ] 5 card quyết định + nút cấu hình đều `goTo(screenId)` no-op, không throw lỗi runtime
- [ ] Không tạo `MAIN-SIIF-01…05`/`SET-SIIF-01`
- [ ] Component tái dùng từ catalog (`app-dashboard-layout`, `nts-combo-box`, `nts-chart`), không tạo
  mới ngoài xác nhận
- [ ] Test FE-only (test-matrix.md) đã chạy thủ công — PASS
- [ ] Không đụng 🔒 trong coder-map
