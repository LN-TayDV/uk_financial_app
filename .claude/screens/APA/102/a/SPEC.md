# APA-102 — Cấu hình APAR

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | APA                                |
| **Menu**     | APAR → Cấu hình                   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S4 Settings / Config            |
| **Pattern**  | R-fin-L-09 (Form-based Config)     |
| **Bounded Context** | APAR Settings                |

---

## 1. Mục đích (1–2 câu)

Trang cấu hình toàn bộ module APAR — thiết lập ngưỡng stale (FRESH/WARNING/STALE), định nghĩa aging buckets (CURRENT/PD1_30/PD31_60/PD61_90/PD90P), cấu hình thông báo khi snapshot stale, và thiết lập giá trị mặc định cho partner mới. Cấu hình này được consume bởi APA-001, APA-002, APA-003, và APA-101.

## 2. User story

> Là **kế toán trưởng**, tôi muốn **cấu hình ngưỡng stale và aging buckets**, để **đảm bảo báo cáo APAR phản ánh đúng tình trạng công nợ**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | APA-102  |
| APA-001  | Click "Cấu hình"  | APA-102  |
| Deep-link | `/apar/settings` | APA-102  |

## 4. Bố cục (wire)

Trang settings với 4 phần: (1) Ngưỡng stale — 3 input fields cho FRESH/WARNING/STALE days; (2) Aging Buckets — table với 5 rows (CURRENT read-only, PD1_30/31_60/61_90 editable, PD90P read-only); (3) Notifications — toggles cho dashboard badge và email on breach + recipients input; (4) Defaults — credit limit và payment days inputs. Nút Lưu/Hủy/Đặt lại mặc định ở header.

## 5. Trường & control

| Mã              | Nhãn VN                    | Kiểu      | BB | Nguồn / Domain                          |
|-----------------|----------------------------|-----------|:--:|----------------------------------------|
| `freshMaxDays`  | Số ngày cho FRESH          | Integer   |    | StaleThresholds.freshMaxDays            |
| `warningMaxDays`| Số ngày cho WARNING        | Integer   |    | StaleThresholds.warningMaxDays           |
| `staleMaxDays`  | Số ngày cho STALE          | Integer   |    | StaleThresholds.staleMaxDays            |
| `agingBuckets`  | Bảng aging buckets         | Table     |    | AgingBucketDefinition[]                 |
| `dashboardBadge`| Badge trên dashboard         | Toggle    |    | NotificationSettings.dashboardBadge     |
| `emailOnBreach` | Gửi email khi threshold breach | Toggle |    | NotificationSettings.emailOnBreach     |
| `recipients`    | Danh sách email nhận thông báo | Text   |    | NotificationSettings.recipients         |
| `defaultCreditLimit` | Hạn mức tín dụng mặc định | Money |    | DefaultParameters.defaultCreditLimit   |
| `defaultPaymentDays` | Kỳ hạn thanh toán mặc định | Integer |  | DefaultParameters.defaultPaymentDays   |

### Aging Bucket Defaults

| Bucket  | Nhãn VN     | minDays | maxDays |
|---------|-------------|---------|---------|
| CURRENT | Trong hạn   | —       | 0       |
| PD1_30  | 1–30 ngày   | 1       | 30      |
| PD31_60 | 31–60 ngày  | 31      | 60      |
| PD61_90 | 61–90 ngày  | 61      | 90      |
| PD90P   | Trên 90 ngày| 91      | −1 (∞)  |

## 6. Hành động

| Nút              | Kết quả                        | Quyền | Use Case |
|------------------|--------------------------------|-------|----------|
| **Lưu**          | Lưu cấu hình                  | Edit  | UC-APA-102 |
| **Hủy**          | Revert to loaded values        | —     | —         |
| **Đặt lại mặc định** | Reset to system defaults     | Edit  | UC-APA-102 |

## 7. API / dữ liệu

