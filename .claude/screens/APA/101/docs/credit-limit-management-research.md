# Nghiên cứu tổng hợp — Cấu hình hạn mức tín dụng (Credit Limit Management)

> **Mục tiêu:** Tổng hợp research về nghiệp vụ, information architecture, màn hình UI/UX và workflow cho module **Cấu hình hạn mức tín dụng / Credit Limit Management**.
>
> **Phạm vi:** Enterprise finance / credit management / receivables / banking-risk patterns. Tài liệu này dùng làm cơ sở thiết kế màn hình và quy trình, không phải đặc tả triển khai của một sản phẩm cụ thể.
>
> **Ngày research:** 2026-09-27

---

## 1. Executive summary

Không nên thiết kế “Cấu hình hạn mức tín dụng” thành một form duy nhất.

Qua đối chiếu SAP Credit Management, Microsoft Dynamics 365 Finance, Oracle Financial Services và các nguyên tắc quản trị credit/counterparty risk, module thực tế có nhiều lớp:

```text
CREDIT LIMIT MANAGEMENT
│
├── Overview / Dashboard
│
├── Credit Limits
│   ├── List
│   ├── Detail
│   ├── Create / Edit
│   └── Effective / Expiry
│
├── Customer / Account
│   ├── Credit profile
│   ├── Individual limit
│   ├── Group limit
│   ├── Utilization
│   └── Exposure
│
├── Limit Requests
│   ├── New request
│   ├── Open requests
│   ├── Detail
│   └── Approval
│
├── Rules
│   ├── Limit calculation
│   ├── Blocking / threshold
│   ├── Risk-based rules
│   └── Approval hierarchy
│
├── Monitoring
│   ├── Limit utilization
│   ├── Exposure
│   ├── Over-limit
│   ├── Expiring limits
│   └── Early warning
│
└── Audit / History
    ├── Change history
    ├── Approval history
    └── Decision evidence
```

**Kết luận thiết kế quan trọng:**

1. Phải phân biệt **Credit Limit**, **Effective/Total Credit Limit**, **Utilization**, **Exposure**, **Available Credit**.
2. Phải hỗ trợ **individual limit** và trong trường hợp nghiệp vụ cần, **group/shared limit**.
3. Phải có **temporary limit** với thời gian hiệu lực riêng.
4. Thay đổi hạn mức quan trọng nên đi qua **Request → Review → Approval → Apply/Post** thay vì sửa trực tiếp không kiểm soát.
5. Hệ thống cần lưu **last review / next review / expiry**.
6. Rule phải tách khỏi master data: threshold, blocking, risk group, approval hierarchy.
7. Dashboard nên ưu tiên **limit utilization / exposure / over-limit / upcoming expiry / pending approval**.
8. Mọi thay đổi quan trọng cần audit trail.
9. Với hệ thống lớn, cần hỗ trợ filter/view có thể lưu và role-based workflow.
10. UI nên cho phép xử lý nhanh từ list, nhưng detail phải đủ dữ liệu để ra quyết định.

---

# 2. Research sources

## 2.1 SAP S/4HANA Credit Management

### Manage Credit Limit Requests

SAP có ứng dụng riêng **Manage Credit Limit Requests** để hiển thị, duy trì và thay đổi các yêu cầu hạn mức. Ứng dụng sử dụng dữ liệu hiện tại từ credit management để hỗ trợ đánh giá yêu cầu.

Nguồn:
- SAP Help — Manage Credit Limit Requests
- SAP Help — Credit Limit Request
- SAP Help — Recommended Filter Settings for Manage Credit Limit Requests

Điểm đáng chú ý:

- Có danh sách request.
- Có Open / Closed / All requests.
- Có **My Open Credit Limit Requests**.
- Có thể lọc theo vai trò người dùng.
- Có thể hiển thị Current Approval Level và My Roles.
- Có thể lưu filter view.
- Có thể lưu table view.
- Có thể đặt view làm mặc định.
- Có thể lưu view thành tile.

### Manage Credit Accounts

SAP có màn hình **Manage Credit Accounts** cho credit profile của business partner.

Thông tin quan trọng:

