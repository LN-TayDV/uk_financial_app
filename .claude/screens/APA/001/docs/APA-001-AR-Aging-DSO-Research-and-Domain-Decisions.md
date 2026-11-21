# APA-001 — AR Aging + DSO 24M
## Research nghiệp vụ, domain decision và câu trả lời cho 12 điểm còn thiếu

**Ngày research:** 2026-09-27  
**Màn hình:** APA-001  
**Mục tiêu:** Phân tích phải thu theo tuổi nợ (AR Aging) + DSO 24 tháng  
**Phạm vi:** Accounts Receivable / Collections / Credit Management / Working Capital

---

# 0. Executive decision

Sau khi đối chiếu Oracle Receivables, SAP, Microsoft Dynamics 365 Finance và tài liệu KPI tài chính, baseline cho APA-001:

| # | Vấn đề | Quyết định đề xuất |
|---|---|---|
| 1 | Entity chính | **AR Open Item / Invoice** là grain của AR Aging Grid; Customer là dimension/grouping |
| 2 | `days_past_due` | `as_of_date - due_date`; không tự trừ weekend/holiday |
| 3 | `% HM` | `open_amount / effective_credit_limit × 100`; lấy hạn mức hiệu lực từ Credit Limit/Customer Credit domain |
| 4 | Dòng đỏ | Mặc định **over-limit (`% HM >= 100%`)**; overdue không đồng nghĩa over-limit |
| 5 | DSO | Baseline: `AR balance × days / credit sales`; với 24M nên tính từng tháng và giữ rõ denominator |
| 6 | `CERT` | **Không phải metric chuẩn** trong research; phải định nghĩa như field nội bộ hoặc đổi tên |
| 7 | CCC | `DSO + DIO - DPO`; DIO/DPO phải lấy từ Inventory/AP domain |
| 8 | Lọc quá hạn | Multi-select `PD1_30`, `PD31_60`, `PD61_90`, `PD90P`; bỏ CURRENT |
| 9 | Click row | AR Aging row → Invoice/Open Item Detail → Customer/Credit Detail |
| 10 | Nguồn dữ liệu | AR sub-ledger/open items là source of truth; GL dùng reconcile; import chỉ là ingestion nếu cần |
| 11 | Stale snapshot | Dựa trên `as_of_date`, `snapshot_at`, freshness SLA; daily system: >1 business day cảnh báo stale |
| 12 | Bucket cutoff | **Có thể cấu hình**; APA-001 dùng bộ 5 bucket hiện tại, configuration nằm ở setup riêng |

> Các quyết định trên là baseline thiết kế. Phần chưa có trong SPEC nội bộ phải ghi rõ `TBD`/`ASSUMPTION`, không được biến thành business fact.

---

# 1. Research findings

## 1.1 Oracle Receivables

Oracle định nghĩa aging bucket là các khoảng thời gian để review/report open receivables và cho phép custom bucket. Oracle mô tả trực tiếp:

```text
Days Past Due = Current Date - Due Date
```

Sau đó transaction được đưa vào bucket theo số ngày past due.

Nguồn:
- https://docs.oracle.com/cd/A60725_05/html/comnls/us/ar/collec02.htm
- https://docs.oracle.com/cd/A60725_05/html/comnls/us/ar/system08.htm
- https://docs.oracle.com/cd/E26401_01/doc.122/f10310/T447343T454903.htm

## 1.2 SAP

SAP Aging List cho phép xem overdue receivables theo customer dựa trên key date và aging periods. SAP cũng có AR Aging Report với key date và các lựa chọn baseline/due date.

Nguồn:
- https://help.sap.com/docs/PRODUCT_ID/2754875d2d2a403f95e58a41a9c7d6de/2c275d81722d101481b4fa2d932a8409.html
- https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/48b1ed26c54c440abd913f4a174d7b4d/eb46c833e4b1490899304a4a8d95afc0.html

## 1.3 Microsoft Dynamics 365 Finance

Customer Aging Report hỗ trợ `Aging as of`, `Balance as of`, Transaction/Due/Document date, aging period definition và transaction details. Dynamics còn có Aging Snapshot, tức aged balances được tính tại một point-in-time.

Nguồn:
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging-snapshot
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/tasks/review-collections-information

Business Central mô tả Aged Receivables dùng Customer, Customer Ledger Entry và Detailed Customer Ledger Entry; báo cáo có thể hiển thị tổng theo customer hoặc breakdown theo từng outstanding document.

