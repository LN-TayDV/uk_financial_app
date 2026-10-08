# DAT-006 — Nạp lịch sử đa kỳ (bulk)

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Nạp lịch sử đa kỳ                |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | A                                                |

---

## 1. Mục đích (1–2 câu)

Nạp đồng bộ nhiều `periodId` cùng lúc (BCTC bắt buộc) — nền tảng cho CFO/TS RANGE và spine không lỗ kỳ.

## 2. User story

> Là **KTT**, tôi muốn **upload một file Excel nhiều quý BCTC**, để **phân tích Dupont 8 quý và TS Hub không thiếu cột
giữa dải**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện               | Đến tiếp            |
|---------|-------------------------|---------------------|
| DATA-01 | Banner lỗ kỳ / TS thiếu | DATA-06             |
| CFO/TS  | Thiếu kỳ giữa dải       | DATA-06 prefill dải |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Nguồn: [File Excel đa sheet / JSON periods[] / API kéo dải] ───────────────────┐
│ Grain đích: ( ) M (•) Q ( ) Y   Dải spine: 2021-Q1 → 2026-Q2                     │
│ [Tải mẫu đa kỳ] [Upload] [Preview ma trận kỳ×field]                              │
├─ Kết quả preview ────────────────────────────────────────────────────────────────┤
│ Kỳ      | DT | LNST | TS | VCSH | … | Validate | Trùng version?                  │
│ 2026-Q2 | ✓  | ✓    | ✓  | ✓    |   | OK       | Ghi đè nháp?                    │
│ 2026-Q1 | ✓  | ✗    | ✓  | ✓    |   | Thiếu LNST| —                              │
│ 2024-Q3 | —  | —    | —  | —    |   | Trống    | Bỏ qua / đánh dấu lỗ            │
├─ [Publish nháp từng kỳ đạt] [Publish tất cả OK] [Tạo lỗ kỳ trống trên spine] ───┤
└──────────────────────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn VN            | Kiểu     | BB | Nguồn / Ghi chú    |
|------------------|--------------------|----------|:--:|--------------------|
| `NguonBulk`      | Loại nguồn         | Dropdown | ✓  | Excel / JSON / API |
| `Grain`          | Grain đích         | Radio    | ✓  | M/Q/Y              |
| `TuKy` / `DenKy` | Dải spine          | Period   | ✓  | Max SET-TS-02      |
| `PreviewMatrix`  | Ma trận kỳ×field   | Grid     |    |                    |
| `TrangThaiKy`    | OK / Thiếu / Trống | Badge    |    |                    |
| `TrungVersion`   | Trùng CERT?        | Badge    |    | H-05               |
| `GhiDeNhap`      | Ghi đè nháp        | Checkbox |    |                    |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                         |
|-----------------------|---------------------------------|
| AnalysisMode mặc định | RANGE (preview dải upload)      |
| Grain · Horizon       | Q default · max 20Q / 60M / 10Y |
| Bảng                  | Preview kỳ × field bắt buộc     |
| Chart                 | N/A                             |
| series_id             | N/A                             |
| TC-01…05              | Có — gap flag H-04              |

## 7. API / DTO

| Method | Resource                     | DTO                                        |
|--------|------------------------------|--------------------------------------------|
| POST   | `/data/bulk/preview`         | `BulkPreviewCommand` → `BulkImportResult`   |
| POST   | `/data/bulk/publish`         | `BulkImportCommand` → `BulkImportResult`    |
| GET    | `/data/bulk/template?grain=`| → File download                             |
| GET    | `/data/bulk/history`        | `BulkHistoryQuery` → `BulkHistoryDTO[]`    |
| GET    | `/data/bulk/batch/{batchId}` | `BulkBatchDetailQuery` → `BulkBatchDetailDTO` |
| DELETE | `/data/bulk/batch/{batchId}` | `DeleteBatchCommand`                        |

### 7.1 Request DTO

```typescript
interface BulkHistoryQuery {
    sourceType?: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    from?: string;
    to?: string;
}

interface BulkBatchDetailQuery {
    batchId: string;
}

interface BulkImportCommand {
    sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    fileContent: string;
    dryRun?: boolean;
}

interface BulkPreviewCommand {
    sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    fileContent: string;
}

interface DeleteBatchCommand {
    batchId: string;
}
```

### 7.2 Result DTO

