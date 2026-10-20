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

## §1 Mục đích

GOV-001 cho phép KTT/QTV **chốt (certify) một kỳ báo cáo** sau khi xác minh đủ nguồn dữ liệu VAS-compliant, tạo bản snapshot KPI bất biến để CFO/GD tin số trên màn HOM. Kỳ đã chốt không thể sửa đổi trực tiếp — phải Mở lại (reopen) trước.

---

## §2 User story

> Là **KTT**, tôi muốn **chốt một kỳ báo cáo sau khi kiểm tra đủ nguồn VAS-compliant**, để **CFO/GD tin tưởng số trên HOM và báo cáo board**, đồng thời bản snapshot KPI được đóng băng phục vụ downstream BC-3/4/5 calculations.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `KTT` / `QTV`
- Hệ thống đã tải danh sách kỳ báo cáo (ReportingPeriod list)
- Không cần dữ liệu báo cáo đầy đủ để vào màn — checklist hiện trạng thái thực

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: -- (entry point) |
| **Điều hướng (Navigation)** | Entry points: HOM-001 nút "Chốt số kỳ", DATA-001 pack bắt buộc Đủ, direct URL `?periodId=2026-Q2` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, certification status<br>`requiredParams`: `periodId` (optional)<br>`restoreOnBack`: true — khôi phục tab, scroll position, wizard step |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| HOM-001 | Nút "Chốt số kỳ" trong sidebar | GOV-001 (default Single) |
| DATA-001 | Pack bắt buộc Đủ | GOV-001 (prefill period) |
| Deep-link | `?periodId=2026-Q2` | GOV-001 (prefill period) |
| Deep-link | `?mode=wizard` | GOV-001 (Wizard mode) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A rút gọn / T2 + wizard variant (S9) — Single mode: form chốt kỳ (Z-WORK) với Readiness checklist (Z-SUB) làm vùng verify subject, commands ở Z-CMD. Wizard mode: workflow 3 bước (Chọn kỳ → Xác nhận → Kết quả) cho chốt hàng loạt. Phù hợp vì task = verify checklist rồi chốt 1 kỳ; wizard chỉ là chế độ batch cho nhiều kỳ, không phải master-detail CRUD (SDL-A đầy đủ) hay batch grid (SDL-E).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | {Tabs} [Chốt một kỳ] [Wizard dải kỳ] + [SEC Export báo cáo] | R06 |
| Z-SUB | Below Z-CMD | Period chips + Readiness checklist (VAS compliance) | R07, R08 |
| Z-WORK | Center | Certification status (PRIMARY anchor) + Summary KPI strip + [PRI Chốt kỳ] [SEC Mở lại kỳ] | R09, R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D2 — Form density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ Tab: [Chốt một kỳ ▼] [Wizard dải kỳ]        [Export báo cáo]             │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ Ky chips: [Q1-24] [Q2-24] [Q3-24] [Q4-24] [Q1-25] [Q2-25 ✓]     │
│                                                           ↑ selected (amber)  │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ READINESS CHECKLIST ────────────────────────────────────────────────┐    │
│ │ 1. BCTC Q2-2025 (B01/B02/B03): ✅ Present · ⏳ Draft · 🔴 Missing   │    │
│ │ 2. BCTC chưa CERT kỳ khác: ⏳ 1 kỳ (Q1-25) pending                     │    │
│ │ 3. Ngưỡng stale: ✅ OK · 🔴 STALE (DATA-103)                          │    │
│ │ 4. Nguồn dữ liệu: ✅ OK · 🔴 disconnected (DAT-101)                    │    │
│ │ 5. WACC (CFN-101): ✅ 12.05% certified · 🔴 uncertified                │    │
│ │ 6. Tỷ giá: ✅ 1 USD = 24,500 VND · 🔴 missing                         │    │
│ │                                                                              │    │
│ │ ✅ = OK · ⏳ = Warning · 🔴 = Blocker (cannot certify)                  │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ CERTIFICATION PANEL (PRIMARY anchor) ────────────────────────────────┐    │
│ │                                                                          │    │
│ │ Certification ID: CERT-2025-Q2-001                                     │    │
│ │ Period: Q2-2025                                                        │    │
│ │ DN: Cty TNHH ABC                                                       │    │
│ │ Chế độ: TT 99/2025                                                     │    │
│ │                                                                          │    │
│ │ Certified at: 30/06/2026 14:23:00                                    │    │
│ │ Certified by: Nguyen Van A (KTT)                                       │    │
│ │                                                                          │    │
│ │ paramHash: sha256(cert_config) ← locked at cert time                  │    │
│ │                                                                          │    │
│ │ [PRI Chốt kỳ]  [SEC Mở lại kỳ]  [SEC Export báo cáo]                   │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ WIZARD MODE (Tab "Wizard dải kỳ") ────────────────────────────────────┐    │
│ │ Step 1: Chọn dải kỳ  [Q1-25 ▼] → [Q2-25 ▼]                              │    │
│ │ Step 2: Xem checklist readiness → [PRI Tiếp tục]                        │    │
│ │ Step 3: Confirm → [PRI Chốt dải] → result toast + redirect              │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- ✅ = OK · ⏳ = Warning · 🔴 = Blocker (cannot certify)
- Period chips: ✓ selected (amber) · unselected (gray)
- Checklist items: ✅ OK · ⏳ Warning · 🔴 Blocker (cannot certify)
- Wizard: Step indicator (1→2→3), back/next navigation, confirm modal at Step 3

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabSingle | Z-CMD | tab | ✓ | S | always |
| tabWizard | Z-CMD | tab | ✓ | S | always |
| btnExportReport | Z-CMD | [SEC] | ✓ | S | LOADED |
| periodChipGroup | Z-SUB | chip-group | ✓ | XL | LOADED |
| periodChip | Z-SUB | chip | ✓ | S | LOADED |
| readinessCard | Z-SUB | card | ✓ | XL | single mode |
| readinessItem | Z-SUB | list-item | ✓ | L | single mode |
| readinessLink | Z-SUB | link | — | S | item.relatedScreen ≠ null |
| certPanel | Z-WORK | card | ✓ | XL | LOADED |
| certStatusBadge | Z-WORK | badge | ✓ | S | LOADED |
| certRow | Z-WORK | display-row | ✓ | M | LOADED |
| paramHashRow | Z-WORK | display-row | ✓ | M | CERTIFIED |
| btnCertify | Z-WORK | [PRI] | ✓ | S | canCertify |
| btnReopen | Z-WORK | [SEC] | ✓ | S | period certified |
| wizardStepper | Z-WORK | stepper | ✓ | M | wizard mode |
| wizardRangePicker | Z-WORK | range | ✓ | M | WIZARD_STEP1 |
| wizardConfirmModal | Z-WORK | modal | ✓ | M | WIZARD_STEP3 |
| toastMessage | Z-AUX | toast | — | M | toast ≠ null |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| tabSingle | click | setMode | — | LOADED | GOV001_2 |
| tabWizard | click | setMode | — | WIZARD_STEP1 | GOV001_3 |
| btnExportReport | click | export | — | LOADED | GOV001_7 |
| periodChip | click | selectPeriod | — | LOADING → LOADED | GOV001_11 |
| readinessLink | click | navigate | — | → màn hình liên quan | GOV001_10 |
| btnCertify | click | POST /certifications | certifyPeriod (BR-GOV-001) | CERTIFYING → CERTIFIED | GOV001_20 |
| btnReopen | click | POST /certifications/:id/reopen | reopenPeriod | REOPENING → LOADED | GOV001_21 |
| wizardRangePicker | change | setWizardRange | validateRange | WIZARD_STEP1 | GOV001_23 |
| wizardStepper | click | setWizardStep | — | WIZARD_STEPn | GOV001_3 |
| wizardConfirmModal | confirm | POST /certifications/batch | certifyRange | CERTIFYING → CERTIFIED | GOV001_22 |

