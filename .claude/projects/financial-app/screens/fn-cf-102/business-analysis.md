# business-analysis — fn-cf-102 (SET-CF-02 — Kịch bản Dự báo Dòng tiền)

> SPEC nguồn: [`fn-screen/spa/SET-CF-02/SPEC.md`](../../../../../skills/fn-screen/spa/SET-CF-02/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Định nghĩa kịch bản dự báo dòng tiền (Cơ sở/Lạc quan/Thận trọng) với hệ số giả định (giảm doanh
thu %, trễ thu thêm ngày, biến động lãi vay %) và ngưỡng tiền mặt an toàn — dùng làm input cho
`fn-cf-002`. Grid inline-edit cho KTT/CFO, có field gợi ý readonly Miller-Orr/Baumol.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock danh sách kịch bản hard-code (Cơ sở/Lạc quan/Thận trọng)
       → user Thêm kịch bản → prompt tên → dòng mới nạp vào form
       → user Sửa → nạp đúng dòng
       → user tick Mặc định + Lưu → chỉ 1 dòng còn mặc định (unset các dòng khác)
       → user Hủy → reset form
(Chưa có API thật — CRUD chỉ trên mock local state)
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `TenKichBan` | Tên kịch bản | Text | vd "Thận trọng Q3" | Trùng tên không validate |
| `HeSoGiamDoanhThu` | Giảm doanh thu | % | 10–30% xấu | Không giới hạn range hợp lý |
| `SoNgayTreThu` | Trễ thu thêm | Số nguyên | +7/+15/+30 | Nhập số âm |
| `BienDongLaiSuat` | Biến động lãi vay | % | | Định dạng % sai |
| `NguongTienMatAnToan` | Ngưỡng TM an toàn | Tiền | Giả định CFO — bắt buộc | Để trống vẫn lưu được (thiếu validate) |
| `NguongGoiYMillerOrr` | Ngưỡng gợi ý Miller-Orr | Tiền | Auto — `#180–182` (mock readonly, KHÔNG tính công thức thật) | Field bị Coder tự implement công thức thật — vượt phạm vi |
| `NguongGoiYBaumol` | Ngưỡng gợi ý Baumol | Tiền | Auto — C*=√(2FT/i), `#105` (mock readonly) | Tương tự |
| `MacDinh` | Mặc định | Checkbox | Chỉ 1/DN | Cho phép 2+ dòng cùng tick |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC.md §8 (chỉ một `MacDinh=true`;
`NguongTienMatAnToan > 0`; tên kịch bản unique).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5 trước khi đặt tên field
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Chỉ 1 `MacDinh=true` tại 1 thời điểm
- [ ] Miller-Orr/Baumol giữ mock readonly, không tự implement công thức thật

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi CRUD scenario | TM-02-01, TM-03-01, TM-04-* | render + ràng buộc |
| Đổi field gợi ý | TM-01-01 | hiển thị đúng |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-04 | Lưu | 2+ mặc định cùng lúc | TM-04-01 |
| OP-04 | Lưu | Thiếu validate ngưỡng | TM-04-02 |
| OP-01 | Load màn | Thiếu field gợi ý | TM-01-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🟠 | E-CF102-01 | Chưa kịch bản → `fn-cf-002` block *"Chưa có kịch bản"* (SPEC §10) |
| 🟡 | E-CF102-02 | Không mặc định → Warn dùng Cơ sở đầu tiên |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - API CRUD kịch bản dự báo thật — request/response schema chưa thiết kế (hiện mutate mảng local).
  - Field gợi ý Miller-Orr/Baumol hiện readonly mock — khi bootstrap công thức thật cần API riêng
    tính toán, không tính trực tiếp trên FE.
- (b) Quy tắc nghiệp vụ/công thức cần xác nhận:
  - Công thức Miller-Orr (`#180–182`) và Baumol `C*=√(2FT/i)` (`#105`) — cần chốt nguồn tham số đầu
    vào chính xác (chi phí giao dịch cố định F, chu kỳ T, lãi suất i lấy từ đâu) trước khi
    implement thật — hiện đang cố ý ngoài phạm vi Phase 0.
  - Ràng buộc chỉ 1 `macDinh=true` — cần xác nhận hành vi BE khi 2 user cùng lưu đồng thời (race
    condition), FE hiện chỉ xử lý tuần tự trên state local.
- (c) Nguồn dữ liệu thật: kịch bản ở đây là input cho `fn-cf-002` — cần đảm bảo đồng bộ thật giữa 2
  màn khi cả 2 có BE (hiện mỗi màn giữ 1 bộ mock độc lập).
