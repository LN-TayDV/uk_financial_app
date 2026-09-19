# Screen Registry

> Master registry cho tất cả screens trong dự án.

## Thống kê

| Domain | Số lượng |
|--------|----------|
| fn-apar (Phải thu/phải trả) | 4 |
| fn-cf (Dòng tiền) | 7 |
| fn-cfo (Phân tích tài chính) | 16 |
| fn-data (Dữ liệu) | 10 |
| fn-form (Mẫu biểu) | 4 |
| fn-sys (Hệ thống) | 6 |
| fn-home (Trang chủ) | 1 |
| fn-cbm (Quản lý CBM) | 8 |
| **Tổng cộng** | **59** |

## Cách sử dụng

- Mỗi screen có folder: `.claude/screens/{screen-id}/`
- Entry point: `AGENT.md` trong folder của screen
- Registry này được cập nhật khi thêm màn mới

## Screens theo Domain

### APAR (Phải thu/phải trả)

| Screen ID | Status | Mô tả |
|-----------|--------|--------|
| fn-apar-001 | fe-built | Phân tích Phải thu & Tuổi nợ |
| fn-apar-002 | - | Phân tích Phải trả |
| fn-apar-003 | - | Chi tiết Aging |
| fn-apar-101 | - | Settings APAR |

### CF (Dòng tiền)

| Screen ID | Status | Mô tả |
|-----------|--------|--------|
| fn-cf-001 | - | Dòng tiền tổng hợp |
| fn-cf-002 | - | Dòng tiền hoạt động |
| fn-cf-003 | - | Dòng tiền đầu tư |
| fn-cf-004 | - | Dòng tiền tài chính |
| fn-cf-101 | - | Settings CF |
| fn-cf-102 | - | - |
| fn-cf-103 | - | - |

### CFO (Phân tích tài chính)

| Screen ID | Status | Mô tả |
|-----------|--------|--------|
| fn-cfo-001 | - | CFO Dashboard |
| fn-cfo-002 | - | - |
| ... | ... | (xem chi tiết trong AGENT.md của từng màn) |

## Thêm màn mới

1. Tạo folder: `.claude/screens/{screen-id}/`
2. Tạo `AGENT.md` entry point
3. Cập nhật registry này

---

*Generated: 2026-09-19*
