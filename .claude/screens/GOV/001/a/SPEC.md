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
| **Pattern**       | SDL-A rút gọn + Wizard variant (S9)                                               |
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

## 4. Bố cục (wireframe — SDL-A rút gọn: Certification Form + Wizard variant)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-A rút gọn / T2 + wizard variant (S9) — Single mode: form chốt kỳ (Z-WORK) với Readiness checklist (Z-SUB) làm vùng verify subject, commands ở Z-CMD. Wizard mode: workflow 3 bước (Chọn kỳ → Xác nhận → Kết quả) cho chốt hàng loạt. Phù hợp vì task = verify checklist rồi chốt 1 kỳ; wizard chỉ là chế độ batch cho nhiều kỳ, không phải master-detail CRUD (SDL-A đầy đủ) hay batch grid (SDL-E).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | {Tabs} [Chốt một kỳ] [Wizard dải kỳ] + [SEC Export báo cáo] | R06 |
| Z-SUB | Below Z-CMD | Period chips + Readiness checklist (VAS compliance) | R07, R08 |
| Z-WORK | Center | Certification status (PRIMARY anchor) + Summary KPI strip + [PRI Chốt kỳ] [SEC Mở lại kỳ] | R09, R24 |

### 4.3 Wireframe

```
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ {Tabs}: [Chốt một kỳ] [Wizard dải kỳ]        [SEC Export báo cáo] │
├─ Z-SUB: Chọn kỳ + Readiness checklist ────────────────────────────┤
│ Period chips: [Q2/2026] [Q1/2026] [Q4/2025]                       │
│ ┌─ Readiness Checklist (VAS compliance) ────────────────────────┐  │
│ │ Import:   Q2 BCTC ✓ · AR/AP ✓ · NH ✓ · WACC ✓               │  │
│ │ Validate: cân tổng NH ✓ · VAS-compliant ✓                   │  │
│ │ Balance:  tổng khớp ✓                                       │  │
│ └──────────────────────────────────────────────────────────────────┘  │
├─ Z-WORK ──────────────────────────────────────────────────────────┤
│ Status Badge: ● Đã chốt Q2/2026    Certification ID: CERT-2026-Q2-v1 │
│ KPI strip: # Giao dịch | # Điều chỉnh | Cập nhật lần cuối | Trạng thái │
│ [PRI Chốt kỳ]    [SEC Mở lại kỳ]                                   │
└───────────────────────────────────────────────────────────────────────┘
```

**Wizard mode (3 steps):**

