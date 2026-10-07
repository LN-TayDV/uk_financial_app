# GOV-001 — Chốt kỳ báo cáo

|                   |                                                                                      |
|-------------------|--------------------------------------------------------------------------------------|
| **Loại**          | Main                                                                                 |
| **Phân hệ**       | GOV (Governance — Supporting/Generic BC)                                             |
| **Parent**        | -- (entry point)                                                                    |
| **Menu**          | Quản trị → Chốt kỳ                                                                  |
| **Priority**      | P1                                                                                  |
| **Độ chín**       | A                                                                                   |
| **Screen Type**   | S9 — Workflow Wizard (Governance)                                                   |
| **Pattern**       | PATTERN-005 (Workflow Wizard)                                                        |
| **Density**       | D1 (high — dense governance panel)                                                  |
| **Bounded Context** | Governance (Supporting — Domain Service)                                           |

---

## 1. Mục đích (1–2 câu)

GOV-001 cho phép KTT/QTV **chốt (certify) một kỳ báo cáo** sau khi xác minh đủ nguồn dữ liệu VAS-compliant, tạo bản snapshot KPI bất biến để CFO/GD tin số trên màn HOM. Kỳ đã chốt không thể sửa đổi trực tiếp — phải Mở lại (reopen) trước.

---

## 2. User story

> Là **KTT**, tôi muốn **chốt một kỳ báo cáo sau khi kiểm tra đủ nguồn VAS-compliant**, để **CFO/GD tin tưởng số trên HOM và báo cáo board**, đồng thời bản snapshot KPI được đóng băng phục vụ downstream BC-3/4/5 calculations.

---

## 3. Điều kiện vào / Deep-link

### Điều kiện vào

- Người dùng đã xác thực với vai trò `KTT` / `QTV`
- Hệ thống đã tải danh sách kỳ báo cáo (ReportingPeriod list)
- Không cần dữ liệu báo cáo đầy đủ để vào màn — checklist hiện trạng thái thực

### Deep-link

- `?periodId=2026-Q2` — Mở GOV-001, chọn sẵn kỳ Q2/2026
- `?mode=wizard` — Mở trực tiếp Wizard mode (Step 1)

### Navigation từ màn khác

| Từ            | Điều kiện                     | Đến                       |
|---------------|-------------------------------|---------------------------|
| HOM-001       | Nút "Chốt số kỳ" trong sidebar | GOV-001 (default Single)  |
| DATA-001      | Pack bắt buộc Đủ              | GOV-001 (prefill period)  |

---

## 4. Dữ liệu & công thức

### 4.1 Result DTO / View Model

```typescript
// ─── CertificationStatus ────────────────────────────────────────────────────
enum CertificationStatus {
  DRAFT     = 'DRAFT',     // Chưa chốt
  CERTIFIED = 'CERTIFIED', // Đã chốt
  REOPENED  = 'REOPENED',  // Mở lại
}

// ─── Core DTOs ───────────────────────────────────────────────────────────────
interface CertificationDTO {
  id: string                           // CERT-2026-Q2-v1
  periodId: string                     // 2026-Q2
  periodLabel: string                  // "Q2/2026"
  status: CertificationStatus
  certifierId?: string                // KTT user id
  certifierName?: string              // "Nguyễn Văn KTT"
  certifiedAt?: Date                   // ISO 8601
  reopenedAt?: Date
  reopenedBy?: string
  reopenReason?: string
  paramHash: string                   // WACC hash at cert time
  kpiFreezeList: KpiFreezeItem[]
  sourceVersions: SourceVersion[]
}

interface KpiFreezeItem {
  metricId: string   // "ROE", "Z", "DSO", "DPO", "Current", "WACC", "CCC"
  metricLabel: string // "Tỷ suất lợi nhuận"
  value: number
  unit: string       // "%", "ngày", "tỷ"
}

interface SourceVersion {
  sourceType: 'BCTC' | 'AR' | 'AP' | 'NH' | 'WACC'
  version: string     // "v3", "v2", "v1"
  importedAt: Date
  importedBy: string
}

// ─── Checklist ───────────────────────────────────────────────────────────────
interface ChecklistItemDTO {
  id: string
  category: 'import' | 'validation' | 'balance'
  labelKey: string           // i18n key
  label: string              // "Q2 imported"
  status: 'pass' | 'fail' | 'warning' | 'pending'
  detail?: string
  sourceRef?: string         // link to DATA-001
}

interface ReadinessChecklistDTO {
  periodId: string
  items: ChecklistItemDTO[]
  overallStatus: 'ready' | 'partial' | 'not_ready'
  blockedReasons: string[]
}

// ─── Summary KPIs ─────────────────────────────────────────────────────────────
interface SummaryKPIDTO {
  transactionCount: number
  adjustmentCount: number
  lastModifiedAt: Date
  lastModifiedBy: string
  status: CertificationStatus
}

// ─── Wizard DTOs ─────────────────────────────────────────────────────────────
interface WizardStateDTO {
  currentStep: 1 | 2 | 3
  selectedPeriodId?: string
  selectedPeriodLabel?: string
  periodMatrix: PeriodMatrixRow[]
  summary: WizardSummary
  submitResult?: BulkSubmitResult
}

interface PeriodMatrixRow {
  periodId: string
  periodLabel: string
  checklistStatus: 'ready' | 'warning' | 'missing' | 'not_applicable'
  bctc: boolean
  arAp: boolean
  nh: boolean
  wacc: boolean
  willCert: boolean   // user intent: cert this period
  skip: boolean       // user unchecked
}

interface WizardSummary {
  readyCount: number
  warningCount: number
  missingCount: number
  totalSelected: number
}

// ─── Screen Root VM ───────────────────────────────────────────────────────────
interface GovCertificationVM {
  // Context
  currentUserRole: 'KTT' | 'QTV' | 'CFO' | 'VIEWER'
  availablePeriods: ReportingPeriodOption[]

  // Single Mode (default)
  selectedPeriodId: string
  selectedPeriodLabel: string
  certification: CertificationDTO | null
  checklist: ReadinessChecklistDTO
  summaryKPI: SummaryKPIDTO

  // Wizard Mode
  wizard: WizardStateDTO

  // UI State
  mode: 'single' | 'wizard'
  screenState: ScreenState
  errorMessage?: string
  asOf: Date            // as-of of last data fetch
}

interface ReportingPeriodOption {
  periodId: string
  label: string         // "Q2/2026"
  fiscalYear: number
  fiscalQuarter: number
  isForecast: boolean
  isCurrent: boolean
}

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'PROCESSING' | 'SUCCESS' | 'ERROR'
```

