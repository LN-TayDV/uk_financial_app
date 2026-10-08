# APA-002 — Phân tích Phải trả & Lịch đến hạn

|                   |                                                      |
|-------------------|------------------------------------------------------|
| **Loại**          | Main                                                 |
| **Phân hệ**       | APAR                                                 |
| **Parent**        | [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md) |
| **Menu**          | Công nợ → Phải trả & lịch đến hạn                    |
| **Persona chính** | CFO, KTT, GD                                         |
| **Priority MVP**  | P0                                                   |
| **Độ chín**       | A                                                    |

---

## 1. Mục đích (1–2 câu)

Insight phải trả: lịch đến hạn tuần, DPO 24M, AP aging **5 bucket chuẩn**, tiết kiệm CK sớm mô phỏng — feed CF-02 chi,
không lệnh chi.

## 2. User story

> Là **CFO**, tôi muốn **xem AP đến hạn 7 ngày, cấu nợ AP theo bucket, và DPO theo tháng**, để **lên kế hoạch thanh toán
và tối ưu dòng tiền**.

## 3. Điều kiện vào / Deep-link

| Từ         | Điều kiện             | Đến tiếp                 |
|------------|-----------------------|--------------------------|
| HOME AP 7N | Click                 | APAR-02 lọc tuần         |
| CF-02      | Chi dự kiến           | APAR-02                  |
| Deep-link  | `?week=` / `?bucket=` | Lịch tuần / aging filter |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Chọn pattern phù hợp từ §VII (SDL-A…I) dựa trên task.

```
┌─ Ngày snapshot: [30/06/2026]  Dải: [24 tháng ▼] ───────────────────────────────┐
│ [Xuất lịch thanh toán] [Đưa vào giả định dòng tiền]        [Giải thích DPO] [Xem dữ liệu nguồn] │
│ KPI: Tổng phải trả | Số ngày phải trả bình quân | Tiết kiệm chiết khấu sớm | Đến hạn trong 7 ngày │
│ Chip aging AP: [Tất cả] [Trong hạn] [1–30 ngày quá hạn] [31–60 ngày quá hạn] [61–90 ngày quá hạn] [Trên 90 ngày quá hạn]             │
├─ Lịch thanh toán tuần này ───────────────────────────────────────────────────────┤
├─ Số ngày phải trả bình quân 24 tháng: Kỳ | Số ngày phải trả | Thay đổi | Cùng kỳ năm ngoái | Đã xác minh ─┤
├─ Số ngày phải trả bình quân + Nhóm quá hạn (chart) ────────────────────────────────────────────────┤
```

## 5. Trường & control

| Mã               | Nhãn VN user           | Kiểu   | BB | Nguồn / Ghi chú               |
|------------------|------------------------|--------|:--:|-------------------------------|
| `TongPhaiTra`    | Tổng phải trả           | Tiền   |    |                               |
| `DPO`            | Số ngày phải trả bình quân | Ngày   |    | DPO VO — số ngày phải trả BQ   |
| `TietKiemCKSom`  | Tiết kiệm chiết khấu sớm | Tiền   |    | Mô phỏng SET-APAR             |
| `LichTuan`       | Lịch tuần               | Grid   |    | Feed CF-02                    |
| `TuKy` / `DenKy` | Dải thời gian          | Period | ✓  | 24 tháng                      |
| `days_past_due`  | Quá hạn (ngày)         | Số     |    | Giống APAR-01                 |
| `bucket_id`      | Tuổi nợ AP             | Enum   |    | Cùng SSOT § G3 / APAR-01 §5.1 |
| NCC grid         | Nhà cung cấp, HĐ, hạn… | Grid   |    | DATA-04 AP                    |

### 5.1 Bucket (đồng bộ APAR-01)

Cùng bảng `CURRENT` · `PD1_30` · `PD31_60` · `PD61_90` · `PD90P` — xem
parent [03 § Bucket](../../03-phan-he-cong-no.md).

## 6. Table · Chart · Đa kỳ

