---
name: fn-cf-103-coder
description: >-
  Coder fn-cf-103. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  modal Thêm/Sửa TCTD phải thật sự hoạt động.
---

# fn-cf-103 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `addCounterparty`/`editCounterparty`/`saveCounterparty`/`saveBienDo` | [§ Method-01](../../workflow-coder-map.md#method-01--crud-tctd-mock-qua-modal) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- Modal Thêm/Sửa TCTD phải thật sự tồn tại và hoạt động — không port bảng tĩnh thiếu modal như bản SPA gốc từng gặp.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