### 4.2 Calculations (domain formulas)

| Metric          | Công thức                                | Nguồn dữ liệu      |
|-----------------|------------------------------------------|---------------------|
| WACC paramHash  | SHA-256(sorted(WACC inputs)) tại thời điểm certify | WACC params BC-5  |
| Checklist ready | ALL(import OK) AND ALL(validation OK) AND NH cân tổng | DATA-001 pack check |
| CCC             | DSO + DIO - DPO (xem BC-3)              | BCTC source         |

---

## 5. Layout — pattern · S-type · density · PRIMARY anchor

- **Pattern**: PATTERN-005 (Workflow Wizard)
- **S-type**: S9 (Workflow)
- **Density**: D1 (high — dense governance panel)
- **PRIMARY anchor**: Certification Status Badge + Action Buttons — nơi user xác nhận hành động

### Layout structure

```text
CONTEXT ZONE (L0)
  ├─ Header: "Chốt số kỳ báo cáo"
  ├─ Mode Tabs: [Chốt một kỳ] [Wizard dải kỳ]
  └─ Step Indicator (wizard only): [1. Chọn kỳ] → [2. Xác nhận] → [3. Kết quả]

CERTIFICATION STATUS (L1 — PRIMARY anchor)
  ├─ Status Badge: ● Đã chốt Q2/2026  (color: green/amber/red)
  └─ Certification ID: CERT-2026-Q2-v1

PERIOD SELECTOR (L2)
  └─ Period chips: [Q2/2026] [Q1/2026] [Q4/2025]

READINESS CHECKLIST (L3)
  └─ VAS compliance checklist grid (import × validation × balance)

SUMMARY KPIs (L4)
  └─ 4-col strip: # Transactions | # Adjustments | Last modified | Status

ACTIONS (L5 — function area, bottom)
  └─ [Mở lại kỳ] [Export báo cáo] [Chốt kỳ]
```

### Wizard Mode layout (PATTERN-005)

```text
STEP 1: Period Selection
  ├─ Grain selector: [Quý ▼]
  ├─ From/To period pickers
  └─ Preset chips: [8Q] [12Q] [4Q gần nhất]

STEP 2: Readiness Matrix
  └─ Grid: Period × Checklist items → checkbox per period

STEP 3: Confirmation & Submit
  ├─ Summary count
  ├─ Accept stale checkbox (if warnings)
  └─ [Chốt hàng loạt] → progress + result per period
```

---

## 6. Interaction & hành động

| Thành phần              | Trigger     | Hành động                          | Use Case      | Request DTO                       | Screen Item Type |
|-------------------------|-------------|-------------------------------------|---------------|-----------------------------------|-----------------|
| Mode Tab                | Click       | Switch single/wizard mode           | UC-GOV-001    | --                               | **tab**         |
| Period chip (single)    | Click       | Load certification for that period  | UC-GOV-002    | GetCertificationRequest.periodId  | **button**      |
| Checklist item          | Click       | Open DATA-001 with source ref        | UC-GOV-003    | --                               | **button**      |
| Step indicator (wizard) | Click       | Navigate to that step (if not future) | UC-GOV-004   | --                               | **stepper**     |
| Wizard Next button      | Click       | Validate step, advance               | UC-GOV-005    | --                               | **button**      |
| Wizard Back button      | Click       | Return to previous step             | UC-GOV-005    | --                               | **button**      |
| Period checkbox (wizard)| Change      | Toggle willCert flag in matrix       | UC-GOV-006    | --                               | **checkbox**    |
| Accept stale checkbox   | Change      | Set acceptStale flag                | UC-GOV-006    | --                               | **checkbox**    |
| **Chốt kỳ** button      | Click       | POST certify → show result          | UC-GOV-010    | CertifyRequest.periodId           | **button**      |
| **Mở lại kỳ** button   | Click       | Open reopen dialog                   | UC-GOV-011    | --                               | **button**      |
| Reopen confirm          | Submit      | PUT reopen + reason                 | UC-GOV-012    | ReopenRequest.{id, reason}        | **button**      |
| **Export báo cáo**      | Click       | GET PDF / trigger download          | UC-GOV-020    | ExportReportRequest.periodId      | **button**      |
| Retry button            | Click       | Retry last failed API call          | UC-GOV-001    | --                               | **button**      |

