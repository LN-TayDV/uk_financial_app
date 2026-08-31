---
name: fn-cf-004-ba-requirements
description: >-
  BA fn-cf-004 (Phòng ngừa Rủi ro Tỷ giá). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
  Ràng buộc pháp lý VB-17 (TCTD cấp phép) không được nới lỏng khi Vue hoá.
---

# fn-cf-004 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-CF-04/SPEC.md`](../../../../../../../skills/fn-screen/spa/MAIN-CF-04/SPEC.md)

## Bổ sung fn-cf-004

- Màn theo dõi hedge FX + đối chiếu VB-17 — BA phải giữ nguyên quy tắc pháp lý, không tự nới lỏng.
- Chưa có backend — BA chỉ phạm vi FE mock.

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Mock phải có case cảnh báo TCTD thật để UAT có ý nghĩa.**