### 4.6 Exceptions

| Tình huống | Xử lý | Trạng thái |
|---|---|---|
| Readiness có BLOCKER | Chặn chốt, hiện badge blocker, nút [Chốt kỳ] disabled | BLOCKED |
| Dải kỳ `fromPeriod` ≥ `toPeriod` | Báo lỗi thứ tự kỳ, không gọi API | WIZARD_STEP1 |
| Chốt kỳ đã CERT | Từ chối, giữ nguyên certification hiện tại | LOADED |
| Mở lại kỳ chưa CERT | Từ chối, không đổi trạng thái | LOADED |
| paramHash đã khoá sau khi chốt | Mọi thay đổi tham số sau chốt → bắt buộc mở lại kỳ | LOADED |
| API lỗi | Toast lỗi + nút [Thử lại] | ERROR |

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Period Chip Group | ALGO-GOV001-001 (list-periods) | `PeriodChip[]` |
| Readiness Card | ALGO-GOV001-002 (get-readiness-checklist) | `ReadinessItemDTO[]` |
| Cert Panel | ALGO-GOV001-003 (get-certification) | `CertificationPanelDTO` |
| Certify | ALGO-GOV001-004 (certify-period) | `CertificationDTO` |
| Reopen | ALGO-GOV001-005 (reopen-period) | `CertificationDTO` |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|:--:|-----------------|
| `periodId` | Kỳ báo cáo | Chip / Select | ✓ | ReportingPeriod.id |
| `periodLabel` | Kỳ | Display | — | "Q2-2025" |
| `certStatus` | Trạng thái | Badge | — | DRAFT / CERTIFIED / REOPENED |
| `readinessItems[]` | Checklist item | List | — | VAS compliance items |
| `readinessItem.status` | Trạng thái item | Badge | — | OK / WARNING / BLOCKER |
| `certificationId` | ID chứng thực | Text | — | CERT-YYYY-QN-NNN |
| `certifiedAt` | Thời gian chốt | DateTime | — | ISO 8601 |
| `certifiedBy` | Người chốt | Text | — | User.fullName + role |
| `paramHash` | Hash tham số | Text | — | sha256(config) |
| `wizardStep` | Bước wizard | Stepper | — | 1/2/3 |
| `wizardRange` | Dải kỳ wizard | Range | — | fromPeriod + toPeriod |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| selectPeriod | Chọn kỳ | NAV | Period chip click | UC-GOV-001 | periodId | — | Switch period, reload checklist | LOADED | — | LOADED | GOV001_2 |
| toggleWizard | Chuyển Wizard | NAV | Tab click | UC-GOV-002 | mode | — | Switch Single/Wizard | LOADED | — | LOADED | GOV001_3 |
| selectWizardRange | Chọn dải kỳ | NAV | Range picker | UC-GOV-002 | fromPeriod, toPeriod | from ≤ to | Wizard range set | LOADED | INVALID | LOADED | GOV002_3 |
| certifySingle | Chốt kỳ | PRI | Click [Chốt kỳ] | UC-GOV-001 | periodId | readiness.allOK | Certify period | CERTIFIED | BLOCKER | CERTIFIED | GOV001_4 |
| certifyWizard | Chốt dải kỳ | PRI | Wizard Step 3 confirm | UC-GOV-002 | fromPeriod, toPeriod | readiness.allOK | Certify range | CERTIFIED | BLOCKER | CERTIFIED | GOV001_5 |
| reopenPeriod | Mở lại kỳ | SEC | Click [Mở lại] | UC-GOV-003 | periodId | Certified only | Reopen → DRAFT | DRAFT | FORBIDDEN | DRAFT | GOV001_6 |
| exportReport | Xuất báo cáo | SEC | Click [Export] | UC-GOV-004 | periodId | — | Download PDF/Excel | LOADED | ERROR | LOADED | GOV001_7 |
| exportWizard | Xuất wizard | SEC | Click [Export] | UC-GOV-004 | fromPeriod, toPeriod | — | Download PDF/Excel | LOADED | ERROR | LOADED | GOV001_8 |
| reopenWizard | Mở lại dải | SEC | Click [Mở lại] | UC-GOV-003 | fromPeriod, toPeriod | Certified range | Reopen range | DRAFT | FORBIDDEN | DRAFT | GOV001_6 |

