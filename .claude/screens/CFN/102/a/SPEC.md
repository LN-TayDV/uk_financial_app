# CFN-102 — Cam kết Tín dụng (Covenant)

|                   |                                                                  |
|-------------------|------------------------------------------------------------------|
| **Loại**          | Setting                                                          |
| **Phân hệ**       | CFO                                                              |
| **Parent**        | [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md) |
| **Menu**          | Phân tích CFO → Cài đặt → Covenant                               |
| **Persona chính** | KTT, CFO, QTV                                                    |
| **Priority MVP**  | P1                                                               |
| **Độ chín**       | C                                                                |

---

## 1. Mục đích (1–2 câu)

Nhập ngưỡng covenant hợp đồng vay (ICR, Nợ/EBITDA, Current ratio) — feed cảnh báo HOME và headroom analytics.

## 2. User story

> Là **KTT**, tôi muốn **ghi cam kết tín dụng từ hợp đồng vay**, để **HOME cảnh báo khi gần vi phạm**.

## 3. Điều kiện vào / Deep-link

| Từ                   | Điều kiện | Đến tiếp |
|----------------------|-----------|----------|
| HOME covenant widget | Cấu hình  | CFN-102  |

## 4. Bố cục (wire)

```
┌─ Danh sách covenant theo NH cho vay ─────────────────────────────────────────────┐
│ NH | ICR min | Nợ/EBITDA max | Current min | Ngưỡng CB % | [Sửa][Xóa]            │
├─ Form thêm/sửa ────────────────────────────────────────────────────────────────┤
│ [Lưu] [Hủy] [Thêm covenant]                                                    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

*Wire §4 — **invented** (parent field-only).*

## 5. Trường & control

| Mã                      | Nhãn VN             | Kiểu     | BB | Nguồn / Ghi chú |
|-------------------------|---------------------|----------|:--:|-----------------|
| `TenNganHangVay`        | Ngân hàng cho vay   | Dropdown | ✓  |                 |
| `ICRToiThieu`           | ICR tối thiểu       | Số       | ✓  | VD ≥ 2,0        |
| `NoTrenEBITDAToiDa`     | Nợ/EBITDA tối đa    | Số       | ✓  | VD ≤ 3,5        |
| `HeSoThanhToanToiThieu` | Hệ số thanh toán TT | Số       | ✓  | VD ≥ 1,2        |
| `NguongCanhBao`         | Ngưỡng cảnh báo     | %        |    | 90% → vàng HOME |

## 6. Table · Chart · Đa kỳ

N/A.

## 7. Hành động

| Nút               | Kết quả        | Quyền         |
|-------------------|----------------|---------------|
| **Lưu**           | Persist        | KTT, CFO, QTV |
| **Hủy**           | Discard        |               |
| **Thêm covenant** | Row mới        | KTT, QTV      |
| **Xóa**           | Modal xác nhận | QTV           |

## 8. Quy tắc & validation

1. Mỗi NH cho vay tối đa 1 bộ covenant active (hoặc multi-HĐ — P1).
2. NguongCanhBao mặc định 90%.
3. HOME đếm số covenant trong vùng cảnh báo.

## 9. API / dữ liệu

| Method  | Resource                                 |
|---------|------------------------------------------|
| GET/PUT | `/settings/cfo/covenants`                |
| GET     | `/analytics/covenant/headroom?periodId=` |

## 10. Empty / Error / Stale

| State         | Copy VN                                         |
|---------------|-------------------------------------------------|
| Chưa cấu hình | HOME ẩn hoặc *"Chưa cấu hình cam kết tín dụng"* |

## 11. UAT tối thiểu

| ID              | Given                  | When   | Then              |
|-----------------|------------------------|--------|-------------------|
| UAT-SETCFO02-01 | ICR min 2, thực tế 1,9 | HOME   | Covenant cảnh báo |
| UAT-SETCFO02-02 | Lưu covenant           | Reload | Giữ giá trị       |

## 12. Cần bổ sung? (review)

| # | Thiếu             | Mức | Đề xuất     |
|---|-------------------|:---:|-------------|
| 1 | Multi HĐ vay / NH | P1  | Phase 1.1   |
| 2 | **CRUD layout**   | P0  | §4 invented |

## 13. Liên kết

- Parent: [05-phan-he-phan-tich-cfo.md](../../05-phan-he-phan-tich-cfo.md)
- HOME: [HOME-00.md](../HOME-00/)