|                       | Giá trị                                    |
|-----------------------|--------------------------------------------|
| AnalysisMode mặc định | RANGE 24M                                  |
| Grain · Horizon       | M · 24M                                    |
| Bảng                  | Lịch tuần + DPO 24M                        |
| Chart                 | Line `ap.dso` + stacked **5-bucket** aging |
| series_id             | `apar.dpo` · `ap.aging_snapshot`           |
| TC-01…05              | Có                                         |

## 7. API / DTO

### 7.1 Query Parameters

```
GET /apar/ap/schedule?snapshotDate=YYYY-MM-DD&week=YYYY-Www
GET /apar/ap/aging?snapshotDate=YYYY-MM-DD&bucket=
GET /analytics/series?series_id=apar.dpo&from=&to=
POST /apar/ap/feed-cf-forecast
```

### 7.2 Request DTO

```typescript
type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
// FRESH:  snapshot <= 1 business day
// WARNING: snapshot > 1 business day
// STALE:  snapshot > 2 business days
// FAILED:  generation error
// NO_DATA: no snapshot exists
```

### 7.3 Result DTO

```typescript
// APOpenItem — GRAIN entity; one row per open AP invoice
interface APOpenItem {
    supplierId: string;
    supplierName: string;             // max 200 chars
    invoiceId: string;
    invoiceNumber: string;
    issueDate: string;               // ISO date
    dueDate: string;                 // ISO date
    asOfDate: string;                // ISO date
    originalAmount: Money;           // >= 0, VND
    openAmount: Money;              // >= 0, VND
    daysPastDue: number;            // can be negative
    agingBucket: AgingBucket;
    earlyDiscountPct: number | null; // 0–100
    earlyDiscountAmount: Money | null;
    paymentTerms: string | null;
    contractId: string | null;
    snapshotAt: string;             // ISO datetime
    dataFreshness: DataFreshness;
}

// APBuckets — 5-bucket summary
interface APBuckets {
    current: Money;
    pd1_30: Money;
    pd31_60: Money;
    pd61_90: Money;
    pd90p: Money;
}

// AccountsPayable — aggregate summary
interface AccountsPayable {
    companyId: string;
    asOfDate: string;
    generatedAt: string;
    dataFreshness: DataFreshness;
    totalPayables: Money;           // >= 0, VND
    overduePayables: Money;         // >= 0, VND
    dpoDays: number;               // >= 0
    dpoYoY: number | null;
    earlyPaymentSavings: Money;    // >= 0, VND
    dueIn7Days: Money;             // >= 0, VND
    buckets: APBuckets;
}

// DPO — Value Object
interface DPO {
    dpoDays: number;
    beginningAP: Money;
    endingAP: Money;
    averageAP: Money;
    costOfSales: Money;
    daysInPeriod: number;  // 28–31
}

// DPOSeries — time-series DPO
interface DPOSeries {
    period: string;         // YYYY-MM
    periodStart: string;
    periodEnd: string;
    daysInPeriod: number;
    beginningAP: Money;
    endingAP: Money;
    averageAP: Money;
    costOfSales: Money;
    dpoDays: number;
    deltaVsPreviousMonth: number | null;
    deltaVsSameMonthLastYear: number | null;
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD';
}

// ScheduleItem — one payment line in the weekly schedule
interface ScheduleItem {
    id: string;                  // UUID
    supplierId: string;
    supplierName: string;       // max 200 chars
    contractId: string | null;
    dueDate: string;            // ISO date
    asOfDate: string;
    amount: Money;              // >= 0, VND
    paymentTerms: string | null;
    earlyDiscountPct: number | null;  // 0–100
    earlyDiscountAvailable: boolean;
    savingAmount: Money | null;
    daysToEarlyDiscount: number | null;
    isPastDue: boolean;
    bucket: AgingBucket;
    dataFreshness: DataFreshness;
}

// PaymentSchedule — weekly schedule aggregate
interface PaymentSchedule {
    id: string;
    companyId: string;
    asOfDate: string;
    week: string;          // YYYY-Www (ISO week)
    items: ScheduleItem[];
}

// APAgingResponse
interface APAgingResponse {
    rows: APOpenItem[];
    buckets: APBuckets;
    summary: {
        totalPayables: Money;
        overduePayables: Money;
        dpoDays: number;
        earlyPaymentSavings: Money;
        dueIn7Days: Money;
        dataFreshness: DataFreshness;
    };
}

// APScheduleResponse
interface APScheduleResponse {
    schedule: PaymentSchedule;
    totalAmount: Money;
    totalSavings: Money;
    isPastDueCount: number;
}
```

