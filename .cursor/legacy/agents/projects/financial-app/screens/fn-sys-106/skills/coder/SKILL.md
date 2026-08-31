---
name: fn-sys-106-coder
description: >-
  Coder fn-sys-106. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  3 label MVP-lock phải readonly.
---

# fn-sys-106 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `selectCurrency`/`saveLocale`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--locale-vn-cố-định-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- 3 field MVP-lock (`NgonNgu`/`DinhDangNgay`/`DinhDangTien`) render label readonly — **không** input.
- `DonViTienMacDinh` mặc định VND, dropdown chỉnh được.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
