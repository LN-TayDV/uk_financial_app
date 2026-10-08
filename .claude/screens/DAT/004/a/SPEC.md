# DAT-004 — Công nợ mở (Phải thu / Phải trả)

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Công nợ mở                       |
| **Persona chính** | KTT, QTV                                         |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | B                                                |

---

## 1. Mục đích (1–2 câu)

Nạp open items AR/AP chi tiết cho aging, DSO/DPO và feed thu/chi chắc vào CF-02 — không ghi nhận thu/chi kế toán.

## 2. User story

> Là **KTT**, tôi muốn **import danh sách hóa đơn phải thu/trả còn mở**, để **APAR phân tích và CF dự báo dùng lịch
thu/chi thực**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện   | Đến tiếp              |
|------------|-------------|-----------------------|
| DATA-01    | AR/AP Thiếu | DATA-04 tab tương ứng |
| APAR-01/02 | Mở nguồn    | DATA-04               |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Tab: [Phải thu] [Phải trả]  asOf: [30/06/2026] ────────────────────────────────┐
│ [Import] [Xem trước] [Publish nháp AR/AP] [Xuất lỗi dòng]                      │
├─ Tóm tắt: Tổng mở | Số dòng | Lỗi validate ─────────────────────────────────────┤
├─ Grid: Mã HĐ | Đối tác | Ngày PH | Hạn TT | Gốc | Còn nợ | Quá hạn (ngày) ────┤
└─ [Mở APAR insight] (sau khi Đủ) ───────────────────────────────────────────────┘
```

*Wire §4 — **đã khóa**: 2 tab AR/AP + Import → Preview → Publish nháp; cột dpd + bucket preview trước khi đẩy APAR.*

## 5. Trường & control

| Mã             | Nhãn VN             | Kiểu | BB | Nguồn / Ghi chú                            |
|----------------|---------------------|------|:--:|--------------------------------------------|
| `invoiceId`    | Mã hóa đơn          | Text | ✓  |                                            |
| `DoiTac`       | Đối tác (KH/NCC)    | Text | ✓  |                                            |
| `NgayPhatHanh` | Ngày phát hành      | Date | ✓  |                                            |
| `HanThanhToan` | Hạn thanh toán      | Date | ✓  |                                            |
| `SoTienGoc`    | Số tiền gốc         | Tiền | ✓  |                                            |
| `SoTienConNo`  | Còn nợ              | Tiền | ✓  |                                            |
| `QuaHanNgay`   | Quá hạn (ngày)      | Số   |    | `max(0, asOf−Hạn)` — preview map bucket G3 |
| `bucket_id`    | Bucket              | Enum |    | Preview theo chuẩn APAR (CURRENT…PD90P)    |
| `Loai`         | Phải thu / Phải trả | Tab  | ✓  | SRC_AR / SRC_AP                            |
| `asOf`         | Ngày snapshot       | Date | ✓  | EOM khuyến nghị                            |

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                   |
|-----------------------|---------------------------|
| AnalysisMode mặc định | SINGLE snapshot asOf      |
| Grain · Horizon       | Snapshot theo kỳ EOM      |
| Bảng                  | Grid open items           |
| Chart                 | N/A (APAR có aging chart) |
| series_id             | N/A                       |
| TC-01…05              | N/A                       |

## 7. API / DTO

| Method | Resource                       | DTO                                          |
|--------|--------------------------------|----------------------------------------------|
| GET    | `/data/arap?type=AR&asOf=`     | `ARAPQuery` → `OpenItemDTO[]`               |
| GET    | `/data/arap?type=AP&asOf=`     | `ARAPQuery` → `OpenItemDTO[]`               |
| GET    | `/data/arap/summary-by-bucket` | `SummaryQuery` → `ARAPSummaryDTO`            |
| POST   | `/data/arap/import`            | `ImportARAPCommand` → `ARAPValidationErrorDTO[]` |
| POST   | `/data/arap/publish-draft`      | `PublishDraftCommand`                        |
| GET    | `/data/arap/validation-errors`  | → `ARAPValidationErrorDTO[]`                |

### 7.1 Request DTO

```typescript
interface ARAPQuery {
    type: 'AR' | 'AP';
    asOf: string;
}

interface SummaryQuery {
    type: 'AR' | 'AP';
}

interface ImportARAPCommand {
    type: 'AR' | 'AP';
    fileContent: string;
    fileType: 'JSON' | 'EXCEL';
}

