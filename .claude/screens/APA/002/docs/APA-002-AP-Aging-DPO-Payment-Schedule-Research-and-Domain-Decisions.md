# APA-002 — AP Aging + DPO 24M + Payment Schedule
## Research nghiệp vụ, domain decision và câu trả lời cho các điểm cần làm rõ

**Ngày research:** 2026-09-27
**Màn hình:** APA-002
**Mục tiêu:** Phân tích phải trả, DPO 24 tháng, lịch thanh toán tuần, tiết kiệm chiết khấu sớm
**Phạm vi:** Accounts Payable / Treasury Management / Working Capital

---

# 0. Executive Decision

Sau khi đối chiếu Oracle Payables, SAP S/4HANA, Microsoft Dynamics 365 Finance và tài liệu KPI tài chính:

| # | Vấn đề | Quyết định đề xuất |
|---|---|---|
| 1 | Entity chính | **AP Open Item / Invoice** là grain; Supplier là dimension/grouping |
| 2 | DPO formula | `DPO = (Tổng AP / Doanh thu thuần) × Số ngày` — dùng Cost of Sales hoặc COGS làm denominator |
| 3 | Lịch thanh toán tuần | Các khoản có `dueDate` trong 7 ngày tới tính từ snapshot date |
| 4 | Chiết khấu sớm | `Tiết kiệm = Số tiền × % CK × (Ngày trả sớm / 365)` |
| 5 | CK sớm chỉ áp dụng với khoản có hợp đồng/tERM quy định % |
| 6 | DPO target | Target ≤ 30 ngày; >45 → cảnh báo |
| 7 | AP Aging buckets | Cùng 5 bucket như AR (CURRENT/PD1_30/PD31_60/PD61_90/PD90P) |
| 8 | CERT | Không phải metric chuẩn AP — CERT = TBD (đồng bộ APA-001) |
| 9 | Stale indicator | Phải có như APA-001 — data_freshness state |
| 10 | Không tạo lệnh chi | APA-002 chỉ feed CF-02, không phải payment execution |
| 11 | CCC | `CCC = DSO + DIO - DPO` — DPO là input, không phải output |
| 12 | AP vs AR | AR: tiền vào (collect); AP: tiền ra (pay). Ngược lại nhưng tương tự. |

---

# 1. Research Findings

## 1.1 DPO — Days Payable Outstanding

### Definition

DPO đo lường **số ngày trung bình** công ty mất để thanh toán các khoản phải trả cho nhà cung cấp.

### Formula

**Standard:**
```
DPO = (Accounts Payable / Cost of Sales) × Number of Days
```

**Phổ biến:**
```
DPO = (Accounts Payable / Revenue) × 365
```

**Công thức đầy đủ (monthly):**
```
Average AP = (Beginning AP + Ending AP) / 2
DPO = Average AP / Cost of Sales × Days in Period
```

> Oracle và SAP đều hỗ trợ DPO calculation trong AP analytics modules.
> Microsoft Dynamics 365 Finance tích hợp DPO trong Cash flow forecasting.

### DPO Interpretation

| DPO | Interpretation |
|---|---|
| Cao (60+) | Công ty giữ tiền lâu, có thể là chiến lược hoặc đang gặp khó khăn thanh toán |
| Thấp (15-) | Thanh toán nhanh, có thể đang bỏ lỡ chiết khấu sớm hoặc thiếu thanh khoản |
| Target | Thường 30-45 ngày tùy ngành; >45 ngày cần xem xét |

### Sources
- SAP Help Portal: AP Aging Report, DPO calculation
- Microsoft Dynamics 365 Finance: AP analytics, cash flow forecasting
- Oracle Payables: AP aging, DPO reporting

## 1.2 AP Aging Buckets

Tương tự AR Aging (APA-001), AP Aging chia các khoản phải trả theo số ngày quá hạn:

```
days_past_due = as_of_date - due_date
```

