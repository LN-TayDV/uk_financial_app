# DAT-004 — Domain Design

**Screen:** Công nợ mở (AR/AP)
**Bounded Context:** Data Governance (DAT) — Receivables/Payables sub-domain
**Parent screen:** 04-nguon-du-lieu.md
**Damodaran Refs:** BC-14 (AR aging buckets for cash forecasting)

---

## Ubiquitous Language

| Term | VN | Type | Definition |
|------|-----|------|------------|
| `LoaiCongNo` | Loại công nợ | ValueObject | `AR` (phải thu khách hàng) hoặc `AP` (phải trả nhà cung cấp) |
| `MaKhachHang` | Mã khách hàng / NCC | ValueObject | Identifier đối tượng. Load từ SET-SYS-04 (Danh mục đối tượng) |
| `SoTienConNo` | Số tiền còn nợ | ValueObject | Outstanding balance. Đơn vị: VND. Dùng cho CAS-001 AR/AP totals |
| `HanTra` | Hạn trả | ValueObject | Due date trên hóa đơn / phiếu. Dùng cho aging bucket |
| `NoQuaHan` | Nợ quá hạn | ValueObject | Boolean: True nếu (today > HanTra). Dùng cho APAR-001 breach count |
| `SoNgayQuaHan` | Số ngày quá hạn | ValueObject | = today - HanTra. Dùng cho APAR-002 aging grid |
| `EarTag` | Thẻ EAR | ValueObject | Badge màu: xanh (đúng hạn), vàng (≤30 ngày quá hạn), đỏ (>30 ngày) |
| `Bucket` | Nhóm aging | ValueObject | `CURRENT` (≤0), `1-30`, `31-60`, `61-90`, `>90` ngày |
| `NguonLoai` | Nguồn nhập | ValueObject | `Invoice` (hóa đơn), `Manual` (nhập tay), `Import` (file) |
| `openItemId` | Mã công nợ mở | ValueObject | UUID. Identifier mỗi dòng AR/AP trên grid |

---

## Use Cases

### UC-DAT-041: Nạp AR/AP mở
- **Actor:** KTT, QTV
- **Trigger:** Mở màn hoặc bấm "Làm mới"
- **Preconditions:** Đã cấu hình nguồn (SET-SYS-04)
- **Flow:**
  1. Load open items từ `/data/arap/open-items`
  2. Filter theo LoaiCongNo (AR / AP)
  3. Tính SoNgayQuaHan = today - HanTra
  4. Gán Bucket dựa trên SoNgayQuaHan
  5. Gán EarTag: xanh (≤0), vàng (1-30), đỏ (>30)
  6. Hiển thị grid: MaKhachHang, SoTienConNo, HanTra, SoNgayQuaHan, Bucket, EarTag
  7. Tính tổng theo Bucket (DStrack: CAS-002 forecast inputs)
- **Postconditions:** Grid hiển thị; totals feed vào CAS-001

### UC-DAT-042: Thêm công nợ mở thủ công
- **Actor:** KTT
- **Trigger:** Bấm "Thêm dòng"
- **Preconditions:** User có quyền
- **Flow:**
  1. Validate: MaKhachHang ∈ SET-SYS-04; SoTienConNo ≥ 0; HanTra là ngày hợp lệ
  2. NguonLoai = Manual
  3. Lưu vào `/data/arap/open-items`
  4. Trigger `ARAPUpdated`
- **Postconditions:** Grid refresh với dòng mới; CAS-001/002 totals update

### UC-DAT-043: Import AR/AP (bulk)
- **Actor:** KTT, QTV
- **Trigger:** Upload JSON/Excel file
- **Preconditions:** File đúng schema IMPORT-SCHEMAS §5 (AR/AP import)
- **Flow:**
  1. Parse file → validate V-ARAP-01 (schema), V-ARAP-02 (số dư), V-ARAP-03 (ngày)
  2. Preview: grid với MaKhachHang, SoTienConNo, HanTra
  3. Nếu lỗi → highlight per row; không cho Publish
  4. Nếu OK → enable "Publish nháp"
