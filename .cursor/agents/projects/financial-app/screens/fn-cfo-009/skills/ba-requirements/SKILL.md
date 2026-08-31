---
name: fn-cfo-009-ba-requirements
description: >-
  BA fn-cfo-009 (Cổ tức, Mua lại cổ phần & Phát hành chứng khoán). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-cfo-009 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-CFO-09/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-CFO-09/SPEC.md)

## Bổ sung fn-cfo-009

- Xem business-analysis.md §1.1 cho mô tả nghiệp vụ đầy đủ.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng ngoài Phase 0/BA hiện tại.
- **Cross-reference bắt buộc đọc trước khi điền field mock:** business-analysis.md §10 (số liệu WACC/thuế suất/TS-NV/spine kỳ dùng chung giữa các màn CFO và module DATA/SYS đã bootstrap).

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` mock — không BE.**
