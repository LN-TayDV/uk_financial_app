---
name: fn-sys-103-coder
description: >-
  Coder fn-sys-103. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  KHÔNG dựng lại CRUD (đã MERGE sang fn-cf-101).
---

# fn-sys-103 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `selectDefaultAccount`/`saveBankDefault`/`cancelEdit`/`openCf101` | [§ Method-01](../../workflow-coder-map.md#method-01--chọn-tk-mặc-định--link-cấu-hình-mock) |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- **Không dựng lại CRUD tài khoản** — đã MERGE sang `fn-cf-101` (SPEC §12 mục 1).
- Link "Mở cấu hình chi tiết" navigate route thật `fn-cf-101` (đã `fe-built`).
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS.
