---
name: fn-cf-004-coder
description: >-
  Coder fn-cf-004. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  giữ đúng logic đối chiếu VB-17 với ≥1 case cảnh báo trong mock.
---

# fn-cf-004 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `checkContractStatus()` | [§ Method-01](../../workflow-coder-map.md#method-01--mount--đối-chiếu-tctd-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- Mock phải có ≥1 hợp đồng với TCTD chưa xác minh — không để tất cả "Hợp lệ".
- Không code giả lập đồng bộ 2 chiều thật với `fn-cf-103`.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
