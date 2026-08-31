---
name: fn-cf-003-coder
description: >-
  Coder fn-cf-003. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  giữ đủ dual view RANGE_5Y/FILING_2COL (G4).
---

# fn-cf-003 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `setViewMode()` | [§ Method-01](../../workflow-coder-map.md#method-01--setviewmode--dual-view-range_5y--filing_2col) |
| `exportPdf()` | § Method-01 |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- **Bắt buộc** implement cả `RANGE_5Y` (5 cột năm thật) và `FILING_2COL` — không rút gọn.
- `exportPdf()` luôn build FILING_2COL, không phụ thuộc viewMode UI hiện tại.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
