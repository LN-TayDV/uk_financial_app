---
name: fn-sys-105-ba-requirements
description: >-
  BA fn-sys-105 (Kỳ phân tích & báo cáo). Barem standard-fix-process + GATE user OK. Đọc workflow +
  business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-sys-105 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-SYS-05/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-SYS-05/SPEC.md)

## Bổ sung fn-sys-105

- Màn Setting kỳ hiện tại — chưa có backend, BA chỉ phạm vi FE mock.
- Badge trạng thái dữ liệu chỉ mock cố định (module DATA chưa bootstrap).
- **Không** đụng `UI-PERIOD-BAR`/topbar toàn hệ thống (SPEC §12 mục 1 — gap xử lý riêng).

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Kỳ chỉ chọn từ period spine mock hợp lệ; badge chỉ mock cố định.**
