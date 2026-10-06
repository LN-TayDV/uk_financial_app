# APA-102 — Domain Design

**Screen:** APA-102 — APAR Settings (Cấu hình APAR)
**Bounded Context:** APAR — Accounts Payable / Receivable Configuration
**Screen Type:** S4 — Settings / Config
**Pattern:** Form-based Config Screen (R-fin-L-09 variant)
**Priority:** P2
**Version:** 1.0 — 2026-10-06 (initial canonical design)
**VAS Domain Trace:** Pure configuration — no direct VAS formula traces. Stale thresholds and aging bucket definitions are APAR module-level parameters used by APA-001, APA-002, and APA-003.

---

## §1. Bounded Context & Sub-domain

| Thuộc tính | Giá trị |
|---|---|
| **Domain** | Financial Decision Support |
| **Bounded Context** | APAR Settings (APAR module general configuration) |
| **Sub-domain** | Strategic Finance · Cash Flow & Liquidity Management |
| **Subdomain Type** | Supporting |
| **Business Logic Pattern** | Configuration |
| **Architecture** | Layered |
| **Grain** | `APARSettings` — configuration aggregate for the entire APAR module |
| **Screen Type** | S4 — Settings / Config |
| **Pattern** | Form-based config screen |

**Context Map:**
```
APAR
├── APA-001  — AR Aging
│              consumes: APARSettings.staleThresholds, APARSettings.agingBuckets
├── APA-002  — AP Aging + DPO
│              consumes: APARSettings.staleThresholds, APARSettings.agingBuckets
├── APA-003  — AR Receipt Recording
│              consumes: APARSettings (general APAR params)
├── APA-101  — Partner Credit Limit
│              consumes: APARSettings.agingBuckets
└── APA-102  — APAR Settings (THIS SCREEN — config owner)
        produces: APARSettings → all APAR screens
```

---

## §2. Domain Events

| Event | Description | Published By | Consumed By |
|---|---|---|---|
| `APARSettingsUpdated` | APAR configuration has been saved | APA-102 | APA-001, APA-002, APA-003, APA-101 (reload configuration) |

---

## §3. Core Domain Concepts

| Concept | Description | Consistent with Parent |
|---|---|---|
| `APARSettings` | Tập hợp các tham số cấu hình cho toàn module APAR. Aggregate root. | Consistent — module-level config |
| `StaleThresholds` | Ngưỡng business day để xác định FRESH / WARNING / STALE / FAILED data. | Consistent — consumed by APA-001, APA-002 |
| `AgingBucketDefinition` | Định nghĩa một aging bucket với min/max days. | Consistent — consumed by APA-001, APA-002, APA-101 |
| `NotificationSettings` | Cấu hình thông báo khi snapshot stale. | Consistent |
| `DefaultParameters` | Giá trị mặc định cho credit limit và payment days khi tạo partner. | Consistent — consumed by APA-101 |
| `AgingBucket` | Bucket type: CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P. | Consistent — shared with APA-001, APA-002, APA-101 |

---

## §4. Value Objects

### StaleThresholds (Value Object)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `freshMaxDays` | Integer | ≥ 0 | Business days after as_of for FRESH status |
| `warningMaxDays` | Integer | > freshMaxDays | Business days after as_of for WARNING status |
| `staleMaxDays` | Integer | > warningMaxDays | Business days after as_of for STALE status |

**Default:** freshMaxDays = 1, warningMaxDays = 2, staleMaxDays = 5

### AgingBucketDefinition (Value Object)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `bucketId` | AgingBucket | NOT NULL | CURRENT / PD1_30 / PD31_60 / PD61_90 / PD90P |
| `label` | String | NOT NULL | User-facing label |
| `minDays` | Integer | ≥ 0 | Minimum days past due |
| `maxDays` | Integer | ≥ minDays or -1 for no limit | Maximum days past due |

### NotificationSettings (Value Object)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `emailOnBreach` | Boolean | default false | Gửi email khi stale threshold bị vi phạm |
| `recipients` | String[] | nullable | Danh sách email nhận thông báo |
| `dashboardBadge` | Boolean | default true | Hiển thị badge trên dashboard khi stale |

### DefaultParameters (Value Object)

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `defaultCreditLimit` | Decimal(18,0) | ≥ 0 | Hạn mức mặc định khi tạo partner (VND) |
| `defaultPaymentDays` | Integer | ∈ [1, 365] | Kỳ hạn mặc định khi tạo partner |

### AgingBucket (Enum — READONLY)