---

## §7 API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface CertifyPeriodRequest {
    periodId: string;
    mode: 'SINGLE' | 'WIZARD';
    wizardRange?: { fromPeriod: string; toPeriod: string };
}

interface ReopenPeriodRequest {
    periodId: string;
}

interface CertifyWizardRequest {
    fromPeriod: string;
    toPeriod: string;
}

interface ReopenWizardRequest {
    fromPeriod: string;
    toPeriod: string;
}

interface ExportReportRequest {
    periodId: string;
    format: 'PDF' | 'EXCEL';
}

interface ExportWizardRequest {
    fromPeriod: string;
    toPeriod: string;
    format: 'PDF' | 'EXCEL';
}
```

### 7.2 Result DTO

```typescript
interface CertificationResult {
    certificationId: string;
    periodId: string;
    certifiedAt: string;
    certifiedBy: string;
    paramHash: string;
    status: 'CERTIFIED' | 'REOPENED';
}

interface ReadinessChecklistDTO {
    periodId: string;
    items: ReadinessItemDTO[];
    allOK: boolean;
    blockers: ReadinessItemDTO[];
}

interface ReadinessItemDTO {
    id: string;
    label: string;
    status: 'OK' | 'WARNING' | 'BLOCKER';
    detail: string;
    relatedScreen?: string;
}

