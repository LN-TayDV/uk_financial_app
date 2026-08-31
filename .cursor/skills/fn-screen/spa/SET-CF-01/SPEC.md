# SET-CF-01 — Cấu hình Nguồn dữ liệu Dòng tiền

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CF |
| **Parent** | [CF/README.md](../../CF/README.md) |
| **Menu** | Dòng tiền → Cài đặt → Nguồn dữ liệu |
| **Persona chính** | KTT, QTV |
| **Priority MVP** | P0 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Liên kết tài khoản ngân hàng (API/ánh xạ TK KT) — bắt buộc trước MAIN-CF-01.

## 2. User story

> Là **KTT**, tôi muốn **thêm TK NH và kiểm tra kết nối**, để **CF dashboard hiển thị đúng số dư từng tài khoản**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| CF-01 empty | Cấu hình | SET-CF-01 |
| SET-SYS-03 | Link | SET-CF-01 |
| Triển khai | Sau SYS-03 | SET-CF-01 |

## 4. Bố cục (wire)

```
┌─ Danh sách tài khoản liên kết ─────────────────────────────────────────────┐
│ NH      | Số TK        | TK KT | Trạng thái | Đồng bộ cuối    | [Sửa][Xóa] │
├──────────────────────────────────────────────────────────────────────────────┤
│ Form thêm / sửa                                                              │
│ Ngân hàng * | Số TK * | Tên chủ TK * | Mã API * | TK kế toán ánh xạ *        │
│ [Kiểm tra kết nối]  [Lưu]  [Hủy]                                             │
└──────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TenNganHang` | Ngân hàng | Dropdown | ✓ | VCB, TCB, BIDV… |
| `SoTaiKhoan` | Số tài khoản | Text | ✓ | 10–20 số |
| `TenChuTK` | Tên chủ TK | Text | ✓ | Khớp sao kê |
| `MaAPI` | Mã kết nối API | Password | ✓ | Open Banking |
| `TaiKhoanKeToan` | TK KT ánh xạ | Dropdown | ✓ | 1111, 1121… |
| `TrangThaiKetNoi` | Trạng thái | Badge | | Hoạt động/Lỗi |
| `LanDongBoCuoi` | Đồng bộ cuối | Datetime | | readonly |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Kiểm tra kết nối** | Test API ✓/lỗi | KTT, QTV |
| **Lưu** | Lưu cấu hình | KTT, QTV |
| **Xóa liên kết** | Modal xác nhận | QTV |
| **Hủy** | Discard form | KTT |

## 8. Quy tắc & validation

1. SoTaiKhoan unique per DN.
2. Phải test kết nối thành công trước Lưu lần đầu (khuyến nghị).
3. Ảnh hưởng MAIN-CF-01 tabs.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cf/accounts` |
| POST | `/settings/cf/accounts/test-connection` |
| DELETE | `/settings/cf/accounts/{id}` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Danh sách trống | *"Chưa liên kết tài khoản ngân hàng."* |
| API lỗi | *"Kết nối thất bại: {chi tiết}"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCF01-01 | Form hợp lệ + test OK | Lưu | CF-01 hiện tab TK |
| UAT-SETCF01-02 | Số TK trùng | Lưu | Validation lỗi |
| UAT-SETCF01-03 | Xóa TK | Confirm | CF-01 mất tab |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Open Banking provider matrix | P1 | product/14 |
| 2 | **Interactivity, đã sửa 19/07/2026 (Prototype Refactor pass 2)** | ✅ Done | 0 `<script>` — "Sửa"/"Xóa liên kết"/"Kiểm tra kết nối"/"Lưu"/"Hủy" đều không phản hồi, tự vi phạm UAT-SETCF01-01/03 của chính SPEC. Đã wire: Sửa nạp đúng hàng vào biểu mẫu, Xóa liên kết xác nhận rồi xóa dòng + rỗng danh sách, Kiểm tra kết nối mô phỏng gọi API (loading → thành công), Lưu ghi đè dòng bảng, Hủy khôi phục biểu mẫu ban đầu |
| 3 | **Data Collection, phát hiện 19/07/2026 (Enterprise UX/Component/Data Collection review)** | Medium | `TenChuTK` bắt buộc gõ tay mỗi tài khoản, trong khi TK NH doanh nghiệp luôn phải đứng tên đúng pháp nhân đã có sẵn ở `SET-SYS-01.TenDoanhNghiep` (đã dùng làm header báo cáo) — nên **mặc định = TenDoanhNghiep, cho phép sửa** (trường hợp hiếm: TK đứng tên chi nhánh/công ty con), không bắt gõ lại từ đầu mỗi lần thêm TK. Chưa sửa code (chỉ 1 dòng mock, giá trị mặc định hiện đã trùng khớp tình cờ) — ghi nhận làm nguyên tắc khi thêm form nhập TK ngân hàng ở màn khác |

## 13. Liên kết

- Parent: [CF/README.md](../../CF/README.md)
- SYS-03: [SET-SYS-03.md](../SET-SYS-03/)
- DATA-03: [MAIN-DATA-03.md](../MAIN-DATA-03/)
