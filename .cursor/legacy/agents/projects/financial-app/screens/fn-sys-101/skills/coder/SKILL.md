---
name: fn-sys-101-coder
description: >-
  Coder fn-sys-101. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  modal remap chỉ text tĩnh, NamTaiChinhBatDau phải là input number.
---

# fn-sys-101 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `onChangeCheDoKeToan`/`saveCompanyInfo`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--form-dn--chế-độ-bctc-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- Modal cảnh báo remap chỉ text tĩnh — không navigate thật tới `SET-DATA-02` (chưa bootstrap).
- `NamTaiChinhBatDau` = `<input type="number" min="1" max="12">`.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