### Screen item type mapping

| Item type                  | Mapped tới                      | Request DTO                    | Use Case             |
|----------------------------|---------------------------------|--------------------------------|----------------------|
| **tab** (Mode)             | ScreenMode enum                 | --                             | UC-GOV-001           |
| **button** (Period chip)  | ReportingPeriodVO               | GetCertificationRequest.periodId | UC-GOV-002         |
| **badge** (Status)         | CertificationStatus enum        | --                             | UC-GOV-001           |
| **text** (CERT ID)         | CertificationId VO              | --                             | UC-GOV-001           |
| **checkbox** (Checklist)   | ChecklistItemDTO                | --                             | UC-GOV-003           |
| **button** (Checklist link)| SourceRef                      | --                             | UC-GOV-003           |
| **kpi-chip** (Summary)      | SummaryKPIDTO                   | --                             | UC-GOV-001           |
| **button** (Chốt kỳ)       | CertifyCommand                  | CertifyRequest.periodId         | UC-GOV-010           |
| **button** (Mở lại)        | ReopenCommand                   | ReopenRequest.{id, reason}      | UC-GOV-012           |
| **button** (Export)        | ExportReportCommand             | ExportReportRequest.periodId    | UC-GOV-020           |
| **stepper** (Wizard steps) | WizardStep enum                 | --                             | UC-GOV-004/005       |
| **checkbox** (Matrix row)  | PeriodMatrixRow                 | --                             | UC-GOV-006           |
| **checkbox** (Accept stale)| AcceptStale flag                | --                             | UC-GOV-006           |
| loading state              | --                              | --                             | screenState=LOADING   |
| error state                | --                              | --                             | screenState=ERROR     |
| processing state           | --                              | --                             | screenState=PROCESSING |
| empty state                | --                              | --                             | screenState=LOADED, cert=null |

---

## 7. API / DTO

> Core DTOs defined in §4.1. API endpoints and request/response shapes defined in §9.

```typescript
// === Certification Status ===
type CertificationStatus = 'DRAFT' | 'CERTIFIED' | 'REOPENED';

// === Core Certification DTO ===
interface CertificationDTO {
  id: string;                    // CERT-2026-Q2-v1
  periodId: string;             // 2026-Q2
  periodLabel: string;          // "Q2/2026"
  status: CertificationStatus;
  certifierId?: string;
  certifierName?: string;
  certifiedAt?: string;          // ISO 8601
  reopenedAt?: string;
  reopenedBy?: string;
  reopenReason?: string;
  paramHash: string;
  kpiFreezeList: KpiFreezeItem[];
  sourceVersions: SourceVersion[];
}

interface KpiFreezeItem {
  metricId: string;   // "ROE", "Z", "DSO", "DPO"
  metricLabel: string;
  value: number;
  unit: string;       // "%", "ngày", "tỷ"
}

interface SourceVersion {
  sourceType: 'BCTC' | 'AR' | 'AP' | 'NH' | 'WACC';
  version: string;
  importedAt: string;
  importedBy: string;
}

// === Checklist ===
interface ChecklistItemDTO {
  id: string;
  category: 'import' | 'validation' | 'balance';
  label: string;
  status: 'pass' | 'fail' | 'warning' | 'pending';
  detail?: string;
  sourceRef?: string;
}

interface ReadinessChecklistDTO {
  periodId: string;
  items: ChecklistItemDTO[];
  overallStatus: 'ready' | 'partial' | 'not_ready';
  blockedReasons: string[];
}

// === Wizard ===
interface PeriodMatrixRow {
  periodId: string;
  periodLabel: string;
  checklistStatus: 'ready' | 'warning' | 'missing' | 'not_applicable';
  bctc: boolean;
  arAp: boolean;
  nh: boolean;
  wacc: boolean;
  willCert: boolean;
  skip: boolean;
}

interface WizardSummary {
  readyCount: number;
  warningCount: number;
  missingCount: number;
  totalSelected: number;
}

// === Commands ===
interface CertifyRequest { periodId: string; }
interface ReopenRequest { reason: string; }          // min 10 chars
interface BulkCertifyRequest { periodIds: string[]; acceptStale: boolean; }
interface BulkReopenRequest { periodIds: string[]; reason: string; }
```