| Value | Label VN | Min DPD | Max DPD |
|---|---|---|---|
| `CURRENT` | Trong hạn | −∞ | 0 |
| `PD1_30` | 1–30 ngày | 1 | 30 |
| `PD31_60` | 31–60 ngày | 31 | 60 |
| `PD61_90` | 61–90 ngày | 61 | 90 |
| `PD90P` | Trên 90 ngày | 91 | +∞ |

---

## §5. Entity & Aggregate Root

### APARSettings (Aggregate Root)

Module-level configuration entity. Single record per company.

| Field | Type | Constraints | Notes |
|---|---|---|---|
| `id` | UUID | PK | |
| `companyId` | UUID | FK → Company | |
| `staleThresholds` | StaleThresholds | NOT NULL | See BR-102-01 |
| `agingBuckets` | AgingBucketDefinition[] | NOT NULL, 5 entries | See BR-102-02, BR-102-03 |
| `notificationSettings` | NotificationSettings | NOT NULL | |
| `defaultParameters` | DefaultParameters | NOT NULL | |
| `createdAt` | Timestamp | auto | |
| `updatedAt` | Timestamp | auto | |
| `updatedBy` | UUID | NOT NULL | User who last saved |

---

## §6. Business Rules & Invariants

### §6.1 Stale Threshold Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-01 | `staleThresholds.freshMaxDays < staleThresholds.warningMaxDays < staleThresholds.staleMaxDays` (strictly ordered) | CRITICAL Invariant |
| BR-102-02 | All three threshold values must be ≥ 0 | CRITICAL Invariant |
| BR-102-03 | Snapshot is FRESH if `businessDays(as_of, snapshot) ≤ freshMaxDays` | BUSINESS Calculation |
| BR-102-04 | Snapshot is WARNING if `businessDays(as_of, snapshot) > freshMaxDays && ≤ warningMaxDays` | BUSINESS Calculation |
| BR-102-05 | Snapshot is STALE if `businessDays(as_of, snapshot) > warningMaxDays && ≤ staleMaxDays` | BUSINESS Calculation |
| BR-102-06 | Snapshot is FAILED if `businessDays(as_of, snapshot) > staleMaxDays` OR generation error | BUSINESS Calculation |

### §6.2 Aging Bucket Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-07 | Exactly 5 aging buckets must exist: CURRENT, PD1_30, PD31_60, PD61_90, PD90P | CRITICAL Invariant |
| BR-102-08 | Bucket min/max ranges must NOT overlap | CRITICAL Invariant |
| BR-102-09 | CURRENT bucket must have maxDays = 0 | CRITICAL Invariant |
| BR-102-10 | PD90P bucket must have maxDays = -1 (no upper limit) | CRITICAL Invariant |
| BR-102-11 | Bucket minDays[i+1] = bucket maxDays[i] + 1 (consecutive ranges) | CRITICAL Invariant |

### §6.3 Notification Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-12 | If `emailOnBreach = true` then `recipients` must contain at least 1 valid email | VALIDATION |
| BR-102-13 | Email addresses in `recipients` must be valid format | VALIDATION |

### §6.4 Default Parameter Rules

| ID | Rule | Type |
|---|---|---|
| BR-102-14 | `defaultCreditLimit ≥ 0` | CRITICAL Invariant |
| BR-102-15 | `defaultPaymentDays ∈ [1, 365]` | CRITICAL Invariant |

---

## §7. Domain State (LOCKED Scenario)

| State | Trigger | UI Effect |
|---|---|---|
| `INITIAL` | Screen load | Skeleton loaders for all sections |
| `LOADING` | Data request in-flight | Form skeleton |
| `LOADED` | Settings received | Full form with all sections |
| `SAVING` | Save button pressed — request in-flight | All form fields + buttons disabled |
| `SAVED` | Save succeeded | Success toast, form re-enabled |
| `ERROR` | Save failed (validation or server error) | Error banner + field-level error messages |
| `REVERTING` | Cancel pressed | Revert to loaded values |

---

## §8. Domain Service

### APARSettingsService

```typescript
class APARSettingsService {
    /** Load current APAR settings for a company */
    getSettings(companyId: UUID): APARSettingsDto;

    /** Save APAR settings (all sections) */
    saveSettings(settings: UpsertAPARSettingsDto): APARSettingsDto;

    /** Reset settings to system defaults */
    resetToDefaults(companyId: UUID): APARSettingsDto;
}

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

interface UpsertAPARSettingsDto {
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
}

interface AgingBucketDefinitionDto {
    bucketId: string;    // CURRENT, PD1_30, PD31_60, PD61_90, PD90P
    label: string;
    minDays: number;
    maxDays: number;    // -1 = no limit
}
```

### API Endpoints

