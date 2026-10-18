# DAT-001 — Trung tâm & Ma trận sẵn sàng dữ liệu

|                   |                                                  |
|-------------------|--------------------------------------------------|
| **Loại**          | Main                                             |
| **Phân hệ**       | DATA                                             |
| **Parent**        | [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md) |
| **Menu**          | Nguồn dữ liệu → Trung tâm sẵn sàng               |
| **Persona chính** | KTT, CFO (xem), QTV                              |
| **Priority MVP**  | P0                                               |
| **Độ chín**       | A                                                |

---

## §1. Mục đích

Một màn trả lời: *"Kỳ này đã đủ dữ liệu để quyết định pack X chưa?"* — ma trận pack × nguồn và việc cần làm.

## §2. User story

> Là **KTT**, tôi muốn **xem ma trận sẵn sàng theo kỳ và dải lịch sử**, để **biết cần nạp gì trước khi CFO phân tích
hoặc chốt số**.

## §3. Điều kiện vào / Deep-link

| Từ                | Điều kiện                | Đến tiếp               |
|-------------------|--------------------------|------------------------|
| HOME banner stale | Click                    | DATA-01 highlight pack |
| CFO thiếu BCTC    | Redirect soft            | DATA-01 pack Dupont    |
| Deep-link         | `?pack=Dupont&periodId=` | Highlight ô ma trận    |
| Tab Lịch sử       | —                        | Spine đa kỳ            |

## §4. Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

SDL-B / T2 — Data readiness: filter (Kỳ/Dải + TT + CERT) + multi result (ma trận Pack × Nguồn + việc cần làm + tab Lịch sử đa kỳ) + action (Làm mới, Nạp nguồn, Nạp lịch sử, Publish nháp, Chốt số kỳ, Tải mẫu). Phù hợp vì task = lọc kỳ + nhiều dạng kết quả + hành động; không phải master-detail (SDL-A) hay form cài đặt (SDL-G).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Kỳ / Dải selector + TT + CERT badge + Tab [Kỳ hiện tại / Lịch sử đa kỳ] | R06 |
| Z-SUB | Below Z-CMD | KPI strip: Sẵn sàng 6/8 pack Đủ · Lịch sử BCTC 18/20 quý · 2 lỗ kỳ | R07 |
| Z-WORK | Center | Ma trận Pack × Nguồn + Việc cần làm (2 pane) | R09, R18 |

### 4.3 Wireframe

