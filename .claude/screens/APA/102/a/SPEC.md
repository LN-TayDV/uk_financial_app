# APA-102 — Cấu hình APAR

|              |                                    |
|--------------|------------------------------------|
| **Loại**     | Main                               |
| **Phân hệ**  | APA                                |
| **Menu**     | APAR → Cấu hình                   |
| **Priority** | P2                                 |
| **Độ chín**  | B                                  |
| **Screen Type** | S4 Settings / Config            |
| **Pattern**  | SDL-A rút gọn / T2 (Settings Form) |
| **Bounded Context** | APAR Settings                |

---

## §1. Mục đích (1–2 câu)

Trang cấu hình toàn bộ module APAR — thiết lập ngưỡng stale (FRESH/WARNING/STALE), định nghĩa aging buckets (CURRENT/PD1_30/PD31_60/PD61_90/PD90P), cấu hình thông báo khi snapshot stale, và thiết lập giá trị mặc định cho partner mới. Cấu hình này được consume bởi APA-001, APA-002, APA-003, và APA-101.

## §2. User story

> Là **kế toán trưởng**, tôi muốn **cấu hình ngưỡng stale và aging buckets**, để **đảm bảo báo cáo APAR phản ánh đúng tình trạng công nợ**.

## §3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp |
|-----------|-------------------|----------|
| Menu       | Có quyền          | APA-102  |
| APA-001  | Click "Cấu hình"  | APA-102  |
| Deep-link | `/apar/settings` | APA-102  |

## §4. Bố cục (wireframe — SDL-A rút gọn: Settings Form)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2** — Settings register: form + table + [PRI], ít delete (R05, R06, R07, R09, R18). Phù hợp vì task = cấu hình module APAR trên 1 form + 1 bảng reference, không có master list CRUD.

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] [PRI Lưu] [SEC Đặt lại mặc định] [Cancel Hủy] | R06, R19-R24 |
| Z-WORK | Center | Section 1: Ngưỡng stale · Section 2: Aging Buckets (table) · Section 3: Thông báo · Section 4: Giá trị mặc định | R07, R09, R18 |
| Z-AUX | — | Không dùng | — |

### 4.1 Pattern Decision

**Pattern:** wireframe — SDL-A rút gọn: Settings Form — SDL pattern per SCREEN_DESIGN_LANGUAGE.md (SoT duy nhất cho UI design). Xem domain/design.md §1.

### 4.2 Zone Allocation

| Zone | Slots |
|---|---|
| Z-WORK | freshMaxDays, warningMaxDays, staleMaxDays, orderWarning, agingBucketsTable, bucketMinDays, bucketMaxDays, dashboardBadge, emailOnBreach, recipients, defaultCreditLimit, defaultPaymentDays |
| Z-CMD | saveBtn, resetBtn, cancelBtn, backBtn |

### 4.3 Wireframe

```
┌─ Z-CMD ─────────────────────────────────────────────────────────┐
│ [NAV ←]                                    [PRI Lưu] [SEC Đặt lại mặc định] [Hủy] │
├─ Z-WORK ─────────────────────────────────────────────────────────┤
│ ┌─ SECTION 1: NGƯỠNG CẬP NHẬT DỮ LIỆU (STALE) ─────────┐ │
│ │ Dữ liệu FRESH (số ngày làm việc) *   [1____]                    │ │
│ │ Dữ liệu WARNING (số ngày làm việc) * [2____]                    │ │
│ │ Dữ liệu STALE (số ngày làm việc) *   [3____]                    │ │
│ │ ⚠ Thứ tự: FRESH < WARNING < STALE phải đúng                      │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 2: AGING BUCKETS (bảng — CURRENT/PD90P readonly) ──┐ │
│ │ Bucket      │ Nhãn              │ Tối thiểu (ngày) │ Tối đa (ngày) │ │
│ │ CURRENT     │ Trong hạn         │ —                  │ 0                │ │
│ │ PD1_30      │ Quá hạn 1–30 ngày│ 1                  │ 30              │ │
│ │ PD31_60     │ Quá hạn 31–60 ngày│ 31                │ 60              │ │
│ │ PD61_90     │ Quá hạn 61–90 ngày│ 61                │ 90              │ │
│ │ PD90P       │ Trên 90 ngày      │ 91                │ −1 (∞)          │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 3: THÔNG BÁO KHI DỮ LIỆU STALE ─────────────────┐ │
│ │ Hiển thị badge trên dashboard khi stale   [⟷]                │ │
│ │ Gửi email khi threshold bị vi phạm          [⟷]                │ │
│ │ Người nhận *                                [____]             │ │
│ │ ⚠ Phải có ít nhất 1 email hợp lệ (khi bật email)            │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SECTION 4: GIÁ TRỊ MẶC ĐỊNH CHO ĐỐI TÁC MỚI ───────────┐ │
│ │ Hạn mức tín dụng mặc định (VND) *   [0________]                │ │
│ │ Kỳ hạn thanh toán mặc định (ngày) * [30____]                  │ │
│ └────────────────────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────┘
```


