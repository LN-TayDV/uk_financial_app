# Entity — APA-001

**Screen:** APA-001 — Phân tích Phải thu & Tuổi nợ

---

## Entity List

| Entity / VO              | Type        | Mô tả                                                       |
|------------------------|-------------|--------------------------------------------------------------|
| **Company**            | Entity (root) | Tổ chức sở hữu AR — cùng Company Entity với HOM-001    |
| **AccountsReceivable**  | Entity       | Tập hợp tất cả phải thu của công ty tại một thời điểm  |
| **TotalReceivables**   | Value Object | Tổng dư nợ phải thu — derived: Σ(AR bucket)             |
| **ARBuckets**          | Value Object | 5 bucket AR aging: CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| **DSO**               | Value Object | Số ngày bình quân công ty thu tiền từ KH                |
| **OverdueRate**       | Value Object | Tỷ lệ nợ quá hạn trên tổng phải thu                  |
| **CCC**               | Value Object | Chu kỳ tiền mặt = DSO + DIO − DPO                       |
| **DSOSeries**         | Value Object | Chuỗi DSO theo tháng (12 hoặc 24 tháng)                 |
| **Invoice**           | Entity       | Hóa đơn — chứng từ ghi nhận nợ của KH                 |
| **Customer**          | Entity       | Khách hàng — đối tác mua hàng / dịch vụ của công ty    |
| **DaysPastDue**       | Value Object | Số ngày quá hạn = asOf − dueDate                        |
| **CreditLimit**       | Value Object | Hạn mức tín dụng tối đa cho mỗi KH                     |
| **ReportingPeriod**   | Value Object | Kỳ báo cáo tài chính — dùng chung toàn hệ thống       |
| **Certification**     | Value Object | Trạng thái chứng thực kỳ báo cáo — dùng chung          |

---

## Entity Fields

### AccountsReceivable

```typescript
interface AccountsReceivable {
    id: string
    companyId: string
    asOf: string          // ISO date
    totalReceivables: number // tỷ VND
    overdueRate: number   // %
    dso: number         // ngày
    dsoYoy: number     // ngày
    ccc: number        // ngày
    buckets: ARBuckets
}
```

### ARBuckets

```typescript
interface ARBuckets {
    current: number   // tỷ VND — trong hạn
    pd1_30: number   // 1–30 ngày quá hạn
    pd31_60: number  // 31–60 ngày quá hạn
    pd61_90: number  // 61–90 ngày quá hạn
    pd90p: number    // >90 ngày quá hạn
}
// Invariant: current + pd1_30 + pd31_60 + pd61_90 + pd90p = totalReceivables
```

### Invoice

```typescript
interface Invoice {
    id: string
    customerId: string
    invoiceId: string
    issueDate: string    // ISO date
    dueDate: string     // ISO date
    outstanding: number // triệu VND
    daysPastDue: number | null  // null if CURRENT (≤ 0)
    bucket: ARBucketType
    creditLimit: number
    pctOfLimit: number
    isOverLimit: boolean
}

type ARBucketType = 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
```

---

## Relationships

```
Company (1) ────── (N) AccountsReceivable
                          │
                          ├─ (1) ARBuckets
                          ├─ (1) DSO
                          ├─ (1) OverdueRate
                          ├─ (1) CCC
                          └─ (N) Invoice
                                    │
                                    └─ (N) Customer
```

---

## Validation Rules

| Rule           | Logic                                                       |
|----------------|-------------------------------------------------------------|
| V-AR-001      | Σ(ARBuckets) = totalReceivables (±0.01 tỷ VND)           |
| V-AR-002      | dso ≥ 0, dso ≤ 365                                        |
| V-AR-003      | overdueRate ∈ [0, 100]                                     |
| V-AR-004      | Invoice.bucket ∈ {CURRENT, PD1_30, PD31_60, PD61_90, PD90P} |
| V-AR-005      | daysPastDue = max(0, asOf − dueDate); NULL nếu CURRENT    |
| V-AR-006      | pctOfLimit = outstanding / creditLimit × 100              |
| V-AR-007      | isOverLimit = pctOfLimit ≥ CanhBaoDatPhanTram             |
