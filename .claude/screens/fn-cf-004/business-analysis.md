# business-analysis — fn-cf-004 (MAIN-CF-04 — Phòng ngừa Rủi ro Tỷ giá)

> SPEC nguồn: [`fn-screen/spa/MAIN-CF-04/SPEC.md`](../../../../../skills/fn-screen/spa/MAIN-CF-04/SPEC.md)
> **Ma trận test thao tác:** [test-matrix.md](./test-matrix.md)

---

## 1. Tổng quan nghiệp vụ

### 1.1 Màn hình làm gì

Theo dõi exposure ngoại tệ ròng, hedge ratio, chi phí hedge kỳ và tỷ giá tham chiếu cho CFO. Bảng
danh mục hợp đồng phái sinh (Forward/Swap/Option) đang mở phải đối chiếu TCTD đối tác với danh sách
được NHNN cấp phép (VB-17, cấu hình ở `fn-cf-103`) — hợp đồng nào TCTD chưa xác minh phải có badge
đỏ + banner cảnh báo toàn màn để tránh vi phạm quy định.

### 1.2 Luồng end-to-end (Phase 0 — mock, chưa BE)

```
Mở màn → mock KPI (exposure ròng, hedge ratio, chi phí hedge, tỷ giá tham chiếu)
       → mock danh mục hợp đồng phái sinh (≥1 hợp đồng cố ý có TCTD chưa xác minh)
       → đối chiếu client-side với mock danh sách TCTD cấp phép (cục bộ, không liên kết thật với fn-cf-103)
       → hiện badge + banner nếu có cảnh báo
       → bấm Xuất Excel → sinh file client-side
       → bấm → SET-CF-03/→ CF-01 → điều hướng
```

---

## 2. Phân tích theo Field/Control

| Mã field | Nhãn VN | Kiểu | Nguồn/công thức | Case hiển thị sai có thể xảy ra |
|----------|---------|------|-------------------|-----------------------------------|
| `ExposureRong` | Exposure ròng ngoại tệ | Ngoại tệ | Mock từ BCTC (phải thu/trả, vay ngoại tệ) | Định dạng số/ký hiệu tiền tệ sai |
| `HedgeRatio` | Hedge ratio hiện tại | % | Auto = Đã hedge / Exposure ròng | Không đổi tone khi dưới mục tiêu 60% |
| `ChiPhiHedgeKy` | Chi phí hedge kỳ này | Tiền | Mock | Định dạng số VN sai |
| `TyGiaThamChieu` | Tỷ giá tham chiếu | Số | Mock — NHNN công bố hàng ngày (giả lập tĩnh) | Số thập phân sai làm tròn |
| `LoaiHopDong` | Loại hợp đồng | Enum | Forward/Swap/Option | Badge sai màu theo loại |
| `TCTDDoiTac` | TCTD đối tác | Text | Đối chiếu mock danh sách fn-cf-103 | Tên TCTD không khớp chính xác (khoảng trắng/hoa thường) khiến so sánh sai |
| `TrangThaiTCTD` | Trạng thái hợp lệ TCTD | Badge | Auto — "Hợp lệ" nếu có trong danh sách, ngược lại cảnh báo | **Case trọng tâm** — mock phải có ≥1 hợp đồng cảnh báo thật |

---

## 3. FE vs BE validation gap

**N/A — BE chưa tồn tại**, validation FE theo SPEC.md §8 (mọi hợp đồng phái sinh chỉ hợp lệ nếu
TCTD nằm trong danh sách SET-CF-03/fn-cf-103; hedge ratio dưới 60% → cảnh báo vàng; tỷ giá kỳ hạn
lệch biên độ → flag rà soát, không tự động chặn).

---

## 4. Rủi ro Entity

**N/A — chưa có entity thật**, xem [risk-matrix.md](./risk-matrix.md).

---

## 5. Checklist Coder

- [ ] Đọc SPEC.md §5/§8 trước khi code logic đối chiếu TCTD
- [ ] workflow-coder-map 🔒 (không tạo BE)
- [ ] test-matrix TM theo BA §9
- [ ] **Không tạo API/entity mới — chỉ Vue hoá UI với mock data**
- [ ] Mock có ≥1 hợp đồng TCTD chưa xác minh để badge có ý nghĩa test

---

## 6. Case regression theo loại thay đổi

| Sửa ở | Test bắt buộc | TM (test-matrix §3) |
|-------|---------------|----------------------|
| Đổi mock contracts/TCTD | TM-01-01, TM-02-01 | badge + banner đúng |
| Đổi KPI hedge ratio | TM-01-02 | tone cảnh báo |
| Đổi export | TM-03-01 | cột file đúng |

---

## 7. Ma trận test theo thao tác

| OP | Thao tác | Bug dự đoán chính | TM đại diện |
|----|----------|---------------------|-------------|
| OP-01 | Load màn | Mock thiếu case cảnh báo VB-17 | TM-01-01 |
| OP-02 | Đối chiếu TCTD | Badge không cập nhật | TM-02-01 |
| OP-03 | Xuất Excel | Thiếu cột | TM-03-01 |

---

## 8. Lỗi tiềm ẩn — ưu tiên

| Mức | ID | Mô tả |
|-----|-----|-------|
| 🔴 | E-CF004-01 | TCTD chưa xác minh → *"{n} hợp đồng với TCTD chưa nằm trong danh sách được cấp phép — rà soát theo VB-17."* (SPEC §10) — copy phải đúng, không tự diễn giải nhẹ hơn |
| 🟠 | E-CF004-02 | Chưa có hợp đồng phái sinh → *"Chưa có hợp đồng phòng ngừa rủi ro tỷ giá nào đang mở."* |

---

*Cập nhật khi phát hiện bug mới — thêm Case + TM tương ứng.*

---

## Kiến thức cần trước khi phát triển BE thật

- (a) API contract:
  - API danh mục hợp đồng phái sinh — hiện chỉ đọc; cần chốt màn này có CRUD hợp đồng tại đây hay
    chỉ hiển thị (nhập liệu ở màn khác).
  - API đối chiếu TCTD hợp lệ với `fn-cf-103` — hiện so khớp client-side theo chuỗi tên (rủi ro sai
    khi lệch khoảng trắng/hoa thường); nên đối chiếu theo ID khi có BE thay vì so tên.
  - Export Excel — cần blob response thật thay vì CSV client-side.
- (b) Quy tắc nghiệp vụ cần xác nhận:
  - Biên độ giao dịch mock cục bộ 5% (mirror SET-CF-03) — cần nối API thật để tránh 2 nguồn giá trị
    lệch nhau khi user đổi biên độ ở `cf-103`.
  - Ngưỡng hedge ratio mục tiêu 60% (UAT-CF04-02) — cần xác nhận là ngưỡng chính sách cấu hình được
    hay cố định trong hệ thống.
- (c) Nguồn dữ liệu thật:
  - Tỷ giá tham chiếu (NHNN công bố hàng ngày) — hiện mock tĩnh, cần tích hợp nguồn tỷ giá thật.
  - `ExposureRong` lấy từ BCTC (phải thu/trả, vay ngoại tệ) — phụ thuộc module BCTC/DATA chưa
    bootstrap.
  - Đồng bộ danh sách TCTD cấp phép thật với `fn-cf-103` — hiện 2 mock độc lập.
- (d) Ngưỡng/cấu hình pháp lý:
  - VB-17 (quy định TCTD được cấp phép giao dịch phái sinh ngoại hối) — cần chốt danh sách/điều
    kiện pháp lý chính xác khi nối BE, tránh QTV tự nhập sai.