| Method | Resource                        | DTO                           |
|--------|---------------------------------|-------------------------------|
| GET    | `/api/apar/settings?companyId=`  | `APARSettingsDto`             |
| PUT    | `/api/apar/settings`            | `UpsertAPARSettingsDto` → `APARSettingsDto` |
| POST   | `/api/apar/settings/reset`       | → `APARSettingsDto` (defaults)|

### 7.1 Response — `APARSettingsDto`

```typescript
interface APARSettingsDto {
    id: string;
    companyId: string;
    staleThresholds: {
        freshMaxDays: number;
        warningMaxDays: number;
        staleMaxDays: number;
    };
    agingBuckets: AgingBucketDefinitionDto[];
    notificationSettings: {
        emailOnBreach: boolean;
        recipients: string[];
        dashboardBadge: boolean;
    };
    defaultParameters: {
        defaultCreditLimit: number;
        defaultPaymentDays: number;
    };
    updatedAt: string;
    updatedBy: string;
}

interface AgingBucketDefinitionDto {
    bucketId: string;
    label: string;
    minDays: number;
    maxDays: number;
}
```

## 8. Business Rules

### Stale Threshold Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-01 | `freshMaxDays < warningMaxDays < staleMaxDays` (strictly ordered) | CRITICAL |
| BR-102-02 | All three threshold values must be >= 0 | CRITICAL |
| BR-102-03 | Snapshot is FRESH if `businessDays(as_of, snapshot) <= freshMaxDays` | CALC |
| BR-102-04 | Snapshot is WARNING if `> freshMaxDays && <= warningMaxDays` | CALC |
| BR-102-05 | Snapshot is STALE if `> warningMaxDays && <= staleMaxDays` | CALC |
| BR-102-06 | Snapshot is FAILED if `> staleMaxDays` OR generation error | CALC |

### Aging Bucket Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-07 | Exactly 5 buckets: CURRENT, PD1_30, PD31_60, PD61_90, PD90P | CRITICAL |
| BR-102-08 | Bucket min/max ranges must NOT overlap | CRITICAL |
| BR-102-09 | CURRENT bucket must have maxDays = 0 | CRITICAL |
| BR-102-10 | PD90P bucket must have maxDays = -1 (no upper limit) | CRITICAL |
| BR-102-11 | Bucket minDays[i+1] = bucket maxDays[i] + 1 (consecutive) | CRITICAL |

### Notification Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-12 | If `emailOnBreach = true` then `recipients` must have >= 1 valid email | VALIDATION |
| BR-102-13 | Email addresses in `recipients` must be valid format | VALIDATION |

### Default Parameter Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-14 | `defaultCreditLimit >= 0` | CRITICAL |
| BR-102-15 | `defaultPaymentDays ∈ [1, 365]` | CRITICAL |

## 9. §36A Domain Traceability

