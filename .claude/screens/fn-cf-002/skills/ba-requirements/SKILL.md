---
name: fn-cf-002-ba-requirements
description: >-
  BA fn-cf-002 (Dự báo Dòng tiền). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
  Cơ chế E2 (khóa phiên bản → HOME alert) chỉ mock local, KHÔNG publish cross-module thật.
---

# fn-cf-002 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-CF-02/SPEC.md`](../../../../../../../skills/fn-screen/spa/MAIN-CF-02/SPEC.md)

## Bổ sung fn-cf-002

- Màn dự báo 13 tuần + cơ chế E2 (khóa phiên bản → alert HOME) — **chỉ mock, không publish cross-module thật**.
- Chưa có backend — BA chỉ phạm vi FE mock, không đề xuất field/API vượt quá SPEC.md.
- Nếu user yêu cầu nối API/publish HOME thật → dừng, nhắc đây là `new-logic`.

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Coder chỉ được viết mock — cấm side-effect module HOME/GOV thật.**