## 8. Actions

| Nút                          | Kết quả                  | Quyền |
|------------------------------|--------------------------|-------|
| **Xuất lịch thanh toán**     | Excel/PDF                | CFO   |
| **Đưa vào giả định dòng tiền** | Deep-link / flag feed    | CFO   |
| **Chip tuổi nợ**             | Lọc aging AP             | CFO   |
| **Giải thích DPO**          | UI-EXPLAIN | Xem   |
| **Xem dữ liệu nguồn**        | DATA-04 AP               | KTT   |

## 9. Quy tắc & validation

1. Không tạo lệnh chi / đề xuất EXP.
2. Tiết kiệm CK = mô phỏng nếu trả trước (SET-APAR-01 %).
3. Mode RANGE 24M; snapshot lịch tuần asOf.
4. Aging AP: cùng công thức dpd + 5 bucket như APAR-01; Σ = `TongPhaiTra` (±1ₑ).

## 9. API / DTO

### 9.1 Query Parameters

```
GET /apar/ap/schedule?snapshotDate=YYYY-MM-DD&week=YYYY-Www
GET /apar/ap/aging?snapshotDate=YYYY-MM-DD&bucket=
GET /analytics/series?series_id=apar.dpo&from=&to=
POST /apar/ap/feed-cf-forecast
```

### 9.2 Request DTO

```typescript
type AgingBucket = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P';

type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
// FRESH:  snapshot <= 1 business day
// WARNING: snapshot > 1 business day
// STALE:  snapshot > 2 business days
// FAILED:  generation error
// NO_DATA: no snapshot exists
```

### 9.3 Result DTO