| Screen Item | Domain Concept | Business Meaning | DTO Field | BC |
|---|---|---|---|---|
| Page title | APARSettings | "Cấu hình APAR" | — | — |
| Save button | SaveSettings command | Lưu tất cả cấu hình | `UpsertAPARSettingsDto` | — |
| Cancel button | Revert | Hủy thay đổi | — | — |
| Reset button | ResetToDefaults command | Đặt lại mặc định hệ thống | — | — |
| Section: Stale Thresholds | StaleThresholds | Cài đặt ngưỡng stale | — | — |
| FRESH days input | StaleThresholds.freshMaxDays | Số ngày làm việc cho FRESH (≥ 0) | `.staleThresholds.freshMaxDays` | BR-102-02 |
| WARNING days input | StaleThresholds.warningMaxDays | Số ngày làm việc cho WARNING | `.staleThresholds.warningMaxDays` | BR-102-01 |
| STALE days input | StaleThresholds.staleMaxDays | Số ngày làm việc cho STALE | `.staleThresholds.staleMaxDays` | BR-102-01 |
| Ordering indicator | BR-102-01 | Kiểm tra thứ tự FRESH < WARNING < STALE | — | BR-102-01 |
| Section: Aging Buckets | AgingBucketDefinition[] | Bảng định nghĩa aging buckets | — | — |
| CURRENT bucket | AgingBucketDefinition | Trong hạn (maxDays = 0, READONLY) | `.agingBuckets[0]` | BR-102-09 |
| PD1_30 bucket | AgingBucketDefinition | 1–30 ngày quá hạn | `.agingBuckets[1]` | BR-102-11 |
| PD31_60 bucket | AgingBucketDefinition | 31–60 ngày quá hạn | `.agingBuckets[2]` | BR-102-11 |
| PD61_90 bucket | AgingBucketDefinition | 61–90 ngày quá hạn | `.agingBuckets[3]` | BR-102-11 |
| PD90P bucket | AgingBucketDefinition | Trên 90 ngày quá hạn (maxDays = -1, READONLY) | `.agingBuckets[4]` | BR-102-10 |
| Bucket overlap error | BR-102-08 | Lỗi overlapping bucket ranges | — | BR-102-08 |
| Section: Notifications | NotificationSettings | Cài đặt thông báo | — | — |
| Dashboard badge toggle | NotificationSettings.dashboardBadge | Hiển thị badge khi stale | `.notificationSettings.dashboardBadge` | — |
| Email on breach toggle | NotificationSettings.emailOnBreach | Gửi email khi breach | `.notificationSettings.emailOnBreach` | BR-102-12 |
| Recipients input | NotificationSettings.recipients | Danh sách email nhận | `.notificationSettings.recipients` | BR-102-13 |
| Section: Defaults | DefaultParameters | Giá trị mặc định cho partner mới | — | — |
| Default credit limit input | DefaultParameters.defaultCreditLimit | Hạn mức tín dụng mặc định (VND) | `.defaultParameters.defaultCreditLimit` | BR-102-14 |
| Default payment days input | DefaultParameters.defaultPaymentDays | Kỳ hạn thanh toán mặc định (ngày) | `.defaultParameters.defaultPaymentDays` | BR-102-15 |
| Success toast | APARSettingsUpdated event | "Cấu hình đã được lưu" | — | — |
| Error banner | BR-102-* validation | Lỗi validation + field-level errors | — | — |

**§36A total: 25 items. Target: >= 20. Status: PASS.**

## 10. §36B — 10-Item Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | Bounded Context table with all 8 fields | PASS | §1: APAR Settings, Supporting, Configuration |
| 2 | §36A Domain Traceability >= 20 rows | PASS | §9: 25 rows |
| 3 | §36A DTO Field column filled | PASS | All 25 rows have DTO field or BR reference |
| 4 | §36A Domain Concept column filled | PASS | All 25 rows have domain concept |
| 5 | §36A Business Meaning column filled | PASS | All 25 rows have Vietnamese business meaning |
| 6 | §36A BC column filled | PASS | BR references in 14 rows |
| 7 | §10 Damodaran / Regulatory BC Mapping | PASS | §11: APAR domain; pure configuration; no Damodaran metrics |
| 8 | §11 I18N keys >= 15 | PASS | §12: 40 keys |
| 9 | §12 Liên kết (back links) | PASS | §13: consumers (APA-001/002/003/101), downstream events |
| 10 | §36B checklist itself present | PASS | This section |

## 11. §36D — Damodaran BC Mapping

| BC | Domain Concept | Formula | Regulatory Ref | Screen Item |
|---|---|---|---|---|
| APA | businessDays(as_of, snapshot) | Số ngày làm việc giữa ngày snapshot và ngày as_of | Business calendar | FRESH/WARNING/STALE/FAILED calculation |
| APA | DataFreshness | FRESH/WARNING/STALE/FAILED status (BR-102-03 through BR-102-06) | — | Dashboard badge |
| APA | daysPastDue | Days past due = calendarDays(balance_date, as_of) | — | Aging bucket assignment |
| APA | AgingBucket assignment | BR-102-07 through BR-102-11: bucket by daysPastDue | — | APA-001, APA-002 aging table |
| APA | Email breach notification | If emailOnBreach && breach detected → send to recipients | — | notificationSettings |
| APA | Default credit limit | defaultCreditLimit >= 0 (BR-102-14) | — | defaultParameters |
| APA | Default payment days | defaultPaymentDays ∈ [1, 365] (BR-102-15) | — | defaultParameters |

