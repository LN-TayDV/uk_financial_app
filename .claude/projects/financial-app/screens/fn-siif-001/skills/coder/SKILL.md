---
name: fn-siif-001-coder
description: >-
  Coder fn-siif-001. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock port nguyên văn từ
  index.html (mock SPA gốc) — KHÔNG BE, KHÔNG tạo 6 màn con MAIN-SIIF-01…05/SET-SIIF-01.
---

# fn-siif-001 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| Nạp mock (field init `Siif001A`) | § Method-01 |
| Computed derive khi đổi hồ sơ | § Method-02 |
| `goTo(screenId)` | § Method-03 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — SIIF là `new-logic`, ngoài phạm vi.
- Dữ liệu 3 nước/5 layer/5 chain **phải** port đúng nguyên văn `index.html` — không sửa file đó, chỉ
  đọc lại giá trị; ghi comment trỏ đúng nguồn.
- **5 quy tắc SPEC §8 là tiêu chí PASS quan trọng nhất** — kiểm tra kỹ trước khi báo cáo, đặc biệt
  rule 1 (không cộng dồn), rule 2 (không `%` Layer 4), rule 5 (đổi hồ sơ phải đổi số liệu thật).
- 5 card quyết định + nút cấu hình dùng `goTo(screenId)` — luôn no-op vì 6 màn đích
  (`MAIN-SIIF-01…05`/`SET-SIIF-01`) chưa bootstrap.
- Component/layout: tra `vue-ui-components/README.md` trước — dùng `app-dashboard-layout` +
  `nts-combo-box` + `nts-chart` (pattern `gov001/a`/`home001/a`/`cf002/a`); không tạo component mới
  nếu catalog đã có.
- Không đăng ký `ProgramsManager` — bước tiếp theo xử lý riêng theo yêu cầu user.

## Sau code

Review → test FE-only (test-matrix.md) PASS.
