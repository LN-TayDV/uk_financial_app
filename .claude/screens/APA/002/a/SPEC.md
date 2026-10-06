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

```
┌─ Ngày snapshot: [30/06/2026]  Dải: [24 tháng ▼] ───────────────────────────────┐
│ [Xuất lịch thanh toán] [Đưa vào giả định CF-02]         [Giải thích kỳ trả nợ] [Xem dữ liệu nguồn] │
│ KPI: Tổng phải trả | Kỳ trả nợ bình quân | Tiết kiệm chiết khấu sớm | Đến hạn 7 ngày │
│ Chip aging AP: [Tất cả] [Trong hạn] [1–30] [31–60] [61–90] [Hơn 90]             │
├─ Lịch thanh toán tuần này ───────────────────────────────────────────────────────┤
├─ Kỳ trả nợ 24 tháng: Kỳ | Kỳ trả nợ | Thay đổi | Cùng kỳ năm ngoái | Đã chứng thực ─┤
├─ Kỳ trả nợ + Cơ cấu tuổi nợ (chart) ─────────────────────────────────────────────┤
```

## 5. Trường & control

| Mã               | Nhãn VN user           | Kiểu   | BB | Nguồn / Ghi chú               |
|------------------|------------------------|--------|:--:|-------------------------------|
| `TongPhaiTra`    | Tổng phải trả           | Tiền   |    |                               |
| `DPO`            | Kỳ trả nợ bình quân    | Ngày   |    | DPO VO — số ngày trả nợ BQ   |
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
| **Đưa vào giả định CF-02**   | Deep-link / flag feed    | CFO   |
| **Chip tuổi nợ**             | Lọc aging AP             | CFO   |
| **Giải thích kỳ trả nợ**     | UI-EXPLAIN               | Xem   |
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
| Chưa AP          | *"Chưa nạp phải trả mở."*            |
| Tuần không có HĐ | *"Không có khoản đến hạn tuần này."* |

## 11. UAT tối thiểu

| ID            | Given         | When     | Then                      |
|---------------|---------------|----------|---------------------------|
| UAT-APAR02-01 | AP + 24M      | Mở       | DPO bảng + chart 5 bucket |
| UAT-APAR02-02 | Đưa vào CF-02 | Bấm      | CF-02 chi có AP           |
| UAT-APAR02-03 | CK sớm 2%     | Hiển thị | Tiết kiệm mô phỏng        |
| UAT-APAR02-04 | Xuất lịch     | PDF      | Có NCC + hạn              |
| UAT-APAR02-05 | Σ AP aging    | Validate | = Tổng AP ±1₫             |

## 12. Cần bổ sung? (review)

| # | Thiếu                          | Mức | Đề xuất                   |
|---|--------------------------------|:---:|----------------------------|
| 1 | UX confirm *Đưa vào CF-02*     | P1  | P1-6 gap — cần thêm confirm dialog |
| 2 | Xuất lịch: format PDF vs Excel  | P2  | Confirm format trước khi export |
| 3 | CERT status: BA confirm         | P2  | TBD per domain/design.md §4 |

**Đã đóng:** G3 bucket aging AP (đồng bộ AR).

## 13. Liên kết

- Parent: [03-phan-he-cong-no.md](../../03-phan-he-cong-no.md)
- CF-02: [MAIN-CF-02](../MAIN-CF-02/)
- APAR-01 buckets: [MAIN-APAR-01](../MAIN-APAR-01/)

---

## §13 I18N Keys

| Key | Label |
|---|---|
| APA002_1 | Tổng phải trả |
| APA002_2 | Kỳ trả nợ bình quân |
| APA002_3 | Kỳ trả nợ cùng kỳ |
| APA002_4 | Tiết kiệm CK sớm |
| APA002_5 | Đến hạn 7 ngày |
| APA002_6 | Nhà cung cấp |
| APA002_7 | Hạn thanh toán |
| APA002_8 | Số tiền |
| APA002_9 | % Trả sớm |
| APA002_10 | Tiết kiệm được |
| APA002_11 | Trong hạn |
| APA002_12 | 1–30 ngày |
| APA002_13 | 31–60 ngày |
| APA002_14 | 61–90 ngày |
| APA002_15 | Trên 90 ngày |
| APA002_16 | Xuất lịch thanh toán |
| APA002_17 | Đưa vào giả định CF-02 |
| APA002_18 | Giải thích kỳ trả nợ |
| APA002_19 | Xem dữ liệu nguồn |
| APA002_20 | Chưa nạp phải trả mở. |
| APA002_21 | Không có khoản đến hạn tuần này. |
| APA002_22 | Dữ liệu tươi |
| APA002_23 | Dữ liệu cũ hơn 1 ngày |
| APA002_24 | Dữ liệu lỗi thời |
| APA002_25 | Lỗi tạo snapshot |
| APA002_26 | Chưa có dữ liệu |
| APA002_27 | Kỳ |
| APA002_28 | Kỳ trả nợ |
| APA002_29 | Thay đổi |
| APA002_30 | Cùng kỳ năm ngoái |
| APA002_31 | Chứng thực |
| APA002_32 | Thử lại |
