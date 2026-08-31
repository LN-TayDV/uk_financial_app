---
name: fn-data-003-ba-requirements
description: >-
  BA fn-data-003 (Tiền mặt & Sao kê ngân hàng). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-data-003 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-DATA-03/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-DATA-03/SPEC.md)

## Bổ sung fn-data-003

- Nạp số dư và giao dịch ngân hàng phục vụ thanh khoản thực (CF-01/02) — đối chiếu mềm với TIEN trên BCTC, không bank-rec kế toán.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng ngoài Phase 0/BA hiện tại.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` mock — không BE.**