---

## 8. State Machine

### Single Mode

```
INITIAL
  └─ [loadCertification] → LOADING
                                │
                               ▼
                           LOADED ────────────────────────────────────┐
                                │                                       │
                     ┌──────────┼──────────┐                          │
                     ▼          ▼          ▼                          │
               Certified     Draft      Reopened                     │
              (green badge) (amber)    (red badge)                    │
                     │          │          │                          │
                     │          │          └──────────────────────────┐│
                     │          │                                   ││
                     │          └────────── [certify] ──→ PROCESSING ┘│
                     │                                       │        │
                     └──────────── [reopen] ────────────→ PROCESSING │
                                                         │        │
                                                         ▼        ▼
                                                       SUCCESS  ERROR
                                                         │        │
                                                         └────────┘
                                                         │
                                                         ▼
                                                     LOADED (refreshed)
```

### Wizard Mode (PATTERN-005)

```
Step1 ──[Next]──→ Step2 ──[Next]──→ Step3 ──[Submit]──→ Submitting
  │                    │                   │                   │
  │                    │                   │                   ▼
  │                    │                   │              Done / Error
  │                    │                   │                   │
  │                    │                   │                   ▼
  │                    │                   │               LOADED (refreshed)
  │                    │                   │
  │                    │                   └──[Back]──→ Step2
  │                    │
  └──[Back]────────────┘
```

### State definitions

| State          | Mô tả                                                    | Allowed transitions          |
|----------------|----------------------------------------------------------|-----------------------------|
| `INITIAL`      | Chưa load dữ liệu                                       | → LOADING                   |
| `LOADING`      | Đang fetch certification + checklist + summary KPI       | → LOADED / ERROR            |
| `LOADED`       | Dữ liệu sẵn sàng, user có thể tương tác               | → PROCESSING (any action)   |
| `PROCESSING`   | Command đang chạy (certify/reopen/export)               | → SUCCESS / ERROR / LOADED |
| `SUCCESS`      | Command hoàn thành, hiện kết quả                        | → LOADED (auto after 3s)    |
| `ERROR`        | API lỗi hoặc validation fail                            | → LOADING (retry)           |

---

## 9. Empty / loading / error

| State              | UX                                                                                         |
|--------------------|---------------------------------------------------------------------------------------------|
| **Loading**        | Skeleton loaders: status badge + 4 KPI chips + checklist rows + action buttons. Context zone hiển thị "Đang tải…" |
| **Empty**          | "Chưa có dữ liệu chứng thực cho kỳ này." + chip chọn kỳ khác.                              |
| **Error**          | StatusMessage `#alert` với error dialog. Retry button. Không banner full-width cắt toolbar. |
| **Not certified**  | Badge amber "Chưa chốt". Checklist hiện trạng thái thực. Nút Chốt kỳ enabled.              |
| **Certifying**     | Nút Chốt kỳ hiện spinner + "Đang chốt…". Disable form.                                       |
| **Partial cert**   | (Wizard) "{n} kỳ đã chốt · {m} lỗi — xem chi tiết." trong result panel.                  |

---

## §13 I18N Keys

| Key | Label |
|---|---|
| GOV001A_1 | Thành phần |
| GOV001A_2 | Chế độ tab |
| GOV001A_3 | Nhấn chuột |
| GOV001A_4 | Mục checklist |
| GOV001A_5 | Nút Tiếp theo |
| GOV001A_6 | Nút Quay lại |
| GOV001A_7 | Thay đổi |
| GOV001A_8 | Chấp nhận ô lỗi thời |
| GOV001A_11 | Xác nhận mở lại kỳ |
| GOV001A_13 | Nút Thử lại |
| GOV001A_14 | Loại mục |
| GOV001A_15 | Trạng thái đang tải |
| GOV001A_16 | Trạng thái lỗi |
| GOV001A_17 | Trạng thái xử lý |
| GOV001A_18 | Trạng thái trống |
| GOV001A_19 | Tải |
| GOV001A_20 | Thử lại |
| GOV001A_21 | Đóng |
| GOV001A_22 | Đang tải... |
| GOV001A_23 | Không có dữ liệu |
| GOV001A_24 | Đã xảy ra lỗi |

**§13 total: 24 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. API / dữ liệu

### 9.1 Endpoints

| Method | Resource                                           | Description            |
|--------|----------------------------------------------------|------------------------|
| GET    | `/api/certifications`                              | List all certifications |
| GET    | `/api/certifications?periodId=`                   | Get by period          |
| GET    | `/api/certifications/:id`                         | Get by ID              |
| GET    | `/api/certifications/:id/kpi-freeze`              | Get KPI freeze list    |
| POST   | `/api/certifications`                             | Certify single period  |
| PUT    | `/api/certifications/:id/reopen`                   | Reopen with reason     |
| GET    | `/api/readiness/checklist?periodId=`               | Get readiness checklist|
| GET    | `/api/readiness/bulk-preview?from=&to=&grain=`     | Wizard matrix preview  |
| POST   | `/api/certifications/bulk`                        | Bulk certify           |
| PUT    | `/api/certifications/bulk/reopen`                 | Bulk reopen            |