- Credit data của business partner.
- Scoring.
- Credit segments.
- Blocked sales documents.
- Credit limit requests.
- Credit exposure.
- Credit limit utilization.
- Drill-down từ business partner → credit segment → credit-relevant data → documents.

Đây là pattern rất quan trọng cho màn hình **Credit Account Detail**.

### Credit Cases

SAP còn có **Manage Credit Cases**, trong đó một credit case có thể chứa:

- Business partner / credit profile.
- Status.
- Organizational data.
- Documents.
- Orders.
- Notes.
- Inbox.
- History.
- Processor.

Điều này cho thấy credit decision không chỉ là một con số; nó có thể là một **case cần evidence + workflow + history**.

### Approval hierarchy

SAP cho phép định nghĩa approval hierarchy cho credit limit request theo:

- Credit segment.
- Open credit amount.
- Document type.
- Thứ tự approver.

Nếu một approver reject thì request có thể kết thúc và các bước sau bị bỏ qua.

---

## 2.2 Microsoft Dynamics 365 Finance

### Credit limit adjustment

Dynamics 365 cho phép credit manager:

- Thay đổi credit limit.
- Tạo temporary credit limit.
- Thay đổi expiry date.
- Điều chỉnh một customer.
- Điều chỉnh customer credit group.
- Generate adjustment từ existing customer.
- Generate automatic credit limits.
- Submit workflow approval.
- Post adjustment.

Một adjustment có thể có:

- Adjustment number.
- Adjustment type.
- Description.
- Customer / customer group.
- Current credit limit.
- New credit limit.
- Expiration date.
- Approval status.

### Automatic calculation

Dynamics hỗ trợ tạo adjustment dựa trên:

- Fixed value.
- Percentage.
- Rounding.
- Absolute date.
- Relative date.
- Customer filters.
- Risk group / risk score.

Đây là pattern cho **Rule-based Limit Configuration**.

### Customer credit information

Customer credit profile có thể bao gồm:

- Unlimited credit limit.
- Exclude from credit management.
- Credit management group.
- Credit limit.
- Last review date.
- Next scheduled review date.
- Eligible credit limit.
- Eligible credit limit currency.
- Eligible credit limit date.
- Credit account status.
- Status reason.
- Temporary credit limit.
- Insurance / guarantees.
- Total credit limit.

Đặc biệt:

```text
Total / Effective Credit Limit
    =
    Base Credit Limit
    + Temporary / permitted adjustments
    + eligible insurance / guarantee contribution
    - relevant exposure / adjustments
```

Công thức thực tế tùy cấu hình; UI không nên giả định một công thức duy nhất.

### Credit group

Dynamics hỗ trợ **Customer Credit Groups**:

```text
Credit Group
├── Group ID
├── Description
├── Shared Credit Limit
├── Currency
├── Expiration
└── Members
    ├── Customer A
    ├── Customer B
    └── Customer C
```

Hệ thống có thể kiểm tra group limit trước individual limit.

Đây là lý do UI phải phân biệt:

- Individual limit.
- Group/shared limit.
- Effective limit.

### Blocking rules

Dynamics hỗ trợ blocking rules dựa trên:

- Credit limit used.
- Customer / group / all.
- Risk group.
- Blocking / exclusion.
- Threshold remaining.
- Credit management checkpoints.

Vì vậy một màn hình **Limit Rules** không chỉ là “nếu > limit thì block”.

---

# 3. Risk-management research

## 3.1 Basel / BIS — Counterparty Credit Risk

Nguyên tắc quản trị rủi ro tín dụng đối tác nhấn mạnh:

- Limit framework phải kiểm soát exposure.
- Theo dõi ở cấp counterparty.
- Theo dõi ở cấp aggregate portfolio.
- Không nên phụ thuộc vào một metric duy nhất.
- Có thể cần current/recent exposure và stressed exposure.
- Theo dõi concentration.
- Theo dõi maturity structure.
- Theo dõi exposure thường xuyên.
- Với exposure quan trọng, nên có khả năng đánh giá tác động intraday.
- Có early-warning indicators.
- Có chiến lược xử lý khi limit bị breach.
- Dữ liệu phải kịp thời, chính xác và đáng tin cậy.

### Implication cho UI

Dashboard không nên chỉ có:

```text
Credit Limit = 100
```

Mà nên có:

```text
Limit
Used
Available
Utilization %
Exposure
Potential / stressed exposure (nếu domain cần)
Threshold
Status
Days to expiry
Early warning
```

---

# 4. Core domain model

## 4.1 Các khái niệm phải phân biệt

| Khái niệm | Ý nghĩa |
|---|---|
| Credit Limit | Hạn mức được cấp |
| Temporary Credit Limit | Hạn mức tạm thời |
| Effective Limit | Hạn mức thực tế được áp dụng |
| Group Limit | Hạn mức dùng chung cho group |
| Eligible Limit | Hạn mức tối đa có thể cấp theo review/risk assessment |
| Utilization | Phần hạn mức đã sử dụng |
| Exposure | Mức rủi ro/exposure hiện tại |
| Available Credit | Phần còn có thể sử dụng |
| Threshold | Ngưỡng cảnh báo/block |
| Over-limit | Đã vượt hạn mức |
| Expiry | Ngày hết hiệu lực |
| Review Date | Ngày review |
| Approval Status | Trạng thái phê duyệt |
| Risk Score | Điểm/risk classification |
| Credit Segment | Phân đoạn quản lý tín dụng |
| Credit Group | Nhóm dùng chung hoặc được quản lý cùng hạn mức |

---

# 5. Information architecture đề xuất

## Level 1 — Overview

```text
Credit Management
│
├── Dashboard
├── Credit Limits
├── Credit Accounts
├── Limit Requests
├── Limit Rules
├── Monitoring
└── Audit
```

## Level 2 — Credit Limits

```text
Credit Limits
│
├── All Limits
├── Active
├── Expiring
├── Temporary
├── Over Limit
└── Pending Change
```

## Level 2 — Credit Accounts

```text
Credit Accounts
│
├── Customer
├── Account
├── Credit Profile
├── Credit Segment
└── Credit Group
```

---

# 6. Bộ màn hình hoàn chỉnh

## Screen 01 — Credit Limit Dashboard

### Mục đích

Tổng quan tình trạng hạn mức toàn hệ thống.

### KPI

```text
Total Credit Limit
Total Used
Available Credit
Utilization %
Total Exposure
Over-limit Accounts
Pending Requests
Expiring Soon
```

### Các widget

1. Credit limit vs used.
2. Utilization by customer group.
3. Utilization by risk group.
4. Over-limit customers.
5. Pending approval.
6. Expiring limits.
7. High-utilization accounts.
8. Exposure trend.

### Hành động

- View all.
- View over-limit.
- View pending.
- Create request.
- Export.

---

# 7. Screen 02 — Credit Limit List

Đây là màn hình operational chính.

## Filter

- Customer.
- Account.
- Credit group.
- Credit segment.
- Risk group.
- Currency.
- Status.
- Utilization range.
- Expiry date.
- Review date.
- Approval status.
- Limit type.

## Table

| Column | Mục đích |
|---|---|
| Customer | Đối tượng |
| Account | Tài khoản |
| Credit Group | Nhóm |
| Limit | Hạn mức |
| Used | Đã dùng |
| Available | Còn lại |
| Utilization | % sử dụng |
| Exposure | Exposure |
| Risk | Risk |
| Status | Trạng thái |
| Expiry | Hết hạn |
| Next Review | Review tiếp |
| Action | Thao tác |

## UX pattern

Cho phép:

- Save filter.
- Save table view.
- Sort.
- Column personalization.
- Bulk select.
- Bulk action.
- Export.
- Drill-down.

---

# 8. Screen 03 — Credit Limit Detail

Đây là màn hình quan trọng nhất.

## Header

```text
Customer / Account
Credit Status
Risk Rating
Current Effective Limit
Utilization
Available
```

## Suggested layout

```text
┌───────────────────────────────────────────────────┐
│ Customer ABC                    [Active]          │
│ Risk: A              Segment: Corporate           │
├───────────────────────────────────────────────────┤
│ Limit       Used       Available      Utilization │
│ 100B        62B        38B            62%         │
├───────────────────────────────────────────────────┤
│ CREDIT LIMIT                                      │
│ Base Limit              100B                      │
│ Temporary Limit          20B                      │
│ Group Limit             150B                      │
│ Effective Limit         120B                      │
│ Expiry              31/12/2026                    │
│ Next Review          15/11/2026                   │
├───────────────────────────────────────────────────┤
│ EXPOSURE                                           │
│ Current Exposure         ...                       │
│ Overdue                  ...                       │
│ Open Orders              ...                       │
│ Guarantees / Insurance   ...                       │
├───────────────────────────────────────────────────┤
│ REQUESTS | RULES | HISTORY | DOCUMENTS            │
└───────────────────────────────────────────────────┘
```