```typescript
// APOpenItem — GRAIN entity; one row per open AP invoice
interface APOpenItem {
    supplierId: string;
    supplierName: string;             // max 200 chars
    invoiceId: string;
    invoiceNumber: string;
    issueDate: string;               // ISO date
    dueDate: string;                 // ISO date
    asOfDate: string;                // ISO date
    originalAmount: Money;           // >= 0, VND
    openAmount: Money;              // >= 0, VND
    daysPastDue: number;            // can be negative
    agingBucket: AgingBucket;
    earlyDiscountPct: number | null; // 0–100
    earlyDiscountAmount: Money | null;
    paymentTerms: string | null;
    contractId: string | null;
    snapshotAt: string;             // ISO datetime
    dataFreshness: DataFreshness;
}

// APBuckets — 5-bucket summary
interface APBuckets {
    current: Money;
    pd1_30: Money;
    pd31_60: Money;
    pd61_90: Money;
    pd90p: Money;
}

// AccountsPayable — aggregate summary
interface AccountsPayable {
    companyId: string;
    asOfDate: string;
    generatedAt: string;
    dataFreshness: DataFreshness;
    totalPayables: Money;           // >= 0, VND
    overduePayables: Money;         // >= 0, VND
    dpoDays: number;               // >= 0
    dpoYoY: number | null;
    earlyPaymentSavings: Money;    // >= 0, VND
    dueIn7Days: Money;             // >= 0, VND
    buckets: APBuckets;
}

// DPO — Value Object
interface DPO {
    dpoDays: number;
    beginningAP: Money;
    endingAP: Money;
    averageAP: Money;
    costOfSales: Money;
    daysInPeriod: number;  // 28–31
}

// DPOSeries — time-series DPO
interface DPOSeries {
    period: string;         // YYYY-MM
    periodStart: string;
    periodEnd: string;
    daysInPeriod: number;
    beginningAP: Money;
    endingAP: Money;
    averageAP: Money;
    costOfSales: Money;
    dpoDays: number;
    deltaVsPreviousMonth: number | null;
    deltaVsSameMonthLastYear: number | null;
    certStatus: 'UNVERIFIED' | 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'REJECTED' | 'TBD';
}

// ScheduleItem — one payment line in the weekly schedule
interface ScheduleItem {
    id: string;                  // UUID
    supplierId: string;
    supplierName: string;       // max 200 chars
    contractId: string | null;
    dueDate: string;            // ISO date
    asOfDate: string;
    amount: Money;              // >= 0, VND
    paymentTerms: string | null;
    earlyDiscountPct: number | null;  // 0–100
    earlyDiscountAvailable: boolean;
    savingAmount: Money | null;
    daysToEarlyDiscount: number | null;
    isPastDue: boolean;
    bucket: AgingBucket;
    dataFreshness: DataFreshness;
}

// PaymentSchedule — weekly schedule aggregate
interface PaymentSchedule {
    id: string;
    companyId: string;
    asOfDate: string;
    week: string;          // YYYY-Www (ISO week)
    items: ScheduleItem[];
}

// APAgingResponse
interface APAgingResponse {
    rows: APOpenItem[];
    buckets: APBuckets;
    summary: {
        totalPayables: Money;
        overduePayables: Money;
        dpoDays: number;
        earlyPaymentSavings: Money;
        dueIn7Days: Money;
        dataFreshness: DataFreshness;
    };
}

// APScheduleResponse
interface APScheduleResponse {
    schedule: PaymentSchedule;
    totalAmount: Money;
    totalSavings: Money;
    isPastDueCount: number;
}
```

---

## 10. API / dữ liệu (endpoint summary)

| Method | Resource |
|--------|----------|
| GET    | `/apar/ap/schedule?snapshotDate=&week=` |
| GET    | `/apar/ap/aging?snapshotDate=&bucket=` |
| GET    | `/analytics/series?series_id=apar.dpo&...` |
| POST   | `/apar/ap/feed-cf-forecast` |

## 10. Empty / Error / Stale

| State            | Copy VN                              |
|------------------|--------------------------------------|
| Chưa AP          | *"Chưa có dữ liệu phải trả."*            |
| Tuần không có HĐ | *"Không có khoản đến hạn tuần này."* |

## 11. UAT tối thiểu

| ID            | Given         | When     | Then                      |
|---------------|---------------|----------|---------------------------|
| UAT-APAR02-01 | AP + 24M      | Mở       | DPO bảng + chart 5 bucket |
| UAT-APAR02-02 | Đưa vào giả định dòng tiền | Bấm      | CF-02 chi có AP           |
| UAT-APAR02-03 | CK sớm 2%     | Hiển thị | Tiết kiệm mô phỏng        |
| UAT-APAR02-04 | Xuất lịch     | PDF      | Có NCC + hạn              |
| UAT-APAR02-05 | Σ AP aging    | Validate | = Tổng AP ±1₫             |

## 12. Cần bổ sung? (review)

| # | Thiếu                          | Mức | Đề xuất                   |
|---|--------------------------------|:---:|----------------------------|
| 1 | UX confirm *Đưa vào giả định dòng tiền*     | P1  | P1-6 gap — cần thêm confirm dialog |
| 2 | Xuất lịch: format PDF vs Excel  | P2  | Confirm format trước khi export |
| 3 | CERT status: BA confirm         | P2  | TBD per domain/design.md §4 |

**Đã đóng:** G3 bucket aging AP (đồng bộ AR).

## 13. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- APAR-01 buckets: [MAIN-APAR-01](../MAIN-APAR-01/)

---

## §13 I18N Keys

