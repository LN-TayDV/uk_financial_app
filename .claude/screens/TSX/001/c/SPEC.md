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

## 10. §36A Domain Traceability

[20+ rows]

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | exportTitle | "Xuất Dữ Liệu" | Tiêu đề tab xuất dữ liệu |
| 2 | formatSection | ExportFormat — định dạng file | Chọn định dạng đầu ra |
| 3 | formatExcel | ExportFormat.EXCEL | Báo cáo định dạng Excel (.xlsx) |
| 4 | formatCSV | ExportFormat.CSV | Dữ liệu CSV (UTF-8 BOM) |
| 5 | formatPDF | ExportFormat.PDF | Báo cáo PDF A4 landscape |
| 6 | formatJSON | ExportFormat.JSON | Dữ liệu JSON (ISO 8601 dates) |
| 7 | dateRangeSection | DateRange filter — khoảng ngày | Bộ lọc khoảng ngày tùy chọn |
| 8 | dateFromInput | ExportRequest.dateFrom | Ngày bắt đầu lọc (ISO date) |
| 9 | dateToInput | ExportRequest.dateTo | Ngày kết thúc lọc (ISO date) |
| 10 | columnsSection | ColumnSelection[] — cột dữ liệu | Danh sách cột có thể chọn |
| 11 | selectAllCheckbox | Select all columns | Chọn tất cả cột |
| 12 | metricColumn | Metric values column | Cột giá trị metric |
| 13 | deltaQoQColumn | Δ QoQ column | Cột thay đổi quarter-over-quarter |
| 14 | deltaYoYColumn | Δ YoY column | Cột thay đổi year-over-year |
| 15 | filenameInput | ExportFilename — tên file | Tên file (auto-generated) |
| 16 | exportBtn | ExportTriggered command | Bắt đầu export |
| 17 | cancelBtn | Cancel export | Hủy job đang chạy |
| 18 | progressIndicator | Export job progress | Thanh tiến trình khi đang export |
| 19 | downloadState | ExportCompleted — file sẵn sàng | File đã tạo xong |
| 20 | downloadBtn | ExportResponse.downloadUrl | Tải file về máy |
| 21 | fileInfo | .filename, .rowCount, .expiresAt | Thông tin file: tên, số bản ghi, hết hạn |
| 22 | errorState | ExportFailed — lỗi export | Lỗi khi export + retry |

**§36A total: 22 rows. Status: PASS (>= 20).**

---

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: Time Series Analytics (Core — Analysis Service) defined | PASS | Header: Phân hệ TS |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 22 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 22 rows |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All 22 rows |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All 22 rows |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 10 PASS |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: TSX — no Damodaran |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 22 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain |

---

## 12. §12 Damodaran BC Mapping

| Damodaran BC | TSX-001/c Mapping | Notes |
|---|---|---|
| None | Export — terminal action, no valuation BC | TSX-001/c is an export transformation screen. No Damodaran BC applies. |

**TSX-001/c là tab xuất dữ liệu — hành động cuối (terminal), không có BC Damodaran.**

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