---

# 9. Screen 04 — Create / Edit Credit Limit

## Sections

### Basic

- Customer / Account.
- Credit segment.
- Credit group.
- Currency.
- Limit type.

### Amount

- Current limit.
- New limit.
- Eligible limit.
- Effective limit.

### Validity

- Effective from.
- Effective to.
- Review date.
- Next review date.

### Risk

- Risk group.
- Risk score.
- Credit rating.

### Control

- Manual edit allowed.
- Blocking enabled.
- Warning threshold.
- Approval required.

### Evidence

- Reason.
- Notes.
- Attachments.
- Supporting documents.

---

# 10. Screen 05 — Temporary Credit Limit

Không nên gộp temporary limit vào một input đơn giản.

```text
Temporary Credit Limit
│
├── Base Limit
├── Temporary Increase
├── Effective From
├── Effective To
├── Reason
├── Approval
└── Status
```

### UI

Hiển thị rõ:

```text
Base limit                 100B
Temporary increase          20B
Effective limit             120B

Valid from             01/10/2026
Valid to               31/10/2026
Remaining              34 days
```

---

# 11. Screen 06 — Credit Group Configuration

## Fields

- Group ID.
- Group name.
- Description.
- Shared limit.
- Currency.
- Expiry.
- Members.

## Detail

```text
GROUP: ACME GROUP

Shared Limit       500B
Used               312B
Available          188B
Utilization         62.4%

Members
────────────────────────────────
Company A           120B
Company B           180B
Company C           200B
```

## Cần thể hiện

```text
Group Limit
     ↓
Individual Limit
     ↓
Effective Limit
     ↓
Available
```

Không nên để user phải tự suy luận.

---

# 12. Screen 07 — Credit Limit Request List

Pattern theo SAP:

```text
My Open Requests
Open Requests
Closed Requests
All Requests
```

### Table

| Request | Customer | Current | Requested | Delta | Risk | Level | Status |
|---|---|---:|---:|---:|---|---|---|

### Filters

- My requests.
- My approval.
- Status.
- Customer.
- Risk.
- Amount.
- Date.
- Approval level.

---

# 13. Screen 08 — Credit Limit Request Detail

Đây là **decision screen**, không chỉ là form.

## Header

```text
REQUEST CL-2026-00125
Status: Pending Approval
Approval Level: 2 / 3
```

## Comparison

```text
Current Limit       Requested Limit
100B                150B

+50B
+50%
```

## Risk impact

```text
Current utilization
Projected utilization
Current exposure
Projected exposure
Risk rating
Available credit
```

## Evidence

- Reason.
- Customer information.
- Payment history.
- Exposure.
- Documents.
- Notes.

## Actions

```text
Approve
Reject
Request Changes
Delegate
```

---

# 14. Screen 09 — Approval Workbench

Mục tiêu: approver xử lý nhiều request nhanh.

```text
┌────────────────────────────────────────────┐
│ Pending Credit Limit Approvals              │
├────────────────────────────────────────────┤
│ Request | Customer | Amount | Risk | Age   │
├────────────────────────────────────────────┤
│ CL-001  | ABC      | +50B   | A    | 2d    │
│ CL-002  | XYZ      | +10B   | B    | 1d    │
└────────────────────────────────────────────┘
```

Có thể mở detail side panel để review nhanh.

---

# 15. Screen 10 — Limit Rules

## Rule categories

### Eligibility

Ai được cấp hạn mức?

### Calculation

Hạn mức được tính thế nào?

### Threshold

Khi nào warning?

### Blocking

Khi nào block?

### Risk

Risk group ảnh hưởng thế nào?

### Approval

Mức tăng bao nhiêu cần cấp nào duyệt?

Ví dụ:

```text
IF requested increase > 20%
THEN Approval Level = 2

IF utilization > 90%
THEN Warning

IF utilization > 100%
THEN Block
```

---

# 16. Screen 11 — Approval Hierarchy

```text
Request
   │
   ├── <= 10B
   │      └── Credit Officer
   │
   ├── 10B–50B
   │      ├── Credit Manager
   │      └── Risk Manager
   │
   └── > 50B
          ├── Credit Manager
          ├── Risk Manager
          └── Senior Approval
```

Rule thực tế có thể dựa trên:

- Amount.
- Credit segment.
- Risk group.
- Document type.
- Customer type.
- Exposure.

---

# 17. Screen 12 — Monitoring / Credit Exposure

Đây là màn hình monitoring chứ không phải configuration.

## KPI

```text
Total Exposure
Total Limits
Utilization
Over Limit
Near Limit
Past Due
High Risk
```

## Charts

- Limit vs exposure.
- Utilization trend.
- Exposure by segment.
- Exposure by risk.
- Exposure by customer group.
- Top concentration.
- Over-limit trend.

---

# 18. Screen 13 — Over-limit Workbench

```text
Customer
Limit
Used
Excess
Days Over
Risk
Reason
Action
```

Actions:

- Review.
- Hold.
- Release.
- Request increase.
- Contact owner.
- Add note.

---

# 19. Screen 14 — Expiring Limits

Danh sách:

```text
Customer
Current Limit
Expiry Date
Days Remaining
Risk
Last Review
Next Review
Action
```

Các nhóm:

- Expired.
- Expires today.
- ≤ 7 days.
- ≤ 30 days.
- > 30 days.

---

# 20. Screen 15 — Limit History / Audit

Phải trả lời được:

> Ai thay đổi? Khi nào? Từ bao nhiêu thành bao nhiêu? Vì sao? Ai duyệt?

### Timeline

```text
27/09 14:30
Nguyễn A
Requested
100B → 150B

27/09 15:10
Trần B
Approved Level 1

27/09 16:20
Lê C
Approved Level 2

27/09 16:25
System
Limit posted
```

---

# 21. Screen 16 — Credit Decision / Case

Dùng khi nghiệp vụ phức tạp.

```text
Case
│
├── Customer
├── Credit Profile
├── Request
├── Exposure
├── Documents
├── Notes
├── Decisions
├── Approvals
└── History
```

Pattern này gần với SAP Credit Case.

---

# 22. Screen 17 — Credit Management Parameters

Đây là system configuration.

### Parameters

- Currency.
- Exchange rate type.
- Manual edit allowed.
- Credit checkpoints.
- Warning behavior.
- Blocking behavior.
- Temporary limit behavior.
- Review configuration.

Không nên trộn màn hình này với customer-level credit limit.

---

# 23. Screen 18 — Credit Rating / Risk Configuration

```text
Risk Group
│
├── Score range
├── Credit limit multiplier
├── Review frequency
├── Warning threshold
└── Approval requirement
```

---

# 24. Screen 19 — Insurance / Guarantee

Nếu domain của bạn có collateral / credit mitigation:

```text
Insurance / Guarantee
│
├── Type
├── Provider
├── Policy / Guarantee ID
├── Effective date
├── Expiry
├── Value
├── Coverage %
├── Included in exposure?
└── Contribution to credit limit
```

---

# 25. Screen 20 — Credit Analytics / Reporting

Các report nên có:

1. Credit limit.
2. Credit limit details.
3. Credit limit by customer.
4. Credit limit by customer group.
5. Credit limit by risk rating.
6. Credit used vs total limit.
7. Credit limit vs credit used by region.
8. Customers over credit limit.
9. Over-limit detail.
10. Customers past due.
11. Aged balances.
12. Exposure trend.

---

# 26. Screen matrix