| Bucket | days_past_due | Mô tả |
|---|---|---|
| CURRENT | ≤ 0 | Trong hạn, chưa đến hạn thanh toán |
| PD1_30 | 1–30 | Đến hạn 1-30 ngày |
| PD31_60 | 31–60 | Đến hạn 31-60 ngày |
| PD61_90 | 61–90 | Đến hạn 61-90 ngày |
| PD90P | ≥ 91 | Quá hạn trên 90 ngày |

### Key Difference: AR vs AP

| Aspect | AR (APA-001) | AP (APA-002) |
|---|---|---|
| Question | "Khi nào KH trả tiền?" | "Khi nào công ty trả NCC?" |
| Goal | Thu tiền sớm | Trả tiền đúng hạn |
| DSO target | Thấp = tốt (thu nhanh) | Cao = tốt (giữ tiền lâu hơn) |
| CCC role | DSO is positive term | DPO is negative term |
| Discount | Early payment discount from customer | Early payment discount to supplier |

## 1.3 Payment Schedule

### Weekly Payment Schedule

Lịch thanh toán tuần hiển thị các khoản phải trả đến hạn trong 7 ngày tới:

```
Payment Schedule = {
    week: "2026-W26",
    asOf: "2026-06-30",
    items: [
        {
            supplierName: "NCC A",
            contractId: "HD-001",
            dueDate: "2026-07-03",
            amount: 500M VND,
            earlyDiscountPct: 2%,
            savingAmount: X M VND
        },
        ...
    ]
}
```

### Filter Logic

- Lịch mặc định: tuần hiện tại (hoặc week parameter)
- Click row → Xem chi tiết hợp đồng
- Feed → CF-02: gửi toàn bộ schedule data

## 1.4 Early Payment Discount

### Cash Discount Terms

Tiêu chuẩn thanh toán: **X/ Y net Z**
- **X**: % chiết khấu
- **Y**: Số ngày được hưởng chiết khấu
- **Z**: Số ngày thanh toán toàn bộ

Ví dụ: **2/10 net 30**
- Trả trong 10 ngày → được chiết khấu 2%
- Thanh toán toàn bộ trong 30 ngày
- Nếu trả ngày 10 → tiết kiệm = 2% × Số tiền

### Savings Calculation

```
Tiết kiệm CK sớm(khoản i) = Số tiền(i) × %CK(i) × Số ngày trả sớm / 365

Ví dụ:
- Số tiền: 1,000,000,000 VND (1 tỷ)
- % CK: 2%
- Ngày trả sớm: 20 ngày (trả ngày 10 thay vì ngày 30)

Tiết kiệm = 1,000,000,000 × 0.02 × (20/365)
           = 20,000,000 × 0.0548
           ≈ 1,096,000 VND
```

### Key Rules

1. **CK chỉ áp dụng với khoản có hợp đồng/tERM quy định %**
2. **Mô phỏng**: Không phải lệnh thanh toán thực tế
3. **Tiết kiệm = mô phỏng** — cho thấy tiềm năng tiết kiệm nếu trả sớm
4. **Đưa vào CF-02**: Gửi schedule data để lập kế hoạch dòng tiền

## 1.5 Feed to Cash Flow (CF-02)

APA-002 không tạo lệnh chi. Nó feed data vào CF-02:

```
APA-002 (AP Analysis)
    │
    ├── Payment Schedule → CF-02 (Cash Flow Forecast)
    │     └── Chi dự kiến = Tổng lịch thanh toán tuần
    │
    └── DPO trend → CF-02
          └── Ảnh hưởng đến CCC calculation
```

### Data Sent to CF-02

```json
{
  "source": "APA-002",
  "paymentSchedule": [
    {
      "supplierId": "...",
      "dueDate": "...",
      "amount": "...",
      "discountPct": "..."
    }
  ]
}
```

---

# 2. Questions & Answers

## Q1 — DPO formula nào?

**Baseline:**
```
DPO = (Tổng phải trả / Doanh thu thuần) × 365
```

**Monthly:**
```
DPO = Average AP / Cost of Sales × Days in Period
Average AP = (Beginning AP + Ending AP) / 2
```

> Không dùng `AP / Revenue × 365` cho từng tháng.
> Nên dùng Cost of Sales (COGS) làm denominator.

