# fn-set / fn-auth — Cài đặt hệ thống & Xác thực

> Đọc [00-khung-phap-ly.md](./00-khung-phap-ly.md) trước. File này là PHẦN 2.

## PHẦN 1 — Văn bản liên quan (tham chiếu)

| Mã | Vai trò |
|---|---|
| VB-01 / VB-02 | Chọn chế độ kế toán TT200/TT133 (SSOT toàn hệ thống) |
| VB-03 | Audit trail, phân quyền, tính hợp lệ dữ liệu |
| VB-04 | Hồ sơ phục vụ kiểm toán độc lập |
| VB-05 | Ngành/địa bàn DN → ưu đãi thuế (feed fst002/b) |

---

## PHẦN 2 — Thiết kế màn

## fse001 — Hồ sơ & Chế độ kế toán (SSOT nền tảng)

### `fse001/a` — Hồ sơ doanh nghiệp (MAIN)
| Trường | Dùng cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Tên DN, mã số thuế | Toàn hệ thống | `nts-text-editor` | required, mã số thuế đúng định dạng |
| Loại hình DN (TNHH/CP/…) | Mở/khóa tính năng (mua CP quỹ, IPO — VB-16, VB-13) | `nts-combo-box` | required |
| **Ngành & địa bàn đầu tư** | Xác định **ưu đãi thuế** → Tc (feed `fst002/b`) — **VB-05** | `nts-combo-box` (ngành theo VSIC) + `nts-combo-box` (địa bàn) | required |
| Kỳ kế toán, đơn vị tiền tệ | Toàn bộ báo cáo — VB-01/02 | `nts-combo-box` (Năm dương lịch \| Năm tài chính lệch) + `nts-combo-box` (VNĐ \| USD) | required |

### `fse001/b` — Chế độ kế toán (SSOT)
| Tham số | Input cho | Loại field · Mặc định | Validate |
|---|---|---|---|
| Chọn **TT200 / TT133** cho toàn hệ thống | Mã số dòng B01/B02/B03/B09 → mọi tỷ số — TT200 từ 01/01/2015 · TT133 từ 01/01/2017 (VB-01/02) | `nts-combo-box`, **lưu theo time-series** (lịch sử đổi chế độ kế toán theo ngày hiệu lực, không ghi đè) | required, cảnh báo trước khi đổi (ảnh hưởng toàn bộ tỷ số) |

> Đây là **nguồn sự thật duy nhất** về chế độ kế toán. `frp001/b` chỉ là bản hiển thị/thao tác nhanh, đọc từ đây.

---

## fse002 — Người dùng & Bảo mật

### `fse002/a` — Người dùng & Phân quyền (MAIN)
| Vai trò | Quyền | Tham chiếu |
|---|---|---|
| Admin | Toàn quyền, cấu hình Setting | VB-03 |
| Kế toán | Nhập/sửa BCTC, không đổi ngưỡng pháp lý | VB-03 |
| CFO | Xem + duyệt kịch bản chiến lược | — |
| Chỉ xem | Read-only | — |

Field thêm người dùng: `nts-text-editor` (họ tên, email) + `nts-combo-box` (vai trò) + `nts-button` "Gửi lời mời". Danh sách hiển thị bằng `nts-grid`.

### `fse002/b` — Bảo mật tài khoản
| Tham số | Nội dung | Loại field · Mặc định | Validate |
|---|---|---|---|
| Xác thực 2 lớp (2FA) | Bắt buộc/tùy chọn theo vai trò | `nts-multi-checkbox` theo vai trò — mặc định bắt buộc cho Admin/CFO | — |
| Quản lý phiên đăng nhập | Thời gian hết hạn, thu hồi | `nts-number-editor` (phút hết hạn) + `nts-button` "Thu hồi phiên" | > 0 |
| **Nhật ký audit (audit trail)** | Ai sửa số liệu/ngưỡng, khi nào — **VB-03** (tính hợp lệ dữ liệu), VB-04 (hồ sơ kiểm toán) | `nts-grid` read-only — **vốn dĩ là time-series** (mỗi dòng = 1 sự kiện theo thời gian: người sửa, trường, giá trị cũ/mới, thời điểm) | không cho xoá/sửa log |

---

## fau001 — Xác thực (5 route)

> Trước đăng nhập, không tính vào menu nghiệp vụ. Dùng biến thể `a–e` theo quy ước mở rộng khi >4 màn liên quan.

| Biến thể | Màn | Nội dung | Field chính | Tham chiếu |
|---|---|---|---|---|
| **a** | Đăng nhập | Tài khoản/mật khẩu, dẫn sang 2FA nếu bật | `nts-text-editor` (email), `nts-text-editor` (mật khẩu, ẩn ký tự), `nts-button` "Đăng nhập" | — |
| b | Đăng ký | Tạo tài khoản + khởi tạo DN | `nts-text-editor` (email, tên DN, mã số thuế), `nts-checkbox` đồng ý điều khoản | — |
| c | Quên mật khẩu | Gửi link/OTP khôi phục | `nts-text-editor` (email) → `nts-button` "Gửi OTP" | — |
| d | Xác thực 2 lớp (2FA) | OTP / authenticator app | 6× `nts-text-editor` (OTP digit) hoặc `nts-text-editor` (mã 6 số) | — |
| e | Onboarding | Thiết lập DN lần đầu: **chọn chế độ kế toán (TT200/TT133)**, kỳ kế toán, ngành (ưu đãi thuế), import BCTC gốc | `nts-wizard` nhiều bước — bước 1: `nts-combo-box` chế độ kế toán; bước 2: `nts-combo-box` ngành/địa bàn; bước 3: `nts-file-upload` BCTC gốc | **VB-01/02, VB-05** |

**Lưu ý luồng:** Onboarding (`e`) ghi thẳng vào SSOT `fse001` — chế độ kế toán & ngành chọn ở đây quyết định mã số dòng báo cáo và Tc cho toàn hệ thống.

---

## Tổng kết ánh xạ Setting → công thức Main

| Setting | Cấp tham số cho công thức | VB |
|---|---|---|
| fse001/b Chế độ kế toán | Mã số dòng → mọi tỷ số | VB-01/02 |
| fse001/a Ngành/địa bàn | Tc (ưu đãi thuế) | VB-05 |
| frs001/b Ngưỡng đòn bẩy | D/E, TIE, DOL, DFL, mốc D/E=3 | VB-10 |
| frs001/c Trần lãi vay | 30% EBITDA, số kỳ chuyển | VB-06 |
| frs002/b Hạn mức tín dụng | % vốn tự có NH theo mốc | VB-11 |
| frs002/c Điều kiện phát hành | Mở/khóa trái phiếu/IPO/CP quỹ | VB-12/13/16 |
| frs003/b Tỷ giá & phái sinh | Đối tác hợp lệ, phân loại thuê | VB-17/18 |
| frs004/b Ngưỡng phá sản | Vùng Z', mốc quá hạn 90 ngày | VB-14 |
| fst002/b Giả định tài chính | Tc, r, tăng trưởng | VB-05 |
| fst002/c Monte Carlo | Tính lại trần lãi vay/vòng | VB-06 |
| fst003/b Tham số thị trường | Rf, (Rm−Rf), beta ngành, Tc | VB-05 |
| fst004/b Tập trung kinh tế | Ngưỡng M&A, chi phí/độ trễ | VB-15 |