interface ReadinessChecklistDTO {
    periodId: string;
    items: ReadinessItemDTO[];
    allOK: boolean;
    blockers: ReadinessItemDTO[];
}

interface CertificationReportDTO {
    certificationId: string;
    periodId: string;
    companyName: string;
    accountingStandard: string;
    certifiedAt: string;
    certifiedBy: string;
    paramHash: string;
    readinessChecklist: ReadinessItemDTO[];
    kpiSnapshot: KPISnapshotDTO;
}
```

### 7.3 API Endpoints

| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/governance/certification/readiness?periodId=` | — | `ReadinessChecklistDTO` | UC-GOV-001 (load checklist) |
| POST | `/api/governance/certification/certify` | `CertifyPeriodRequest` | `CertificationResult` | UC-GOV-001 (certify single) |
| POST | `/api/governance/certification/certify-wizard` | `CertifyWizardRequest` | `CertificationResult` | UC-GOV-002 (certify wizard) |
| POST | `/api/governance/certification/reopen` | `ReopenPeriodRequest` | `CertificationResult` | UC-GOV-003 (reopen single) |
| POST | `/api/governance/certification/reopen-wizard` | `ReopenWizardRequest` | `CertificationResult` | UC-GOV-003 (reopen wizard) |
| GET | `/api/governance/certification/report?periodId=&format=` | `ExportReportRequest` | file download | UC-GOV-004 (export) |
| GET | `/api/governance/certification/list` | — | `CertificationSummaryDTO[]` | UC-GOV-004 (list) |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải checklist..." (GOV001_18) |
| **LOADED** | Checklist + panel rendered |
| **BLOCKER** | "Có blocker — không thể chốt." (GOV001_19) + list blockers |
| **CERTIFIED** | "Đã chốt kỳ {period} lúc {time} bởi {user}" (GOV001_20) |
| **REOPENED** | "Đã mở lại kỳ {period}" (GOV001_21) |
| **BLOCKER_WIZARD** | "Có blocker trong dải kỳ — không thể chốt dải." (GOV001_22) |
| **ERROR** | "Không thể chốt/mở lại kỳ." (GOV001_22) + [Thử lại] (GOV001_23) |
| **INVALID_RANGE** | "Kỳ từ phải trước kỳ đến." (GOV001_23) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: GET readiness OK
    LOADING --> ERROR: failure
    LOADED --> CERTIFYING: click [Chốt kỳ] / Wizard Step 3
    CERTIFYING --> CERTIFIED: POST OK
    CERTIFYING --> BLOCKED: readiness not OK
    CERTIFYING --> ERROR: POST fail
    CERTIFIED --> REOPENING: click [Mở lại]
    REOPENING --> LOADED: POST OK
    REOPENING --> ERROR: POST fail
    LOADED --> WIZARD_STEP1: click [Wizard dải kỳ]
    WIZARD_STEP1 --> WIZARD_STEP2: click [Tiếp tục]
    WIZARD_STEP2 --> WIZARD_STEP3: click [Tiếp tục]
    WIZARD_STEP3 --> CERTIFYING: click [Chốt dải]
    BLOCKED --> LOADED: period change
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton
- `LOADING`: GET readiness in-flight
- `LOADED`: Checklist + panel rendered, ready for certify
- `CERTIFYING`: POST certify in-flight, spinner on [Chốt kỳ]
- `CERTIFIED`: Success toast, panel updated
- `BLOCKED`: Readiness not OK, show blockers
- `REOPENING`: POST reopen in-flight
- `ERROR`: API failure, error banner + Retry
- `WIZARD_STEP1/2/3`: Wizard steps

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 28 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | tabSingle | tab | Chốt một kỳ | — | — | UC-GOV-001 | LOADED |
| 2 | tabWizard | tab | Wizard dải kỳ | — | — | UC-GOV-002 | LOADED |
| 3 | periodChips | chip group | Kỳ chips | — | — | UC-GOV-001 | LOADED |
| 4 | readinessChecklist | list | Readiness items | `ReadinessChecklistDTO.items[]` | ALGO-GOV-001 | UC-GOV-001 | LOADED |
| 3 | readinessItem | list item | Single check | `ReadinessItemDTO` | ALGO-GOV-001 | UC-GOV-001 | LOADED |
| 4 | readinessItem.status | badge | Status icon | `ReadinessItemDTO.status` | ALGO-GOV-001 | UC-GOV-001 | LOADED |
| 5 | readinessItem.label | display | Item label | `ReadinessItemDTO.label` | ALGO-GOV-001 | UC-GOV-001 | LOADED |
| 6 | readinessItem.detail | display | Item detail | `ReadinessItemDTO.detail` | ALGO-GOV-001 | UC-GOV-001 | LOADED |
| 7 | readinessItem.relatedScreen | link | Related screen | `ReadinessItemDTO.relatedScreen` | — | UC-GOV-001 | LOADED |
| 7 | certPanel | panel | Certification panel | `CertificationResult` | — | UC-GOV-001 | CERTIFIED |
| 8 | certIdDisplay | display | Certification ID | `CertificationResult.certificationId` | — | UC-GOV-001 | CERTIFIED |
| 8 | certPeriodDisplay | display | Period | `CertificationResult.periodId` | — | UC-GOV-001 | CERTIFIED |
| 9 | certDateDisplay | display | Certified at | `CertificationResult.certifiedAt` | — | UC-GOV-001 | CERTIFIED |
| 9 | certByDisplay | display | Certified by | `CertificationResult.certifiedBy` | — | UC-GOV-001 | CERTIFIED |
| 10 | certParamHash | display | paramHash | `CertificationResult.paramHash` | — | UC-GOV-001 | CERTIFIED |
| 11 | certifySingleBtn | button [PRI] | Chốt kỳ | — | UC-GOV-001 | CERTIFYING |
| 11 | reopenSingleBtn | button [SEC] | Mở lại kỳ | — | UC-GOV-003 | LOADED |
| 12 | exportBtn | button [SEC] | Export báo cáo | — | UC-GOV-004 | LOADED |
| 12 | tabWizard | tab | Wizard dải kỳ | — | UC-GOV-002 | LOADED |
| 12 | wizardStepper | stepper | Steps 1→2→3 | — | UC-GOV-002 | WIZARD_STEP1/2/3 |
| 13 | wizardRangeFrom | period selector | From period | `CertifyWizardRequest.fromPeriod` | — | UC-GOV-002 | WIZARD_STEP1 |
| 14 | wizardRangeTo | period selector | To period | `CertifyWizardRequest.toPeriod` | — | UC-GOV-002 | WIZARD_STEP1 |
| 14 | wizardNextBtn | button [SEC] | Tiếp tục | — | UC-GOV-002 | WIZARD_STEP1/2 |
| 15 | wizardPrevBtn | button [SEC] | Quay lại | — | UC-GOV-002 | WIZARD_STEP2/3 |
| 16 | wizardCertifyBtn | button [PRI] | Chốt dải | — | UC-GOV-002 | WIZARD_STEP3 |
| 17 | wizardStepIndicator | stepper | Step indicator | — | UC-GOV-002 | WIZARD_STEP1/2/3 |
| 18 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 19 | errorBanner | error | API error | — | — | — | ERROR |

