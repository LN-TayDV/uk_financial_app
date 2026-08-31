# #actions — danger common + thứ tự khoa học (SET/MD)

**Date:** 2026-08-09 · **Commit:** không

## SoT màu Xóa

| Token | Hex | Source |
|-------|-----|--------|
| enable bg | `#DB4F51` | `_button.scss` `.danger` / `--hr-danger-bg` |
| hover | `#EF6567` | `--hr-danger-hover` |
| active | `#BF4042` | `--hr-danger-active` |
| disabled | xám nhạt | `_hr-base-overrides-core.scss` |

- Chỉ `variant="danger"` → class `danger`
- Không page CSS đè `#functions-area button.danger`
- Rebuild: `npm run vite:common` → `common.bundle.css` chứa `#DB4F51`

## Thứ tự chuẩn `__main`

`Thêm` → `Lưu`(primary) → `Hủy` → [phụ] → `Xóa`(danger cuối)

## Fleet report

| screenId | order | danger hex |
|----------|-------|------------|
| DATA101_A | Thêm → Lưu → Hủy → Kiểm tra kết nối → Xóa | `#DB4F51` |
| CF101_A | Thêm → Lưu → Hủy → Kiểm tra kết nối → Xóa | `#DB4F51` |
| CF102_A | Thêm → Lưu → Hủy → Xóa | `#DB4F51` |
| CF103_A (tctd) | Thêm → Lưu → Hủy → Xóa | `#DB4F51` |
| DATA102_A (map) | Thêm → Lưu → Hủy → Import map → Xóa | `#DB4F51` |
| DATA103_A | Lưu → Hủy → Gửi email thử *(no Xóa)* | n/a |
| CFO102_A | Thêm → Lưu → Hủy → Xóa | `#DB4F51` |
| CFO103_A (TCTD) | Thêm → Lưu → Hủy → Xóa | `#DB4F51` |
| FORM101_A | Thêm → Lưu → Hủy → Xóa | `#DB4F51` |
| APAR101_A | Thêm → Lưu → Hủy → Import master *(no Xóa)* | n/a |
| SYS101–106 | Lưu → Hủy | n/a |

## Validate

1. DATA-101 hard-reload: `#actions` = Thêm | Lưu | Hủy | Kiểm tra | Xóa (Xóa cuối).
2. Chọn dòng → Xóa enable → computed `background-color` = `rgb(219, 79, 81)` = `#DB4F51`.
3. Không còn Xóa giữa Thêm và Lưu.