### Domain Alignment Notes (§ 4.3 --> domain/design.md)
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| freshMaxDays | DataFreshness.FRESH threshold | Số ngày làm việc <= threshold = FRESH per domain §4 |
| warningMaxDays | DataFreshness.WARNING threshold | > FRESH threshold but <= WARNING = WARNING |
| staleMaxDays | DataFreshness.STALE threshold | > WARNING = STALE; FAILED on generation error |
| Aging buckets | AgingBucketStandard enum | Read-only catalog -- not editable per BR-102-09/10 |
| CURRENT bucket: Tối đa = 0 | BR-102-11 | CURRENT = days past due <= 0 (not overdue) |
| PD90P: Tối thiểu = 91 | BR-102-11 | PD90P = days past due >= 91 |
| defaultCreditLimit | CreditLimit.amount | Must be > 0 per BR-102-14 |
| defaultPaymentDays | PaymentTerms.days | Must be in [1, 365] per BR-102-15 |
| emailOnBreach | AlertConfig.emailOnStaleBreach | Sends email when stale threshold breached |
| recipients validation | BR-102-12 | At least 1 valid email required when email enabled |

### § 4.3 --> § 5 field mapping:
| § 4.3 Zone | § 5 Field | Domain Source |
|---|---|---|
| freshMaxDays | staleThresholds.freshMaxDays | APARSettings.freshMaxDays |
| warningMaxDays | staleThresholds.warningMaxDays | APARSettings.warningMaxDays |
| staleMaxDays | staleThresholds.staleMaxDays | APARSettings.staleMaxDays |
| agingBucketsTable | agingBuckets[] | AgingBucketStandard (readonly) |
| defaultCreditLimit | defaultCreditLimit | APARSettings.defaultCreditLimit |
| defaultPaymentDays | defaultPaymentDays | APARSettings.defaultPaymentDays |
| emailOnBreach | emailAlertEnabled | APARSettings.emailOnStaleBreach |
| recipients | alertRecipients[] | APARSettings.alertRecipients |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| freshMaxDays | Z-WORK | [__] integer | ✓ | S | always |
| warningMaxDays | Z-WORK | [__] integer | ✓ | S | always |
| staleMaxDays | Z-WORK | [__] integer | ✓ | S | always |
| orderWarning | Z-WORK | display | — | L | shown when BR-102-01 violated |
| agingBucketsTable | Z-WORK | table | — | L | CURRENT/PD90P rows read-only (BR-102-09/10) |
| bucketMinDays | Z-WORK | table cell input | — | S | PD1_30..PD61_90 editable |
| bucketMaxDays | Z-WORK | table cell input | — | S | PD1_30..PD61_90 editable |
| dashboardBadge | Z-WORK | [⟷] switch | — | S | always |
| emailOnBreach | Z-WORK | [⟷] switch | — | S | always |
| recipients | Z-WORK | [__] text | conditional | M | required when emailOnBreach = ON (BR-102-12) |
| defaultCreditLimit | Z-WORK | [__] money | ✓ | M | always |
| defaultPaymentDays | Z-WORK | [__] integer | ✓ | S | always |
| saveBtn | Z-CMD | [PRI] | — | M | enabled when all valid (errors.isEmpty, R36) |
| resetBtn | Z-CMD | [SEC] | — | M | always (gated by confirm dialog) |
| cancelBtn | Z-CMD | [Cancel] | — | S | always |
| backBtn | Z-CMD | [NAV] | — | S | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| freshMaxDays/warningMaxDays/staleMaxDays | change | UI validation | BR-102-01/02 check | valid/invalid | APA102_9 / APA102_10 |
| bucketMinDays/bucketMaxDays | change | UI validation | BR-102-08/11 check | valid/invalid | APA102_19 / APA102_20 |
| emailOnBreach | change | UI state | — | recipients required | — |
| recipients | change | UI validation | BR-102-12/13 check | valid/invalid | APA102_25 |
| defaultCreditLimit | change | UI validation | BR-102-14 check | valid/invalid | APA102_29 |
| defaultPaymentDays | change | UI validation | BR-102-15 check | valid/invalid | APA102_30 |
| saveBtn | click | UC-APA-102 UpsertAPARSettings | APARSettings save | saving → saved | APA102_31 / APA102_33 |
| resetBtn | click | confirm dialog | — | confirming | APA102_34 |
| cancelBtn | click | revert | — | loaded (pristine) | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| (none) | — | — | — |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| freshMaxDays / warningMaxDays / staleMaxDays | ALGO-004 | `APARSettingsDto.staleThresholds.*` |
| agingBucketsTable | ALGO-004 | `APARSettingsDto.agingBuckets[]` |
| dashboardBadge / emailOnBreach / recipients | ALGO-004 | `APARSettingsDto.notificationSettings.*` |
| defaultCreditLimit / defaultPaymentDays | ALGO-004 | `APARSettingsDto.defaultParameters.*` |
| saveBtn | ALGO-004 | `PUT /api/apar/settings` → `APARSettingsDto` |

