# SET-CF-02 — Kịch bản Dự báo Dòng tiền

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CF |
| **Parent** | [CF/README.md](../../CF/README.md) |
| **Menu** | Dòng tiền → Cài đặt → Kịch bản dự báo |
| **Persona chính** | KTT, CFO |
| **Priority MVP** | P0 |
| **Độ chín** | C |

---

## 1. Mục đích (1–2 câu)

Định nghĩa kịch bản Cơ sở/Lạc quan/Thận trọng với hệ số giả định và ngưỡng tiền mặt an toàn cho CF-02.

## 2. User story

> Là **CFO**, tôi muốn **tạo kịch bản Thận trọng với trễ thu +15 ngày**, để **stress-test dự báo thanh khoản**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| CF-02 | Cài đặt kịch bản | SET-CF-02 |

## 4. Bố cục (wire)

```
┌─ Grid kịch bản ──────────────────────────────────────────────────────────────────┐
│ Tên | Giảm DT% | Trễ thu (ngày) | Δ lãi vay% | Ngưỡng an toàn | Mặc định | [Sửa] │
├─ [Thêm kịch bản] [Lưu tất cả] [Hủy] [Đặt mặc định] ────────────────────────────────┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent field-only).*

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `TenKichBan` | Tên kịch bản | Text | ✓ | VD: Thận trọng Q3 |
| `HeSoGiamDoanhThu` | Giảm doanh thu | % | | 10–30% xấu |
| `SoNgayTreThu` | Trễ thu thêm | Số nguyên | | +7/+15/+30 |
| `BienDongLaiSuat` | Biến động lãi vay | % | | |
| `NguongTienMatAnToan` | Ngưỡng TM an toàn | Tiền | ✓ | CF-02 alert — Nguồn: Giả định CFO |
| `NguongGoiYMillerOrr` | Ngưỡng gợi ý Miller-Orr | Tiền | | Auto — #180–182, Phân tích |
| `NguongGoiYBaumol` | Ngưỡng gợi ý Baumol | Tiền | | Auto — C*=√(2FT/i), #105, Phân tích |
| `MacDinh` | Mặc định | Checkbox | | Chỉ 1/DN |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Thêm kịch bản** | Row mới | KTT, CFO |
| **Lưu** | Lưu tất cả | KTT, CFO |
| **Đặt mặc định** | Bỏ tick khác | CFO |
| **Hủy** | Discard | KTT |

## 8. Quy tắc & validation

1. Chỉ một `MacDinh=true`.
2. NguongTienMatAnToan > 0.
3. Tên kịch bản unique.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cf/scenarios` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa kịch bản | CF-02 block *"Chưa có kịch bản"* |
| Không mặc định | Warn — dùng Cơ sở đầu tiên |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCF02-01 | 2 kịch bản, đặt mặc định | Lưu | CF-02 prefill đúng |
| UAT-SETCF02-02 | Thiếu ngưỡng an toàn | Lưu | Validation lỗi |
| UAT-SETCF02-03 | Có phương sai dòng tiền hàng ngày | Mở màn | Ngưỡng gợi ý Miller-Orr + Baumol hiển thị cạnh ngưỡng CFO tự nhập |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | **Grid layout + inline edit** | P0 | §4 invented |
| 2 | Preview tác động lên CF-02 | P1 | UX |
| 3 | **Interactivity, đã sửa 19/07/2026 (Prototype Refactor pass 2)** | ✅ Done | 0 `<script>` — 3 nút "Sửa" không nạp gì vào biểu mẫu, "Thêm kịch bản"/"Lưu"/"Hủy" không phản hồi. Đã wire: Sửa nạp đúng dòng vào biểu mẫu, Thêm kịch bản tạo dòng mới (prompt tên) rồi nạp luôn vào biểu mẫu để chỉnh hệ số, Lưu ghi đè dòng đang chọn (+ cập nhật badge Mặc định nếu tick), Hủy khôi phục biểu mẫu |
| 4 | Miller-Orr/Baumol (#180–182/#105) | ✅ OK | Đã có sẵn dạng field readonly tính sẵn — không cần sửa, xác nhận qua Formula Coverage Check hôm nay |

## 13. Liên kết

- Parent: [CF/README.md](../../CF/README.md)
- CF-02: [MAIN-CF-02.md](../MAIN-CF-02/)