Nguồn:
- https://learn.microsoft.com/en-gb/dynamics365/business-central/finance-powerbi-aged-receivables-back-dating
- https://learn.microsoft.com/en-gb/dynamics365/business-central/reports/report-120

---

# 2. Trả lời 12 câu hỏi

## Q1 — Entity chính là Invoice hay Customer?

### Quyết định

**Grain của AR Aging Grid là AR Open Item / Invoice. Customer là dimension/aggregation.**

Lý do: grid hiện có invoice, ngày phát hành, hạn thanh toán, còn nợ, days past due, bucket. Đây là các thuộc tính tự nhiên của open item.

```text
Customer
  └── AR Account
       ├── Open Item / Invoice
       │    ├── issue_date
       │    ├── due_date
       │    ├── open_amount
       │    ├── days_past_due
       │    └── aging_bucket
       └── Credit Limit
```

Có thể group theo customer:

```text
Customer A
  5 invoices
  Total AR = 1.2B
  Past Due = 400M
```

nhưng không thay grain detail row.

---

## Q2 — `days_past_due` tính thế nào?

### Baseline

```text
days_past_due = as_of_date - due_date
```

Ví dụ `as_of=2026-09-27`, `due_date=2026-09-20` → 7 ngày.

Oracle dùng đúng mô hình Current Date - Due Date. Các ERP cũng cho phép chọn due date/transaction date/document date làm cơ sở aging.

### Weekend/holiday

**Không tự trừ weekend/holiday.** Aging calendar-day là baseline. Business-day aging chỉ được áp dụng nếu project có business calendar/holiday rule rõ ràng.

Không được tự biến 7 calendar days thành 5 working days.

---

## Q3 — `% HM` lấy từ đâu?

Nếu `% HM` là mức sử dụng hạn mức:

```text
% HM = open_amount / effective_credit_limit × 100
```

Ví dụ:

```text
Open AR = 80B
Limit   = 100B
% HM    = 80%
```

Nguồn hạn mức nên là Credit Account/Credit Limit domain, không hard-code trong APA-001.

DTO nên có:

```text
credit_limit
credit_limit_used
credit_limit_utilization_pct
credit_limit_status
```

Nếu có shared/group limit, phải có business rule riêng xác định denominator là individual limit, group limit hay effective limit.

---

## Q4 — Dòng đỏ khi nào?

Không đồng nhất overdue với over-limit.

```text
AGING STATUS
  Current / 1-30 / 31-60 / 61-90 / >90

CREDIT STATUS
  Within Limit / Near Limit / Over Limit
```

Baseline cho full-row red:

```text
credit_limit_utilization_pct >= 100%
```

→ `OVER_LIMIT`.

Có thể có warning 80/90%, nhưng đây là configuration chứ không phải chuẩn kế toán.

`PD90P` nên được thể hiện bằng bucket/status emphasis, không tự động làm cả row đỏ.

---

## Q5 — DSO công thức gì?

Không có một công thức DSO duy nhất. Oracle mô tả aggregate DSO:

```text
DSO = Ending AR × Number of Days / Credit Sales
```

Oracle CFO KPI cũng mô tả dạng:

```text
DSO = Average AR / Credit Sales × Number of Days
```

Nguồn:
- https://docs.oracle.com/en/cloud/saas/financials/25d/faofc/days-sales-outstanding.html
- https://www.oracle.com/vn/erp/cfo/cfo-kpis/
- https://docs.oracle.com/cd/E56931_01/trans/fin/F73458-01/using-receivables-credit-to-cash.pdf

### Baseline cho bảng DSO 24M

Nên dùng monthly DSO:

```text
Average AR = (Beginning AR + Ending AR) / 2

DSO = Average AR / Net Credit Sales × Days in Period
```

Không mặc định dùng `AR / Revenue × 365` cho từng tháng.

Ví dụ:

```text
Average AR       95B
Credit Sales    120B
Days              30

DSO = 95 / 120 × 30
    = 23.75 days
```

### DSO row model

```text
period
period_start
period_end
days_in_period
beginning_ar
ending_ar
average_ar
net_credit_sales
dso_days
delta_vs_previous_month
delta_vs_same_month_last_year
cert_status
```

---

## Q6 — `CERT` là gì?

### Research finding

**CERT không phải metric chuẩn phổ biến của AR Aging/DSO trong các nguồn SAP, Oracle, Microsoft được khảo sát.**

Không nên tự kết luận `CERT = Đã chứng thực` chỉ từ tên cột.

Nếu CERT thực sự là data certification của project, nên model:

