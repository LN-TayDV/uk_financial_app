# Entity — APA-001

**Screen:** APA-001 — Phân tích Phải thu & Tuổi nợ
**Research:** `APA-001-AR-Aging-DSO-Research-and-Domain-Decisions.md` (2026-09-27)
**Source of truth:** AR sub-ledger / Customer Ledger / Open Items

---

## Entity List

| Entity / VO              | Type          | Mô tả                                                       |
|--------------------------|---------------|--------------------------------------------------------------|
| **Company**              | Entity (root) | Tổ chức sở hữu AR — cùng Company Entity với HOM-001    |
| **AROpenItem**           | Entity (grain)| Một dòng AR — grain của AR Aging Grid                     |
| **AccountsReceivable**   | Entity        | Tập hợp tất cả phải thu của công ty tại một thời điểm  |
| **ARBuckets**            | Value Object  | 5 bucket AR aging: CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| **TotalReceivables**     | Value Object  | Tổng dư nợ phải thu — derived: Σ(AR bucket)             |
| **DSO**                  | Value Object  | Số ngày bình quân công ty thu tiền từ KH                 |
| **DSOSeries**            | Value Object  | Chuỗi DSO theo tháng (12 hoặc 24 tháng)                 |
| **OverdueRate**          | Value Object  | Tỷ lệ nợ quá hạn trên tổng phải thu                  |
| **CCC**                  | Value Object  | Chu kỳ tiền mặt = DSO + DIO − DPO (consume external)   |
| **DaysPastDue**          | Value Object  | Số ngày quá hạn = asOf − dueDate (giữ âm)             |
| **CreditLimitStatus**    | Value Object  | WITHIN_LIMIT / NEAR_LIMIT / OVER_LIMIT / UNKNOWN          |
| **DataFreshness**        | Value Object  | FRESH / WARNING / STALE / FAILED / NO_DATA                |
| **CertStatus**           | ASSUMPTION    | Chưa có source → TBD; không mock data                   |
| **Customer**            | Entity        | Khách hàng — dimension/grouping                           |
| **ReportingPeriod**      | Value Object  | Kỳ báo cáo tài chính — dùng chung toàn hệ thống       |

---

## Entity Fields

### AROpenItem (GRAIN — primary entity)

> Research §3.1: Grain của AR Aging Grid là AR Open Item / Invoice, không phải Customer.

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `customer_id` | UUID | ✅ | — | Liên kết Customer |
| `customer_name` | String | ✅ | max 200 | |
| `invoice_id` | String | ✅ | — | Mã hóa đơn |
| `invoice_number` | String | ✅ | — | Số hóa đơn |
| `issue_date` | Date | ✅ | — | Ngày phát hành |
| `due_date` | Date | ✅ | — | Ngày đến hạn |
| `as_of_date` | Date | ✅ | — | Ngày snapshot |
| `original_amount` | Money | ✅ | ≥ 0 | VND |
| `open_amount` | Money | ✅ | ≥ 0 | VND |
| `days_past_due` | Number | ✅ | có thể âm | asOf − dueDate; âm = trong hạn |
| `aging_bucket` | Enum | ✅ | §5 bucket | CURRENT/PD1_30/PD31_60/PD61_90/PD90P |
| `credit_limit` | Money \| null | — | ≥ 0 | Từ Credit Limit domain |
| `credit_limit_utilization_pct` | Number \| null | — | 0–∞ | open_amount / effective_limit × 100 |
| `credit_limit_status` | Enum | ✅ | §4 | WITHIN_LIMIT/NEAR_LIMIT/OVER_LIMIT/UNKNOWN |
| `snapshot_at` | DateTime | ✅ | — | Khi nào snapshot được tạo |
| `data_freshness` | Enum | ✅ | §12 | FRESH/WARNING/STALE/FAILED/NO_DATA |

### AccountsReceivable

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `company_id` | UUID | ✅ | — | |
| `as_of_date` | Date | ✅ | — | Ngày snapshot |
| `generated_at` | DateTime | ✅ | — | Khi nào snapshot được tạo |
| `data_freshness` | Enum | ✅ | §12 | FRESH/WARNING/STALE/FAILED/NO_DATA |
| `total_receivables` | Money | ✅ | ≥ 0 | VND |
| `overdue_receivables` | Money | ✅ | ≥ 0 | VND (PD*) |
| `overdue_rate` | Percentage | ✅ | 0–100 | % |
| `dso_days` | Number | ✅ | ≥ 0 | Ngày |
| `dso_yoy` | Number | — | — | So với cùng kỳ năm ngoái |
| `ccc_days` | Number | ✅ | ≥ 0 | Ngày; DSO + DIO − DPO |
| `buckets` | ARBuckets | ✅ | invariant | |

### ARBuckets

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `current` | Money | ✅ | ≥ 0 | Trong hạn: dpd ≤ 0 |
| `pd1_30` | Money | ✅ | ≥ 0 | 1 ≤ dpd ≤ 30 |
| `pd31_60` | Money | ✅ | ≥ 0 | 31 ≤ dpd ≤ 60 |
| `pd61_90` | Money | ✅ | ≥ 0 | 61 ≤ dpd ≤ 90 |
| `pd90p` | Money | ✅ | ≥ 0 | dpd ≥ 91 |

### DSO (Value Object)

