---
name: fn-apar-001-ba-requirements
description: >-
  BA fn-apar-001 (Phân tích Phải thu & Tuổi nợ). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-apar-001 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-APAR-01/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-APAR-01/SPEC.md)

## Bổ sung fn-apar-001

- Aging snapshot 5 bucket + DSO 24 tháng bảng+line — insight phải thu, không nhắc nợ ops.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- **Số liệu AR bắt buộc tái dùng từ `fn-data-004`** — không tự bịa. DSO kỳ hiện tại = 52 khớp `fn-cfo-007`.
- CCC hiển thị N/A (DIO chưa tồn tại) — không bịa số để tính công thức #97.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
