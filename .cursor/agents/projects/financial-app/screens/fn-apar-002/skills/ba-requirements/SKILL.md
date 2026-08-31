---
name: fn-apar-002-ba-requirements
description: >-
  BA fn-apar-002 (Phân tích Phải trả & Lịch đến hạn). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-apar-002 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-APAR-02/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-APAR-02/SPEC.md)

## Bổ sung fn-apar-002

- Lịch đến hạn 7 ngày + DPO 24 tháng + AP aging 5 bucket + tiết kiệm CK sớm mô phỏng — feed CF-02
  chi, không tạo lệnh chi.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- **Số liệu AP bắt buộc tái dùng từ `fn-data-004`** — không tự bịa. %CK sớm dùng bảng của `fn-apar-101`.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