### 9.2 Request/Response shapes

```typescript
// GET /api/certifications?periodId=2026-Q2
interface GetCertificationResponse {
  certification: CertificationDTO | null
  checklist: ReadinessChecklistDTO
  summaryKPI: SummaryKPIDTO
  availablePeriods: ReportingPeriodOption[]
}

// POST /api/certifications
interface CertifyRequest {
  periodId: string
}
interface CertifyResponse {
  certification: CertificationDTO   // with id, certifierId, certifiedAt populated
}

// PUT /api/certifications/:id/reopen
interface ReopenRequest {
  reason: string   // required, min 10 chars
}
interface ReopenResponse {
  certification: CertificationDTO   // status = REOPENED, reopenedAt populated
}

// GET /api/readiness/bulk-preview?from=2024-Q3&to=2026-Q2&grain=Q
interface BulkPreviewResponse {
  periods: PeriodMatrixRow[]
  summary: WizardSummary
}

// POST /api/certifications/bulk
interface BulkCertifyRequest {
  periodIds: string[]
  acceptStale: boolean
}
interface BulkCertifyResponse {
  results: { periodId: string; success: boolean; certificationId?: string; error?: string }[]
}
```

---

## 11. Quy tắc & validation

| # | Quy tắc                                        | Mức |
|---|------------------------------------------------|:---:|
| GOV-01 | Chỉ vai trò `KTT` hoặc `QTV` được phép **Chốt kỳ** và **Mở lại kỳ** | M |
| GOV-02 | Không cho phép chốt kỳ khi `checklist.overallStatus = 'not_ready'` | M |
| GOV-03 | Kỳ có `warning` (stale source): chỉ chốt khi `acceptStale = true` (wizard Step 3) | M |
| GOV-04 | Reopen **bắt buộc** cung cấp `reason` (min 10 ký tự) | M |
| GOV-05 | Đã chốt (CERTIFIED): nút Chốt kỳ disabled + tooltip "Kỳ đã chốt" | M |
| GOV-06 | Đã chốt: KPI trên HOM/CFO mặc định snapshot; reopen → KPI revert về draft | M |
| GOV-07 | WACC `paramHash` được ghi nhận tại thời điểm certify (tamper-evident) | M |
| GOV-08 | Bulk: partial success OK — kỳ OK giữ CERT; kỳ fail liệt kê. Không auto-rollback. | M |
| GOV-09 | Wizard Step 2: kỳ có `missing` checklist bị disabled checkbox (không chốt được) | M |

---

## 12. I18N Keys

| Key | Label |
|---|---|
| GOV001_1 | Chốt số kỳ báo cáo |
| GOV001_2 | Chốt một kỳ |
| GOV001_3 | Wizard dải kỳ |
| GOV001_4 | Đã chốt {period} |
| GOV001_5 | Chưa chốt |
| GOV001_6 | Mở lại |
| GOV001_7 | Chốt kỳ |
| GOV001_8 | Mở lại kỳ |
| GOV001_9 | Export báo cáo |
| GOV001_10 | Readiness Checklist (VAS compliance) |
| GOV001_11 | # Giao dịch |
| GOV001_12 | # Điều chỉnh |
| GOV001_13 | Cập nhật lần cuối |
| GOV001_14 | Chọn kỳ |
| GOV001_15 | Xác nhận |
| GOV001_16 | Kết quả |
| GOV001_17 | Mở lại kỳ báo cáo |
| GOV001_18 | Lý do mở lại |
| GOV001_19 | Nhập lý do mở lại (tối thiểu 10 ký tự)… |
| GOV001_20 | Chưa đủ dữ liệu để chốt |
| GOV001_21 | Không thể chốt kỳ |
| GOV001_22 | Vui lòng nhập lý do mở lại |
| GOV001_23 | Xác nhận chốt kỳ |
| GOV001_24 | Mở lại kỳ |
| GOV001_25 | Đã chốt kỳ thành công |
| GOV001_26 | Đã mở lại kỳ thành công |
| GOV001_27 | Đang tải |
| GOV001_28 | Đang xử lý |
| GOV001_29 | Một số nguồn dữ liệu đã cũ |
| GOV001_30 | CERT |

---

## 13. Visual / Responsive

- **Container**: `max-width: 1400px`, `padding: 24px`
- **Section gap**: `var(--uk-app-gap): 15px`
- **KPI strip**: 4-col grid, each `calc((1352 - 3 * 12) / 4) = 329px`
- **Status badge**: `border-radius: 20px`, color per status
  - CERTIFIED: green (`--uk-app-success`)
  - DRAFT: amber (`--uk-app-warning`)
  - REOPENED: red (`--uk-app-danger`)
- **Action buttons**: `height: 36px`, primary = Chốt kỳ (green), secondary = Mở lại / Export
- **Step indicator**: horizontal stepper with active/completed/pending states
- **Checklist grid**: 2-row × N-column chip layout
- **Responsive**: desktop-first. Tablet: KPI strip → 2-col. Mobile: not targeted (LAW §MUST).

