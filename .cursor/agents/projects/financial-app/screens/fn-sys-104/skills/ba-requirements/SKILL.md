---
name: fn-sys-104-ba-requirements
description: >-
  BA fn-sys-104 (Phân quyền màn hình). Barem standard-fix-process + GATE user OK. Đọc workflow +
  business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-sys-104 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-SYS-04/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-SYS-04/SPEC.md)

## Bổ sung fn-sys-104

- Ma trận RBAC mock cấp module — chưa có backend, không đụng RBAC thật `uk.core`.
- Ma trận đủ 8 dòng module (gồm APAR, bổ sung SPEC §12 mục 2).
- Rule cứng: QTV không được tự thu hẹp quyền.

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **QTV phải luôn Full, không được thu hẹp; cả 3 nút phải phản hồi thật.**
