---
name: fn-sys-102-ba-requirements
description: >-
  BA fn-sys-102 (Thuế suất mô hình). Barem standard-fix-process + GATE user OK. Đọc workflow +
  business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-sys-102 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-SYS-02/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-SYS-02/SPEC.md)

## Bổ sung fn-sys-102

- Màn bảng thuế TNDN đa năm — chưa có backend, BA chỉ phạm vi FE mock.
- **Không** nối "feed SET-CFO-01" thật — module CFO chưa qua Discovery/Phase 0.
- Giữ nguyên quyết định SPEC §6: bảng theo năm (không lùi về scalar 1 field).

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **2 năm quá khứ phải readonly, % phải validate 0–50.**