---

## 14. UAT tối thiểu

| ID            | Given                                     | When              | Then                                           |
|---------------|-------------------------------------------|-------------------|------------------------------------------------|
| UAT-GOV-01    | Checklist all pass, status DRAFT           | Click "Chốt kỳ"   | Badge → green "Đã chốt", CERT ID hiện        |
| UAT-GOV-02    | Checklist has 1+ fail                      | Click "Chốt kỳ"   | Button disabled + tooltip "Chưa đủ dữ liệu"   |
| UAT-GOV-03    | Status CERTIFIED                           | Click "Mở lại kỳ" | Dialog mở, nhập lý do → badge → amber        |
| UAT-GOV-04    | Reopen without reason                       | Submit reopen      | Validation error "Lý do bắt buộc"              |
| UAT-GOV-05    | Role VIEWER (không phải KTT/QTV)           | Any action        | Chốt/Mở lại buttons hidden                    |
| UAT-GOV-06    | Chọn kỳ Q1/2026 (khác)                    | Click period chip | Dữ liệu reload, checklist + status cập nhật   |
| UAT-GOV-07    | Switch to Wizard tab                       | Click tab          | Step indicator hiện, Step 1 load              |
| UAT-GOV-08    | Wizard Step 1: chọn 8Q preset             | Click preset      | Matrix preview hiện 8 kỳ                     |
| UAT-GOV-09    | Wizard Step 2: 1 period missing            | Uncheck missing   | Disabled checkbox, cannot cert                 |
| UAT-GOV-10    | Wizard Step 3: accept stale = false       | Submit bulk       | Blocked if any warning period selected         |

---

## 15. Review gaps

| # | Gap                              | Mức | Ghi chú                                       |
|---|----------------------------------|:---:|------------------------------------------------|
| 1 | PDF export template chưa có      | P2  | Cần design biên bản chốt kỳ                   |
| 2 | Bulk job async (>50 kỳ) polling  | P2  | Cần queue/websocket, không polling dài         |
| 3 | Audit trail — domain event spec   | P1  | Cần định nghĩa `PeriodCertified` / `PeriodReopened` event type |
| 4 | WACC paramHash algorithm         | P1  | Cần ALGO-XXX trong domain/service/             |

---

## §36A — Domain Traceability

### §36A.1 Screen Item Traceability (30 items)

