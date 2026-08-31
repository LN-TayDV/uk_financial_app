# MAIN-CF-04 — Phòng ngừa Rủi ro Tỷ giá

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | CF |
| **Parent** | [CF/README.md](../../CF/README.md) |
| **Menu** | Dòng tiền → Phòng ngừa rủi ro tỷ giá |
| **Persona chính** | CFO |
| **Priority MVP** | P2 |
| **Độ chín** | B |

---

## 1. Mục đích (1–2 câu)

Theo dõi exposure ngoại tệ ròng, hedge ratio và danh mục hợp đồng phái sinh đang mở — bắt buộc kiểm tra TCTD đối tác nằm trong danh sách được NHNN cấp phép (VB-17).

## 2. User story

> Là **CFO**, tôi muốn **biết exposure ngoại tệ chưa hedge và hợp đồng phái sinh nào đang giao dịch sai đối tác**, để **tránh vi phạm quy định và tránh mất kiểm soát rủi ro tỷ giá**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CF-01 | Có phát sinh ngoại tệ | MAIN-CF-04 |
| SET-CF-03 | Đổi danh sách TCTD cấp phép | MAIN-CF-04 tính lại trạng thái hợp đồng |

## 4. Bố cục (wire)

```
┌─ KPI: Exposure ròng | Hedge ratio | Chi phí hedge kỳ | Tỷ giá tham chiếu ──────┐
├─ Bảng hợp đồng phái sinh: Loại | TCTD | Ngoại tệ | Số tiền | Tỷ giá | Đáo hạn |TT┤
│ ⚠ Banner nếu có hợp đồng với TCTD chưa xác minh (không nằm trong SET-CF-03)    │
├─ Chart: Exposure ròng theo kỳ (line: ròng vs đã hedge) ────────────────────────┤
└─ [Xuất Excel] [→ SET-CF-03] [→ MAIN-CF-01] ───────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `ExposureRong` | Exposure ròng ngoại tệ | Ngoại tệ | | Nguồn: BCTC (khoản phải thu/trả, vay ngoại tệ) |
| `HedgeRatio` | Hedge ratio hiện tại | % | | Auto = Đã hedge / Exposure ròng — Phân tích |
| `ChiPhiHedgeKy` | Chi phí hedge kỳ này | Tiền | | Nguồn: BCTC |
| `TyGiaThamChieu` | Tỷ giá tham chiếu | Số | | Nguồn: Thị trường — NHNN công bố hàng ngày |
| `LoaiHopDong` | Loại hợp đồng | Enum | ✓ | Forward / Swap / Option |
| `TCTDDoiTac` | TCTD đối tác | Text | ✓ | Đối chiếu danh sách SET-CF-03 |
| `TrangThaiTCTD` | Trạng thái hợp lệ TCTD | Badge | | Auto — "Hợp lệ" nếu có trong SET-CF-03, ngược lại cảnh báo |

## 6. Table · Chart · Đa kỳ

| | Giá trị |
|--|---------|
| AnalysisMode mặc định | SINGLE (danh mục hợp đồng đang mở) + line exposure theo kỳ |
| Bảng | Danh mục hợp đồng phái sinh đang mở |
| Chart | Line exposure ròng vs đã hedge theo kỳ |
| TC-01…05 | N/A trên bảng hợp đồng (snapshot); có trên chart nếu mở rộng RANGE |

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Xuất Excel** | Danh mục hợp đồng | CFO |
| **→ SET-CF-03** | Xem/sửa danh sách TCTD cấp phép | CFO, QTV |
| **→ MAIN-CF-01** | Xem dòng tiền tổng | CFO |

## 8. Quy tắc & validation

1. Mọi hợp đồng phái sinh ngoại hối (Forward/Swap/Option) **chỉ hợp lệ nếu TCTD đối tác nằm trong danh sách SET-CF-03** (VB-17) — nếu không, badge cảnh báo đỏ + banner toàn màn.
2. `HedgeRatio` < mục tiêu chính sách (mặc định 60%) → cảnh báo vàng trên KPI.
3. Tỷ giá kỳ hạn trên hợp đồng phải nằm trong biên độ giao dịch cấu hình ở SET-CF-03 — lệch lớn thì flag rà soát (không tự động chặn, vì có thể là kỳ hạn dài hợp lý).

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | `/cf/fx/exposure?periodId=` |
| GET | `/cf/fx/derivative-contracts` |
| GET | `/settings/cf/authorized-fx-counterparties` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa có hợp đồng phái sinh | *"Chưa có hợp đồng phòng ngừa rủi ro tỷ giá nào đang mở."* |
| TCTD chưa xác minh | *"{n} hợp đồng với TCTD chưa nằm trong danh sách được cấp phép — rà soát theo VB-17."* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-CF04-01 | 3 hợp đồng, 1 TCTD chưa có ở SET-CF-03 | Mở màn | Banner cảnh báo + badge đỏ đúng dòng |
| UAT-CF04-02 | Hedge ratio 45% < mục tiêu 60% | Mở màn | KPI hedge ratio hiện màu cảnh báo |
| UAT-CF04-03 | Thêm TCTD vào SET-CF-03 | Reload MAIN-CF-04 | Badge hợp đồng đó chuyển "Hợp lệ" |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Nhập/import hợp đồng phái sinh (hiện chỉ xem) | P2 | Cần màn/API tạo hợp đồng |
| 2 | Định giá quyền chọn ngoại hối (nếu có Option) — #106–112, #368–375 | P3 | Chỉ cần nếu DN thực sự dùng Option, không chỉ Forward/Swap |

**Đã đóng:** Backport từ artifact thiết kế trước — VB-17, ca kiểm tra TCTD chưa xác minh.

## 13. Liên kết

- Parent: [CF/README.md](../../CF/README.md)
- SET-CF-03: [SET-CF-03.md](../SET-CF-03/)
- MAIN-CF-01: [MAIN-CF-01.md](../MAIN-CF-01/)
