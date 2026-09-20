# PROMPT 5 residual — báo cáo (2026-08-01)

Audit: `_tools/audit-screen-shell-report.md` · **P0=0** · P1=3 (ADR-FE-06 ×2 + `func/001` nts-modal footer OK).

## SEALED (không đụng)

| Màn | Ghi chú |
|-----|---------|
| `cfo/001/a` | SEALED mẫu PROMPT 4 |
| `cf/004/a` | SEALED mẫu PROMPT 4 |

## Residual đã sửa (session này)

| Màn | Lot | Đã sửa | Modal chuẩn hóa | Nợ |
|-----|-----|--------|-----------------|-----|
| `cf/103/a` | A | TCTD form → `app-shell-dialog` + `#actions` Lưu/Hủy/Xóa | Có | — |
| `cf/101/a` | A | list-actions → page `#actions`; xoá CSS chết | — | — |
| `cf/102/a` | A | list-actions → page `#actions`; xoá CSS chết | — | — |
| `cfo/102/a` | A | list-actions → page `#actions`; xoá CSS chết | — | — |
| `data/101/a` | B | list-actions → page `#actions`; xoá CSS chết | — | — |
| `form/101/a` | C | list-actions → page `#actions`; xoá CSS chết | — | — |

## Pattern (Lô A → B/C)

1. CRUD list: nút Thêm/Xóa nằm `#actions` (Teleport function-bar), không trong master panel.
2. Form edit nested: `app-shell-dialog` (title | body | `#actions` đáy); confirm xoá = `variant="danger"`.
3. Xoá class/CSS `*-a-list-actions` sau khi Teleport.

## P1 còn lại (có chủ đích / ADR)

| Screen | Rule | ADR |
|--------|------|-----|
| `home/001/a` | `app-dashboard-layout` | ADR-FE-06 |
| `cf/001/a` | `app-dashboard-layout` | ADR-FE-06 |
| `func/001/a` | `nts-modal` + `#footer` OK | optional → `app-shell-dialog` later |

## Tooling

- `audit_screen_shell.py`: + `scan_modals` · SEALED mẫu trong report · `--fail-on-p0`
- ADR-FE-04 cập nhật ghi modal scan

**Không mở PROMPT 6** (đã SEALED trước đó). Không commit.
