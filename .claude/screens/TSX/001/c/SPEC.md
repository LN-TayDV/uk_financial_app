# TSX-001/c — Workspace Export Tab

|                   |                                                                      |
|-------------------|----------------------------------------------------------------------|
| **Loại**          | Tab (sub-variant)                                                     |
| **Phân hệ**       | TS                                                                   |
| **Parent**        | [TSX-001/a](./a/SPEC.md)                                             |
| **Menu**          | (Tab trên TS-001/a workspace)                                        |
| **Persona chính** | CFO, KTT                                                             |
| **Priority MVP**  | P1                                                                   |
| **Độ chín**       | B                                                                    |

---

## 1. Mục đích (1–2 câu)

Workspace tab xuất dữ liệu — cấu hình và thực thi xuất bảng KPI × kỳ ra Excel/CSV/PDF/JSON với bộ lọc khoảng ngày tùy chọn.

## 2. User story

> Là **CFO**, tôi muốn **xuất bảng KPI 8 quý ra Excel** với định dạng chuẩn, để **chia sẻ với đồng nghiệp không cần vào app**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện              | Đến tiếp         |
|-----------|--------------------------|-------------------|
| TSX-001/a | Click tab "Xuất Dữ Liệu" | TSX-001/c (tab)  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Định dạng: [Excel (.xlsx)] [CSV (.csv)] [PDF (.pdf)] [JSON (.json)] ───────────┐
│ Khoảng ngày: Từ [__/__/____] Đến [__/__/____]  (tuỳ chọn) ─────────────────────┤
│ Cột dữ liệu: [□ Chọn tất cả] [□ Metric] [□ Giá trị] [□ Δ QoQ] [□ Δ YoY] ───────┤
│ Tên file: [tsx_roe_2023Q1_2026Q2.xlsx                                    ] ──────────┤
│                                                                                    │
│                         [Xuất]  [Hủy]                                             │
└──────────────────────────────────────────────────────────────────────────────────────┘

(Sau khi export xong)
┌─ ✓ File đã sẵn sàng ─────────────────────────────────────────────────────────────┐
│ 📄 tsx_roe_2023Q1_2026Q2.xlsx — 320 bản ghi — Hết hạn: 17:30 ────────────────┤
│                                                          [Tải xuống]  [Đóng]   │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN           | Kiểu    | BB | Nguồn / Ghi chú        |
|------------------|-------------------|---------|:--:|----------------------|
| `format`         | Định dạng file    | Radio   | ✓  | EXCEL/CSV/PDF/JSON   |
| `dateFrom`       | Từ ngày          | Date    |    | Optional             |
| `dateTo`         | Đến ngày          | Date    |    | Optional             |
| `columns[]`      | Cột dữ liệu       | Checkbox|    | Metric/Δ QoQ/Δ YoY   |
| `filename`       | Tên file          | Input   | ✓  | Pattern auto-generated|
| `exportBtn`      | Xuất              | Button  |    | Start export job     |
| `cancelBtn`      | Hủy               | Button  |    | Cancel export job    |

## 6. Table · Chart · Đa kỳ

N/A (export terminal action).

## 7. API / DTO

### Request DTOs

```typescript
interface ExportRequest {
  format: 'EXCEL' | 'CSV' | 'PDF' | 'JSON';
  dateFrom?: string;    // ISO date
  dateTo?: string;      // ISO date
  columns: string[];   // visible column IDs
  filename: string;    // auto-generated
}
```

### Result DTOs

```typescript
interface ExportResponse {
  exportId: string;
  format: string;
  filename: string;
  downloadUrl: string;  // signed URL
  rowCount: number;
  generatedAt: string;
  expiresAt: string;     // now + 24h
}
```

## 8. Hành động

| Nút           | Kết quả                    | Quyền |
|--------------|----------------------------|-------|
| **Xuất**      | POST export job             | CFO   |
| **Tải xuống** | GET signed URL              | CFO   |
| **Hủy**       | Cancel export job           | CFO   |

## 9. Quy tắc & validation

1. Pattern file: `{prefix}_{metric}_{date}.{ext}`.
2. At least 1 column must be selected.
3. CSV: UTF-8 BOM.
4. URL expiry: 24h.
5. Concurrent export: 1 job/user session.
6. No data: empty file with headers only.

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
| TSX001C_1 | Xuất Dữ Liệu |
| TSX001C_2 | Định dạng |
| TSX001C_3 | Excel (.xlsx) |
| TSX001C_4 | CSV (.csv) |
| TSX001C_5 | PDF (.pdf) |
| TSX001C_6 | JSON (.json) |
| TSX001C_7 | Phạm vi ngày |
| TSX001C_8 | Từ ngày |
| TSX001C_9 | Đến ngày |
| TSX001C_10 | Cột dữ liệu |
| TSX001C_11 | Chọn tất cả |
| TSX001C_12 | Tên file |
| TSX001C_13 | Xuất |
| TSX001C_14 | Hủy |
| TSX001C_15 | Tải xuống |
| TSX001C_16 | Sẵn sàng |
| TSX001C_17 | Đang xuất... |
| TSX001C_18 | Hoàn thành |
| TSX001C_19 | Thất bại |
| TSX001C_20 | File đã sẵn sàng |
| TSX001C_21 | Hết hạn: {time} |
| TSX001C_22 | Đã xảy ra lỗi khi xuất. |

**§13 total: 22 keys. Format: `{BC}_{N}`. Status: PASS.**

---

## 14. Liên kết

- Parent: [TSX-001/a](./a/SPEC.md)
- Domain: [TSX-001/c/domain/design.md](./domain/design.md)
- Upstream: TSX-001/a (time series data, date range, column definitions)
- Downstream: None (export là hành động cuối)
