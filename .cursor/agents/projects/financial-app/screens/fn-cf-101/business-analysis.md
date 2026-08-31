# business-analysis — fn-cf-101 (SET-CF-01 — Cấu hình Nguồn dữ liệu Dòng tiền)

> SPEC nguồn: [`fn-screen/spa/SET-CF-01/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-01/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Cấu hình liên kết tài khoản ngân hàng (API/ánh xạ TK kế toán) cho KTT/QTV — bắt buộc thực hiện
trước khi `fn-cf-001` có dữ liệu hiển thị. CRUD danh sách tài khoản, kiểm tra kết nối API (mock),
ánh xạ sang tài khoản kế toán.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock danh sách tài khoản hard-code
       → user Sửa → nạp đúng dòng vào form
       → user Kiểm tra kết nối → mock loading → thành công
       → user Lưu → ghi đè/thêm vào mock list (TenChuTK mặc định = tên DN)
       → user Xóa liên kết → confirm modal → xóa dòng
       → user Hủy → khôi phục form ban đầu
(Chưa có API Open Banking thật — chỉ mock UI)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `TenNganHang` | Ngân hàng | Dropdown | VCB, TCB, BIDV… | Danh sách dropdown mock thiếu tùy chọn |
| `SoTaiKhoan` | Số tài khoản | Text | 10–20 số | Không validate độ dài/unique |
| `TenChuTK` | Tên chủ TK | Text | Mặc định = TenDoanhNghiep (mock SET-SYS-01), cho phép sửa | Bắt gõ tay lại mỗi lần (regression — xem SPEC §12 mục 3) |
| `MaAPI` | Mã kết nối API | Password | Open Banking (placeholder) | Hiện plaintext thay vì password mask |
| `TaiKhoanKeToan` | TK KT ánh xạ | Dropdown | 1111, 1121… | Option mock thiếu |
| `TrangThaiKetNoi` | Trạng thái | Badge | Hoạt động/Lỗi | Badge sai màu |
| `LanDongBoCuoi` | Đồng bộ cuối | Datetime | readonly | Định dạng ngày giờ sai |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC.md §8 (SoTaiKhoan unique per DN; khuyến nghị
test kết nối thành công trước khi Lưu lần đầu).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Cả 5 nút (Sửa/Xóa/Kiểm tra kết nối/Lưu/Hủy) phải phản hồi thật
- [ ] `TenChuTK` mặc định = tên DN (áp dụng cải tiến đã ghi nhận ở SPEC §12 mục 3)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi CRUD form | TM-05-01, TM-05-02, TM-03-01 | render + validate |
| Đổi test connection | TM-04-01 | trạng thái loading/success |
| Đổi default TenChuTK | TM-05-03 | prefill đúng |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-05 | Lưu | Không validate trùng số TK | TM-05-02 |
| OP-03 | Xóa | Thiếu confirm | TM-03-01 |
| OP-04 | Kiểm tra kết nối | Nút chết | TM-04-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-CF101-01 | Danh sách trống → *"Chưa liên kết tài khoản ngân hàng."* |
| 🟡 | E-CF101-02 | API lỗi (mock) → *"Kết nối thất bại: {chi tiết}"* |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - API Open Banking thật cho `testConnection`/CRUD tài khoản — endpoint, response OK/lỗi theo
    từng ngân hàng chưa được thiết kế.
  - `MaAPI` hiện chỉ input dạng password mask — cần chốt cơ chế lưu trữ bảo mật thật (mã hoá/vault),
    không được lưu plaintext ở BE.
- (c) Nguồn dữ liệu thật:
  - Tích hợp Open Banking thật — mỗi ngân hàng (VCB, TCB, BIDV…) có thể có API/luồng xác thực khác
    nhau, cần khảo sát riêng từng đối tác trước khi thiết kế contract chung.
  - `TenChuTK` mặc định lấy tên DN từ SET-SYS-01 — hiện mock local cố định, cần nối API thật.
  - `TaiKhoanKeToan` ánh xạ — cần liên kết với danh mục tài khoản kế toán thật của hệ thống kế toán
    (không phải danh sách cứng 1111/1121…).