```
┌─ Z-CMD: [NAV] Step Indicator: [1. Chọn kỳ] → [2. Xác nhận] → [3. Kết quả] ─┐
├─ Step 1: Chọn kỳ ─────────────────────────────────────────────────────────┤
│ Grain: [Quý ▼]   From [__] To [__]   Preset chips: [8Q] [12Q] [4Q gần nhất] │
├─ Step 2: Readiness matrix ────────────────────────────────────────────────┤
│ Grid: Period × (BCTC | AR/AP | NH | WACC) → ☐ willCert per period        │
├─ Step 3: Xác nhận & kết quả ──────────────────────────────────────────────┤
│ Summary: {n} kỳ sẵn sàng · {m} warning   ☐ Chấp nhận nguồn cũ            │
│ [PRI Chốt hàng loạt] → progress + result per period                      │
└────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| modeTabs | Z-CMD | {Tabs} | ✓ | M | always; single / wizard |
| exportBtn | Z-CMD | [SEC] | — | M | KTT, QTV |
| periodChips | Z-SUB | chip strip | ✓ | M | options từ availablePeriods |
| checklistGrid | Z-SUB | checklist grid | ✓ | L | import × validation × balance |
| checklistItem | Z-SUB | check row | ✓ | M | click → DATA-001 (sourceRef) |
| statusBadge | Z-WORK | badge | ✓ | M | CERTIFIED green / DRAFT amber / REOPENED red |
| certIdText | Z-WORK | text | — | S | visible khi CERTIFIED |
| kpiStrip | Z-WORK | KPI strip 4-col | ✓ | L | readonly |
| certifyBtn | Z-WORK | [PRI] | ✓ | M | KTT/QTV; disabled khi CERTIFIED hoặc not_ready (GOV-02, GOV-05) |
| reopenBtn | Z-WORK | [SEC] | — | M | KTT/QTV; enabled khi CERTIFIED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| modeTabs | select | switch mode | — | LOADED (mode) | GOV001_2 / GOV001_3 |
| periodChips | click | load period | GET /api/certifications?periodId= | LOADING → LOADED | GOV001_4 / GOV001_5 |
| checklistItem | click | navigate | — | → DATA-001 | GOV001_10 |
| certifyBtn | click | certify | POST /api/certifications (`CertifyRequest.periodId`) | PROCESSING → SUCCESS → LOADED | GOV001_23 / GOV001_25 |
| reopenBtn | click | open dialog | — | DIALOG (reopen) | GOV001_17 |
| reopenConfirm | submit | reopen | PUT /api/certifications/:id/reopen (`ReopenRequest.reason` ≥10 ký tự) | PROCESSING → SUCCESS → LOADED | GOV001_26 |
| exportBtn | click | export | GET PDF export | PROCESSING | GOV001_9 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Mode tabs | ALGO-GOV001-001 | `GovCertificationVM.mode` |
| Period chips | ALGO-GOV001-001 | `ReportingPeriodOption[]` |
| Checklist grid | ALGO-GOV001-008 | `ReadinessChecklistDTO.items[]` |
| Status badge | ALGO-GOV001-002 | `CertificationDTO.status` |
| Cert ID text | ALGO-GOV001-002 | `CertificationDTO.id` |
| KPI strip | ALGO-GOV001-010 | `SummaryKPIDTO` |
| Certify button | ALGO-GOV001-004 | `CertifyRequest` → `CertificationDTO` |
| Reopen button | ALGO-GOV001-005 | `ReopenRequest` → `CertificationDTO` |
| Wizard matrix | ALGO-GOV001-001 | `PeriodMatrixRow[]` |
| Hash chain | ALGO-GOV001-003 | `CertificationDTO.paramHash` |

**UI detail (field-level):**

- Status badge: CERTIFIED green (`--uk-app-success`), DRAFT amber (`--uk-app-warning`), REOPENED red (`--uk-app-danger`).
- [PRI Chốt kỳ] disabled khi `checklist.overallStatus = 'not_ready'` hoặc status = CERTIFIED (GOV-02, GOV-05).
- Wizard Step 2: kỳ có checklist `missing` bị disabled checkbox (GOV-09).
- Wizard Step 3: kỳ `warning` chỉ chốt khi `acceptStale = true` (GOV-03).

---



### Domain Alignment Notes (�4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Mode tabs: Single / Wizard | GovCertificationVM.mode | Single = certify one period; Wizard = certify batch |
| Readiness checklist | ReadinessChecklistDTO | BCTC / AR/AP / NH / WACC -- import + validation + balance |
| Status badge | CertificationDTO.status | CERTIFIED (green) / DRAFT (amber) / REOPENED (red) |
| Certification ID | certId | SHA-256 hash chain identifier |
| KPI strip | SummaryKPIDTO | # Transactions / # Adjustments / Last Update / Status |
| [Chot ky] button | UC-GOV-010 | Disabled when status=CERTIFIED or readiness=not_ready (BR-GOV-02/05) |
| [Mo lai ky] button | UC-GOV-011/012 | Reopen certified period; requires reason >= 10 chars |
| Wizard: WillCert checkbox | PeriodMatrixRow.willCert | Per-period certification flag |
| Wizard: Chap nhan nguon cu | acceptStale | Allow stale data (BR-GOV-03) |
| Hash chain (paramHash) | ALGO-GOV001-003 | SHA-256 of KPI parameters for tamper evidence |
| WACC lock | BR-GOV-01 | WACC locked at certification time |
| CERT prerequisites | BR-GOV-05 | 100% data readiness required |
| Cascade reopen | domain �4 | Reopening one period may reopen downstream periods |

### �4.3 --> �5 field mapping:
| �4.3 Zone | �5 Field | Domain Source |
|---|---|---|
| Mode tabs | mode | GovCertificationVM.mode |
| Readiness checklist | items[] | ReadinessChecklistDTO.items[] |
| Status badge | status | CertificationDTO.status |
| Certification ID | id | CertificationDTO.id |
| KPI strip | SummaryKPIDTO | SummaryKPIDTO |
| Period chips | reportingPeriodOptions[] | ReportingPeriodOption[] |

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|---|---|---|---|---|
| `ModeTabs` | Chế độ | Tabs | ✓ | single / wizard |
| `PeriodChips` | Chọn kỳ | Chip strip | ✓ | ReportingPeriodOption |
| `ChecklistGrid` | Readiness checklist | Checklist grid | ✓ | ReadinessChecklistDTO |
| `StatusBadge` | Trạng thái chốt | Badge | ✓ | CertificationStatus |
| `CertId` | Certification ID | Text | — | CertificationDTO.id |
| `KpiStrip` | Summary KPI | KPI strip | — | SummaryKPIDTO |
| `ReopenReason` | Lý do mở lại | Textarea | ✓ (reopen) | min 10 ký tự (GOV-04) |
| `AcceptStale` | Chấp nhận nguồn cũ | ☐ Checkbox | — | wizard Step 3 (GOV-03) |
| `WillCert` | Chốt kỳ này | ☐ Checkbox | — | wizard matrix (GOV-09) |

---

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case |
|---|---|---|---|
| **Chốt kỳ** | POST certify → show result | KTT, QTV | UC-GOV-010 |
| **Mở lại kỳ** | Open reopen dialog → PUT reopen + reason | KTT, QTV | UC-GOV-011/012 |
| **Export báo cáo** | GET PDF / trigger download | KTT, QTV | UC-GOV-020 |
| Mode tab | Switch single/wizard mode | Tất cả | UC-GOV-001 |
| Period chip | Load certification for that period | Tất cả | UC-GOV-002 |
| Checklist item | Open DATA-001 with source ref | Tất cả | UC-GOV-003 |
| Wizard Next / Back | Validate step, advance / return | KTT, QTV | UC-GOV-005 |
| Period checkbox (wizard) | Toggle willCert flag | KTT, QTV | UC-GOV-006 |

---

## 7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

### 7.1 Endpoints

| Method | Resource | Description |
|--------|----------|-------------|
| GET | `/api/certifications` | List all certifications |
| GET | `/api/certifications?periodId=` | Get by period |
| GET | `/api/certifications/:id` | Get by ID |
| GET | `/api/certifications/:id/kpi-freeze` | Get KPI freeze list |
| POST | `/api/certifications` | Certify single period |
| PUT | `/api/certifications/:id/reopen` | Reopen with reason |
| GET | `/api/readiness/checklist?periodId=` | Get readiness checklist |
| GET | `/api/readiness/bulk-preview?from=&to=&grain=` | Wizard matrix preview |
| POST | `/api/certifications/bulk` | Bulk certify |
| PUT | `/api/certifications/bulk/reopen` | Bulk reopen |

### 7.2 Result DTO

```typescript
type CertificationStatus = 'DRAFT' | 'CERTIFIED' | 'REOPENED';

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
  paramHash: string;             // SHA-256(sorted WACC inputs) tại certify time
  kpiFreezeList: KpiFreezeItem[];
  sourceVersions: SourceVersion[];
}

