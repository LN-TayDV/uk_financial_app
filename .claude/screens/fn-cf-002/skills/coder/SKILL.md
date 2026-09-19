---
name: fn-cf-002-coder
description: >-
  Coder fn-cf-002. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE,
  KHÔNG side-effect module HOME thật (cơ chế E2 chỉ badge local).
---

# fn-cf-002 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `runForecast()` | [§ Method-01](../../workflow-coder-map.md#method-01--runforecast--mock-tính-toán-13w) |
| `lockVersion()`/`unlockVersion()` | § Method-01 — **chỉ badge local, không side-effect** |
| `compareVersions()` | § Method-01 |

## Ràng buộc màn

- **Không tạo file Java/ctx module BE nào.**
- **Cấm tuyệt đối** viết code chạm state/store module HOME/GOV thật khi mô phỏng E2 — chỉ badge hiển thị trong chính `cf002.a.vm.ts`/`index.vue`.
- Không copy nguyên số liệu 13W có bug đã ghi ở SPEC §12 — tự tính mock mới nhất quán.
- Component/layout tra catalog trước, không tạo mới.

## Sau code

Review → test FE-only PASS, đặc biệt xác nhận không có side-effect cross-module.