**Total: 20 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist
| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 20 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-GOV-001…004 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2 + wizard S9) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 8 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 25 keys `GOV001_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| GOV | Certification Process | Period certification workflow | Internal governance | certifySingleBtn |
| GOV | Readiness Checklist | VAS compliance checklist | VAS 26 / internal | readinessChecklist |
| GOV | Certification ID | CERT-YYYY-QN-NNN format | Internal | certIdDisplay |
| GOV | Parameter Hash | sha256(config) for audit | Internal | certParamHash |
| GOV | Wizard Batch Certification | Multi-period certification workflow | Internal governance | wizardCertifyBtn |
| GOV | Reopen/Revoke | Reopen period workflow | Internal governance | reopenBtn |
| GOV | Audit Trail | Certified by, at, paramHash | Audit requirement | certByDisplay, certParamHash |
| GOV | Period Lock | Certified = immutable | Internal policy | reopenBtn disabled when CERTIFIED |

**Total: 8 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: GOV-001 is the governance screen for period certification. It ensures data readiness (VAS compliance) before freezing a period's KPIs. This is a governance/control function, not a valuation domain. Damodaran metrics (XIRR, CAGR, Sharpe) are not directly applicable. The mapping is to governance/control BCs.

---

## §13 I18N keys

```json
{
  "GOV001_1": "Chốt kỳ báo cáo",
  "GOV001_2": "Chốt một kỳ",
  "GOV001_3": "Wizard dải kỳ",
  "GOV001_4": "Chốt kỳ",
  "GOV001_5": "Mở lại kỳ",
  "GOV001_6": "Mở lại kỳ",
  "GOV001_7": "Xuất báo cáo",
  "GOV001_8": "Xuất wizard",
  "GOV001_9": "Chốt dải",
  "GOV001_10": "Mở lại dải",
  "GOV001_11": "Kỳ",
  "GOV001_12": "Đang tải...",
  "GOV001_13": "Không có dữ liệu",
  "GOV001_14": "Đã chốt",
  "GOV001_15": "Đã mở lại",
  "GOV001_16": "Có blocker",
  "GOV001_17": "Tất cả OK",
  "GOV001_18": "Đang tải...",
  "GOV001_19": "Có blocker — không thể chốt",
  "GOV001_20": "Đã chốt kỳ {period} lúc {time} bởi {user}",
  "GOV001_21": "Đã mở lại kỳ {period}",
  "GOV001_22": "Có blocker trong dải kỳ — không thể chốt dải",
  "GOV001_23": "Kỳ từ phải trước kỳ đến",
  "GOV001_24": "Không thể chốt/mở lại kỳ",
  "GOV001_25": "Thử lại",
  "GOV001_26": "Đóng"
}
```

**§13 total: 26 keys. Format: `GOV001_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của GOV-001A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`keys.*`). SPEC §13 dùng keys numeric `GOV001_{N}` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).
## §14 Liên kết