```typescript
interface BulkImportResult {
    batchId: string;
    success: boolean;
    totalRows: number;
    okRows: number;
    errorRows: number;
    skipRows: number;
    importedPeriods: string[];
    errors: BulkErrorDTO[];
}

interface BulkHistoryDTO {
    batchId: string;
    sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY';
    importedAt: string;
    totalRows: number;
    okRows: number;
    errorRows: number;
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
    periodsImported: string[];
}

interface BulkBatchDetailDTO {
    batchId: string;
    rows: {
        row: number;
        ky: string;
        status: 'OK' | 'ERROR' | 'SKIP' | 'GAP';
        error?: string;
    }[];
}

interface BulkErrorDTO {
    row: number;
    ky: string;
    column: string;
    errorCode: string;
    message: string;
}
```

### 7.3 Enums

| Enum         | Values                                                    |
|--------------|-----------------------------------------------------------|
| `SourceType` | `BCTC`, `NH`, `AR`, `AP`, `VAY`                         |
| `GrainType`  | `Q` (Quý), `M` (Tháng), `Y` (Năm)                      |
| `BatchStatus`| `SUCCESS` (Thành công), `PARTIAL` (Một phần), `FAILED` (Thất bại) |
| `RowStatus`  | `OK` (OK), `ERROR` (Lỗi), `SKIP` (Bỏ qua), `GAP` (Trống) |

## 8. Hành động

| Nút                          | Kết quả             | Quyền    |
|------------------------------|---------------------|----------|
| **Tải mẫu đa kỳ**            | Download template   | KTT      |
| **Upload**                   | Parse + preview     | KTT, QTV |
| **Publish nháp từng kỳ đạt** | Partial publish     | KTT      |
| **Publish tất cả OK**        | Bulk draft          | KTT      |
| **Tạo lỗ kỳ trống**          | Flag gap trên spine | KTT      |

## 9. Quy tắc & validation

1. H-01: mỗi `periods[]` = batch con hoặc child period.
2. H-02: CERT theo từng kỳ — bulk ≠ bulk certify.
3. H-03: dải max SET-TS-02.
4. H-04: kỳ trống → flag `gap`.
5. H-05: trùng periodId đã CERT → chặn; cần GOV reopen.

## 9. API / dữ liệu

| Method | Resource                     |
|--------|------------------------------|
| POST   | `/data/bulk/preview`         |
| POST   | `/data/bulk/publish`         |
| GET    | `/data/bulk/template?grain=` |

Schema bulk: IMPORT-SCHEMAS `periods[]`.

## 10. Empty / Error / Stale

| State            | Copy VN                                 |
|------------------|-----------------------------------------|
| File sai schema  | *"Không đọc được periods[] — xem mẫu."* |
| Toàn bộ kỳ lỗi   | *"Không có kỳ nào đạt validate."*       |
| CERT chặn ghi đè | *"Kỳ {id} đã chốt — mở lại GOV trước."* |

## 11. UAT tối thiểu

| ID            | Given            | When          | Then                     |
|---------------|------------------|---------------|--------------------------|
| UAT-DATA06-01 | JSON 8 quý OK    | Publish all   | DATA-01 lịch sử 8/8 BCTC |
| UAT-DATA06-02 | Thiếu 1 quý giữa | Publish + gap | TS hiện `—` cột đó       |
| UAT-DATA06-03 | Kỳ đã CERT       | Upload trùng  | Chặn ghi đè              |
| UAT-DATA06-04 | Dải > max        | Upload        | Validate từ chối         |

## 12. Cần bổ sung? (review)

| # | Thiếu                              | Mức | Đề xuất                   |
|---|------------------------------------|:---:|---------------------------|
| 1 | Wizard GOV chốt dải (bulk certify) | P0  | MAIN-GOV-01 tab G5 — Done |

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT006_1 | Nguồn |
|DAT006_2|Độ mịn đích|
| DAT006_3 | Dải spine |
| DAT006_4 | Tải mẫu đa kỳ |
|DAT006_5|Tải lên|
| DAT006_6 | Preview ma trận |
| DAT006_7 | Publish nháp từng kỳ |
| DAT006_8 | Publish tất cả OK |
| DAT006_9 | Tạo lỗ kỳ trống |
| DAT006_10 | Loại nguồn |
| DAT006_11 | OK / Thiếu / Trống |
| DAT006_12 | Trùng CERT |
| DAT006_13 | Ghi đè nháp |
| DAT006_14 | File sai schema |
| DAT006_15 | Toàn bộ kỳ lỗi |
| DAT006_16 | CERT chặn ghi đè |

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- TS: [09-phan-he-phan-tich-da-ky.md](../../09-phan-he-phan-tich-da-ky.md)
- Rule: [00-quy-tac-bang-time-series-da-ky.md](../../00-quy-tac-bang-time-series-da-ky.md)
