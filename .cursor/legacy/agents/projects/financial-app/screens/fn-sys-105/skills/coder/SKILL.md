---
name: fn-sys-105-coder
description: >-
  Coder fn-sys-105. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  không đụng UI-PERIOD-BAR topbar.
---

# fn-sys-105 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `selectPeriod`/`updateDeadline`/`saveCurrentPeriod`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--kỳ-phân-tích-hiện-tại-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- **Không đụng** `UI-PERIOD-BAR`/topbar toàn hệ thống (gap riêng, SPEC §12 mục 1).
- Badge trạng thái chỉ mock cố định, không gọi API DATA thật.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