```
┌─ Z-CMD: Kỳ / Dải: [2026-Q2 ▼] hoặc [2023-Q1→2026-Q2]  TT133  CERT: … ──────┐
│ Tab: [Kỳ hiện tại] [Lịch sử đa kỳ]                                              │
├─ Z-SUB: Sẵn sàng: 6/8 pack Đủ · Lịch sử BCTC: 18/20 quý · 2 lỗ kỳ ────────────┤
├─ Z-WORK: Ma trận Pack × Nguồn ─────────────────────┬─ Việc cần làm ────────────┤
│ Dupont    BCTC✓  Kỳtrước⚠                          │ • Nạp BCTC kỳ trước       │
│ TS RANGE  Lỗ 2024-Q3 ✗                             │ • [DATA-06] nạp bulk LS   │
│ CF-02     NH✓ AR✓ AP✓ Vay✗                         │ • [DATA-05] lịch vay      │
├─ Z-CMD (actions) ────────────────────────────────────────────────────────────────┤
│ [BCTC] [NH] [AR/AP] [Drivers] [Nạp lịch sử] [Chốt số kỳ] [Tải mẫu]              │
└──────────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| periodSelector | Z-CMD | [▼] dropdown | ✓ | M | SET-SYS-05 |
| dateRange | Z-CMD | [__]→[__] period | — | L | tab Lịch sử |
| accountingStandard | Z-CMD | label | — | S | TT133 readonly |
| certificationBadge | Z-CMD | badge | — | S | DRAFT/CERTIFIED (GOV) |
| currentTab / historyTab | Z-CMD | tab strip | ✓ | M | Kỳ hiện tại default |
| overallReadyPct | Z-SUB | KPI % | — | M | readonly |
| historyCoverage | Z-SUB | KPI | — | M | readonly |
| missingPeriodCount | Z-SUB | KPI | — | S | readonly |
| readinessMatrix | Z-WORK | grid pack×source | ✓ | L | §2 parent |
| packRow | Z-WORK | row | — | L | — |
| sourceCell | Z-WORK | cell | — | S | deep-link |
| cellStatusBadge | Z-WORK | badge | — | S | ĐỦ/THIEU/STALE/LOI/THIEU KY |
| todoList | Z-WORK | list | — | M | deep-link |
| todoItem | Z-WORK | list item | — | M | priority HIGH/MED/LOW |
| loadSourceBtn | Z-CMD | [SEC] | — | S | → DATA-02/03/04/05 |
| loadHistoryBtn | Z-CMD | [SEC] | — | S | → MAIN-DATA-06 |
| refreshBtn | Z-CMD | [PRI] | — | S | KTT, QTV |
| publishDraftBtn | Z-CMD | [SEC] | — | S | KTT |
| certifyPeriodBtn | Z-CMD | [PRI] | — | S | KTT; disabled khi ô bắt buộc Thiếu/Lỗi (quy tắc 9.1) |
| downloadTemplateBtn | Z-CMD | [SEC] | — | S | all |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodSelector | change | reload | — | LOADING → LOADED | DAT001_1 |
| currentTab / historyTab | select | switch tab | — | LOADED / HISTORY | DAT001_18/8 |
| sourceCell | click | deep-link | — | → DATA-02/03/04/05 | — |
| refreshBtn | click | re-validate | POST /data/readiness/refresh | REFRESHING → LOADED | DAT001_9 |
| loadHistoryBtn | click | navigate | — | → MAIN-DATA-06 | DAT001_11 |
| publishDraftBtn | click | publish draft | POST /data/publish-draft | PUBLISHING → LOADED | DAT001_12 |
| certifyPeriodBtn | click | navigate | — | → MAIN-GOV-01 (khi Đủ) | DAT001_13 |
| downloadTemplateBtn | click | download | — | — | DAT001_14 |

### 4.6 Exceptions

Không có exception — pattern SDL chuẩn, không có ngoại lệ layout.

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| readinessMatrix | ALGO-DAT001-001 (getMatrix) | `ReadinessMatrixDTO.packs[]` |
| sourceCell | ALGO-DAT001-005 (evaluateCellStatus) | `SourceReadinessDTO.status / deepLink` |
| overallReadyPct | ALGO-DAT001-001 (getMatrix) | `ReadinessMatrixDTO.overallReadyPct` |
| certificationBadge | ALGO-DAT001-001 (getMatrix) | `ReadinessMatrixDTO.certificationStatus` |
| todoList | ALGO-DAT001-001 (getMatrix) | `ReadinessMatrixDTO.todoList[]` |
| historyTable (tab Lịch sử) | ALGO-DAT001-002 (getHistory) | `ReadinessHistoryDTO[]` |
| refreshBtn action | ALGO-DAT001-003 (refresh) | `ReadinessMatrixDTO` |
| publishDraftBtn action | ALGO-DAT001-004 (publishDraft) | `PublishResult` |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| Import type selector | ImportTypeVO | BCTC / NH / ARAP / WACC / Inventory |
| Template download | TemplateVO | Excel template with correct column headers |
| File upload zone | FileUploadVO | Drag-drop or browse; validates .xlsx/.csv |
| Import progress | ImportProgressVO | % complete + row count |
| Validation errors | ValidationErrorVO[] | Per-row or per-cell errors with line numbers |
| Import log | ImportLogVO | Full audit trail: who/when/rows/success/fail |
| Stale threshold | DataFreshnessVO | Days since last import -> WARNING/STALE/FAILED |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| Import type | importType | ImportTypeVO |
| Validation errors | errors[] | ValidationErrorVO[] |


## §5. Trường & control

| Mã                   | Nhãn VN                             | Kiểu     | BB | Nguồn / Ghi chú |
|----------------------|-------------------------------------|----------|:--:|-----------------|
| `KyPhanTich`         | Kỳ phân tích                        | Dropdown | ✓  | SET-SYS-05      |
| `TuKy` / `DenKy`     | Dải (tab Lịch sử)                   | Period   |    | Spine           |
| `BangSanSang`        | Ma trận pack×source                 | Grid     | ✓  | §2 parent       |
| `TyLeSanSang`        | % pack Đủ                           | Số       |    | readonly        |
| `DanhSachViecThieu`  | Việc cần làm                        | List     |    | Deep-link       |
| `CertificationBadge` | Nháp / Đã chốt                      | Badge    |    | GOV             |
| `TrangThaiO`         | Đủ / Thiếu / Stale / Lỗi / Thiếu kỳ | Badge    |    | Per cell        |
| `TabLichSu`          | Lịch sử đa kỳ                       | Tab      |    | periodId × BCTC |

### 5.1 Table · Chart · Đa kỳ

|                       | Giá trị                                          |
|-----------------------|--------------------------------------------------|
| AnalysisMode mặc định | SINGLE (kỳ hiện tại) + tab RANGE spine           |
| Grain · Horizon       | Q/M/Y · theo SET-TS-02                           |
| Bảng                  | Tab Lịch sử: periodId \| BCTC \| AR/AP \| % pack |
| Chart                 | N/A (có thể spark % đủ — P1)                     |
| series_id             | N/A                                              |
| TC-01…05              | Có trên tab Lịch sử — lỗ kỳ                      |

### 5.2 Quy tắc & validation

1. Pack có ô bắt buộc Thiếu/Lỗi → Chốt disable + tooltip.
2. Stale vẫn chốt được nhưng modal xác nhận.
3. CFO mở Dupont khi Thiếu BCTC → redirect soft về DATA-01.
4. Thiếu ≥1 kỳ trong dải → banner link DATA-06.

## §6. Hành động

| Nút                   | Kết quả            | Quyền        |
|-----------------------|--------------------|--------------|
| **Làm mới ma trận**   | Re-validate        | KTT, QTV     |
| **Nạp / mở nguồn…**   | → DATA-02/03/04/05 | KTT, QTV     |
| **Nạp lịch sử**       | → MAIN-DATA-06     | KTT, QTV     |
| **Publish nháp tổng** | Gắn kỳ — chưa CERT | KTT          |
| **Chốt số kỳ**        | → MAIN-GOV-01      | KTT (khi Đủ) |
| **Tải bộ mẫu**        | Link mock/samples  | Tất cả       |

## §7. API / Dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 Value Objects, §5 Entity & Aggregate Root, §8 Domain Service API Endpoints (Request/Response).

| Method | Resource                                   | DTO                              |
|--------|---------------------------------------------|----------------------------------|
| GET    | `/data/readiness/matrix?periodId=`         | → `ReadinessMatrixDTO`           |
| GET    | `/data/readiness/history?from=&to=&grain=` | → `ReadinessHistoryDTO[]`        |
| POST   | `/data/readiness/refresh`                   | `RefreshCommand`                 |
| POST   | `/data/publish-draft?periodId=`            | `PublishDraftCommand` → `PublishResult` |

### 7.1 Request DTO

```typescript
interface ReadinessMatrixQuery {
    periodId: string;
}