> Research §5: `DSO = Average AR / Net Credit Sales × Days in Period`
> Average AR = (Beginning AR + Ending AR) / 2

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `dso_days` | Number | ✅ | ≥ 0 | Ngày |
| `beginning_ar` | Money | ✅ | ≥ 0 | Dư đầu kỳ |
| `ending_ar` | Money | ✅ | ≥ 0 | Dư cuối kỳ |
| `average_ar` | Money | ✅ | ≥ 0 | (beginning + ending) / 2 |
| `net_credit_sales` | Money | ✅ | ≥ 0 | Doanh số tín dụng trong kỳ |
| `days_in_period` | Number | ✅ | 28–31 | Số ngày trong kỳ |

### DSOSeries (Value Object)

> Research §5: 24 kỳ tháng, mỗi kỳ có DSO riêng

| Field | Type | Required | Validation | Note |
|---|---|---|---|---|
| `period` | String | ✅ | YYYY-MM | |
| `period_start` | Date | ✅ | — | |
| `period_end` | Date | ✅ | — | |
| `days_in_period` | Number | ✅ | 28–31 | |
| `beginning_ar` | Money | ✅ | ≥ 0 | |
| `ending_ar` | Money | ✅ | ≥ 0 | |
| `average_ar` | Money | ✅ | ≥ 0 | |
| `net_credit_sales` | Money | ✅ | ≥ 0 | |
| `dso_days` | Number | ✅ | ≥ 0 | |
| `delta_vs_previous_month` | Number \| null | — | — | |
| `delta_vs_same_month_last_year` | Number \| null | — | — | |
| `cert_status` | Enum | ✅ | §6 | UNVERIFIED/VERIFIED/PARTIALLY_VERIFIED/REJECTED/TBD |

### CreditLimitStatus (Value Object)

| Value | Điều kiện |
|---|---|
| `WITHIN_LIMIT` | utilization < 80% |
| `NEAR_LIMIT` | 80% ≤ utilization < 100% |
| `OVER_LIMIT` | utilization ≥ 100% |
| `UNKNOWN` | credit_limit = null hoặc không có source |

### DataFreshness (Value Object)

| Value | Điều kiện (product SLA) |
|---|---|
| `FRESH` | snapshot ≤ 1 business day |
| `WARNING` | snapshot > 1 business day |
| `STALE` | snapshot > 2 business days |
| `FAILED` | snapshot generation thất bại |
| `NO_DATA` | chưa có snapshot |

### CertStatus (ASSUMPTION)

> Research §6: CERT không phải metric chuẩn AR. **Không mock data.** Để TBD cho đến khi có formal definition.

Default: `TBD`

---

## Relationships

```
Company (root)
  └── AccountsReceivable
        ├── AROpenItem[] (GRAIN)
        │     └── Customer (dimension)
        ├── ARBuckets (5 bucket)
        ├── DSO (metric)
        ├── DSOSeries[] (24 kỳ)
        ├── OverdueRate
        └── CCC (consume DIO/DPO từ external domain)

AROpenItem ── uses ──→ CreditLimitStatus
AROpenItem ── snapshot ──→ DataFreshness
AccountsReceivable ── snapshot ──→ DataFreshness

APA-001 ── consume ──→ Credit Limit (APA-101 domain)
APA-001 ── consume ──→ DIO (Inventory domain) → CCC
APA-001 ── consume ──→ DPO (AP domain) → CCC
```

---

## Validation Rules

| Rule | Field | Logic | Severity |
|---|---|---|---|
| V-AR-001 | buckets | Σ(buckets) = totalReceivables (±1₫) | CRITICAL |
| V-AR-002 | dso_days | dso_days ≥ 0 | CRITICAL |
| V-AR-003 | overdue_rate | overdue_rate ∈ [0, 100] | CRITICAL |
| V-AR-004 | aging_bucket | bucket ∈ {CURRENT, PD1_30, PD31_60, PD61_90, PD90P} | CRITICAL |
| V-AR-005 | days_past_due | days_past_due = as_of_date − due_date; âm → hiển thị "—" | BUSINESS |
| V-AR-006 | credit_limit_status | OVER_LIMIT khi utilization ≥ 100% | CRITICAL |
| V-AR-007 | credit_limit_utilization_pct | open_amount / effective_limit × 100 | BUSINESS |
| V-AR-008 | dso | DSO = average_ar / net_credit_sales × days_in_period | BUSINESS |

---

## Derived Rules

| Rule | Formula | Domain |
|---|---|---|
| overdue_rate | overdue_receivables / total_receivables × 100 | OverdueRate VO |
| overdue_receivables | Σ(open_amount) WHERE days_past_due > 0 | Derived |
| utilization | open_amount / effective_credit_limit × 100 | Derived |
| ccc_days | dso_days + external_dio_days − external_dpo_days | CCC VO (consume external) |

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

Research §11: UI phải phân biệt `as_of_date` và `generated_at`.

| State | as_of vs generated | UI |
|---|---|---|
| FRESH | generated ≤ 1 business day after as_of | Không badge |
| WARNING | generated > 1 business day after as_of | Badge WARNING |
| STALE | generated > 2 business days after as_of | Badge STALE |
| FAILED | generation error | Badge FAILED |
| NO_DATA | no snapshot exists | Badge NO_DATA |

---

## Source of Truth

- **AR sub-ledger / Customer Ledger / Open Items** = source of truth cho AROpenItem
- **GL Receivables Control Account** = reconciliation với AR
- **Import (CSV/API)** = ingestion source, không trực tiếp vào APA-001