```
GET  /api/apar/settings?companyId=
→ APARSettingsDto

PUT  /api/apar/settings
Body: UpsertAPARSettingsDto
→ APARSettingsDto

POST /api/apar/settings/reset
→ APARSettingsDto (reset to defaults)
```

---

## §9. Data Lineage

### §6.1 Screen Item Traceability

#### §6.1.1 Page Header

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Page title | DISPLAY | — | — | UC-00 | Loaded | — |
| Save button | COMMAND | — | UpsertAPARSettingsDto | UC-01 | Default/Disabled/Saving | Click → save |
| Cancel button | COMMAND | — | — | UC-01 | Default | Click → revert |

#### §6.1.2 Section: Stale Thresholds

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Section header | DISPLAY | — | — | — | Loaded | — |
| "Business days for FRESH" input | INPUT | StaleThresholds.freshMaxDays | staleThresholds.freshMaxDays | UC-01 | Empty/Filled/Error | Type |
| "Business days for WARNING" input | INPUT | StaleThresholds.warningMaxDays | staleThresholds.warningMaxDays | UC-01 | Empty/Filled/Error | Type |
| "Business days for STALE" input | INPUT | StaleThresholds.staleMaxDays | staleThresholds.staleMaxDays | UC-01 | Empty/Filled/Error | Type |
| FRESH/WARNING/STALE ordering indicator | FEEDBACK | BR-102-01 | — | — | Valid/Invalid | Inline error if not ordered |

#### §6.1.3 Section: Aging Buckets

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Section header | DISPLAY | — | — | — | Loaded | — |
| Bucket table | DISPLAY/INPUT | AgingBucketDefinition[] | agingBuckets[] | UC-01 | Loaded | — |
| Bucket label col | DISPLAY | AgingBucket.label | agingBuckets[].label | — | Loaded | READONLY badge |
| CURRENT min/max | DISPLAY | AgingBucketDefinition | agingBuckets[0].minDays/maxDays | — | Loaded | READONLY |
| PD1_30 min/max | INPUT | AgingBucketDefinition | agingBuckets[1].minDays/maxDays | UC-01 | Filled/Error | Type (BR-102-11) |
| PD31_60 min/max | INPUT | AgingBucketDefinition | agingBuckets[2].minDays/maxDays | UC-01 | Filled/Error | Type (BR-102-11) |
| PD61_90 min/max | INPUT | AgingBucketDefinition | agingBuckets[3].minDays/maxDays | UC-01 | Filled/Error | Type (BR-102-11) |
| PD90P min/max | DISPLAY | AgingBucketDefinition | agingBuckets[4].minDays/maxDays | — | Loaded | READONLY |
| Bucket overlap error | FEEDBACK | BR-102-08 | — | — | Valid/Invalid | Inline error if overlap |

#### §6.1.4 Section: Notifications

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Section header | DISPLAY | — | — | — | Loaded | — |
| "Email on breach" toggle | TOGGLE | NotificationSettings.emailOnBreach | notificationSettings.emailOnBreach | UC-01 | Off/On | Toggle |
| "Recipients" input | INPUT | NotificationSettings.recipients | notificationSettings.recipients | UC-01 | Empty/Filled/Error | Type |
| "Dashboard badge" toggle | TOGGLE | NotificationSettings.dashboardBadge | notificationSettings.dashboardBadge | UC-01 | Off/On | Toggle |

#### §6.1.5 Section: Defaults

| Screen Item | Type | Domain | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|
| Section header | DISPLAY | — | — | — | Loaded | — |
| "Default credit limit" input | INPUT | DefaultParameters.defaultCreditLimit | defaultParameters.defaultCreditLimit | UC-01 | Empty/Filled/Error | Type |
| "Default payment days" input | INPUT | DefaultParameters.defaultPaymentDays | defaultParameters.defaultPaymentDays | UC-01 | Empty/Filled/Error | Type |

## §36B Canonical Checklist

| # | Checklist Item | Status |
|---|---|---|
| 1 | Bounded Context — APAR Settings (APAR module configuration) | PASS |
| 2 | Sub-domain — Strategic Finance · Cash Flow & Liquidity Management (Supporting) | PASS |
| 3 | Business Logic Pattern — Configuration | PASS |
| 4 | Entity & Aggregate Root — APARSettings | PASS |
| 5 | Value Objects — StaleThresholds, AgingBucketDefinition, NotificationSettings, DefaultParameters | PASS |
| 6 | Domain Services — APARSettingsService | PASS |
| 7 | Domain Events — APARSettingsUpdated (published to APA-001, APA-002, APA-003, APA-101) | PASS |
| 8 | Business Rules — BR-102-01 through BR-102-15 | PASS |
| 9 | Domain State — State machine (INITIAL/LOADING/LOADED/SAVING/SAVED/ERROR/REVERTING) | PASS |
| 10 | Data Lineage — produces for APA-001, APA-002, APA-003, APA-101 (no upstream dependencies) | PASS |
| 11 | Screen Traceability — §6.1 with subsections §6.1.1 through §6.1.5 | PASS |
| 12 | Algorithm Index — §10 with ALGO-APA-015 through ALGO-APA-019 | PASS |

