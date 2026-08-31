---
name: fn-sys-102-coder
description: >-
  Coder fn-sys-102. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  2 năm quá khứ readonly, không nối SET-CFO-01 thật.
---

# fn-sys-102 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `updateTaxRate`/`saveTaxModel`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--bảng-thuế-tndn-theo-năm-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- 2 năm quá khứ readonly; năm hiện tại + 2 năm tới sửa được.
- % validate trong khoảng 0–50.
- Không nối liên kết thật tới `SET-CFO-01` (module CFO chưa bootstrap).
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