| ID | Screen | User | Primary task |
|---|---|---|---|
| CL-01 | Dashboard | Manager | Overview |
| CL-02 | Limit List | Credit Officer | Search/manage |
| CL-03 | Limit Detail | Credit Officer | Inspect |
| CL-04 | Create/Edit | Credit Officer | Configure |
| CL-05 | Temporary Limit | Credit Officer | Temporary override |
| CL-06 | Credit Group | Credit Manager | Shared limit |
| CL-07 | Request List | Credit Officer/Approver | Manage requests |
| CL-08 | Request Detail | Approver | Decision |
| CL-09 | Approval Workbench | Approver | Bulk review |
| CL-10 | Limit Rules | Admin/Risk | Configure rules |
| CL-11 | Approval Hierarchy | Risk/Admin | Configure approval |
| CL-12 | Exposure Monitor | Risk/Manager | Monitor |
| CL-13 | Over-limit | Credit Officer | Remediation |
| CL-14 | Expiring Limits | Credit Officer | Review |
| CL-15 | Audit | Auditor | Traceability |
| CL-16 | Credit Case | Credit Analyst | Full decision |
| CL-17 | Parameters | Admin | System config |
| CL-18 | Risk Config | Risk | Risk-based rules |
| CL-19 | Insurance/Guarantee | Credit | Mitigants |
| CL-20 | Analytics | Manager | Reporting |

---

# 27. Minimum viable screen set

Nếu project chưa cần full enterprise scope, **không nên triển khai 20 màn hình ngay**.

Bộ MVP:

```text
01 Dashboard
02 Credit Limit List
03 Credit Limit Detail
04 Create/Edit Limit
05 Limit Request
06 Approval
07 Rules
08 Monitoring
09 History/Audit
```

Đây là bộ có thể tạo thành một module hoàn chỉnh mà không bị phân mảnh.

---

# 28. Recommended navigation

```text
Credit Management
│
├── Overview
│
├── Limits
│   ├── All Limits
│   ├── Active
│   ├── Temporary
│   └── Expiring
│
├── Accounts
│   ├── Customers
│   ├── Credit Groups
│   └── Credit Profiles
│
├── Requests
│   ├── My Requests
│   ├── Pending Approval
│   └── All Requests
│
├── Monitoring
│   ├── Exposure
│   ├── Utilization
│   └── Over-limit
│
├── Rules
│   ├── Limit Rules
│   ├── Blocking Rules
│   └── Approval Hierarchy
│
└── Audit
```

---

# 29. UI design principles

## 29.1 Decision first

Người dùng phải thấy ngay:

```text
Current Limit
Used
Available
Utilization
Exposure
Risk
Requested Change
Approval Status
```

Không bắt user mở 5 tab mới biết tình trạng.

## 29.2 Progressive disclosure

List:

```text
Customer | Limit | Used | Available | Utilization | Status
```

Detail:

```text
Full credit profile
```

Case:

```text
Full decision evidence
```

## 29.3 Compare before approve

Approval screen phải ưu tiên:

```text
BEFORE → AFTER
```

Ví dụ:

```text
100B → 150B
+50B
+50%
```

## 29.4 Status must be explicit

Nên có:

- Draft.
- New.
- In Process.
- Pending Approval.
- Approved.
- Rejected.
- Posted/Applied.
- Expired.
- Cancelled.

Không dùng màu làm nguồn thông tin duy nhất.

## 29.5 Amount + percentage

Khi limit thay đổi, hiển thị cả:

```text
+50B
+50%
```

## 29.6 Time context

Mọi temporary limit phải có:

```text
From
To
Remaining
```

## 29.7 Auditability

Không overwrite lịch sử.

```text
Previous value
New value
Actor
Timestamp
Reason
Approval
Source
```

---

# 30. Data model gợi ý

```text
CreditAccount
    id
    customer_id
    segment_id
    group_id
    risk_rating
    status

CreditLimit
    id
    credit_account_id
    limit_type
    base_limit
    temporary_limit
    effective_limit
    currency
    effective_from
    effective_to
    last_review_date
    next_review_date
    eligible_limit
    status

CreditExposure
    credit_account_id
    current_exposure
    utilized_amount
    available_amount
    utilization_pct
    overdue_amount
    updated_at

CreditLimitRequest
    id
    credit_limit_id
    current_limit
    requested_limit
    delta
    reason
    status
    created_by
    created_at

Approval
    request_id
    level
    approver
    decision
    decided_at
    comment

CreditLimitRule
    id
    rule_type
    condition
    threshold
    action
    priority
    status

AuditEvent
    entity
    entity_id
    action
    old_value
    new_value
    actor
    timestamp
    reason
```

---

