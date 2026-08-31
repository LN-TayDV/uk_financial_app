---
name: fn-cf-102-coder
description: >-
  Coder fn-cf-102. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  giữ ràng buộc chỉ 1 kịch bản mặc định.
---

# fn-cf-102 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `editScenario`/`addScenario`/`saveScenario`/`cancelEdit` | [§ Method-01](../../workflow-coder-map.md#method-01--crud-kịch-bản-mock--ràng-buộc-1-mặc-định) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- Cả 4 nút phải wire thật trên mock state.
- Chỉ 1 `MacDinh=true` tại 1 thời điểm — `saveScenario` phải unset các dòng khác.
- Field Miller-Orr/Baumol giữ mock readonly, không tự implement công thức thật.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
