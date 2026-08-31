# SET/MD — #actions ONLY (no detail action row)

**Date:** 2026-08-09 · **Commit:** không  
**Rule:** `fn-cf001-002-gold` · `fn-fleet-gold-and-settings` — detail CẤM action row  
**CF-001/002:** không regress

## Validate CF-103

| Check | OK |
|-------|-----|
| Detail không Lưu/Xóa/Hủy | ✅ |
| `#actions` tctd: Thêm \| Xóa \| Lưu \| Hủy | ✅ |
| Biên độ: Lưu/Hủy chỉ `#actions` | ✅ |
| `detail__actions` fleet | **0** |

## Report

| screenId | nút đã chuyển | residual |
|----------|---------------|----------|
| CF101_A | Lưu/Xóa/Hủy → `#actions` (+ Thêm sẵn) | Kiểm tra kết nối (field tool) |
| CF102_A | Lưu/Xóa/Hủy → `#actions` | — |
| CF103_A | Lưu/Xóa/Hủy → `#actions` tctd; biendo giữ `#actions` | — |
| CFO102_A | Lưu/Xóa/Hủy → `#actions` | — |
| CFO103_A | Lưu/Xóa/Hủy → `#actions` tctd | roadmap Lưu/Hủy đã `#actions` |
| DATA101_A | Lưu/Xóa/Hủy → `#actions` | Kiểm tra API (field tool) |
| DATA102_A | Lưu/Hủy → `#actions` map (+ Import map) | pack-rules: không CRUD form |
| FORM101_A | Lưu/Xóa/Hủy → `#actions` | — |
| APAR101_A | Lưu/Hủy → `#actions` hanMuc | không Xóa (VM); aging non-CRUD |
| SYS101–106 · CFO104 · DATA103 · CFO101 | đã chỉ `#actions` | — |

Ngoại lệ giữ: footer trong `app-shell-dialog`; field tools (Kiểm tra kết nối).
