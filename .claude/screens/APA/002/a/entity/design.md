# Entity — APA-002

**Screen:** APA-002 — Phân tích Phải trả & Lịch đến hạn
**Research:** `APA-002-AP-Aging-DPO-Payment-Schedule-Research-and-Domain-Decisions.md` (2026-09-27)
**Source of truth:** AP sub-ledger / Supplier Ledger / Open Items

---

## Entity List

| Entity / VO              | Type          | Mô tả                                                        |
|--------------------------|---------------|---------------------------------------------------------------|
| **Company**             | Entity (root) | Tổ chức sở hữu AP — cùng Company Entity với HOM-001     |
| **APOpenItem**           | Entity (grain)| Một dòng AP — grain của AP Aging, không phải Supplier |
| **AccountsPayable**      | Entity        | Tập hợp tất cả phải trả của công ty tại một thời điểm |
| **TotalPayables**        | Value Object  | Tổng dư nợ phải trả — derived: Σ(AP bucket)             |
| **APBuckets**            | Value Object  | 5 bucket AP aging: CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| **DPO**                  | Value Object  | Số ngày bình quân công ty trả nợ NCC                   |
| **DPOSeries**            | Value Object  | Chuỗi DPO theo tháng (12 hoặc 24 tháng)               |
| **EarlyPaymentSavings**  | Value Object  | Tiết kiệm nếu trả trước hạn với chiết khấu            |
| **PaymentSchedule**      | Entity        | Lịch thanh toán tuần                                       |
| **ScheduleItem**         | Value Object  | Một khoản phải trả cụ thể trong lịch thanh toán         |
| **Supplier**            | Entity        | Nhà cung cấp — dimension/grouping                          |
| **Contract**            | Entity        | Hợp đồng mua — thỏa thuận với NCC về hàng hóa/dịch vụ |
| **DataFreshness**        | Value Object  | FRESH / WARNING / STALE / FAILED / NO_DATA                 |
| **CertStatus**           | ASSUMPTION    | Không phải metric chuẩn AP — CERT = TBD, không mock    |
| **ReportingPeriod**      | Value Object  | Kỳ báo cáo tài chính — dùng chung toàn hệ thống        |

---

## Entity Fields

### APOpenItem (GRAIN — primary entity)

> Research §3.1: Grain của AP Aging Grid là AP Open Item / Invoice, không phải Supplier.

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `supplier_id` | UUID | ✅ | — | Liên kết Supplier |
| `supplier_name` | String | ✅ | max 200 | |
| `invoice_id` | String | ✅ | — | Mã hóa đơn |
| `invoice_number` | String | ✅ | — | Số hóa đơn |
| `issue_date` | Date | ✅ | — | Ngày phát hành |
| `due_date` | Date | ✅ | — | Ngày đến hạn |
| `as_of_date` | Date | ✅ | — | Ngày snapshot |
| `original_amount` | Money | ✅ | ≥ 0 | VND |
| `open_amount` | Money | ✅ | ≥ 0 | VND |
| `days_past_due` | Number | ✅ | có thể âm | asOf − dueDate; âm = trong hạn |
| `aging_bucket` | Enum | ✅ | §5 | CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| `early_discount_pct` | Number \| null | — | 0–100 | % chiết khấu sớm |
| `early_discount_amount` | Money \| null | — | ≥ 0 | VND |
| `payment_terms` | String | — | — | Ví dụ: "2/10 net 30" |
| `contract_id` | String \| null | — | — | Liên kết hợp đồng |
| `snapshot_at` | DateTime | ✅ | — | Khi nào snapshot được tạo |
| `data_freshness` | Enum | ✅ | §7 | FRESH/WARNING/STALE/FAILED/NO_DATA |

### AccountsPayable

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `company_id` | UUID | ✅ | — | |
| `as_of_date` | Date | ✅ | — | Ngày snapshot |
| `generated_at` | DateTime | ✅ | — | Khi nào snapshot được tạo |
| `data_freshness` | Enum | ✅ | §7 | FRESH/WARNING/STALE/FAILED/NO_DATA |
| `total_payables` | Money | ✅ | ≥ 0 | VND |
| `overdue_payables` | Money | ✅ | ≥ 0 | VND (PD*) |
| `dpo_days` | Number | ✅ | ≥ 0 | Ngày |
| `dpo_yoy` | Number | — | — | So với cùng kỳ năm ngoái |
| `early_payment_savings` | Money | ✅ | ≥ 0 | VND |
| `due_in_7_days` | Money | ✅ | ≥ 0 | VND |
| `buckets` | APBuckets | ✅ | invariant | |

