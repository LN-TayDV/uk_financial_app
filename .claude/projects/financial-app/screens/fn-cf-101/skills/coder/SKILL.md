---
name: fn-cf-101-coder
description: >-
  Coder fn-cf-101. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  cả 5 nút CRUD phải phản hồi thật.
---

# fn-cf-101 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `editAccount`/`deleteAccount`/`testConnection`/`saveAccount`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--crud-tài-khoản-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- Cả 5 nút phải wire thật trên mock state (không lặp bug "0 script" của SPA gốc).
- `TenChuTK` mặc định = tên DN (mock), cho phép sửa.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