**Why this pattern:** Module-level settings register — form + reference table, không cần master list (T2). Aging buckets là bảng editable reference (R18) với 2 dòng khóa read-only theo invariant (BR-102-09/10).

## §5. Trường & control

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

### 5.1 Aging Bucket Defaults

| Bucket  | Nhãn VN     | minDays | maxDays |
|---------|-------------|---------|---------|
| CURRENT | Trong hạn   | —       | 0       |
| PD1_30  | 1–30 ngày   | 1       | 30      |
| PD31_60 | 31–60 ngày  | 31      | 60      |
| PD61_90 | 61–90 ngày  | 61      | 90      |
| PD90P   | Trên 90 ngày| 91      | −1 (∞)  |

### 5.2 Enums

```typescript
type DataFreshness = 'FRESH' | 'WARNING' | 'STALE' | 'FAILED' | 'NO_DATA';
```

## §6. Hành động

| Nút              | Kết quả                        | Quyền | Use Case |
|------------------|--------------------------------|-------|----------|
| **Lưu**          | Lưu cấu hình                  | Edit  | UC-APA-102 |
| **Hủy**          | Revert to loaded values        | —     | —         |
| **Đặt lại mặc định** | Reset to system defaults     | Edit  | UC-APA-102 |

## §7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO
### 7.2 Result DTO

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

## §8. Business Rules

### 8.1 Stale Threshold Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-01 | `freshMaxDays < warningMaxDays < staleMaxDays` (strictly ordered) | CRITICAL |
| BR-102-02 | All three threshold values must be >= 0 | CRITICAL |
| BR-102-03 | Snapshot is FRESH if `businessDays(as_of, snapshot) <= freshMaxDays` | CALC |
| BR-102-04 | Snapshot is WARNING if `> freshMaxDays && <= warningMaxDays` | CALC |
| BR-102-05 | Snapshot is STALE if `> warningMaxDays && <= staleMaxDays` | CALC |
| BR-102-06 | Snapshot is FAILED if `> staleMaxDays` OR generation error | CALC |

### 8.2 Aging Bucket Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-07 | Exactly 5 buckets: CURRENT, PD1_30, PD31_60, PD61_90, PD90P | CRITICAL |
| BR-102-08 | Bucket min/max ranges must NOT overlap | CRITICAL |
| BR-102-09 | CURRENT bucket must have maxDays = 0 | CRITICAL |
| BR-102-10 | PD90P bucket must have maxDays = -1 (no upper limit) | CRITICAL |
| BR-102-11 | Bucket minDays[i+1] = bucket maxDays[i] + 1 (consecutive) | CRITICAL |

### 8.3 Notification Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-12 | If `emailOnBreach = true` then `recipients` must have >= 1 valid email | VALIDATION |
| BR-102-13 | Email addresses in `recipients` must be valid format | VALIDATION |