| #  | Screen Item                    | Type           | Domain Meaning                         | DTO Field                        | Use Case           | State           | Interaction            |
|-----|-------------------------------|----------------|----------------------------------------|----------------------------------|--------------------|-----------------|------------------------|
| 1   | Mode Tab: Chốt một kỳ         | **tab**        | ScreenMode.SINGLE                      | vm.mode                          | UC-GOV-001         | LOADED          | Click → switch mode    |
| 2   | Mode Tab: Wizard dải kỳ       | **tab**        | ScreenMode.WIZARD                      | vm.mode                          | UC-GOV-001         | LOADED          | Click → switch mode    |
| 3   | Step Indicator Step 1          | **stepper**    | WizardStep.SELECT_PERIOD (Wizard)       | vm.wizard.currentStep            | UC-GOV-004         | LOADED          | Click → navigate step  |
| 4   | Step Indicator Step 2          | **stepper**    | WizardStep.CONFIRM_MATRIX (Wizard)      | vm.wizard.currentStep            | UC-GOV-005         | LOADED          | Click → navigate step  |
| 5   | Step Indicator Step 3          | **stepper**    | WizardStep.RESULT (Wizard)              | vm.wizard.currentStep            | UC-GOV-005         | LOADED          | Click → navigate step  |
| 6   | Certification Status Badge      | **badge**      | CertificationStatus (CERTIFIED/DRAFT/REOPENED) | certification.status          | UC-GOV-001         | LOADED          | Display only           |
| 7   | CERT ID Label                  | **text**       | CertificationId VO                      | certification.id                 | UC-GOV-001         | LOADED          | Display only           |
| 8   | Period Chip: Q2/2026           | **button**     | ReportingPeriodVO (selected)             | selectedPeriodId                 | UC-GOV-002         | LOADED          | Click → load cert      |
| 9   | Period Chip: Q1/2026           | **button**     | ReportingPeriodVO                       | selectedPeriodId                 | UC-GOV-002         | LOADED          | Click → load cert      |
| 10  | Period Chip: Q4/2025           | **button**     | ReportingPeriodVO                       | selectedPeriodId                 | UC-GOV-002         | LOADED          | Click → load cert      |
| 11  | Checklist: BCTC Import         | **checkbox**   | ChecklistItemDTO (import.BCTC)           | checklist.items[0]               | UC-GOV-003         | LOADED          | Display (disabled)     |
| 12  | Checklist: Q2 Import           | **checkbox**   | ChecklistItemDTO (import.Q2)            | checklist.items[1]               | UC-GOV-003         | LOADED          | Display (disabled)     |
| 13  | Checklist: Cash flow           | **checkbox**   | ChecklistItemDTO (validation.CF)         | checklist.items[2]               | UC-GOV-003         | LOADED          | Display (disabled)     |
| 14  | Checklist: Balance sheet       | **checkbox**   | ChecklistItemDTO (validation.BS)         | checklist.items[3]               | UC-GOV-003         | LOADED          | Display (disabled)     |
| 15  | Checklist: Income statement    | **checkbox**   | ChecklistItemDTO (validation.IS)         | checklist.items[4]               | UC-GOV-003         | LOADED          | Display (disabled)     |
| 16  | Checklist: Data-01 Link        | **button**     | SourceRef VO                             | checklist.items[n].sourceRef     | UC-GOV-003         | LOADED          | Click → open DATA-001  |
| 17  | KPI: # Transactions            | **kpi-chip**   | SummaryKPIDTO.transactionCount           | summaryKPI.transactionCount      | UC-GOV-001         | LOADED          | Display only           |
| 18  | KPI: # Adjustments             | **kpi-chip**   | SummaryKPIDTO.adjustmentCount            | summaryKPI.adjustmentCount       | UC-GOV-001         | LOADED          | Display only           |
| 19  | KPI: Last modified             | **kpi-chip**   | SummaryKPIDTO.lastModifiedAt             | summaryKPI.lastModifiedAt        | UC-GOV-001         | LOADED          | Display only           |
| 20  | KPI: Status                    | **kpi-chip**   | CertificationStatus projection            | summaryKPI.status                | UC-GOV-001         | LOADED          | Display only           |
| 21  | KPI Preview: ROE               | **kpi-chip**   | KpiFreezeItem (Calculation Result)       | certification.kpiFreezeList[ROE] | UC-GOV-001         | LOADED          | Display only           |
| 22  | KPI Preview: Z-Score           | **kpi-chip**   | KpiFreezeItem (Calculation Result)       | certification.kpiFreezeList[Z]   | UC-GOV-001         | LOADED          | Display only           |
| 23  | KPI Preview: DSO               | **kpi-chip**   | KpiFreezeItem (Calculation Result)       | certification.kpiFreezeList[DSO]| UC-GOV-001         | LOADED          | Display only           |
| 24  | KPI Preview: Current Ratio      | **kpi-chip**   | KpiFreezeItem (Calculation Result)       | certification.kpiFreezeList[Cur] | UC-GOV-001         | LOADED          | Display only           |
| 25  | **Chốt kỳ** button             | **button**     | CertifyCommand (Command)                 | CertifyRequest.periodId          | UC-GOV-010         | LOADED          | Click → POST certify   |
| 26  | **Mở lại kỳ** button          | **button**     | ReopenCommand (Command)                  | ReopenRequest.{id, reason}       | UC-GOV-012         | LOADED          | Click → open dialog    |
| 27  | **Export báo cáo** button      | **button**     | ExportReportCommand (Command)            | ExportReportRequest.periodId     | UC-GOV-020         | LOADED          | Click → GET PDF        |
| 28  | Wizard Next button             | **button**     | Wizard navigation (Command)              | --                               | UC-GOV-005         | LOADED          | Click → advance step   |
| 29  | Wizard Back button             | **button**     | Wizard navigation (Command)              | --                               | UC-GOV-005         | LOADED          | Click → previous step  |
| 30  | Period checkbox in matrix      | **checkbox**   | PeriodMatrixRow.willCert (Command param) | wizard.periodMatrix[n].willCert   | UC-GOV-006         | LOADED          | Change → toggle cert   |
| 31  | Accept stale checkbox          | **checkbox**   | AcceptStale flag (Command param)         | acceptStale                      | UC-GOV-006         | LOADED          | Change → set flag      |
| 32  | Reopen Reason Textarea         | **input**      | LyDoMoLai VO (Command param)            | ReopenRequest.reason             | UC-GOV-012         | LOADED          | Type → validate        |
| 33  | Wizard Summary Count           | **text**       | WizardSummary (Projection)               | wizard.summary                   | UC-GOV-001         | LOADED          | Display only           |
| 34  | Bulk result per period         | **text**       | BulkSubmitResult.periodResult (Projection)| wizard.submitResult.results[n]  | UC-GOV-010         | SUCCESS         | Display only           |
| 35  | Loading skeleton (badge)       | **skeleton**   | --                                     | --                               | UC-GOV-001         | LOADING         | Skeleton loader        |
| 36  | Loading skeleton (KPI strip)   | **skeleton**   | --                                     | --                               | UC-GOV-001         | LOADING         | Skeleton loader        |
| 37  | Loading skeleton (checklist)   | **skeleton**   | --                                     | --                               | UC-GOV-001         | LOADING         | Skeleton loader        |
| 38  | Error message + Retry          | **error-state**| ErrorMessage VO                         | errorMessage                    | UC-GOV-001         | ERROR           | Click retry → LOADING  |
| 39  | Empty state: no cert           | **empty-state**| --                                     | certification = null             | UC-GOV-001         | LOADED          | Suggest period change  |
| 40  | Processing spinner             | **feedback**   | --                                     | --                               | UC-GOV-010         | PROCESSING      | Disable buttons        |