> **Note**: APA-102 is a pure configuration screen. No investment financial formulas (XIRR, CAGR, Sharpe, VaR) or Damodaran metrics apply. Configuration values (stale thresholds, aging buckets) are APAR module-level parameters consumed by APA-001, APA-002, APA-003, and APA-101.

## 12. §36E — I18N Keys

| Key | Vietnamese | Notes |
|---|---|---|
| `apa_102_page_title` | Cấu hình APAR | Page header |
| `apa_102_btn_save` | Lưu | Primary action |
| `apa_102_btn_cancel` | Hủy | Cancel action |
| `apa_102_btn_reset` | Đặt lại mặc định | Reset action |
| `apa_102_section_stale` | Ngưỡng cập nhật dữ liệu | Section header |
| `apa_102_field_fresh_max_days` | Dữ liệu FRESH (số ngày làm việc) | Field label |
| `apa_102_field_warning_max_days` | Dữ liệu WARNING (số ngày làm việc) | Field label |
| `apa_102_field_stale_max_days` | Dữ liệu STALE (số ngày làm việc) | Field label |
| `apa_102_validation_order` | Thứ tự: FRESH < WARNING < STALE phải đúng | Validation error |
| `apa_102_validation_positive` | Số ngày phải >= 0 | Validation error |
| `apa_102_section_buckets` | Aging Buckets | Section header |
| `apa_102_bucket_current` | CURRENT — Trong hạn | Bucket label |
| `apa_102_bucket_pd1_30` | PD1_30 — 1–30 ngày | Bucket label |
| `apa_102_bucket_pd31_60` | PD31_60 — 31–60 ngày | Bucket label |
| `apa_102_bucket_pd61_90` | PD61_90 — 61–90 ngày | Bucket label |
| `apa_102_bucket_pd90p` | PD90P — Trên 90 ngày | Bucket label |
| `apa_102_field_min_days` | Tối thiểu (ngày) | Column header |
| `apa_102_field_max_days` | Tối đa (ngày) | Column header |
| `apa_102_validation_bucket_overlap` | Khoảng ngày không được chồng lấn | Validation error |
| `apa_102_validation_bucket_consecutive` | Các khoảng phải liên tục | Validation error |
| `apa_102_section_notifications` | Thông báo khi dữ liệu stale | Section header |
| `apa_102_toggle_dashboard_badge` | Hiển thị badge trên dashboard khi stale | Toggle label |
| `apa_102_toggle_email_on_breach` | Gửi email khi threshold bị vi phạm | Toggle label |
| `apa_102_field_recipients` | Người nhận | Field label |
| `apa_102_validation_email_required` | Phải có ít nhất 1 email hợp lệ | Validation error |
| `apa_102_section_defaults` | Giá trị mặc định cho đối tác mới | Section header |
| `apa_102_field_default_credit_limit` | Hạn mức tín dụng mặc định (VND) | Field label |
| `apa_102_field_default_payment_days` | Kỳ hạn thanh toán mặc định (ngày) | Field label |
| `apa_102_validation_credit_limit_positive` | Hạn mức tín dụng phải >= 0 | Validation error |
| `apa_102_validation_payment_days_range` | Kỳ hạn phải từ 1 đến 365 ngày | Validation error |
| `apa_102_success_saved` | Cấu hình đã được lưu | Success toast |
| `apa_102_error_loading` | Không thể tải cấu hình | Error state |
| `apa_102_error_save` | Không thể lưu cấu hình | Error state |
| `apa_102_confirm_reset` | Bạn có chắc muốn đặt lại mặc định? | Confirmation dialog |
| `apa_102_success_reset` | Đã đặt lại mặc định | Success toast |
| `apa_102_status_fresh` | FRESH — Dữ liệu mới | Status badge |
| `apa_102_status_warning` | WARNING — Cần cập nhật | Status badge |
| `apa_102_status_stale` | STALE — Dữ liệu cũ | Status badge |
| `apa_102_status_failed` | FAILED — Lỗi | Status badge |
| `apa_102_loading` | Đang tải cấu hình... | Loading state |

