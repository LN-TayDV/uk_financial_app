# SET-CFO-04 — Ngưỡng tập trung kinh tế (VB-15)

| | |
|--|--|
| **Loại** | Setting |
| **Phân hệ** | CFO |
| **Parent** | [CFO/README.md](../../CFO/README.md) |
| **Persona chính** | CFO, QTV |
| **Priority MVP** | P2 |
| **Độ chín** | B |
| **Nguồn gốc** | Screen Ecosystem Design cho Module CFO (2026-07-18) — legacy `fst004/b` có Setting riêng cho ngưỡng VB-15, MAIN-CFO-06 hiện đang "hard-code" 45 ngày/800 triệu ₫ ngay trong màn — tách ra theo đúng pattern SET-CFO-01/02/03 đã lập |

---

## 1. Mục đích (1–2 câu)

Cấu hình ngưỡng thông báo tập trung kinh tế (thị phần/tổng tài sản/tổng doanh thu kết hợp) và chi phí/độ trễ tuân thủ ước tính — dùng chung cho mọi thương vụ M&A đánh giá ở MAIN-CFO-06, thay vì hard-code trong từng thương vụ.

## 2. User story

> Là **QTV**, tôi muốn **cấu hình đúng ngưỡng tập trung kinh tế theo ngành của DN**, để **MAIN-CFO-06 tự động cảnh báo đúng** mà không cần sửa code mỗi khi ngưỡng pháp lý thay đổi.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| MAIN-CFO-06 | "Sửa ngưỡng VB-15" | SET-CFO-04 |
| GOV | Checklist tham số trước CERT | SET-CFO-04 |

## 4. Bố cục (wire)

```
┌─ Card «Ngưỡng thông báo»: Thị phần% | Tổng TS | Tổng DT ──────────────────────────┐
├─ Card «Chi phí & độ trễ tuân thủ»: Độ trễ (ngày) | Chi phí ước tính ──────────────┤
└─ [Lưu] [Hủy] [→ Xem MAIN-CFO-06] ─────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `NguongThiPhanKetHop` | Ngưỡng thị phần kết hợp | % | ✓ | Mặc định 20% — tham chiếu NĐ hướng dẫn Luật Cạnh tranh 2018 |
| `NguongTongTaiSanKetHop` | Ngưỡng tổng tài sản kết hợp | Tiền | ✓ | Mặc định 800.000.000.000 ₫ — QTV xác nhận đúng ngưỡng theo ngành trước CERT |
| `NguongTongDoanhThuKetHop` | Ngưỡng tổng doanh thu kết hợp | Tiền | ✓ | Mặc định 1.000.000.000.000 ₫ |
| `DoTreXinPhepUocTinh` | Độ trễ xin phép ước tính | Ngày | ✓ | Mặc định 45 ngày — feed CFO-06 dòng tiền kỳ 0 |
| `ChiPhiTuanThuUocTinh` | Chi phí tuân thủ ước tính | Tiền | ✓ | Mặc định 800.000.000 ₫ — feed CFO-06 dòng tiền kỳ 0 |

## 6. Table · Chart · Đa kỳ

N/A — tham số scalar cấu hình chung, không theo kỳ.

## 7. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| **Lưu** | Ghi tham số | CFO, QTV |
| **Hủy** | Bỏ thay đổi | CFO |
| **→ Xem MAIN-CFO-06** | Điều hướng | CFO |

## 8. Quy tắc & validation

1. Vượt **bất kỳ 1 trong 3** ngưỡng (thị phần/tổng tài sản/tổng doanh thu) → MAIN-CFO-06 hiển thị badge "Vượt ngưỡng thông báo" — logic OR, không phải AND.
2. `DoTreXinPhepUocTinh` và `ChiPhiTuanThuUocTinh` chỉ cộng vào dòng tiền kỳ 0 của MAIN-CFO-06 **khi** đã vượt ngưỡng — không cộng mặc định cho mọi thương vụ.
3. Ngưỡng có thể khác nhau theo ngành/quyết định cơ quan cạnh tranh trong từng thời kỳ — không mặc định 1 số cố định vĩnh viễn, QTV rà soát định kỳ.

## 9. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET/PUT | `/settings/cfo/concentration-thresholds` |

## 10. Empty / Error / Stale

| State | Copy VN |
|-------|---------|
| Chưa cấu hình | *"Chưa có ngưỡng tập trung kinh tế — MAIN-CFO-06 sẽ dùng giá trị mặc định tham khảo"* |

## 11. UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-SETCFO04-01 | Đổi ngưỡng tổng tài sản | Lưu | MAIN-CFO-06 tính lại badge vượt ngưỡng theo giá trị mới |
| UAT-SETCFO04-02 | Deal vượt đúng 1/3 tiêu chí | Xem CFO-06 | Badge vẫn hiện (logic OR, không cần vượt cả 3) |

## 12. Cần bổ sung? (review)

| # | Thiếu | Mức | Đề xuất |
|---|-------|:---:|---------|
| 1 | Ngưỡng theo ngành (nhiều bộ ngưỡng song song) | P2 | Hiện chỉ 1 bộ ngưỡng dùng chung mọi ngành — đủ cho MVP 1 công ty demo |

**Sửa 19/07/2026 (Prototype Refactor — CFO first):** `index.html` không có `<script>` nào — "Lưu"/
"Hủy" không phản hồi. Đã thêm phản hồi tối thiểu (alert xác nhận lưu / reload khi hủy) — không có
form CRUD nhiều dòng như SET-CFO-02/03 nên không cần logic nạp-lại-vào-form, chỉ cần xác nhận hành
động đã xảy ra.

## 13. Liên kết

- Parent: [CFO/README.md](../../CFO/README.md)
- Feed vào: [MAIN-CFO-06](../MAIN-CFO-06/)