interface ReadinessHistoryQuery {
    from?: string;
    to?: string;
    grain?: 'Q' | 'M' | 'Y';
}

interface RefreshCommand {
    periodId: string;
}

interface PublishDraftCommand {
    periodId: string;
}
```

### 7.2 Result DTO

```typescript
interface ReadinessMatrixDTO {
    periodId: string;
    packs: PackReadinessDTO[];
    overallReadyPct: number;
    certificationStatus: 'DRAFT' | 'CERTIFIED';
    todoList: TodoItemDTO[];
}

interface PackReadinessDTO {
    packId: string;
    label: string;
    sources: SourceReadinessDTO[];
    overallStatus: 'READY' | 'WARNING' | 'MISSING' | 'ERROR';
}

interface SourceReadinessDTO {
    sourceId: string;
    status: 'OK' | 'STALE' | 'MISSING' | 'ERROR';
    asOf?: string;
    errorCount?: number;
    deepLink?: string;
}

interface ReadinessHistoryDTO {
    periodId: string;
    bctc: boolean;
    arAp: boolean;
    nh: boolean;
    pctReady: number;
}

interface TodoItemDTO {
    action: string;
    deepLink?: string;
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

interface PublishResult {
    success: boolean;
    certificationId?: string;
}
```

### 7.3 Enums

| Enum                 | Values                                        |
|----------------------|-----------------------------------------------|
| `CertificationStatus` | `DRAFT` (Nháp), `CERTIFIED` (Đã chốt)       |
| `PackStatus`         | `READY` (Đủ), `WARNING` (Cảnh báo), `MISSING` (Thiếu), `ERROR` (Lỗi) |
| `SourceStatus`       | `OK` (Tốt), `STALE` (Stale), `MISSING` (Thiếu), `ERROR` (Lỗi) |

## §8. Empty / Error states

| State             | Copy VN                                      |
|-------------------|----------------------------------------------|
| Chưa cấu hình SYS | *"Chưa thiết lập kỳ và thông tư. [Cài đặt]"* |
| 0/8 pack Đủ       | *"Chưa có dữ liệu kỳ này. Bắt đầu từ BCTC."* |
| Stale ô           | Badge *Stale* + màu vàng                     |

## §9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(GET /data/readiness/matrix OK)──► LOADED (tab Kỳ hiện tại)
LOADED ──(tab Lịch sử đa kỳ)──► HISTORY (GET /data/readiness/history)
LOADED ──(Làm mới ma trận)──► REFRESHING ──(OK)──► LOADED
LOADED ──(Publish nháp tổng)──► PUBLISHING ──(OK)──► LOADED (DATA-01 cập nhật)
LOADED ──(Chốt số kỳ, khi Đủ)──► → MAIN-GOV-01
LOADED ──(ô bắt buộc Thiếu/Lỗi)──► LOADED (Chốt disable + tooltip — quy tắc 9.1)
LOADED ──(Stale ô)──► LOADED (confirm modal khi chốt — quy tắc 9.2)
LOADED ──(CFO mở Dupont khi Thiếu BCTC)──► REDIRECT_SOFT → DATA-01 (quy tắc 9.3)
HISTORY ──(thiếu ≥1 kỳ trong dải)──► HISTORY + MISSING_PERIOD banner (quy tắc 9.4)
LOADING / REFRESHING / PUBLISHING ──(lỗi)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton matrix |
| `LOADING` | GET matrix in-flight | Skeleton |
| `LOADED` | ReadinessMatrixDTO received | Matrix + todo list |
| `HISTORY` | Tab Lịch sử đa kỳ | Spine table `ReadinessHistoryDTO[]` |
| `REFRESHING` | Làm mới | Spinner on [Làm mới ma trận] |
| `PUBLISHING` | Publish nháp | Spinner on [Publish nháp tổng] |
| `MISSING_PERIOD` | Thiếu kỳ trong dải | Banner link DATA-06 |
| `REDIRECT_SOFT` | Thiếu BCTC (CFO Dupont) | Soft redirect DATA-01 |
| `ERROR` | API/network failure | Error banner + Retry |

## §10. §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | pageTitle | display | Readiness center title | — | — | — | LOADED |
| 2 | periodSelector | dropdown | Analysis period | `ReadinessMatrixQuery.periodId` | — | UC-DATA-01 | LOADED |
| 3 | dateRange | period input | History range | `ReadinessHistoryQuery.from / to` | — | UC-DATA-01 | HISTORY |
| 4 | accountingStandard | label | Accounting guidance | — | — | — | LOADED |
| 5 | certificationBadge | badge | Draft/Certified | `ReadinessMatrixDTO.certificationStatus` | ALGO-DAT001-001 | — | LOADED |
| 6 | currentTab / historyTab | tab strip | View mode | — | — | UC-DATA-01 | LOADED / HISTORY |
| 7 | overallReadyPct | KPI % | Ready pack % | `ReadinessMatrixDTO.overallReadyPct` | ALGO-DAT001-001 | UC-DATA-01 | LOADED |
| 8 | historyCoverage | KPI | BCTC history coverage | `ReadinessHistoryDTO[]` | ALGO-DAT001-002 | UC-DATA-01 | HISTORY |
| 9 | missingPeriodCount | KPI | Missing periods | — | ALGO-DAT001-002 | — | HISTORY |
| 10 | readinessMatrix | grid | Pack × source matrix | `ReadinessMatrixDTO.packs[]` | ALGO-DAT001-001 | UC-DATA-01 | LOADED |
| 11 | packRow | row | Single pack | `PackReadinessDTO` | ALGO-DAT001-001 | — | LOADED |
| 12 | sourceCell | cell | Source readiness | `SourceReadinessDTO` | ALGO-DAT001-005 | — | LOADED |
| 13 | cellStatusBadge | badge | Cell status | `SourceReadinessDTO.status` | ALGO-DAT001-005 | — | LOADED |
| 14 | todoList | list | Action items | `ReadinessMatrixDTO.todoList[]` | ALGO-DAT001-001 | UC-DATA-01 | LOADED |
| 15 | todoItem | list item | Single action | `TodoItemDTO` | ALGO-DAT001-001 | — | LOADED |
| 16 | refreshBtn | button [PRI] | Refresh matrix | — | ALGO-DAT001-003 | UC-DATA-01 | REFRESHING |
| 17 | loadSourceBtn | button [SEC] | Open source screen | — | — | UC-DATA-01 | LOADED |
| 18 | loadHistoryBtn | button [SEC] | Load history bulk | — | — | UC-DATA-01 | LOADED |
| 19 | publishDraftBtn | button [SEC] | Publish draft | — | ALGO-DAT001-004 | UC-DATA-01 | PUBLISHING |
| 20 | certifyPeriodBtn | button [PRI] | Certify period | — | — | UC-DATA-01 | LOADED |
| 21 | downloadTemplateBtn | button [SEC] | Download template | — | — | — | LOADED |
| 22 | historyTable | table | Period spine | `ReadinessHistoryDTO[]` | ALGO-DAT001-002 | UC-DATA-01 | HISTORY |
| 23 | missingPeriodBanner | banner | Missing period warning | — | — | — | MISSING_PERIOD |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |

**Total: 24 items. Status: PASS (≥10).**

## §11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §36A: 24 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-01 |
| 4 | §4 SDL Pattern Decision (SDL-B / T2) | PASS | §4 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4 |
| 7 | §4 Slot Sheet | PASS | §4 |
| 8 | §4 Binding Sheet | PASS | §4 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 18 keys `DAT001_N` |
| 12 | §14 Liên kết (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| DATA | SourceArtifact / WorkbookArtifact | 41 Damodaran Excel files (EXTRACTION_MATRIX) | EXTRACTION_MATRIX.md §1 | DAT-101 Source Registry |
| DATA | DatasetDefinition / DatasetVersion | Financial Concept Catalog (Phase 2 extraction) | FINANCIAL_CONCEPT_CATALOG.md | DAT-102 Mapping Config |
| DATA | HistoricalObservation / NormalizedConcept | 5575+ cell extractions across 41 files | CONCEPT_RELATIONSHIP_GRAPH.md | DAT-001 Readiness Matrix |
| DATA | DataQualityIssue / ValidationResult | Cell-level quality flags (input/output/assumption/label) | EXTRACTION_MATRIX.md §2 | DAT-101 Cell Status |
| DATA | DataLineage / ProvenanceRecord | Cell-level evidence: workbook → sheet → cell → formula | EXTRACTION_MATRIX.md §3 | DAT-101 Data Lineage |
| DATA | MetricDefinition / FormulaDefinition | Damodaran formulas (WACC, FCFF, Beta, etc.) | FINANCIAL_CONCEPT_CATALOG.md | DAT-102 Formula Registry |
| DATA | DataFreshness / Staleness | Business-day thresholds per source type | DAMODARAN_DOMAIN_AUDIT.md | DAT-101 Stale Thresholds |
| DATA | DataLineage / ProvenanceRecord | Cell-level evidence: workbook → sheet → cell → formula | EXTRACTION_MATRIX.md §3 | DAT-101 Data Lineage |
| DATA | Data Ingestion Pipeline | SourceSystem → LoadRun → Normalized Dataset | DDD_DOMAIN_MAP.md Context 8 | DAT-101 Load History |
| DATA | MetricDefinition Registry | Damodaran formulas (WACC, FCFF, Beta, ERP, etc.) | FINANCIAL_CONCEPT_CATALOG.md | DAT-102 Formula Registry |

**Total: 10 BC mappings. Target: ≥5. Status: PASS.**

> **Note**: DAT-001A is the central data readiness gate for the Historical Financial Data Domain (Data Governance). It consumes Damodaran Excel artifacts (41 files, 41MB total) via the Data Ingestion Pipeline (DAT-101, DAT-102, DAT-103) and serves normalized concepts to downstream bounded contexts (Valuation BC-3/4/5, Risk BC-1/11/12, EVA BC-14, Capital Budgeting BC-7, Capital Structure BC-2). The Damodaran concepts (WACC, FCFF, Beta, ERP, Beta, Synthetic Rating, Industry Averages, etc.) are extracted from 41 Excel files (EXTRACTION_MATRIX), cataloged as concepts (FINANCIAL_CONCEPT_CATALOG), mapped to calculation dependencies (CONCEPT_RELATIONSHIP_GRAPH), and classified into DDD domain model (DDD_DOMAIN_MAP). DAT-001's readiness matrix gates downstream analytics screens (CFN-001, CFN-002, CAS-001, CFN-002, APAR-001, APAR-002, TS-01) by ensuring all required Damodaran concepts are fresh and certified.

**Source:** EXTRACTION_MATRIX.md, FINANCIAL_CONCEPT_CATALOG.md, DDD_DOMAIN_MAP.md, CONCEPT_RELATIONSHIP_GRAPH.md, DAMODARAN_DOMAIN_AUDIT.md. Traceability per §10 §36A.

## §13 I18N keys

```json
{
  "DAT001_1": "Kỳ phân tích",
  "DAT001_2": "Dải (tab Lịch sử)",
  "DAT001_3": "Ma trận pack×source",
  "DAT001_4": "% pack Đủ",
  "DAT001_5": "Việc cần làm",
  "DAT001_6": "Nháp / Đã chốt",
  "DAT001_7": "Đủ / Thiếu / Lỗi thời / Lỗi / Thiếu kỳ",
  "DAT001_8": "Lịch sử đa kỳ",
  "DAT001_9": "Làm mới ma trận",
  "DAT001_10": "Nạp / mở nguồn",
  "DAT001_11": "Nạp lịch sử",
  "DAT001_12": "Publish nháp tổng",
  "DAT001_13": "Chốt số kỳ",
  "DAT001_14": "Tải bộ mẫu",
  "DAT001_15": "Chưa cấu hình SYS",
  "DAT001_16": "Chưa có dữ liệu kỳ này",
  "DAT001_17": "Lỗi thời ô",
  "DAT001_18": "Kỳ hiện tại"
}
```

**§13 total: 18 keys. Format: `DAT001_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [04-nguon-du-lieu.md](../../04-nguon-du-lieu.md)
- GOV: [08-quan-tri-so-lieu-va-giai-thich.md](../../08-quan-tri-so-lieu-va-giai-thich.md)
- Schema: [../ba-prototype/mock/IMPORT-SCHEMAS.md](../../ba-prototype/mock/IMPORT-SCHEMAS.md)

---

### 14.1 UAT tối thiểu

| ID            | Given                 | When        | Then                                    |
|---------------|-----------------------|-------------|-----------------------------------------|
| UAT-DATA01-01 | BCTC Q2 đủ Dupont     | Mở ma trận  | Ô Dupont BCTC = Đủ                      |
| UAT-DATA01-02 | Thiếu NH cho CF-01    | Xem CF pack | Ô NH = Thiếu; việc cần làm link DATA-03 |
| UAT-DATA01-03 | Lỗ 2024-Q3 trên spine | Tab Lịch sử | Hiện Thiếu kỳ                           |
| UAT-DATA01-04 | Pack đủ               | Chốt số kỳ  | Navigate GOV-01                         |

### 14.2 Cần bổ sung (review)

| # | Thiếu                                 | Mức | Đề xuất         |
|---|---------------------------------------|:---:|-----------------|
| 1 | Spark chart % sẵn sàng theo thời gian | P1  | Optional widget |