# 31. State machine

```text
DRAFT
  │
  ▼
SUBMITTED
  │
  ▼
IN_REVIEW
  │
  ├──────────────► REJECTED
  │
  ▼
APPROVED
  │
  ▼
APPLIED / POSTED
  │
  ▼
ACTIVE
  │
  ├──────────────► EXPIRED
  │
  └──────────────► SUPERSEDED
```

Request và Limit là hai lifecycle khác nhau.

Không nên dùng một `status` duy nhất cho toàn bộ hệ thống.

---

# 32. Validation matrix

| Rule | UI behavior |
|---|---|
| Requested limit < 0 | Block |
| Expiry < effective date | Block |
| Currency missing | Block |
| Customer missing | Block |
| Requested > eligible limit | Warning/approval |
| Utilization > threshold | Warning |
| Utilization > 100% | Over-limit |
| Temporary period overlaps | Warning / block tùy policy |
| Approval required | Disable direct apply |
| Expired limit | Prevent normal usage |
| Group limit exceeded | Warning/block |
| Risk rating missing | Block or review |

---

# 33. Dashboard information hierarchy

### Tier 1 — Immediate risk

```text
Over Limit
High Utilization
Critical Exposure
Pending High-value Approval
```

### Tier 2 — Management

```text
Total Limit
Total Exposure
Utilization
Risk Distribution
Concentration
```

### Tier 3 — Operations

```text
Expiring
Pending
Review Due
Recent Changes
```

---

# 34. Recommended charts

## Chart 01

**Credit Limit vs Used**

```text
Limit ───────────────────
Used  ─────────────
```

## Chart 02

**Utilization distribution**

```text
0–50%
50–70%
70–90%
90–100%
>100%
```

## Chart 03

**Exposure trend**

```text
Time → Exposure
```

## Chart 04

**Top concentration**

```text
Customer / Group → Exposure
```

## Chart 05

**Risk distribution**

```text
Risk A
Risk B
Risk C
...
```

---

# 35. UX anti-patterns

## Không nên

### 1. Một form khổng lồ

```text
Customer
Limit
Risk
Rules
Approval
Documents
...
```

Tất cả trên một màn hình.

### 2. Không phân biệt current/requested

```text
Credit limit: [150,000,000,000]
```

User không biết 150B là hiện tại hay requested.

### 3. Không hiển thị utilization

Chỉ có limit là chưa đủ.

### 4. Approval không có evidence

```text
Approve?
```

Không đủ để ra quyết định.

### 5. Temporary limit không có timeline

Rất dễ tạo sai trạng thái.

### 6. Không có history

Không thể audit.

### 7. Rule nằm trong code/UI không rõ ràng

Business rule nên có màn hình/configuration riêng.

---

# 36. Recommended interaction pattern

## Create

```text
Create Limit
    ↓
Validate
    ↓
Calculate impact
    ↓
Show preview
    ↓
Submit
```

## Change

```text
Current Limit
    ↓
Request Change
    ↓
Compare Before/After
    ↓
Risk Impact
    ↓
Approval
    ↓
Apply
```

## Monitor

```text
Exposure
    ↓
Utilization
    ↓
Threshold
    ↓
Warning
    ↓
Action
```

---

# 37. Research-derived design conclusion

Từ các hệ thống được khảo sát, module nên được hiểu như một **Credit Limit Control System**, không phải “màn hình nhập hạn mức”.

Nó có 5 lớp:

```text
1. CONFIGURATION
   └── Limit / group / rules / approval

2. DECISION
   └── Request / risk / evidence / approval

3. EXECUTION
   └── Apply / post / effective date

4. MONITORING
   └── Utilization / exposure / breach / warning

5. GOVERNANCE
   └── Review / history / audit
```

Nếu thiết kế thiếu một trong 5 lớp trên, hệ thống sẽ dễ trở thành CRUD thay vì credit-management workflow.

---

# 38. Priority cho project

## P0 — bắt buộc

```text
Credit Limit List
Credit Limit Detail
Create/Edit
Request
Approval
Utilization
History
```

## P1 — nên có

```text
Dashboard
Temporary Limit
Credit Group
Rules
Over-limit
Expiring
```

## P2 — enterprise

