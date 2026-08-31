---
name: fn-sys-104-coder
description: >-
  Coder fn-sys-104. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  QTV không được thu hẹp, đủ 8 dòng module.
---

# fn-sys-104 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `updatePermission`/`savePermissionMatrix`/`restoreDefaultMatrix`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--ma-trận-phân-quyền-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- Không đụng cơ chế RBAC/permission cache thật của `uk.core`.
- Ma trận đủ 8 dòng module (HOME, CFO-*, FORM, CF, APAR, DATA, SET-*).
- QTV không thể bị thu hẹp quyền — validate chặn.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
