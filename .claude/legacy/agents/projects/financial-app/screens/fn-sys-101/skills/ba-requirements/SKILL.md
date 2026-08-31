---
name: fn-sys-101-ba-requirements
description: >-
  BA fn-sys-101 (Doanh nghiệp & chế độ BCTC). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-sys-101 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-SYS-01/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-SYS-01/SPEC.md)

## Bổ sung fn-sys-101

- Màn form Setting đơn giản — chưa có backend, BA chỉ phạm vi FE mock.
- Modal cảnh báo remap khi đổi Thông tư chỉ text tĩnh (`SET-DATA-02` chưa bootstrap).
- `NamTaiChinhBatDau` bắt buộc dùng `<input type="number" min="1" max="12">` (SPEC §12 mục 1).

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Field bắt buộc phải validate trước khi Lưu, modal remap phải hiện khi đổi Thông tư.**
