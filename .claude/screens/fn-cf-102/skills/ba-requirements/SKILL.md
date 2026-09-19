---
name: fn-cf-102-ba-requirements
description: >-
  BA fn-cf-102 (Kịch bản Dự báo Dòng tiền). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-cf-102 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-CF-02/SPEC.md`](../../../../../../../skills/fn-screen/spa/SET-CF-02/SPEC.md)

## Bổ sung fn-cf-102

- Grid inline-edit kịch bản dự báo — chưa có backend, BA chỉ phạm vi FE mock.
- Ràng buộc "chỉ 1 mặc định" phải giữ nguyên khi Vue hoá.

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Field Miller-Orr/Baumol giữ mock readonly, không tự tính công thức thật.**