### APBuckets

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `current` | Money | ✅ | ≥ 0 | Trong hạn: dpd ≤ 0 |
| `pd1_30` | Money | ✅ | ≥ 0 | 1 ≤ dpd ≤ 30 |
| `pd31_60` | Money | ✅ | ≥ 0 | 31 ≤ dpd ≤ 60 |
| `pd61_90` | Money | ✅ | ≥ 0 | 61 ≤ dpd ≤ 90 |
| `pd90p` | Money | ✅ | ≥ 0 | dpd ≥ 91 |

### DPO (Value Object)

> Research §1: `DPO = Average AP / Cost of Sales × Days in Period`
> Average AP = (Beginning AP + Ending AP) / 2

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `dpo_days` | Number | ✅ | ≥ 0 | Ngày |
| `beginning_ap` | Money | ✅ | ≥ 0 | Dư đầu kỳ |
| `ending_ap` | Money | ✅ | ≥ 0 | Dư cuối kỳ |
| `average_ap` | Money | ✅ | ≥ 0 | (beginning + ending) / 2 |
| `cost_of_sales` | Money | ✅ | ≥ 0 | COGS trong kỳ — denominator |
| `days_in_period` | Number | ✅ | 28–31 | Số ngày trong kỳ |

### DPOSeries (Value Object)

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `period` | String | ✅ | YYYY-MM | |
| `period_start` | Date | ✅ | — | |
| `period_end` | Date | ✅ | — | |
| `days_in_period` | Number | ✅ | 28–31 | |
| `beginning_ap` | Money | ✅ | ≥ 0 | |
| `ending_ap` | Money | ✅ | ≥ 0 | |
| `average_ap` | Money | ✅ | ≥ 0 | |
| `cost_of_sales` | Money | ✅ | ≥ 0 | |
| `dpo_days` | Number | ✅ | ≥ 0 | |
| `delta_vs_previous_month` | Number \| null | — | — | |
| `delta_vs_same_month_last_year` | Number \| null | — | — | |
| `cert_status` | Enum | ✅ | §5 | UNVERIFIED/VERIFIED/PARTIALLY_VERIFIED/REJECTED/TBD |

### PaymentSchedule

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `id` | UUID | ✅ | — | |
| `company_id` | UUID | ✅ | — | |
| `as_of_date` | Date | ✅ | — | Ngày snapshot |
| `week` | String | ✅ | YYYY-Www | Tuần ISO |
| `items` | ScheduleItem[] | ✅ | — | |

### ScheduleItem (Value Object)

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `id` | UUID | ✅ | — | |
| `supplier_id` | UUID | ✅ | — | Liên kết Supplier |
| `supplier_name` | String | ✅ | max 200 | |
| `contract_id` | String \| null | — | — | Liên kết Contract |
| `due_date` | Date | ✅ | — | Ngày đến hạn |
| `as_of_date` | Date | ✅ | — | Ngày snapshot |
| `amount` | Money | ✅ | ≥ 0 | VND |
| `payment_terms` | String | — | — | Ví dụ: "2/10 net 30" |
| `early_discount_pct` | Number \| null | — | 0–100 | |
| `early_discount_available` | Boolean | ✅ | — | true khi có CK sớm |
| `saving_amount` | Money \| null | — | ≥ 0 | Mô phỏng tiết kiệm |
| `days_to_early_discount` | Number \| null | — | ≥ 0 | Số ngày trả sớm |
| `is_past_due` | Boolean | ✅ | — | due_date < as_of_date |
| `bucket` | Enum | ✅ | §5 | CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| `data_freshness` | Enum | ✅ | §7 | FRESH/WARNING/STALE/FAILED/NO_DATA |

### DataFreshness (Value Object)

| Value | Điều kiện (product SLA) |
|---|---|
| `FRESH` | snapshot ≤ 1 business day |
| `WARNING` | snapshot > 1 business day |
| `STALE` | snapshot > 2 business days |
| `FAILED` | snapshot generation thất bại |
| `NO_DATA` | chưa có snapshot |