> SoT: `i18n/vi.json` + `i18n/en.json` (50 keys). Đã review i18n business-grade (2026-10-07):
> DPO = "Số ngày phải trả bình quân" (không "kỳ trả nợ"); bucket là **ngày quá hạn** (DPd);
> action feed CF-02 = "Đưa vào giả định dòng tiền" (CF-02 = Dự báo dòng tiền, data vào giả định, không phải kế hoạch).

| Key | Vietnamese | English |
|---|---|---|
| APA002_1 | Phải trả & Lịch đến hạn | Accounts Payable & Due Dates |
| APA002_2 | Tính đến ngày | As of date |
| APA002_3 | Dải thời gian | Time range |
| APA002_4 | 24 tháng | 24 months |
| APA002_5 | 12 tháng | 12 months |
| APA002_6 | Tổng phải trả | Total payables |
| APA002_7 | Số ngày phải trả bình quân | Days payable outstanding |
| APA002_8 | Tiết kiệm chiết khấu sớm | Early payment discount savings |
| APA002_9 | Đến hạn trong 7 ngày | Due within 7 days |
| APA002_10 | Ngày | Days |
| APA002_11 | Tất cả | All |
| APA002_12 | Trong hạn | Current |
| APA002_13 | 1–30 ngày quá hạn | 1–30 days past due |
| APA002_14 | 31–60 ngày quá hạn | 31–60 days past due |
| APA002_15 | 61–90 ngày quá hạn | 61–90 days past due |
| APA002_16 | Trên 90 ngày quá hạn | Over 90 days past due |
| APA002_17 | Nhà cung cấp | Supplier |
| APA002_18 | Hợp đồng | Contract |
| APA002_19 | Hạn thanh toán | Due date |
| APA002_20 | Số tiền | Amount |
| APA002_21 | % chiết khấu trả sớm | % early payment discount |
| APA002_22 | Tiết kiệm được | Savings |
| APA002_23 | Lịch thanh toán tuần này | Payment schedule this week |
| APA002_24 | Kỳ | Period |
| APA002_25 | Số ngày phải trả | Days payable |
| APA002_26 | Thay đổi | Change |
| APA002_27 | Cùng kỳ năm ngoái | Same period last year |
| APA002_28 | Đã xác minh | Verified |
| APA002_29 | Số ngày phải trả bình quân — 24 tháng | Days Payable Outstanding — 24 months |
| APA002_30 | Số ngày phải trả bình quân & Nhóm quá hạn | Days Payable Outstanding & Past Due Aging |
| APA002_31 | Xuất lịch thanh toán | Export payment schedule |
| APA002_32 | Đưa vào giả định dòng tiền | Add to cash flow assumptions |
| APA002_33 | Số ngày phải trả bình quân (DPO) là gì? | What is days payable outstanding (DPO)? |
| APA002_34 | Xem dữ liệu nguồn | View source data |
| APA002_35 | Đang tải dữ liệu… | Loading data… |
| APA002_36 | Không thể tải dữ liệu. Vui lòng thử lại. | Cannot load data. Please try again. |
| APA002_37 | Thử lại | Retry |
| APA002_38 | Chưa có dữ liệu phải trả. | No payables data yet. |
| APA002_39 | Không có khoản đến hạn tuần này. | No items due this week. |
| APA002_40 | Chọn kỳ khác để kiểm tra. | Select another period to check. |
| APA002_41 | Cùng kỳ năm ngoái | Same period last year |
| APA002_42 | Dữ liệu mới nhất | Up to date |
| APA002_43 | Dữ liệu cũ hơn 1 ngày | Older than 1 day |
| APA002_44 | Dữ liệu lỗi thời | Stale |
| APA002_45 | Tạo dữ liệu thất bại | Data generation failed |
| APA002_46 | Chưa có dữ liệu | No data |
| APA002_47 | Hóa đơn | Invoice |
| APA002_48 | Quá hạn (ngày) | Days past due |
| APA002_49 | Giải thích DPO | Explain DPO |
| APA002_50 | Làm mới | Refresh |