- **Postconditions:** Preview hiển thị; lỗi highlighted

### UC-DAT-044: Publish nháp
- **Actor:** KTT
- **Trigger:** Bấm "Publish nháp"
- **Preconditions:** Import OK; chưa CERT
- **Flow:**
  1. Validate: tất cả MaKhachHang ∈ SET-SYS-04
  2. Lưu vào `/data/arap/publish-draft`
  3. Update DATA-01 AR cell và AP cell = Đủ
  4. Trigger `ARAPPublished`
- **Postconditions:** DATA-01 AR/AP cells update; CAS-001/002 feed

---

## Key Calculations / Business Rules

### Aging Bucket Assignment

```
IF SoNgayQuaHan <= 0:      Bucket = "CURRENT"
ELIF SoNgayQuaHan <= 30:   Bucket = "1-30"
ELIF SoNgayQuaHan <= 60:   Bucket = "31-60"
ELIF SoNgayQuaHan <= 90:   Bucket = "61-90"
ELSE:                       Bucket = ">90"
```

### EAR Tag Logic

```
IF SoNgayQuaHan <= 0:  EarTag = "Đúng hạn" (xanh)
ELIF SoNgayQuaHan <= 30: EarTag = "≤30 ngày" (vàng)
ELSE:                    EarTag = ">30 ngày" (đỏ)
```

### CAS-002 Forecast Inputs (DStrack)

| Bucket | % chuyển tiền tuần này | % chuyển tuần sau | % quá hạn |
|--------|----------------------|-----------------|-----------|
| CURRENT | 30% | 50% | 20% |
| 1-30 | 0% | 20% | 80% |
| 31-60 | 0% | 0% | 100% |
| 61-90 | 0% | 0% | 100% |
| >90 | 0% | 0% | 100% |

### Validation Rules (V-ARAP-*)

```
V-ARAP-01: MaKhachHang phải tồn tại trong SET-SYS-04 (danh mục đối tượng)
V-ARAP-02: SoTienConNo ≥ 0
V-ARAP-03: HanTra ≤ today + 365 ngày (validate date range)
V-ARAP-04: Tổng SoTienConNo theo MaKhachHang ≥ 0 (sanity check)
```

---

## Domain Events

| Event | Trigger | Consumers |
|-------|---------|-----------|
| `ARAPImported` | POST `/data/arap/import` | DAT-001 (AR/AP cells), CAS-001, CAS-002 |
| `ARAPItemAdded` | POST `/data/arap/open-items` | CAS-001, CAS-002 |
| `ARAPPublished` | POST `/data/arap/publish-draft` | DAT-001, CAS-001 |
| `ARAPCertified` | GOV-001 certify | All analytics screens |

---

## API Contract

| Method | Resource | DTO |
|--------|----------|------|
| GET | `/data/arap/open-items` | `ARAPQuery` → `OpenItemDTO[]` |
| POST | `/data/arap/open-items` | `AddOpenItemCommand` → `OpenItemDTO` |
| DELETE | `/data/arap/open-items/{id}` | `DeleteResult` |
| POST | `/data/arap/import` | `ImportARAPCommand` → `ImportResult` |
| POST | `/data/arap/publish-draft` | `PublishDraftCommand` → `PublishResult` |
| GET | `/data/arap/summary-by-bucket` | `SummaryQuery` → `BucketSummaryDTO[]` |

```typescript
interface OpenItemDTO {
  openItemId: string
  loaiCongNo: 'AR' | 'AP'
  maKhachHang: string
  tenDoiTuong: string
  soTienConNo: number
  hanTra: string
  soNgayQuaHan: number
  bucket: 'CURRENT' | '1-30' | '31-60' | '61-90' | '>90'
  earTag: 'ON_TIME' | 'WARNING' | 'OVERDUE'
  nguonLoai: 'Invoice' | 'Manual' | 'Import'
}

interface BucketSummaryDTO {
  loaiCongNo: 'AR' | 'AP'
  bucket: string
  totalOutstanding: number
  itemCount: number
}
```
