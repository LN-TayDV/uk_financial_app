---
name: fn-cf-103-ba-requirements
description: >-
  BA fn-cf-103 (TCTD cấp phép phái sinh ngoại hối VB-17). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-cf-103 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-CF-03/SPEC.md`](../../../../../../../skills/fn-screen/spa/SET-CF-03/SPEC.md)

## Bổ sung fn-cf-103

- Màn CRUD TCTD cấp phép VB-17 — chưa có backend, BA chỉ phạm vi FE mock.
- Modal Thêm/Sửa phải thật sự tồn tại (bản SPA gốc từng thiếu, đã fix — không được lặp lại gap).

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. Đây là màn cuối cùng (7/7) của module CF pilot.
