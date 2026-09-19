---
name: fn-sys-103-ba-requirements
description: >-
  BA fn-sys-103 (Tài khoản ngân hàng — MERGE stub). Barem standard-fix-process + GATE user OK.
  Đọc workflow + business-analysis + SPEC.md nguồn. Chưa có backend — new-logic ngoài phạm vi.
---

# fn-sys-103 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-SYS-03/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-SYS-03/SPEC.md)

## Bổ sung fn-sys-103

- **MERGE stub đã xác nhận** (SPEC §12 mục 1) — CRUD tài khoản đầy đủ ở `fn-cf-101`, màn này chỉ
  1 dropdown + 1 link.
- Chưa có backend, BA chỉ phạm vi FE mock.

## Output

Template 9 section + **⛔ Xác nhận** — dùng [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Không dựng lại CRUD — chỉ dropdown TK mặc định + link mở cấu hình chi tiết.**