```text
cert_status:
  UNVERIFIED
  VERIFIED
  PARTIALLY_VERIFIED
  REJECTED
```

Có thể bổ sung:

```text
certified_at
certified_by
certification_source
certification_version
```

Nếu chưa có nghiệp vụ: **CERT = TBD** và không mock dữ liệu.

---

## Q7 — CCC công thức?

Standard working-capital formula:

```text
CCC = DSO + DIO - DPO
```

Trong đó:

```text
DSO = Accounts Receivable
DIO = Inventory
DPO = Accounts Payable
```

APA-001 chỉ sở hữu AR nên không được tự suy ra DIO/DPO từ AR.

```text
AR Domain        → DSO
Inventory Domain → DIO
AP Domain        → DPO
                     ↓
              Working Capital
                     ↓
                    CCC
```

CCC trong APA-001 nên consume ba metric đã được chuẩn hóa từ các domain khác.

---

## Q8 — “Lọc quá hạn” là filter thế nào?

`Lọc quá hạn` nên là shortcut filter cho:

```text
PD1_30
PD31_60
PD61_90
PD90P
```

Không gồm `CURRENT`.

Nên hỗ trợ multi-select:

```text
☐ CURRENT
☑ 1–30
☑ 31–60
☑ 61–90
☑ >90
```

Shortcut chỉ thay đổi filter state, không tạo query semantics khác:

```text
aging_bucket IN (
  PD1_30,
  PD31_60,
  PD61_90,
  PD90P
)
```

---

## Q9 — Click 1 row đi đâu?

Recommended drill-down:

```text
APA-001
  ↓
AR Aging Row
  ↓
Invoice / Open Item Detail
  ├── Invoice
  ├── Customer
  ├── Due Date
  ├── Original Amount
  ├── Open Amount
  ├── Payment History
  ├── Adjustments
  └── Credit Limit
          ↓
    Credit Account / APA-101
```

Nếu row được group theo customer, click customer row → Customer AR/Credit Detail.

Không nên chỉ mở một modal nông nếu user cần điều tra invoice.

---

## Q10 — Nguồn dữ liệu AR?

### Source of truth

**AR sub-ledger / Customer Ledger / Open Items.**

Business Central xác nhận Aged Receivables sử dụng Customer, Customer Ledger Entry và Detailed Customer Ledger Entry.

### GL

GL nên dùng để reconciliation:

```text
AR Subledger ↔ GL Receivables Control Account
```

Không nên dùng GL aggregate làm nguồn duy nhất cho invoice-level aging.

### Import

CSV/Excel/API có thể là ingestion source:

```text
External source
   ↓
Ingestion
   ↓
Canonical AR model
   ↓
Aging engine
```

Không để APA-001 phụ thuộc trực tiếp vào file import.

---

## Q11 — Stale snapshot khi nào?

Dynamics 365 có khái niệm aging snapshot: aged balances được tính tại một point-in-time và được dùng cho các màn hình/report.

Nguồn:
https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-aging-snapshot

APA-001 phải phân biệt:

```text
as_of_date
```

với:

```text
generated_at
```

Ví dụ:

```text
As of:     2026-09-27 00:00
Generated: 2026-09-27 06:15
```

### Recommended daily SLA

Đây là product SLA, không phải chuẩn kế toán:

```text
Fresh    <= 1 business day
Warning  > 1 business day
Stale    > 2 business days
```

State:

```text
FRESH
WARNING
STALE
FAILED
NO_DATA
```

UI nên hiển thị `As of` và `Updated/Generated`.

---

## Q12 — Bucket cutoff có thể sửa không?

**Có thể cấu hình ở domain/setup.**

Oracle cho phép customize aging buckets; Dynamics có Aging Period Definitions.

Nguồn:
- https://docs.oracle.com/cd/A60725_05/html/comnls/us/ar/system08.htm
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/tasks/set-up-accounts-receivable-aging-information

Nhưng nếu SPEC APA-001 đã quy định 5 bucket chuẩn thì APA-001 không nên cho sửa inline.

Kiến trúc:

```text
APA-001
  └── consumes active aging definition

AR Configuration
  └── Aging Period Definition
       ├── CURRENT
       ├── PD1_30
       ├── PD31_60
       ├── PD61_90
       └── PD90P
```

Nếu cutoff thay đổi, phải version/configure definition để không phá historical comparison, chart và API semantics.

---

# 3. Domain contract đề xuất

## 3.1 AR Aging Row