- **Parent**: -- (entry point)
- **HOM-001**: [HOM-001a](../HOM/001/a/SPEC.md) — Dashboard → "Chốt số kỳ"
- **DATA-001**: [MAIN-DATA-01.md](../MAIN-DATA-01/) — Data readiness source
- **CFN-101**: [CFN/101/a/SPEC.md](../CFN/101/a/SPEC.md) — WACC config (readiness item 5)
- **DAT-101**: [DAT/101/a/SPEC.md](../DAT/101/a/SPEC.md) — Data sources (readiness item 4)
- **DATA-103**: [DAT/103/a/SPEC.md](../DAT/103/a/SPEC.md) — Staleness threshold (readiness item 3)
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| HOM-001 | Cross-link (hub) | inherits: companyId; requiredParams: periodId; restoreOnBack: true |
| DATA-001 | Cross-link (downstream) | inherits: periodId, sourceSystems; requiredParams: periodId; restoreOnBack: true |
| CFN-101 | Cross-link (downstream) | inherits: waccConfig; requiredParams: —; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load single certify

```
Given: User mở GOV-001 từ HOM-001
When:  GET readiness cho kỳ hiện tại thành công
Then:  Checklist hiển thị, [Chốt kỳ] enabled nếu allOK
```

#### AC-2: Certify single period

```
Given: User chọn kỳ Q2-2025, allOK = true, click [Chốt kỳ]
When:  POST /certify thành công
Then:  CERTIFIED state: toast "Đã chốt kỳ Q2-2025 lúc 14:23 bởi Nguyen Van A"
And:   Panel cập nhật: CERTIFIED, certId, certBy, paramHash
```

#### AC-3: Wizard mode

```
Given: User click tab "Wizard dải kỳ", chọn Q1-25 → Q2-25, click [Tiếp tục] ×2
When:  Step 3 → click [Chốt dải]
When:  POST /certify-wizard thành công
Then:  CERTIFIED state cho cả 2 kỳ, toast thành công
```

#### AC-4: Reopen period

```
Given: Kỳ Q2-2025 đã CERTIFIED, click [Mở lại kỳ]
When:  Confirm dialog → xác nhận
Then:  Kỳ về DRAFT, [Chốt kỳ] enabled lại
```

#### AC-5: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```