### CertStatus (ASSUMPTION)

> Research §5: CERT không phải metric chuẩn AP. **Không mock data.** Để TBD cho đến khi có formal definition.

Default: `TBD`

---

## Relationships

```
Company (root)
  └── AccountsPayable
        ├── APOpenItem[] (GRAIN)
        │     └── Supplier (dimension)
        ├── APBuckets (5 bucket)
        ├── DPO (metric)
        ├── DPOSeries[] (24 kỳ)
        ├── EarlyPaymentSavings (metric)
        └── PaymentSchedule
              ├── ScheduleItem[]
              │     └── Supplier (dimension)
              │     └── Contract (dimension)
              └── ReportingPeriod

APOpenItem ── snapshot ──→ DataFreshness
AccountsPayable ── snapshot ──→ DataFreshness
```

---

## Validation Rules

| Rule | Field | Logic | Severity |
|---|---|---|---|
| V-AP-001 | buckets | Σ(buckets) = totalPayables (±1₫) | CRITICAL |
| V-AP-002 | dpo_days | dpo_days ≥ 0 | CRITICAL |
| V-AP-003 | early_payment_savings | early_payment_savings ≥ 0 | BUSINESS |
| V-AP-004 | aging_bucket | bucket ∈ {CURRENT, PD1_30, PD31_60, PD61_90, PD90P} | CRITICAL |
| V-AP-005 | days_past_due | days_past_due = as_of_date − due_date; âm → hiển thị "—" | BUSINESS |
| V-AP-006 | dpo | DPO = average_ap / cost_of_sales × days_in_period | BUSINESS |
| V-AP-007 | early_payment_savings | saving = Σ(amount × discount% × days_saved / 365) | BUSINESS |

---

## Derived Rules

| Rule | Formula | Domain |
|---|---|---|
| overdue_payables | Σ(open_amount) WHERE days_past_due > 0 | Derived |
| early_payment_savings | Σ(ScheduleItem.saving_amount) | EarlyPaymentSavings VO |
| due_in_7_days | Σ(ScheduleItem.amount) WHERE due_date ∈ [as_of, as_of + 7] | PaymentSchedule VO |

---

## Bucket Rules

| Bucket | days_past_due | Label VN | Label EN |
|---|---|---|---|
| CURRENT | ≤ 0 | Trong hạn | Current |
| PD1_30 | 1–30 | 1–30 ngày | 1–30 days |
| PD31_60 | 31–60 | 31–60 ngày | 31–60 days |
| PD61_90 | 61–90 | 61–90 ngày | 61–90 days |
| PD90P | ≥ 91 | >90 ngày | >90 days |

---

## Stale Snapshot Rules

Research §7: UI phải phân biệt `as_of_date` và `generated_at`.

| State | as_of vs generated | UI |
|---|---|---|
| FRESH | generated ≤ 1 business day after as_of | Không badge |
| WARNING | generated > 1 business day after as_of | Badge WARNING |
| STALE | generated > 2 business days after as_of | Badge STALE |
| FAILED | generation error | Badge FAILED |
| NO_DATA | no snapshot exists | Badge NO_DATA |

---

## Source of Truth

- **AP sub-ledger / Supplier Ledger / Open Items** = source of truth cho APOpenItem
- **GL Payables Control Account** = reconciliation với AP
- **Import (CSV/API)** = ingestion source, không trực tiếp vào APA-002

---

## AR vs AP Comparison (Domain Reference)

| Aspect | AR (APA-001) | AP (APA-002) |
|---|---|---|
| **Question** | "Khi nào KH trả tiền?" | "Khi nào công ty trả NCC?" |
| **Grain** | Invoice from customer | Invoice to supplier |
| **KPI** | DSO (Days Sales Outstanding) | DPO (Days Payable Outstanding) |
| **DPO/DSO target** | DSO thấp = tốt | DPO cao = tốt (nhưng hợp lý) |
| **CCC role** | DSO là positive term | DPO là negative term |
| **Discount** | Early payment discount from KH | Early payment discount to supplier |
| **Feed to** | CF-02 (inflows) | CF-02 (outflows) |
