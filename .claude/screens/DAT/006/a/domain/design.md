# DAT-006 — Domain Design

**Screen:** Nạp lịch sử đa kỳ (bulk)
**Bounded Context:** Data Governance (DAT) — Bulk History Import sub-domain
**Parent screen:** 04-nguon-du-lieu.md
**Damodaran Refs:** BC-3 (historical data for RANGE analysis, TS RANGE pack)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `SpineKy` | Spine kỳ | ValueObject | Danh sách kỳ hợp lệ từ SET-TS-02. VD: ["2024-Q1", ..., "2026-Q2"] |
| `FileDaKy` | File đa kỳ | ValueObject | 1 file chứa nhiều kỳ: CSV/JSON với column "Ky" + columns data |
| `MapTungKy` | Map từng kỳ | ValueObject | Mapping: file row có Ky=A → spine "A". Validate Ky ∈ SpineKy |
| `KetQuaMap` | Kết quả map | ValueObject | Tổng số dòng thành công, số dòng lỗi, số dòng skip |
| `LoiBlec` | Lỗi block | ValueObject | Mã lỗi: V-BULK-01 (sai spine), V-BULK-02 (số), V-BULK-03 (bắt buộc) |
| `TongDong` | Tổng dòng | ValueObject | Tổng số dòng trong file. Dùng cho progress indicator |
| `KyDaNap` | Kỳ đã nạp | ValueObject | Danh sách kỳ đã nạp thành công. Dùng cho status per Ky |
| `BatchId` | Mã batch | ValueObject | UUID. Identifier của mỗi lần import. Dùng cho audit log |

---

## Use Cases

### UC-DAT-061: Bulk import đa kỳ
- **Actor:** KTT, QTV
- **Trigger:** Upload file đa kỳ
- **Preconditions:** File đúng schema V-BULK-01 (có column Ky + data columns)
- **Flow:**
  1. Parse file → extract column "Ky"
  2. Map: mỗi row Ky → SpineKy (validate Ky ∈ SpineKy)
  3. Validate per row: V-BULK-02 (số), V-BULK-03 (bắt buộc)
  4. Preview: grid hiển thị Ky, status per row (OK / Lỗi / Skip)
  5. Tính KetQuaMap: số OK, số Lỗi, số Skip
  6. Nếu có lỗi → hiển thị LoiBlec per row; user có tùy chọn "Bỏ qua lỗi" hoặc "Sửa file"
  7. Bấm "Import" → bulk insert vào DATA layer
  8. Trigger `BulkHistoryImported` với BatchId
- **Postconditions:** DATA-01 update cells cho mỗi kỳ đã nạp; BatchId ghi audit log

### UC-DAT-062: Xem lịch sử import
- **Actor:** KTT, QTV
- **Trigger:** Tab "Lịch sử"
- **Preconditions:** Đã import ít nhất 1 lần
- **Flow:**
  1. Load BatchId list từ `/data/bulk/history`
  2. Hiển thị bảng: BatchId, Ngày giờ, Tổng dòng, Lỗi, Trạng thái
  3. Click row → xem chi tiết: mỗi Ky × trạng thái
- **Postconditions:** Lịch sử import hiển thị

### UC-DAT-063: Xóa import batch
- **Actor:** QTV
- **Trigger:** Bấm "Xóa batch"
- **Preconditions:** Batch chưa CERT
- **Flow:**
  1. Confirm dialog
  2. Soft delete: đánh dấu BatchId = deleted
  3. DATA-01 recalculate cells
  4. Trigger `BulkBatchDeleted`
- **Postconditions:** DATA-01 update; batch không còn hiển thị

---

## Key Calculations / Business Rules

### Ky Mapping

```
IF Ky_file ∈ SpineKy:
    → status = "OK", insert data
ELIF Ky_file ∉ SpineKy:
    → status = "Lỗi", LoiBlec = "V-BULK-01: Kỳ không nằm trong spine"
```

### Row Validation

```
V-BULK-01: Ky phải ∈ SpineKy (SET-TS-02)
V-BULK-02: Tất cả columns data phải là số hoặc null
V-BULK-03: Columns bắt buộc (theo source type) không được null
V-BULK-04: Ky không trùng lặp trong 1 batch (1 kỳ chỉ import 1 lần)
```

### TS RANGE Pack Requirement

```
Để analysis pack "TS RANGE" = Đủ:
→ Cần ít nhất 3 kỳ liên tiếp trong SpineKy có đủ data
→ DAT-006 cung cấp bulk path để nạp đủ
→ Nếu < 3 kỳ → DATA-01 TS RANGE = Thiếu kỳ
```

### File Schema

```json
{
  "Ky": "2024-Q1",
  "DT": 1000000000,
  "LNST": 100000000,
  "TS": 5000000000,
  "VCSH": 2000000000,
  "NO": 3000000000
}
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `BulkHistoryImported` | POST `/data/bulk/import` | DAT-001 (update all cells for imported Ky) |
| `BulkBatchDeleted` | DELETE `/data/bulk/batch/{id}` | DAT-001 (recalculate cells) |
| `BulkImportFailed` | Import with 100% errors | DAT-001, log |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| POST | `/data/bulk/import` | `BulkImportCommand` → `BulkImportResult` |
| GET | `/data/bulk/history` | `BulkHistoryQuery` → `BulkHistoryDTO[]` |
| GET | `/data/bulk/batch/{batchId}` | `BulkBatchDetailDTO` |
| DELETE | `/data/bulk/batch/{batchId}` | `DeleteResult` |

```typescript
interface BulkImportCommand {
  sourceType: 'BCTC' | 'NH' | 'AR' | 'AP' | 'VAY'
  fileContent: string
  dryRun: boolean
}

interface BulkImportResult {
  batchId: string
  success: boolean
  totalRows: number
  okRows: number
  errorRows: number
  skipRows: number
  importedPeriods: string[]
  errors: BulkErrorDTO[]
}

interface BulkErrorDTO {
  row: number
  ky: string
  column: string
  errorCode: string
  message: string
}

interface BulkHistoryDTO {
  batchId: string
  sourceType: string
  importedAt: string
  totalRows: number
  okRows: number
  errorRows: number
  status: 'SUCCESS' | 'PARTIAL' | 'FAILED'
  periodsImported: string[]
}
```