```text
Risk-based calculation
Insurance/Guarantee
Credit Case
Advanced analytics
Stress exposure
Early-warning framework
Intraday monitoring
```

---

# 39. Reference sources

## SAP

- Manage Credit Limit Requests:
  https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/e296651f454c4284ade361292c633d69/80c8b0c6268042dcbc277e885723ef89.html

- Credit Limit Request:
  https://help.sap.com/docs/SAP_S4HANA_CLOUD/918bca53037f408f91a2295d04ac16bc/26191c54f807f47de10000000a174cb4.html

- Recommended Filter Settings:
  https://help.sap.com/docs/SAP_S4HANA_CLOUD/918bca53037f408f91a2295d04ac16bc/53c878597b98470b99549691018ac563.html

- Manage Credit Accounts:
  https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3cb1182b4a184bdd93f8d62e3f1f0741/be5747120f22446dbaeabc02044722d3.html

- Manage Credit Cases:
  https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3cb1182b4a184bdd93f8d62e3f1f0741/3d8f366b6c9e4baaa74850b527bb8b27.html

- Approval Processes:
  https://help.sap.com/docs/SAP_S4HANA_CLOUD/918bca53037f408f91a2295d04ac16bc/2381c6da97e54310b28810da8afe9b7f.html

## Microsoft Dynamics 365

- Credit limit adjustments:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-limit-adjustments

- Credit management parameters:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-mgmt-setup

- Customer credit information:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-add-credit-mgmt-information-customer

- Credit limit scenarios:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/credit-limit-scenarios

- Customer credit groups:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-customer-credit-groups

- Credit management overview:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-and-collections-overview

- Credit limit scenarios/patterns:
  https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/pattern-manually-set-check-customer-credit-limits

- Credit holds / thresholds:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-sales-order-credit-holds

- Credit & collections Power BI:
  https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/credit-collections-power-bi

## Oracle

- Customer Credit Limit:
  https://docs.oracle.com/en/industries/financial-services/financial-lending-leasing-cloud-service/14.12.0.0.0/lougl/customer-credit-limit-tab.html

- Customer Credit Limit / Servicing:
  https://docs.oracle.com/cd/E95814_01/html/Line_Servicing_User_Guide/Customer_Credit_Limit.htm

## Risk frameworks

- BIS — Counterparty Credit Risk:
  https://www.bis.org/committees/bcbs-consolidated-guidelines/module/cri/40

- BIS — Credit Risk / CCR:
  https://www.bis.org/committees/bcbs/basel-framework/standard/srp/32/inforce/2019-12-15/published/2019-12-15

- EBA — Guidelines on Loan Origination and Monitoring:
  https://www.eba.europa.eu/sites/default/files/document_library/Publications/Guidelines/2020/Guidelines%20on%20loan%20origination%20and%20monitoring/884283/EBA%20GL%202020%2006%20Final%20Report%20on%20loan%20origination%20and%20monitoring.pdf

---

# 40. Final design blueprint

Nếu bắt đầu thiết kế từ đầu, thứ tự nên là:

```text
                    CREDIT MANAGEMENT
                           │
            ┌──────────────┼──────────────┐
            │              │              │
       CONFIGURE        DECIDE        MONITOR
            │              │              │
        Limits          Request        Exposure
        Groups          Review         Utilization
        Rules           Approval       Over-limit
        Threshold       Evidence       Warning
            │              │              │
            └──────────────┼──────────────┘
                           │
                       GOVERNANCE
                           │
                     History / Audit
```

### Bộ screen chuẩn để chuyển sang UI design

```text
01 Credit Management Dashboard
02 Credit Limit List
03 Credit Limit Detail
04 Create/Edit Credit Limit
05 Temporary Credit Limit
06 Credit Group Detail
07 Credit Limit Request List
08 Credit Limit Request Detail
09 Approval Workbench
10 Limit Rules
11 Approval Hierarchy
12 Credit Exposure Monitor
13 Over-limit Workbench
14 Expiring Limits
15 Credit Limit History / Audit
16 Credit Case
17 Credit Management Parameters
18 Risk Configuration
19 Insurance / Guarantee
20 Credit Analytics
```

**Đây là bộ reference architecture nên dùng làm baseline trước khi vẽ mockup.**
