# TABLE vs MATRIX — xương desk phân tích (SoT)

Desk phân tích chỉ có **hai xương**. Chart là **projection** của một trong hai, không phải nguồn số.

## TABLE

- **Hàng** = entity (TCTD, hóa đơn, thương vụ, kế hoạch…).
- **Cột** = thuộc tính (dư địa, hạn mức, ngày, bucket…).
- Cột định danh (mã / tên) **cố định** (`fixIdentityKeys` → `COLUMN_FIX`).
- Mọi cột **width tường minh** (px); `stretch: 'content'`; **H-scroll** khi tổng > pane.
- Tiền / số: `dataType: 'number'` (căn phải) + `fmtMoney` / `fmtNum`.

**Ví dụ:** CFO-005 Đề xuất · APAR aging · DATA-006 coverage (kỳ × field check).

## MATRIX

- **Hàng** = chỉ tiêu (tree group / level / memo / subtotal).
- **Cột** = kỳ hoặc scenario theo **mode** (ngày | tháng | quý | năm | 5Y | 10Y | 20Y) hoặc kịch bản (cơ sở | stress).
- Cột **Chỉ tiêu** (và mã nếu có) cố định; đổi mode → regenerate cột + fill.
- Một lưới / tab báo cáo — **không** nhân bảng theo kỳ, **không** một cột «Giá trị» đơn kỳ làm desk chính.

**Ví dụ:** DATA-002 B01/B02/B03 · APAR DSO/DPO 24M · CFO-004 heatmap DSO×tỷ lệ vay · APV 3 kịch bản.

## Decision tree

```
Output phân tích cần nhìn?
│
├─ Nhiều đối tượng, mỗi dòng một thực thể
│     → TABLE (entity × thuộc tính)
│
├─ Cùng chỉ tiêu, nhiều kỳ / nhiều kịch bản
│     → MATRIX (chỉ tiêu × kỳ|scenario)
│
├─ Nhập giả định (slider, editor)
│     → FORM (không phải desk)
│     → tính xong ĐỔ vào TABLE hoặc MATRIX
│     → mới chart
│
└─ Chart
      → `.uk-app-split--table-chart` + `nts-chart`
      → series lấy từ cùng dataSource TABLE/MATRIX
```

## Cấm

- Desk = form số lẻ / `<ol>` text / HTML `<table>` tạm / KPI-only không nguồn bảng.
- KPI strip chỉ tóm tắt — phải có TABLE hoặc MATRIX cùng số.
- Nhân nhiều bảng theo kỳ (một statement = một grid).

## Chart

Luôn cặp với bảng nguồn (`R-compose-04`). Không chart mồ côi.