## §6.2 Domain Traceability Summary

| Direction | BC / Module | Produces | Consumes | Cross-checks |
|---|---|---|---|---|
| Upstream | — | — | — | — |
| Same | APA-102 | APARSettings | — | — |
| Downstream | APA-001 | APARSettings | — | APA-002, APA-003, APA-101 |

## §6.3 I18N Key Coverage

| Prefix | Keys | Count |
|---|---|---|
| `apa_102_` | title | 1 |
| `apa_102_section_` | staleThresholds, agingBuckets, notifications, defaults | 4 |
| `apa_102_field_` | freshMaxDays, warningMaxDays, staleMaxDays, label, minDays, maxDays, emailOnBreach, recipients, dashboardBadge, defaultCreditLimit, defaultPaymentDays | 11 |
| `apa_102_toggle_` | emailOnBreach, dashboardBadge | 2 |
| `apa_102_btn_` | save, cancel, reset | 3 |
| `apa_102_validation_` | thresholdsOrdered, bucketsNonOverlap, emailRequired | 3 |
| `apa_102_success_` | saved | 1 |
| `apa_102_bucket_` | label, minDays, maxDays for current/pd1_30/pd31_60/pd61_90/pd90p | 15 |
| `apa.bucket._` | current, pd1_30, pd31_60, pd61_90, pd90p (shared) | 5 |
| **Total** | | **45 keys** |

| Screen Item | i18n Key (suggested) |
|---|---|
| Page title | `apa.102.title` — "Cấu hình APAR" |
| Section: Stale Thresholds | `apa.102.section.staleThresholds` |
| Field: Business days for FRESH | `apa.102.field.freshMaxDays` |
| Field: Business days for WARNING | `apa.102.field.warningMaxDays` |
| Field: Business days for STALE | `apa.102.field.staleMaxDays` |
| Section: Aging Buckets | `apa.102.section.agingBuckets` |
| Bucket CURRENT | `apa.bucket.current` |
| Bucket PD1_30 | `apa.bucket.pd1_30` |
| Bucket PD31_60 | `apa.bucket.pd31_60` |
| Bucket PD61_90 | `apa.bucket.pd61_90` |
| Bucket PD90P | `apa.bucket.pd90p` |
| Section: Notifications | `apa.102.section.notifications` |
| Toggle: Email on breach | `apa.102.toggle.emailOnBreach` |
| Field: Recipients | `apa.102.field.recipients` |
| Toggle: Dashboard badge | `apa.102.toggle.dashboardBadge` |
| Section: Defaults | `apa.102.section.defaults` |
| Field: Default credit limit | `apa.102.field.defaultCreditLimit` |
| Field: Default payment days | `apa.102.field.defaultPaymentDays` |
| Button: Save | `apa.102.btn.save` |
| Button: Cancel | `apa.102.btn.cancel` |
| Validation: thresholds ordered | `apa.102.validation.thresholdsOrdered` |
| Validation: buckets non-overlap | `apa.102.validation.bucketsNonOverlap` |
| Validation: email required | `apa.102.validation.emailRequired` |
| Success: saved | `apa.102.success.saved` |

---

## §10. Service Algorithm Index

| ALGO-ID | Algorithm | Input | Output | Provenance |
|---|---|---|---|---|
| `ALGO-APA-015` | getSettings | companyId | APARSettingsDto (all 4 sections) | Internal APAR config |
| `ALGO-APA-016` | saveSettings | UpsertAPARSettingsDto | APARSettingsDto (validated + persisted) | BR-102-01 through BR-102-15 |
| `ALGO-APA-017` | resetToDefaults | companyId | APARSettingsDto (system defaults) | System defaults |
| `ALGO-APA-018` | computeDataFreshness | asOfDate, snapshotDate, StaleThresholds | DataFreshness (FRESH/WARNING/STALE/FAILED) | BR-102-03 through BR-102-06 |
| `ALGO-APA-019` | assignAgingBucket | daysPastDue, AgingBucketDefinition[] | AgingBucket | BR-102-07 through BR-102-11 |