### 8.4 Default Parameter Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-14 | `defaultCreditLimit >= 0` | CRITICAL |
| BR-102-15 | `defaultPaymentDays ∈ [1, 365]` | CRITICAL |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /api/apar/settings OK)──► LOADED
                                                                               │
                                           ┌─(edit)──► DIRTY ─(click Lưu)─► SAVING
                                           │                                        │
                                           │                     ┌─(OK)──► SAVED ─(toast)─► LOADED
                                           │                     └─(fail)─► ERROR ─(retry)─► SAVING
                                           └─(click Hủy)──► LOADED (revert)
LOADED ──(click Đặt lại mặc định)─► CONFIRMING ──(confirm)─► RESETTING ──(OK)─► LOADED
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton form |
| `LOADING` | GET settings in-flight | Skeleton fields |
| `LOADED` | APARSettingsDto received | Form populated, pristine |
| `DIRTY` | Any field changed | [PRI Lưu] enabled when valid |
| `SAVING` | Click [PRI Lưu] | Spinner on button, form locked |
| `SAVED` | PUT success | Success toast "Cấu hình đã được lưu" |
| `CONFIRMING` | Click [SEC Đặt lại mặc định] | Confirm dialog (APA102_34) |
| `RESETTING` | Confirm | Reset in-flight |
| `ERROR` | GET/PUT failure | Error banner + Retry |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