---

## Q2 — AP Aging khác AR Aging thế nào?

AR: "Khi nào KH trả tiền?" → Goal: thu nhanh → DSO thấp = tốt
AP: "Khi nào công ty trả NCC?" → Goal: trả đúng hạn → DPO cao = tốt (giữ tiền)

Nhưng cả hai đều dùng cùng bucket structure:
- CURRENT: chưa đến hạn
- PD1_30: 1-30 ngày
- PD31_60: 31-60 ngày
- PD61_90: 61-90 ngày
- PD90P: >90 ngày

---

## Q3 — Payment Schedule tính thế nào?

```
Payment Schedule = AP invoices WHERE dueDate ∈ [asOf, asOf + 7 days]
```

- Mặc định: tuần hiện tại
- Có thể filter theo tuần cụ thể
- Feed to CF-02: gửi schedule data

---

## Q4 — CK sớm tính thế nào?

```
Tiết kiệm CK sớm = Σ(Số tiền(i) × %CK(i) × Ngày trả sớm(i) / 365)
```

**Điều kiện:** Chỉ với khoản có `earlyDiscountPct > 0`

**Lưu ý:** Đây là mô phỏng, không phải lệnh thanh toán.

---

## Q5 — CERT trong AP?

Giống APA-001: CERT không phải metric chuẩn AP.
**CERT = TBD** cho đến khi có formal definition.

---

## Q6 — CCC với DPO?

```
CCC = DSO + DIO - DPO
```

DPO trong CCC là **negative term**:
- DPO cao → CCC thấp → tốt cho thanh khoản
- DPO thấp → CCC cao → thanh khoản bị strain

APA-002 consume DPO → tính CCC.

---

## Q7 — Stale snapshot?

Giống APA-001:
- `FRESH`: snapshot ≤ 1 business day
- `WARNING`: > 1 business day
- `STALE`: > 2 business days
- `FAILED`: generation error
- `NO_DATA`: no snapshot

---

## Q8 — Feed CF-02 như thế nào?

Không tạo lệnh chi. Chỉ gửi data:

```http
POST /api/apar/ap/feed-cf-forecast
Body: { companyId, paymentSchedule[] }
→ { success: boolean, cfScheduleId: string }
```

---

# 3. Domain Contract

## 3.1 AP Open Item

```typescript
interface APOpenItem {
  supplier_id: string
  supplier_name: string

  invoice_id: string
  invoice_number: string

  issue_date: Date
  due_date: Date
  as_of_date: Date

  original_amount: Money
  open_amount: Money

  days_past_due: number
  aging_bucket:
    | "CURRENT"
    | "PD1_30"
    | "PD31_60"
    | "PD61_90"
    | "PD90P"

  early_discount_pct: number | null
  early_discount_amount: Money | null

  payment_terms: string
  contract_id: string | null

  snapshot_at: DateTime
  data_freshness:
    | "FRESH"
    | "WARNING"
    | "STALE"
    | "FAILED"
    | "NO_DATA"
}
```

## 3.2 DPO 24M

```typescript
interface DPOPeriod {
  period: string           // "2026-06"
  period_start: Date
  period_end: Date
  days_in_period: number

  beginning_ap: Money
  ending_ap: Money
  average_ap: Money
  cost_of_sales: Money

  dpo_days: number

  delta_vs_previous_month: number | null
  delta_vs_same_month_last_year: number | null

  cert_status:
    | "UNVERIFIED"
    | "VERIFIED"
    | "PARTIALLY_VERIFIED"
    | "REJECTED"
    | "TBD"
}
```

## 3.3 Payment Schedule Item

```typescript
interface PaymentScheduleItem {
  id: string
  supplier_id: string
  supplier_name: string
  contract_id: string | null

  due_date: Date
  as_of_date: Date

  amount: Money

  payment_terms: string
  early_discount_pct: number | null
  early_discount_available: boolean

  saving_amount: Money | null  // mô phỏng
  days_to_early_discount: number | null

  is_past_due: boolean
  bucket: APBucketType

  data_freshness: DataFreshnessType
}
```