```typescript
type ARAgingRow = {
  customer_id: string
  customer_name: string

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

  credit_limit: Money | null
  credit_limit_utilization_pct: number | null
  credit_limit_status:
    | "WITHIN_LIMIT"
    | "NEAR_LIMIT"
    | "OVER_LIMIT"
    | "UNKNOWN"

  snapshot_at: Date
  data_freshness:
    | "FRESH"
    | "WARNING"
    | "STALE"
    | "FAILED"
    | "NO_DATA"
}
```

## 3.2 DSO 24M

```typescript
type DSOPeriod = {
  period: string
  period_start: Date
  period_end: Date
  days_in_period: number

  beginning_ar: Money
  ending_ar: Money
  average_ar: Money
  net_credit_sales: Money

  dso_days: number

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

---

# 4. KPI definitions

## Total AR

```text
SUM(open_amount)
```
trên tập transaction hợp lệ tại `as_of_date`.

## Past Due AR

```text
SUM(open_amount)
WHERE days_past_due > 0
```

## Past Due %

```text
Past Due AR / Total AR × 100
```

## Credit Limit Utilization

```text
Open AR / Effective Credit Limit × 100
```

## DSO

```text
Average AR / Net Credit Sales × Days in Period
```

## CCC

```text
DSO + DIO - DPO
```

---

# 5. Five-bucket contract của APA-001

```text
CURRENT
  days_past_due <= 0

PD1_30
  1 <= days_past_due <= 30

PD31_60
  31 <= days_past_due <= 60

PD61_90
  61 <= days_past_due <= 90

PD90P
  days_past_due >= 91
```

Đây là **product definition của APA-001**, không phải tuyên bố đây là một chuẩn kế toán bắt buộc.

---

# 6. Screen/data architecture

```text
ERP / Billing
     ↓
AR Subledger
     ├── Invoice
     ├── Payment
     ├── Credit Memo
     ├── Adjustment
     └── Open Amount
     ↓
AR Aging Engine
     ├── As-of Date
     ├── Due Date
     ├── Days Past Due
     └── Aging Bucket
     ↓
     ├──────────────→ Credit Domain
     │                    └── Effective Credit Limit
     ↓
APA-001
     ├── KPI Strip
     ├── Aging Grid
     ├── DSO 24M
     └── Chart
```

---

# 7. APA-001 screen contract

```text
APA-001
│
├── KPI Strip
│   ├── Total AR
│   ├── Past Due %
│   ├── DSO
│   └── CCC
│
├── Bucket Filter
│   ├── All
│   ├── Current
│   ├── 1–30
│   ├── 31–60
│   ├── 61–90
│   └── >90
│
├── AR Aging Grid
│
├── DSO 24M Table
│
├── Chart
│   ├── Aging stacked
│   └── DSO line
│
└── Functions
    ├── Export Excel
    ├── Filter Overdue
    ├── DSO Help
    └── → CF-02
```

### Grid

| Column | Grain | Source |
|---|---|---|
| Customer | Customer | Customer domain |
| Invoice | Open item | AR subledger |
| Issue Date | Open item | AR |
| Due Date | Open item | AR/payment terms |
| Open Amount | Open item | AR subledger |
| Days Past Due | Derived | as_of - due |
| Bucket | Derived/config | Aging Definition |
| Credit Limit | Customer/account | Credit domain |
| % HM | Derived | Open AR / effective limit |
| Status | Derived | Credit rule |

---

# 8. Important separation: AR Aging vs Credit Limit

Hai domain liên quan nhưng không nên nhập thành một domain:

```text
AR AGING
  What is unpaid?
  How old is it?
  Which bucket?

CREDIT LIMIT
  How much credit is allowed?
  How much is used?
  Is customer over limit?
```

APA-001 nên **consume** Credit Limit data; không sở hữu credit-limit master data.

Nếu APA-101 là Credit Limit domain:

```text
APA-001
  └── read → APA-101 / Credit Account domain