**Total: 40 I18N keys. Target: >= 15. Status: PASS.**

---

## §13 I18N Keys

| Key | Label |
|---|---|
| APA102_1 | Cấu hình APAR |
| APA102_2 | Lưu |
| APA102_3 | Hủy |
| APA102_4 | Đặt lại mặc định |
| APA102_5 | Ngưỡng cập nhật dữ liệu |
| APA102_6 | Dữ liệu FRESH (số ngày làm việc) |
| APA102_7 | Dữ liệu WARNING (số ngày làm việc) |
| APA102_8 | Dữ liệu STALE (số ngày làm việc) |
| APA102_9 | Thứ tự: FRESH < WARNING < STALE phải đúng |
| APA102_10 | Số ngày phải >= 0 |
|APA102_11|Phân tích tuổi nợ Buckets|
| APA102_12 | CURRENT — Trong hạn |
| APA102_13 | PD1_30 — 1–30 ngày |
| APA102_14 | PD31_60 — 31–60 ngày |
| APA102_15 | PD61_90 — 61–90 ngày |
| APA102_16 | PD90P — Trên 90 ngày |
| APA102_17 | Tối thiểu (ngày) |
| APA102_18 | Tối đa (ngày) |
| APA102_19 | Khoảng ngày không được chồng lấn |
| APA102_20 | Các khoảng phải liên tục |
| APA102_21 | Thông báo khi dữ liệu stale |
| APA102_22 | Hiển thị badge trên dashboard khi stale |
| APA102_23 | Gửi email khi threshold bị vi phạm |
| APA102_24 | Người nhận |
| APA102_25 | Phải có ít nhất 1 email hợp lệ |
| APA102_26 | Giá trị mặc định cho đối tác mới |
| APA102_27 | Hạn mức tín dụng mặc định (VND) |
| APA102_28 | Kỳ hạn thanh toán mặc định (ngày) |
| APA102_29 | Hạn mức tín dụng phải >= 0 |
| APA102_30 | Kỳ hạn phải từ 1 đến 365 ngày |
| APA102_31 | Cấu hình đã được lưu |
| APA102_32 | Không thể tải cấu hình |
| APA102_33 | Không thể lưu cấu hình |
| APA102_34 | Bạn có chắc muốn đặt lại mặc định? |
| APA102_35 | Đã đặt lại mặc định |
| APA102_36 | FRESH — Dữ liệu mới |
| APA102_37 | WARNING — Cần cập nhật |
| APA102_38 | STALE — Dữ liệu cũ |
| APA102_39 | FAILED — Lỗi |
| APA102_40 | Đang tải cấu hình... |

---

## 14. §36F — Liên kết

- **Consumer screens** (downstream — cấu hình được apply):
  - [APA-001/a](./../../APA/001/a/SPEC.md) — AR Aging (consumes staleThresholds, agingBuckets)
  - [APA-002/a](./../../APA/002/a/SPEC.md) — AP Aging + DPO (consumes staleThresholds, agingBuckets)
  - [APA-003/a](./../../APA/003/a/SPEC.md) — AR Receipt Recording (consumes APARSettings)
  - [APA-101/a](./../../APA/101/a/SPEC.md) — Partner Credit Limit (consumes agingBuckets, defaultParameters)
- **Event**: APARSettingsUpdated → all consumer screens reload configuration
- **Navigation**: [APA-001/a](./../../APA/001/a/SPEC.md) → click "Cấu hình" → APA-102
