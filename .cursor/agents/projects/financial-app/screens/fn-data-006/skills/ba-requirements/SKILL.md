---
name: fn-data-006-ba-requirements
description: >-
  BA fn-data-006 (Nạp lịch sử đa kỳ (bulk)). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-data-006 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-DATA-06/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-DATA-06/SPEC.md)

## Bổ sung fn-data-006

- Nạp đồng bộ nhiều periodId cùng lúc (BCTC bắt buộc) — nền tảng cho CFO/TS RANGE và spine không lỗ kỳ.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data, không được đề xuất field/API vượt quá SPEC.md.
- Nếu user yêu cầu nối API thật trong task này → dừng, nhắc lại đây là `new-logic`, cần quy trình riêng ngoài Phase 0/BA hiện tại.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md) đã điền sẵn cho màn này.

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` mock — không BE.**