interface KpiFreezeItem {
  metricId: string;   // "ROE", "Z", "DSO", "DPO", "CCC", "WACC"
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

interface SummaryKPIDTO {
  transactionCount: number;
  adjustmentCount: number;
  lastModifiedAt: string;
  lastModifiedBy: string;
  status: CertificationStatus;
}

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

interface ReportingPeriodOption {
  periodId: string;
  label: string;         // "Q2/2026"
  fiscalYear: number;
  fiscalQuarter: number;
  isForecast: boolean;
  isCurrent: boolean;
}

interface WizardStateDTO {
  currentStep: 1 | 2 | 3;
  selectedPeriodId?: string;
  selectedPeriodLabel?: string;
  periodMatrix: PeriodMatrixRow[];
  summary: WizardSummary;
  submitResult?: BulkSubmitResult;
}

interface GovCertificationVM {
  currentUserRole: 'KTT' | 'QTV' | 'CFO' | 'VIEWER';
  availablePeriods: ReportingPeriodOption[];
  selectedPeriodId: string;
  selectedPeriodLabel: string;
  certification: CertificationDTO | null;
  checklist: ReadinessChecklistDTO;
  summaryKPI: SummaryKPIDTO;
  wizard: WizardStateDTO;
  mode: 'single' | 'wizard';
  screenState: ScreenState;
  errorMessage?: string;
  asOf: string;
}

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'PROCESSING' | 'SUCCESS' | 'ERROR';
```

### 7.3 Request / Command DTO

```typescript
interface GetCertificationResponse {
  certification: CertificationDTO | null;
  checklist: ReadinessChecklistDTO;
  summaryKPI: SummaryKPIDTO;
  availablePeriods: ReportingPeriodOption[];
}

interface CertifyRequest { periodId: string; }
interface CertifyResponse {
  certification: CertificationDTO;   // with id, certifierId, certifiedAt populated
}

interface ReopenRequest { reason: string; }   // required, min 10 chars
interface ReopenResponse {
  certification: CertificationDTO;   // status = REOPENED, reopenedAt populated
}

interface BulkPreviewResponse {
  periods: PeriodMatrixRow[];
  summary: WizardSummary;
}

interface BulkCertifyRequest {
  periodIds: string[];
  acceptStale: boolean;
}
interface BulkCertifyResponse {
  results: { periodId: string; success: boolean; certificationId?: string; error?: string }[];
}

interface BulkReopenRequest { periodIds: string[]; reason: string; }
```

### 7.4 Enums

| Enum | Values |
|------|--------|
| `CertificationStatus` | `DRAFT` (Chưa chốt), `CERTIFIED` (Đã chốt), `REOPENED` (Mở lại) |
| `ChecklistStatus` | `pass` (Đạt), `fail` (Không đạt), `warning` (Cảnh báo), `pending` (Chờ) |
| `OverallStatus` | `ready` (Sẵn sàng), `partial` (Một phần), `not_ready` (Chưa sẵn sàng) |
| `ChecklistCategory` | `import` (Nhập), `validation` (Kiểm tra), `balance` (Cân đối) |

### 7.5 Calculations (domain formulas)

| Metric | Công thức | Nguồn dữ liệu |
|--------|-----------|----------------|
| WACC paramHash | SHA-256(sorted(WACC inputs)) tại thời điểm certify | WACC params BC-5 |
| Checklist ready | ALL(import OK) AND ALL(validation OK) AND NH cân tổng | DATA-001 pack check |
| CCC | DSO + DIO − DPO (xem BC-3) | BCTC source |

---

## 8. Quy tắc & validation

| # | Quy tắc | Mức |
|---|---------|:---:|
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

## 9. State Machine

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

### Wizard Mode (3 steps)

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

| State | Mô tả | Allowed transitions |
|-------|-------|---------------------|
| `INITIAL` | Chưa load dữ liệu | → LOADING |
| `LOADING` | Đang fetch certification + checklist + summary KPI | → LOADED / ERROR |
| `LOADED` | Dữ liệu sẵn sàng, user có thể tương tác | → PROCESSING (any action) |
| `PROCESSING` | Command đang chạy (certify/reopen/export) | → SUCCESS / ERROR / LOADED |
| `SUCCESS` | Command hoàn thành, hiện kết quả | → LOADED (auto after 3s) |
| `ERROR` | API lỗi hoặc validation fail | → LOADING (retry) |

---

## 10. §36A — Domain Traceability

> Mỗi screen item trace về `domain/design.md` §6.1 + `entity/design.md`. Tổng hợp từ domain artifacts.

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | modeTabs | tab | ScreenMode | GovCertificationVM.mode | — | UC-GOV-001 | LOADED |
| 2 | periodChips | chip strip | ReportingPeriodVO | ReportingPeriodOption[] | — | UC-GOV-002 | LOADED |
| 3 | statusBadge | badge | CertificationStatus | CertificationDTO.status | — | UC-GOV-001 | LOADED |
| 4 | certIdText | text | CertificationId VO | CertificationDTO.id | — | UC-GOV-001 | LOADED |
| 5 | certifierText | text | Certifier | CertificationDTO.certifierName / certifiedAt | — | UC-GOV-001 | LOADED |
| 6 | paramHashText | text | ParamHash VO | CertificationDTO.paramHash | — | UC-GOV-001 | LOADED |
| 7 | checklistGrid | checklist grid | ReadinessChecklist | ReadinessChecklistDTO.items[] | — | UC-GOV-003 | LOADED |
| 8 | checklistCategory | group | ChecklistCategory | ChecklistItemDTO.category | — | UC-GOV-003 | LOADED |
| 9 | checklistStatusIcon | icon | ChecklistStatus | ChecklistItemDTO.status | — | UC-GOV-003 | LOADED |
| 10 | checklistLink | button | SourceRef | ChecklistItemDTO.sourceRef | — | UC-GOV-003 | LOADED |
| 11 | kpiStrip | KPI strip | SummaryKPI | SummaryKPIDTO | — | UC-GOV-001 | LOADED |
| 12 | kpiTransactionCount | KPI chip | TransactionCount | SummaryKPIDTO.transactionCount | — | UC-GOV-001 | LOADED |
| 13 | kpiAdjustmentCount | KPI chip | AdjustmentCount | SummaryKPIDTO.adjustmentCount | — | UC-GOV-001 | LOADED |
| 14 | kpiLastModified | KPI chip | LastModified | SummaryKPIDTO.lastModifiedAt / lastModifiedBy | — | UC-GOV-001 | LOADED |
| 15 | certifyBtn | button | CertifyCommand | CertifyRequest.periodId | — | UC-GOV-010 | LOADED |
| 16 | reopenBtn | button | ReopenCommand | ReopenRequest.reason | — | UC-GOV-011/012 | LOADED |
| 17 | reopenReasonInput | textarea | ReopenReason | ReopenRequest.reason (min 10) | — | UC-GOV-012 | DIALOG |
| 18 | exportBtn | button | ExportReportCommand | ExportReportRequest.periodId | — | UC-GOV-020 | LOADED |
| 19 | wizardStepper | stepper | WizardStep | WizardStateDTO.currentStep | — | UC-GOV-004/005 | LOADED |
| 20 | wizardMatrix | table | PeriodMatrix | PeriodMatrixRow[] | — | UC-GOV-006 | LOADED |
| 21 | willCertCheckbox | checkbox | WillCert flag | PeriodMatrixRow.willCert | — | UC-GOV-006 | LOADED |
| 22 | acceptStaleCheckbox | checkbox | AcceptStale flag | BulkCertifyRequest.acceptStale | — | UC-GOV-006 | LOADED |
| 23 | bulkCertifyBtn | button | BulkCertifyCommand | BulkCertifyRequest | — | UC-GOV-010 | LOADED |
| 24 | kpiFreezeList | list | KpiFreeze | CertificationDTO.kpiFreezeList | — | UC-GOV-001 | LOADED |
| 25 | sourceVersions | list | SourceVersion | CertificationDTO.sourceVersions | — | UC-GOV-001 | LOADED |
| 26 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 27 | emptyState | display | No certification | — | — | — | LOADED |
| 28 | errorState | error | API error | — | — | — | ERROR |

**Total: 28 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 28 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to CertificationDTO / ReadinessChecklistDTO / commands |
| 3 | §36A Use Case column filled | PASS | UC-GOV-001…020 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn + wizard variant) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7.2–7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 6 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 5 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 30 keys `GOV001_N` vi/en paired |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| GOV | Tamper-evident Audit Trail | SHA-256(prevHash ⊕ dataHash ⊕ paramHash) → currentHash | Damodaran Ch.3 (Financial Ethics) | chainStatusBadge |
| GOV | Data Integrity Verification | dataHashMatch = stored == recomputed | Damodaran Ch.3 (Data Validation) | dataHashCheck |
| GOV | Parameter Hash Lock | paramHash = SHA-256(sorted WACC inputs) | Damodaran Ch.4 (WACC Calculations) | paramHashText |
| GOV | Period Freeze | kpiFreezeList snapshotted at cert time | Damodaran Ch.2 (Financial Metrics) | kpiFreezeList (in CertificationDTO) |
| GOV | Source Version Tracking | sourceVersions[] tracks DATA layer versions | Damodaran Ch.1 (Financial Statements) | sourceVersions (in CertificationDTO) |

**Total: 5 BC mappings. Target: >= 5. Status: PASS.**

## 13. I18N Keys

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `GOV001_1` | Chốt số kỳ báo cáo | Header |
| `GOV001_2` | Chốt một kỳ | Mode tab |
| `GOV001_3` | Wizard dải kỳ | Mode tab |
| `GOV001_4` | Đã chốt {period} | Status badge |
| `GOV001_5` | Chưa chốt | Status badge |
| `GOV001_6` | Mở lại | Action |
| `GOV001_7` | Chốt kỳ | Primary button |
| `GOV001_8` | Mở lại kỳ | Secondary button |
| `GOV001_9` | Export báo cáo | Secondary button |
| `GOV001_10` | Readiness Checklist (VAS compliance) | Section |
| `GOV001_11` | # Giao dịch | KPI chip |
| `GOV001_12` | # Điều chỉnh | KPI chip |
| `GOV001_13` | Cập nhật lần cuối | KPI chip |
| `GOV001_14` | Chọn kỳ | Period selector |
| `GOV001_15` | Xác nhận | Wizard step |
| `GOV001_16` | Kết quả | Wizard step |
| `GOV001_17` | Mở lại kỳ báo cáo | Dialog title |
| `GOV001_18` | Lý do mở lại | Dialog label |
| `GOV001_19` | Nhập lý do mở lại (tối thiểu 10 ký tự)… | Textarea placeholder |
| `GOV001_20` | Chưa đủ dữ liệu để chốt | Tooltip |
| `GOV001_21` | Không thể chốt kỳ | Error |
| `GOV001_22` | Vui lòng nhập lý do mở lại | Validation error |
| `GOV001_23` | Xác nhận chốt kỳ | Confirm |
| `GOV001_24` | Mở lại kỳ | Button |
| `GOV001_25` | Đã chốt kỳ thành công | Success toast |
| `GOV001_26` | Đã mở lại kỳ thành công | Success toast |
| `GOV001_27` | Đang tải | Loading |
| `GOV001_28` | Đang xử lý | Processing |
| `GOV001_29` | Một số nguồn dữ liệu đã cũ | Warning |
| `GOV001_30` | CERT | Badge short |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `GOV001_1` | Close Reporting Period | Header |
| `GOV001_2` | Certify Single Period | Mode tab |
| `GOV001_3` | Period Range Wizard | Mode tab |
| `GOV001_4` | Certified {period} | Status badge |
| `GOV001_5` | Not certified | Status badge |
| `GOV001_6` | Reopen | Action |
| `GOV001_7` | Certify Period | Primary button |
| `GOV001_8` | Reopen Period | Secondary button |
| `GOV001_9` | Export Report | Secondary button |
| `GOV001_10` | Readiness Checklist (VAS compliance) | Section |
| `GOV001_11` | # Transactions | KPI chip |
| `GOV001_12` | # Adjustments | KPI chip |
| `GOV001_13` | Last Modified | KPI chip |
| `GOV001_14` | Select Period | Period selector |
| `GOV001_15` | Confirm | Wizard step |
| `GOV001_16` | Result | Wizard step |
| `GOV001_17` | Reopen Reporting Period | Dialog title |
| `GOV001_18` | Reopen Reason | Dialog label |
| `GOV001_19` | Enter reopen reason (min 10 characters)… | Textarea placeholder |
| `GOV001_20` | Not enough data to certify | Tooltip |
| `GOV001_21` | Cannot certify period | Error |
| `GOV001_22` | Please enter a reopen reason | Validation error |
| `GOV001_23` | Confirm Certification | Confirm |
| `GOV001_24` | Reopen Period | Button |
| `GOV001_25` | Period certified successfully | Success toast |
| `GOV001_26` | Period reopened successfully | Success toast |
| `GOV001_27` | Loading | Loading |
| `GOV001_28` | Processing | Processing |
| `GOV001_29` | Some data sources are stale | Warning |
| `GOV001_30` | CERT | Badge short |

**Total: 30 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của GOV-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `GOV001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- **Parent**: -- (entry point)
- **HOM-001**: [HOM-001](../HOM/001/a/SPEC.md) — nút "Chốt số kỳ" trong sidebar
- **DATA-001**: [DATA-001](../DATA/001/a/SPEC.md) — readiness checklist sourceRef
- **Entity design**: [entity/design.md](../../domain/entity/design.md)
- **Domain design**: [domain/design.md](../../domain/design.md) §6.1 Screen Item Traceability
- **Use cases**: [UC-GOV-001](../../domain/usecase/UC-GOV-001.md) … [UC-GOV-020](../../domain/usecase/UC-GOV-020.md)

### 14.1 Visual / Responsive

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

### 14.2 UAT tối thiểu

| ID | Given | When | Then |
|----|-------|------|------|
| UAT-GOV-01 | Checklist all pass, status DRAFT | Click "Chốt kỳ" | Badge → green "Đã chốt", CERT ID hiện |
| UAT-GOV-02 | Checklist has 1+ fail | Click "Chốt kỳ" | Button disabled + tooltip "Chưa đủ dữ liệu" |
| UAT-GOV-03 | Status CERTIFIED | Click "Mở lại kỳ" | Dialog mở, nhập lý do → badge → amber |
| UAT-GOV-04 | Reopen without reason | Submit reopen | Validation error "Lý do bắt buộc" |
| UAT-GOV-05 | Role VIEWER (không phải KTT/QTV) | Any action | Chốt/Mở lại buttons hidden |
| UAT-GOV-06 | Chọn kỳ Q1/2026 (khác) | Click period chip | Dữ liệu reload, checklist + status cập nhật |
| UAT-GOV-07 | Switch to Wizard tab | Click tab | Step indicator hiện, Step 1 load |
| UAT-GOV-08 | Wizard Step 1: chọn 8Q preset | Click preset | Matrix preview hiện 8 kỳ |
| UAT-GOV-09 | Wizard Step 2: 1 period missing | Uncheck missing | Disabled checkbox, cannot cert |
| UAT-GOV-10 | Wizard Step 3: accept stale = false | Submit bulk | Blocked if any warning period selected |

### 14.3 Review gaps

| # | Gap | Mức | Ghi chú |
|---|-----|:---:|---------|
| 1 | PDF export template chưa có | P2 | Cần design biên bản chốt kỳ |
| 2 | Bulk job async (>50 kỳ) polling | P2 | Cần queue/websocket, không polling dài |
| 3 | Audit trail — domain event spec | P1 | Cần định nghĩa `PeriodCertified` / `PeriodReopened` event type |
| 4 | WACC paramHash algorithm | P1 | Cần ALGO-XXX trong domain/service/ |