**§36A items traced (from this SPEC's actual UI — domain §6.1 canonical):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | `backBtn` | button [NAV] | Navigate back | — | — | — | LOADED |
| 2 | `saveBtn` | button [PRI] | Save APAR settings | — | ALGO-APA-016 | UC-APA-102 | DIRTY |
| 3 | `cancelBtn` | button [Cancel] | Cancel and revert | — | — | — | DIRTY |
| 4 | `freshMaxDays` | input integer | Max business days for FRESH | `staleThresholds.freshMaxDays` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 5 | `warningMaxDays` | input integer | Max business days for WARNING | `staleThresholds.warningMaxDays` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 6 | `staleMaxDays` | input integer | Max business days for STALE | `staleThresholds.staleMaxDays` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 7 | `orderWarning` | display | Threshold ordering validation error | — | — | — | DIRTY (BR-102-01) |
| 8 | `agingBucketsTable` | table | Aging bucket definitions | `agingBuckets[]` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 9 | `bucketMinDays` | table cell | Bucket minimum days | `agingBuckets[].minDays` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 10 | `bucketMaxDays` | table cell | Bucket maximum days | `agingBuckets[].maxDays` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 11 | `bucketOverlapError` | display | Bucket overlap validation error | — | — | — | DIRTY (BR-102-08) |
| 12 | `dashboardBadge` | switch | Show stale badge on dashboard | `notificationSettings.dashboardBadge` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 13 | `emailOnBreach` | switch | Send email on threshold breach | `notificationSettings.emailOnBreach` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 14 | `recipients` | input text | Notification recipient emails | `notificationSettings.recipients` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 15 | `defaultCreditLimit` | input money | Default credit limit for new partners | `defaultParameters.defaultCreditLimit` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 16 | `defaultPaymentDays` | input integer | Default payment days for new partners | `defaultParameters.defaultPaymentDays` | ALGO-APA-016 | UC-APA-102 | LOADED/DIRTY |
| 17 | `resetBtn` | button [SEC] | Reset to system defaults | — | ALGO-APA-017 | UC-APA-102 | LOADED |
| 18 | `confirmDialog` | dialog | Reset confirmation dialog | — | — | — | CONFIRMING |
| 19 | `savingIndicator` | spinner | Save in-progress indicator | — | — | UC-APA-102 | SAVING |
| 20 | `successToast` | toast | Save success notification | — | — | UC-APA-102 | SAVED |
| 21 | `errorState` | banner | Load/save error banner | — | — | UC-APA-102 | ERROR |
| 22 | `loadingSkeleton` | skeleton | Loading placeholder | — | — | — | LOADING |
**Total: 22 items. Target: ≥10. Status: PASS. ALGO coverage: ALGO-APA-016, ALGO-APA-017.**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 22 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to APARSettingsDto or — |
| 3 | §36A Use Case column filled | PASS | UC-APA-102 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 40 keys `APA102_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: consumers APA-001/002/003/101 |
| 14 | §36B checklist itself present | PASS | This section |

## §12. §36D — Damodaran BC Mapping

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

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| APA102_1 | Cấu hình APAR | APAR Configuration |
| APA102_2 | Lưu | Save |
| APA102_3 | Hủy | Cancel |
| APA102_4 | Đặt lại mặc định | Reset to Defaults |
| APA102_5 | Ngưỡng cập nhật dữ liệu | Data Freshness Thresholds |
| APA102_6 | Dữ liệu FRESH (số ngày làm việc) | FRESH Data (business days) |
| APA102_7 | Dữ liệu WARNING (số ngày làm việc) | WARNING Data (business days) |
| APA102_8 | Dữ liệu STALE (số ngày làm việc) | STALE Data (business days) |
| APA102_9 | Thứ tự: FRESH < WARNING < STALE phải đúng | Order: FRESH < WARNING < STALE required |
| APA102_10 | Số ngày phải >= 0 | Days must be >= 0 |
| APA102_11 | Phân tích tuổi nợ Buckets | Aging Analysis Buckets |
| APA102_12 | CURRENT — Trong hạn | CURRENT — Current |
| APA102_13 | PD1_30 — 1–30 ngày | PD1_30 — 1–30 days |
| APA102_14 | PD31_60 — 31–60 ngày | PD31_60 — 31–60 days |
| APA102_15 | PD61_90 — 61–90 ngày | PD61_90 — 61–90 days |
| APA102_16 | PD90P — Trên 90 ngày | PD90P — Over 90 days |
| APA102_17 | Tối thiểu (ngày) | Min (days) |
| APA102_18 | Tối đa (ngày) | Max (days) |
| APA102_19 | Khoảng ngày không được chồng lấn | Day ranges must not overlap |
| APA102_20 | Các khoảng phải liên tục | Ranges must be consecutive |
| APA102_21 | Thông báo khi dữ liệu stale | Notifications on Stale Data |
| APA102_22 | Hiển thị badge trên dashboard khi stale | Show Badge on Dashboard when Stale |
| APA102_23 | Gửi email khi threshold bị vi phạm | Send Email on Threshold Breach |
| APA102_24 | Người nhận | Recipients |
| APA102_25 | Phải có ít nhất 1 email hợp lệ | Must have at least 1 valid email |
| APA102_26 | Giá trị mặc định cho đối tác mới | Default Values for New Partners |
| APA102_27 | Hạn mức tín dụng mặc định (VND) | Default Credit Limit (VND) |
| APA102_28 | Kỳ hạn thanh toán mặc định (ngày) | Default Payment Days |
| APA102_29 | Hạn mức tín dụng phải >= 0 | Credit Limit Must Be >= 0 |
| APA102_30 | Kỳ hạn phải từ 1 đến 365 ngày | Payment Days Must Be 1–365 |
| APA102_31 | Cấu hình đã được lưu | Configuration Saved |
| APA102_32 | Không thể tải cấu hình | Failed to Load Configuration |
| APA102_33 | Không thể lưu cấu hình | Failed to Save Configuration |
| APA102_34 | Bạn có chắc muốn đặt lại mặc định? | Are you sure you want to reset to defaults? |
| APA102_35 | Đã đặt lại mặc định | Defaults Reset |
| APA102_36 | FRESH — Dữ liệu mới | FRESH — Fresh Data |
| APA102_37 | WARNING — Cần cập nhật | WARNING — Needs Update |
| APA102_38 | STALE — Dữ liệu cũ | STALE — Stale Data |
| APA102_39 | FAILED — Lỗi | FAILED — Failed |
| APA102_40 | Đang tải cấu hình... | Loading Configuration... |

**§13 total: 40 keys. Format: `APA102_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- **Consumer screens** (downstream — cấu hình được apply):
  - [APA-001/a](../001/a/SPEC.md) — AR Aging (consumes staleThresholds, agingBuckets)
  - [APA-002/a](../002/a/SPEC.md) — AP Aging + DPO (consumes staleThresholds, agingBuckets)
  - [APA-003/a](../003/a/SPEC.md) — AR Receipt Recording (consumes APARSettings)
  - [APA-101/a](../101/a/SPEC.md) — Partner Credit Limit (consumes agingBuckets, defaultParameters)
- **Event**: APARSettingsUpdated → all consumer screens reload configuration
- **Navigation**: [APA-001/a](../001/a/SPEC.md) → click "Cấu hình" → APA-102
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)
- **Algorithm**: [domain/service/](./domain/service/)
