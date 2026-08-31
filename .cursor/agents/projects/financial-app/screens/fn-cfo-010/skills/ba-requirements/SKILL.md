---
name: fn-cfo-010-ba-requirements
description: >-
  BA fn-cfo-010 (CAPEX & Tài sản cố định). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis. Không có SPEC.md mock SPA — nguồn là docs/excel-analysis/.
  Chưa có backend — new-logic ngoài phạm vi. ⚠️ Toàn bộ Gross/Hao mòn là suy diễn, xem BA §1.3.
---

# fn-cfo-010 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**Nguồn:** [`docs/excel-analysis/06-aggregate-roots.md`](../../../../../../../../docs/excel-analysis/06-aggregate-roots.md) §3,
[`10-ui-gap-analysis.md`](../../../../../../../../docs/excel-analysis/10-ui-gap-analysis.md)

## Bổ sung fn-cfo-010

- Roll-forward Nguyên giá → Hao mòn lũy kế → Net PP&E, kết nối CAPEX (CF) — Khấu hao (IS) — Net PP&E (BS).
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data.
- **⚠️ Phạm vi sửa 2 file đã tồn tại** (`data002.a.vm.ts`, `data102.a.vm.ts`) — đã được user duyệt qua
  3 câu hỏi trước Phase 0 (xem business-analysis.md §1.3). BA không được mở rộng thêm file nào khác.
- **⚠️ KHÔNG sửa `fn-cfo-004`** — user đã chọn chỉ điều hướng 1 chiều, không sửa file đó.
- **Toàn bộ Gross PP&E/Hao mòn lũy kế là SUY DIỄN** (không phải đọc lại từ nguồn có sẵn như Inventory)
  — phải verify công thức roll-forward khớp toán học cho cả 8 dòng, không chỉ 2 dòng thật.
- Khấu hao 3,0 tỷ/quý KHÔNG được sửa để khớp `fn-cfo-004`'s D&A 3,0 tỷ/năm — 2 baseline độc lập có
  chủ đích, phải ghi rõ trong UI.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng.

## Output

Template 10 section (thêm §1.3 phạm vi cross-screen + cách tách dữ liệu) + **⛔ Xác nhận** — dùng cấu
trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này, đặc biệt lưu ý **§9
có 4 điểm cần user xác nhận riêng** trước khi GATE OK.

## GATE

User OK (bao gồm cả 4 điểm §9) → mới Coder. **Coder được sửa 3 file: 1 mới (`cfo010`) + 2 có sẵn
(`data002`/`data102`) theo đúng phạm vi §1.3 — không BE, không sửa `cfo004`, không mở rộng thêm.**