interface PublishDraftCommand {
    type: 'AR' | 'AP';
    asOf: string;
}
```

### 7.2 Result DTO

```typescript
interface OpenItemDTO {
    openItemId: string;
    loaiCongNo: 'AR' | 'AP';
    maKhachHang: string;
    tenDoiTuong: string;
    soTienConNo: number;
    hanTra: string;
    soNgayQuaHan: number;
    bucket: 'CURRENT' | 'BUCKET_1_30' | 'BUCKET_31_60' | 'BUCKET_61_90' | 'BUCKET_90P';
    earTag: 'ON_TIME' | 'WARNING' | 'OVERDUE';
    nguonLoai: 'Invoice' | 'Manual' | 'Import';
}

interface ARAPSummaryDTO {
    loaiCongNo: 'AR' | 'AP';
    itemCount: number;
    totalOutstanding: number;
    bucketBreakdown: BucketSummaryDTO[];
}

interface BucketSummaryDTO {
    loaiCongNo: 'AR' | 'AP';
    bucket: string;
    totalOutstanding: number;
    itemCount: number;
}

interface ARAPValidationErrorDTO {
    row: number;
    field: string;
    errorCode: string;
    message: string;
}
```

### 7.3 Enums

| Enum        | Values                                                                          |
|-------------|---------------------------------------------------------------------------------|
| `LoaiCongNo`| `AR` (Phải thu), `AP` (Phải trả)                                               |
| `AgingBucket`| `CURRENT` (Đúng hạn), `BUCKET_1_30`, `BUCKET_31_60`, `BUCKET_61_90`, `BUCKET_90P` |
| `EARTag`    | `ON_TIME` (Đúng hạn), `WARNING` (Cảnh báo), `OVERDUE` (Quá hạn)              |
| `NguonLoai` | `Invoice`, `Manual`, `Import`                                                   |
| `CertificationStatus` | `DRAFT` (Nháp), `CERTIFIED` (Đã chốt)                               |

## 8. Hành động

| Nút                    | Kết quả          | Quyền    |
|------------------------|------------------|----------|
| **Import**             | Validate V-AR/AP | KTT, QTV |
| **Xem trước**          | Preview          | KTT      |
| **Publish nháp AR/AP** | DATA-01 cập nhật | KTT      |
| **Xuất lỗi dòng**      | Excel lỗi        | KTT      |
| **Mở APAR insight**    | → APAR-01/02     | CFO, KTT |

## 9. Quy tắc & validation

1. V-AR-01/02 từ schemas.
2. Không UX ghi nhận thu/chi — chỉ refresh file/API.
3. Hạn mức SET-APAR-01 dùng trên APAR (master có thể setting).

## 9. API / dữ liệu

| Method | Resource                       |
|--------|--------------------------------|
| GET    | `/data/arap?type=AR            |AP&asOf=` |
| POST   | `/data/arap/import`            |
| POST   | `/data/arap/publish-draft`     |
| GET    | `/data/arap/validation-errors` |

Schema §3–§4: `ar_open_items.json`, `ap_open_items.json`.

## 10. Empty / Error / Stale

| State       | Copy VN                                  |
|-------------|------------------------------------------|
| Chưa import | *"Chưa có dữ liệu công nợ mở. [Import]"* |
| Dòng lỗi    | *"{n} dòng không hợp lệ — [Xuất lỗi]"*   |
| Stale asOf  | Badge *Stale* theo SET-DATA-03           |

## 11. UAT tối thiểu

| ID            | Given            | When    | Then                   |
|---------------|------------------|---------|------------------------|
| UAT-DATA04-01 | Sample AR hợp lệ | Publish | DATA-01 AR = Đủ        |
| UAT-DATA04-02 | Còn nợ > gốc     | Import  | Lỗi validate           |
| UAT-DATA04-03 | Đủ AR            | Mở APAR | Link APAR-01 hoạt động |

## 12. Cần bổ sung? (review)

| # | Thiếu                         | Mức | Đề xuất  |
|---|-------------------------------|:---:|----------|
| 1 | Import master hạn mức đối tác | P1  | SET-APAR |

**Đã đóng:** Layout Import/Publish + preview bucket (G2/G3 liên kết).

## 13. I18N Keys

| Key | Label |
|---|---|
| DAT004_1 | Phải thu |
| DAT004_2 | Phải trả |
| DAT004_3 | Ngày snapshot |
|DAT004_4|Nhập|
| DAT004_5 | Xem trước |
| DAT004_6 | Publish nháp |
| DAT004_7 | Xuất lỗi dòng |
| DAT004_8 | Mã hóa đơn |
| DAT004_9 | Đối tác (KH/NCC) |
| DAT004_10 | Ngày phát hành |
| DAT004_11 | Hạn thanh toán |
| DAT004_12 | Số tiền gốc |
| DAT004_13 | Còn nợ |
| DAT004_14 | Quá hạn (ngày) |
| DAT004_15 | Tóm tắt |
| DAT004_16 | Chưa import |
| DAT004_17 | Dòng lỗi |
|DAT004_18|Lỗi thời asOf|

## 14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- APAR: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
