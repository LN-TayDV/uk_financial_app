---
name: fn-apar-003-ba-requirements
description: >-
  BA fn-apar-003 (Phân tích Hàng tồn kho). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis. Không có SPEC.md mock SPA — nguồn là docs/excel-analysis/.
  Chưa có backend — new-logic ngoài phạm vi. ⚠️ Phạm vi sửa 3 file cross-screen, xem BA §1.3.
---

# fn-apar-003 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**Nguồn:** [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../../../docs/excel-analysis/06-aggregate-roots.md) §2,
[`10-ui-gap-analysis.md`](../../../../../../../../docs/excel-analysis/10-ui-gap-analysis.md)

## Bổ sung fn-apar-003

- Số dư tồn kho + vòng quay + DIO, xu hướng 8 quý — đóng gap CCC ở `fn-apar-001`.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất API vượt quá business-analysis.md §2.5.
- **⚠️ Phạm vi sửa 3 file đã tồn tại** (`data002.a.vm.ts`, `data102.a.vm.ts`, `apar001.a.vm.ts`) —
  đã được user duyệt qua 3 câu hỏi trước Phase 0 (xem business-analysis.md §1.3). BA không được mở
  rộng thêm file nào khác ngoài danh sách này.
- Tồn kho/GVHB 2 kỳ thật bắt buộc khớp `fn-data-002` — không tự bịa. 6 kỳ còn lại là minh hoạ, phải
  ghi rõ nhãn.
- DIO là công thức tự thiết kế (không có canonical) — phải ghi rõ trong tooltip `? DIO`.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng.

## Output

Template 10 section (nhiều hơn chuẩn 9 section vì có thêm §1.3 phạm vi cross-screen) + **⛔ Xác nhận** —
dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này, đặc biệt
lưu ý **§9 có 4 điểm cần user xác nhận riêng** trước khi GATE OK.

## GATE

User OK (bao gồm cả 4 điểm §9) → mới Coder. **Coder được sửa 4 file: 1 mới (`apar003`) + 3 có sẵn
(`data002`/`data102`/`apar001`) theo đúng phạm vi §1.3 — không BE, không mở rộng thêm.**
