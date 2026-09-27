# Entity — APA-002

**Screen:** APA-002 — Phân tích Phải trả & Lịch đến hạn

---

## Entity List

| Entity / VO              | Type        | Mô tả                                                       |
|-------------------------|-------------|--------------------------------------------------------------|
| **Company**             | Entity (root) | Tổ chức sở hữu AP — cùng Company Entity với HOM-001     |
| **AccountsPayable**     | Entity       | Tập hợp tất cả phải trả của công ty tại một thời điểm   |
| **TotalPayables**       | Value Object | Tổng dư nợ phải trả — derived: Σ(AP bucket)              |
| **APBuckets**           | Value Object | 5 bucket AP aging: CURRENT/PD1_30/PD31_60/PD61_90/PD90P  |
| **DPO**                 | Value Object | Số ngày bình quân công ty trả nợ nhà cung cấp             |
| **EarlyPaymentSavings** | Value Object | Tiết kiệm nếu trả trước hạn với chiết khấu                |
| **PaymentSchedule**     | Entity       | Lịch thanh toán — tập hợp các khoản phải trả đến hạn    |
| **Supplier**            | Entity       | Nhà cung cấp — đối tác bán hàng / dịch vụ                 |
| **Contract**            | Entity       | Hợp đồng mua — thỏa thuận với NCC về hàng hóa / dịch vụ |
| **ScheduleItem**        | Value Object | Một khoản phải trả cụ thể trong lịch thanh toán            |
| **ReportingPeriod**     | Value Object | Kỳ báo cáo tài chính — dùng chung toàn hệ thống          |
| **Certification**       | Value Object | Trạng thái chứng thực kỳ báo cáo — dùng chung toàn hệ thống |

---

## Entity Fields

### AccountsPayable

```typescript
interface AccountsPayable {
    id: string
    companyId: string
    snapshotDate: string          // ISO date
    totalPayables: number         // tỷ VND
    dpo: number                  // ngày
    dpoYoy: number               // ngày
    earlyPaymentSavings: number   // triệu VND
    dueIn7Days: number           // tỷ VND
    buckets: APBuckets
}
```

### APBuckets

```typescript
interface APBuckets {
    current: number   // tỷ VND — trong hạn
    pd1_30: number   // 1–30 ngày quá hạn
    pd31_60: number  // 31–60 ngày quá hạn
    pd61_90: number  // 61–90 ngày quá hạn
    pd90p: number    // >90 ngày quá hạn
}
// Invariant: current + pd1_30 + pd31_60 + pd61_90 + pd90p = totalPayables
```

### PaymentSchedule

```typescript
interface PaymentSchedule {
    id: string
    companyId: string
    snapshotDate: string
    week: string           // "2026-W26"
    items: ScheduleItem[]
}
```

### ScheduleItem

```typescript
interface ScheduleItem {
    id: string
    supplierId: string
    supplierName: string
    contractId: string
    dueDate: string        // ISO date
    amount: number        // triệu VND
    earlyDiscountPct: number
    savingAmount: number  // triệu VND
    isPastDue: boolean
    bucket: APBucketType
}

type APBucketType = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
```

---

## Relationships

```
Company (1) ────── (N) AccountsPayable
                          │
                          ├─ (1) APBuckets
                          ├─ (1) DPO
                          ├─ (1) EarlyPaymentSavings
                          └─ (N) PaymentSchedule
                                    │
                                    ├─ (N) ScheduleItem ────── (1) Supplier
                                    │                                  (1) Contract
                                    └─ (1) ReportingPeriod
```

---

## Validation Rules

| Rule           | Logic                                                       |
|----------------|-------------------------------------------------------------|
| V-AP-001      | Σ(APBuckets) = totalPayables (±0.01 tỷ VND)             |
| V-AP-002      | dpo ≥ 0, dpo ≤ 365                                        |
| V-AP-003      | earlyPaymentSavings ≥ 0                                     |
| V-AP-004      | ScheduleItem.bucket ∈ {CURRENT, PD1_30, PD31_60, PD61_90, PD90P} |
| V-AP-005      | ScheduleItem.dueDate thuộc kỳ reporting đã được chứng thực |