```

---

# 9. Acceptance criteria

### AC-01 — Aging

Given:

```text
as_of = 2026-09-27
due = 2026-08-20
```

Then:

```text
days_past_due = 38
bucket = PD31_60
```

### AC-02 — Current

Given:

```text
due = 2026-09-30
as_of = 2026-09-27
```

Then:

```text
days_past_due = -3
bucket = CURRENT
```

### AC-03 — Credit utilization

Given:

```text
open AR = 120M
effective limit = 100M
```

Then:

```text
utilization = 120%
status = OVER_LIMIT
```

### AC-04 — Overdue but within limit

Given:

```text
days_past_due = 45
utilization = 60%
```

Then:

```text
bucket = PD31_60
credit status = WITHIN_LIMIT
```

Không được đánh dấu OVER_LIMIT.

### AC-05 — DSO

Given:

```text
average AR = 95M
credit sales = 120M
days = 30
```

Then:

```text
DSO = 23.75
```

### AC-06 — Overdue filter

`OVERDUE` phải trả về:

```text
PD1_30
PD31_60
PD61_90
PD90P
```

và không có `CURRENT`.

### AC-07 — Snapshot

UI phải phân biệt:

```text
As of
Generated at
```

### AC-08 — Unknown CERT

Nếu CERT chưa có source:

```text
TBD
```

không mock giá trị.

---

# 10. Recommended SPEC additions

Có thể đưa nguyên khối sau vào `APA-001/SPEC.md`:

```text
### Domain grain
The AR Aging Grid is invoice/open-item grain. Customer is a dimension and aggregation level.

### Aging calculation
days_past_due = as_of_date - due_date
Calendar days are used by default. Business-day adjustment requires an explicit calendar rule.

### Aging buckets
CURRENT: days_past_due <= 0
PD1_30: 1..30
PD31_60: 31..60
PD61_90: 61..90
PD90P: >= 91

### Credit utilization
credit_limit_utilization_pct = open_amount / effective_credit_limit * 100
OVER_LIMIT when utilization >= 100%.

### DSO
Monthly DSO = average_AR / net_credit_sales * days_in_period

### CCC
CCC = DSO + DIO - DPO
DIO and DPO are external domain inputs.

### Snapshot
The screen must expose as_of_date, generated_at and freshness status.

### Data source
AR subledger/open items are the source of truth. GL is used for reconciliation.

### CERT
CERT is project-specific and must remain TBD until formally defined.

### Bucket configuration
The five APA-001 buckets are the active product definition. Bucket configuration belongs to a separate setup domain.
```

---

# 11. Rules for Kilo/agent

Không được tự suy đoán các field sau nếu project không có source:

```text
CERT
Credit Limit source
Business-day calendar
Holiday rule
DSO denominator
CCC source
Stale SLA
Approval semantics
Group credit limit behavior
```

Nếu chưa có source:

```text
TBD
```

hoặc:

```text
ASSUMPTION
```

phải được ghi rõ.

---

# 12. Decision table

| Question | Answer |
|---|---|
| Main entity? | AR Open Item / Invoice |
| Customer? | Dimension / aggregation |
| Days past due? | `as_of_date - due_date` |
| Weekend subtraction? | No, unless explicit business-day rule |
| %HM? | `open_amount / effective_credit_limit × 100` |
| %HM source? | Credit Limit / Credit Account domain |
| Red row? | Default: `utilization >= 100%` |
| Overdue = red? | No |
| DSO? | `average_AR / credit_sales × days` recommended monthly |
| 24M? | 24 monthly periods |
| CERT? | Project-specific / TBD; not standard AR metric |
| CCC? | `DSO + DIO - DPO` |
| DIO source? | Inventory domain |
| DPO source? | AP domain |
| Overdue filter? | Multi-select PD buckets |
| Row click? | Invoice/Open Item Detail |
| AR source? | AR subledger/open items |
| GL? | Reconciliation/control |
| Import? | Ingestion source only |
| Stale? | Snapshot freshness policy |
| Bucket editable? | Yes at configuration layer; not inline APA-001 |
| APA-001 bucket? | Fixed active 5-bucket definition |

---

# 13. Final conclusion

APA-001 nên được xem là:

> **AR Aging & Collection Performance Analysis**

chứ không chỉ là bảng invoice.

Nó có ba domain dữ liệu chính:

```text
AR OPEN ITEMS
    ↓
AGING

CREDIT LIMIT
    ↓
UTILIZATION

SALES + AR HISTORY
    ↓
DSO
```

và CCC là metric hợp nhất:

```text
AR → DSO
Inventory → DIO
AP → DPO

DSO + DIO - DPO
       ↓
      CCC
```

Điểm quan trọng nhất cho implementation:

**Không để frontend/agent tự suy đoán business rule.**

Mỗi metric phải có:

```text
Definition
Formula
Source
Grain
As-of date
Freshness
Unit
Null behavior
Edge cases
```

Đây là điều kiện để APA-001 nối được với APA-101/Credit Limit và các màn hình finance khác mà không tạo ra các con số “đúng UI nhưng sai domain”.
