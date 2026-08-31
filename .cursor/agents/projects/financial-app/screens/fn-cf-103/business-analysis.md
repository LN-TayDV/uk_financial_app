# business-analysis — fn-cf-103 (SET-CF-03 — TCTD được cấp phép giao dịch phái sinh ngoại hối)

> SPEC nguồn: [`fn-screen/spa/SET-CF-03/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-03/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Duy trì danh sách TCTD được NHNN cấp phép giao dịch phái sinh ngoại hối (VB-17) và biên độ giao
dịch tỷ giá cho QTV — feed `fn-cf-004` để tự động phát hiện hợp đồng nào đang giao dịch với đối
tác không hợp lệ.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock danh sách TCTD hard-code
       → user Thêm/Sửa TCTD → modal (tên + loại hình Forward/Swap/Option + ghi chú)
       → user Lưu → ghi đè/thêm mock list
       → user đổi biên độ giao dịch → Lưu → cập nhật state
       → user Xem MAIN-CF-04 → điều hướng sang fn-cf-004 (mock độc lập, KHÔNG đồng bộ thật)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `TenTCTD` | TCTD | Text | Nhập tay | Không validate rỗng |
| `LoaiHinhDuocPhep` | Loại hình được phép | Multi-select | Forward/Swap/Option | Chọn sai/thiếu option |
| `GhiChu` | Ghi chú | Text | | |
| `NguonTyGiaTrungTam` | Nguồn tỷ giá trung tâm | Label | readonly, mock NHNN | Hiện sai nguồn |
| `BienDoGiaoDich` | Biên độ giao dịch | % | Mặc định ±5% | Không lưu khi đổi |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC.md §8 (TenTCTD phải là TCTD thực tế được NHNN
cấp phép — QTV chịu trách nhiệm xác minh, FE không thể validate nội dung này; xóa 1 TCTD không xóa
hợp đồng đang mở, chỉ đổi trạng thái badge ở `fn-cf-004`).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Modal Thêm/Sửa TCTD phải thật sự tồn tại và hoạt động (tránh lặp gap thiết kế SPA gốc)

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi CRUD TCTD (modal) | TM-02-01 | render + thêm dòng |
| Đổi biên độ giao dịch | TM-04-01 | lưu đúng giá trị |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-02 | Thêm TCTD | Modal không tồn tại/không hoạt động | TM-02-01 |
| OP-04 | Lưu biên độ | Không lưu giá trị | TM-04-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-CF103-01 | Chưa có TCTD nào → *"Chưa cấu hình TCTD được phép — mọi hợp đồng phái sinh trên MAIN-CF-04 sẽ bị cảnh báo."* (SPEC §10) |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - API CRUD TCTD (modal Thêm/Sửa) và API lưu biên độ giao dịch — hiện chỉ giữ trong state VM,
    chưa có request/response thật.
  - Cần cơ chế đồng bộ giữa `cf-103` và `cf-004` (feed danh sách TCTD hợp lệ + biên độ giao dịch) —
    hiện 2 màn dùng 2 mock độc lập, đối chiếu theo tên chuỗi.
- (b) Quy tắc nghiệp vụ cần xác nhận:
  - `TenTCTD` hiện nhập tay tự do, không validate là TCTD thực tế được NHNN cấp phép — cần xác nhận
    có nên đối chiếu với danh mục NHNN chuẩn hay để QTV tự chịu trách nhiệm như hiện tại (đã ghi ở
    §3).
  - Rule xóa TCTD không xóa hợp đồng đang mở, chỉ đổi badge bên `cf-004` — cần xác nhận hành vi này
    khi có BE thật (có cần soft-delete/audit trail không).
- (c) Nguồn dữ liệu thật: `NguonTyGiaTrungTam` (NHNN công bố) — cần tích hợp API tỷ giá trung tâm
  thật thay vì label tĩnh.
- (d) Ngưỡng/cấu hình pháp lý: danh sách TCTD cấp phép theo VB-17 — cần chốt nguồn dữ liệu pháp lý
  chính thức (danh mục NHNN công bố) thay vì hoàn toàn nhập tay tự do như hiện tại.
