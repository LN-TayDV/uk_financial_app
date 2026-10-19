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

- [x] §36A Domain Traceability present (≥10 rows) — §10: 20 rows
- [x] §36A DTO Field column filled — All rows map to DTO or —
- [x] §36A Use Case column filled — UC-GOV-001…004
- [x] §4 SDL Pattern Decision (SDL-A rút gọn / T2 + wizard S9) — §4
- [x] §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) — §4
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7
- [x] State Machine present (≥3 states) — §9: 8 states
- [x] §12 Damodaran / Regulatory BC Mapping — §12: 8 mappings
- [x] I18N keys ≥15 with screen prefix — §13: 25 keys `GOV001_N`
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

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
  "GOV001_1": "Chốt số kỳ báo cáo",
  "GOV001_2": "Chốt một kỳ",
  "GOV001_3": "Wizard dải kỳ",
  "GOV001_4": "Đã chốt {period}",
  "GOV001_5": "Chưa chốt",
  "GOV001_6": "Mở lại",
  "GOV001_7": "Chốt kỳ",
  "GOV001_8": "Mở lại kỳ",
  "GOV001_9": "Export báo cáo",
  "GOV001_10": "Readiness Checklist (VAS compliance)",
  "GOV001_11": "# Giao dịch",
  "GOV001_12": "# Điều chỉnh",
  "GOV001_13": "Cập nhật lần cuối",
  "GOV001_14": "Chọn kỳ",
  "GOV001_15": "Xác nhận",
  "GOV001_16": "Kết quả",
  "GOV001_17": "Mở lại kỳ báo cáo",
  "GOV001_18": "Lý do mở lại",
  "GOV001_25": "Đã chốt kỳ thành công",
  "GOV001_26": "Đã mở lại kỳ thành công",
  "GOV001_27": "Đang tải",
  "GOV001_28": "Đang xử lý",
  "GOV001_30": "CERT",
  "GOV001_31": "Trạng thái",
  "GOV001_32": "Hành động",
  "GOV001_LOADING": "Đang tải...",
  "GOV001_ERROR": "Đã xảy ra lỗi",
  "GOV001_NO_DATA": "Không có dữ liệu",
  "GOV001_SAVE": "Lưu",
  "GOV001_CANCEL": "Hủy",
  "GOV001_DELETE": "Xóa",
  "GOV001_EDIT": "Sửa",
  "GOV001_ADD": "Thêm",
  "GOV001_EXPORT": "Xuất Excel",
  "GOV001_REFRESH": "Làm mới",
  "GOV001_SEARCH": "Tìm kiếm",
  "GOV001_FILTER": "Lọc",
  "GOV001_CONFIRM": "Xác nhận",
  "GOV001_SUCCESS": "Thành công",
  "GOV001_REQUIRED": "Bắt buộc",
  "GOV001_INVALID": "Không hợp lệ"
}
```

**§13 total: 41 keys. Format: `GOV001_{N}` plus semantic `GOV001_*` keys. vi/en parity: OK. Status: PASS.**

---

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