---

# 4. KPI Definitions

## Total AP

```
SUM(open_amount)
```

## DPO

```
Average AP / Cost of Sales × Days in Period
```

## Early Payment Savings

```
Σ(Amount × Discount% × Days Saved / 365)
WHERE early_discount_available = true
```

## Due in 7 Days

```
SUM(amount)
WHERE dueDate ∈ [asOf, asOf + 7 days]
```

---

# 5. Screen Contract

```
APA-002
│
├── KPI Strip
│   ├── Total AP
│   ├── DPO (Days Payable Outstanding)
│   ├── Early Payment Savings
│   └── Due in 7 Days
│
├── Bucket Filter
│   ├── All
│   ├── Current
│   ├── 1–30
│   ├── 31–60
│   ├── 61–90
│   └── >90
│
├── Payment Schedule (weekly)
│   ├── Supplier
│   ├── Contract
│   ├── Due Date
│   ├── Amount
│   ├── Early Discount %
│   └── Saving Amount
│
├── DPO 24M Table
│
├── Chart
│   ├── DPO line
│   └── AP Aging stacked (5 bucket)
│
└── Functions
    ├── Export Payment Schedule
    ├── Feed to CF-02 (simulate)
    ├── Explain DPO
    └── → DATA-04
```

---

# 6. Important Separation: AP vs AR

| Aspect | AR (APA-001) | AP (APA-002) |
|---|---|---|
| **Question** | "Khi nào KH trả tiền?" | "Khi nào công ty trả NCC?" |
| **Grain** | Invoice from customer | Invoice to supplier |
| **KPI** | DSO (Days Sales Outstanding) | DPO (Days Payable Outstanding) |
| **Goal** | Thu tiền sớm | Trả tiền đúng hạn + tối ưu CK |
| **DPO/DSO target** | DSO thấp = tốt | DPO cao = tốt (nhưng hợp lý) |
| **CCC role** | DSO là positive term | DPO là negative term |
| **Discount** | Early payment discount from KH | Early payment discount to supplier |
| **Feed to** | CF-02 (inflows) | CF-02 (outflows) |

---

# 7. Acceptance Criteria

### AC-01 — DPO Calculation

Given:
```
average AP = 100M
cost of sales = 120M
days = 30
```

Then:
```
DPO = 100 / 120 × 30
    = 25 days
```

### AC-02 — Early Payment Savings

Given:
```
amount = 1,000,000,000 VND
discount = 2%
days saved = 20
```

Then:
```
saving = 1,000,000,000 × 0.02 × 20/365
       = 1,096,000 VND
```

### AC-03 — Payment Schedule Filter

`Payment Schedule` must return:
```
WHERE dueDate ∈ [asOf, asOf + 7 days]
```

### AC-04 — AP Aging Buckets

Same as AR (APA-001):
```
CURRENT: dpd ≤ 0
PD1_30: 1 ≤ dpd ≤ 30
PD31_60: 31 ≤ dpd ≤ 60
PD61_90: 61 ≤ dpd ≤ 90
PD90P: dpd ≥ 91
```

### AC-05 — Feed CF-02

Feed must NOT create payment order. Only sends schedule data.

### AC-06 — Stale Snapshot

Same as APA-001: FRESH/WARNING/STALE/FAILED/NO_DATA.

### AC-07 — CERT = TBD

Do not mock CERT data.

---

# 8. Rules for Kilo/agent

```
Không được tự suy đoán các field sau nếu project không có source:

- CERT source
- Cost of Sales denominator
- Business-day calendar
- Holiday rule
- DPO target SLA
- Approval semantics cho CK sớm
- Payment execution
```

---

# 9. Sources

- SAP Help Portal: AP Aging Report, DPO calculation
  https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/48b1ed26c54c440abd913f4a174d7b4d/eb46c833e4b1490899304a4a8d95afc0.html
- Microsoft Dynamics 365 Finance: Accounts payable
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable
- SAP S/4HANA AP documentation
  https://help.sap.com/docs/SAP_S4HANA_2023/locations/all/s4xk_2023_100_add.html