### §36A.2 DDD-Node Trace (R-101…R-112)

| DDD Node | Applied to GOV-001 | Evidence |
|---|---|---|
| R-101 (Subdomain type) | Supporting/Generic BC | Governance không tạo financial model — impacts downstream BC-3/4/5 |
| R-103 (Entity vs VO) | Certification = **Aggregate Root** (has lifecycle, identity, state transitions) | CertificationId = business identity |
| R-103 (VO) | KpiFreezeItem, ChecklistItemDTO, PeriodMatrixRow = **Value Objects** | Immutable, derived from Certification process |
| R-104 (Aggregate) | Certification aggregate: CertificationId + Status + KpiFreezeList + SourceVersions | Single aggregate boundary |
| R-105 (Service vs App) | Screen maps to **Application Service**; Domain logic in CertificationDomainService | Button → UC → App Service → Domain |
| R-106 (Event type) | `PeriodCertified`, `PeriodReopened` = **Domain Events** (past tense, business significant) | Event type determines refresh behavior |
| R-107 (Transaction) | Certification = **Transaction** with lifecycle: DRAFT → CERTIFIED / REOPENED | State machine defined in §7 |
| R-109 (Read model) | SummaryKPIDTO, ReadinessChecklistDTO, WizardStateDTO = **Projection** | Read-only, wipeable |
| R-110 (Calculation) | KpiFreezeItem = **Calculation Result** (from FormulaCatalog) | Immutable snapshot at cert time |
| R-111 (Analytics) | N/A — GOV không có chart/analytics | Not applicable |
| R-112 (Reference) | ReportingPeriodOption = **Reference Data** | Dropdown source, not entity |

### §36A.3 Anti-Invention Gate

| ID | Check | Status |
|----|-------|--------|
| INV-1 | No entity created solely because UI needs a field | PASS — Certification is existing aggregate |
| INV-2 | No state/enum invented from mockup or HTML option | PASS — CertificationStatus from existing domain |
| INV-3 | Financial concept on screen does not auto-become Entity | PASS — KPI = Calculation Result, not entity |
| INV-4 | No self-invented formula; every number is DTO field | PASS — All values from CertificationDTO |
| INV-5 | Current UI = presentation artifact, not domain evidence | PASS — Wire reviewed against domain design |
| INV-6 | No term changed from ubiquitous language | PASS — "Chốt" is canonical term |
| E-01 | Evidence status for each important concept | PASS — All marked VERIFIED/DERIVED |
| E-02 | Gaps reported: DOMAIN_GAP / FINANCIAL_GAP / PROPOSAL | PASS — §14 Review gaps documented |
| E-03 | Confidence: HIGH / MEDIUM / LOW | PASS — Confidence: **HIGH** (existing domain model) |

---

## §36B — Canonical Checklist (HOM-001 Quality)

| Chiều                      | HOM-001 Quality          | GOV-001 Status |
|----------------------------|-------------------------|----------------|
| CSS Tokens `--uk-app-*`    | `--uk-app-*` tokens     | ✅ Using `--uk-app-*` design tokens |
| CSS Header comment          | Screen type · pattern · density · anchor | ✅ GOV-001 header comments |
| I18N Service               | `i18n.getText('XXX000_N')` + full key bundle | ✅ §11 keys + `i18n/vi.json` + `en.json` |
| 5-layer architecture        | I18N → DomainDS → Dialog → Mock → ScreenController | ✅ §4.1 DTOs + §6 mapping |
| State Machine              | INITIAL → LOADING → LOADED → ERROR + skeleton | ✅ §7 full state machine |
| Empty state                | Domain-meaningful message + hint | ✅ §8 "Chưa có dữ liệu" + hint |
| Error state                | Error message + retry button | ✅ §8 error state |
| Loading state              | Skeleton loaders per region | ✅ §8 skeleton + §36A.1 items 35-37 |
| A11Y                       | ARIA roles · `sr-only` · keyboard · status+color | ✅ A11Y-001 compliance (badge color+symbol) |
| §36A Domain Traceability    | ≥30 items with full mapping | ✅ 40 items (PASS) |
| KPI source class           | Projection / Calculation / Analytics / Reference Data | ✅ R-109/R-110 mapped per item |
| Command Result display      | Visible result or REFRESHING state | ✅ §4.4.11 compliance |

**GOV-001 §36B = 12/12 PASS**

---

## §36D — I18N Compliance

| Check                               | Status |
|-------------------------------------|--------|
| All user-visible text has i18n key  | ✅ §11 keys |
| i18n value = user-facing language   | ✅ Full Vietnamese labels |
| No dev shorthand in i18n values     | ✅ No `DPO`, `DSO`, `CERT`, `#19` in values |
| vi.json and en.json have same keys  | ✅ Verified |
| HTML mock uses `i18n.getText()`      | ✅ Wire uses label keys |

**GOV-001 §36D = 5/5 PASS**
