# INTAKE-LIVE — learn notes (áp dụng UI, không tích hợp API)

## Nguồn học → ý áp dụng

| Nguồn | Ý lấy | Áp dụng SPA |
|-------|--------|-------------|
| Firefly III | Trạng thái khớp/chưa khớp GD; ngày tham chiếu tài khoản; match queue trước tin số dư | Hàng đợi unmatched · badge khớp · Sync cập nhật ngày tham chiếu |
| Actual Budget | Đối chiếu sổ ↔ ngân hàng; exception-first | KPI lệch % · hàng đợi việc · chặn Publish khi lệch |
| OpenBB providers | Chuẩn hóa provider · cache · as-of dữ liệu | Chip nguồn + ngày dữ liệu đổi sau Đồng bộ |
| Beancount/Ledger | Khẳng định số dư · lệch dòng | Bảng TK ≥8 dòng · cột lệch · assert sau Sync |
| Great Expectations / Pandera | Quy tắc validate · lỗi theo dòng | Modal nạp: xem trước N dòng + 1–n lỗi dòng |
| GoCardless/Plaid (hình dạng) | Phân trang giao dịch · account_id · booked | Dataset GD nhiều dòng · lọc TK/ngày |
| Dashboard mẫu | Bảng ‖ biểu đồ · exception list | fd-viz-pair + queue có nút Xử lý |

## Dataset tối thiểu mỗi màn intake

- ≥8 dòng bảng chính · ≥3 kỳ hoặc nhiều TK
- ≥2 lỗi/chưa khớp có thể xử lý
- KPI đổi sau Sync/Nạp/Xử lý
- Modal nạp: preview ≥8 dòng + ≥1 lỗi validate
