---
name: fn-cf-101-ba-requirements
description: >-
  BA fn-cf-101 (Cấu hình Nguồn dữ liệu Dòng tiền). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-cf-101 — BA (Phase 1)

**Barem:** [bareme.md](../../../../process/bareme.md) | [standard-fix-process.md](../../../../process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-CF-01/SPEC.md`](../../../../../../../skills/fn-screen/spa/SET-CF-01/SPEC.md)

## Bổ sung fn-cf-101

- Màn CRUD tài khoản NH liên kết — chưa có backend, BA chỉ phạm vi FE mock.
- Lưu ý cải tiến đã ghi nhận ở SPEC §12 mục 3: `TenChuTK` nên mặc định = tên DN.

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Cả 5 nút CRUD phải phản hồi thật trên mock, không nút chết.**
