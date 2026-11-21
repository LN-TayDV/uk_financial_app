# DAT-007 — Historical Data Explorer (Truy vấn dữ liệu lịch sử)

|                   |                                                          |
|-------------------|----------------------------------------------------------|
| **Loại**          | Workspace / Explorer                                     |
| **Phân hệ**       | DAT                                                      |
| **Parent**        | DAT-001 (Data Import)                                    |
| **Menu**          | Dữ liệu → Dữ liệu lịch sử                              |
| **Persona chính** | QTV, KTT                                                 |
| **Priority MVP**  | P1                                                       |
| **Độ chín**       | B                                                        |

> **SPEC đã cập nhật (WP4 — nền dữ liệu DAT).** Màn hình trước đây là stub "Country ERP"
> với danh sách bảng ERP hard-code. Nay là **Explorer thật** trên nền dữ liệu DAT
> (`src/services/datFoundation.ts`): source/dataset registry, ingestion history, data quality
> & coverage, và truy vấn observation có provenance.
>
> **Nguyên tắc bất di bất dịch:** mọi số liệu hiển thị đều là số THẬT, truy xuất được về
> `workbook → sheet → cell`. Dữ liệu fixture gắn nhãn **MOCK**. Không bịa số liệu.
> Ba lớp dữ liệu không trộn: **RAW** / **REFERENCE** / **CALCULATED**, mỗi lớp có nhãn
> phân loại riêng (`QUAN_SAT` / `TINH_TOAN` / `MOCK` / `NHAP`).

---

## §1 Mục đích

Cung cấp **cửa sổ truy vấn duy nhất** vào nền dữ liệu lịch sử của domain DAT: xem registry
nguồn & tập dữ liệu, lịch sử ingest, quy tắc chất lượng & độ phủ, và drill-down từng
observation tới ô nguồn gốc (workbook / sheet / cell) để kiểm chứng.

Màn này **không tạo dataset** — DAT là nền dữ liệu cho TSX/CFN/ANL tiêu thụ
(decision `D-01`/`D-04` trong `audit/DECISIONS.md`); `cas`/`cfn`/`anl` tham chiếu, không
nhân bản.

---

## §2 User story

> Là **quản trị viên dữ liệu (QTV)**, tôi muốn **truy vấn dữ liệu lịch sử theo metric,
> quốc gia/ngành và kỳ, đồng thời thấy đường truy xuất tới ô nguồn gốc**, để **kiểm chứng
> số liệu tôi dùng cho phân tích là thật, đúng kỳ và có nguồn gốc kiểm chứng được**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV` / `KTT`
- Nền dữ liệu DAT đã được ingest (dataset `damodaran_country_erp` sẵn sàng truy vấn)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: DAT-001 |
| **Điều hướng (Navigation)** | Entry points: DAT-001 click vào "Truy vấn dữ liệu lịch sử", direct URL |
| **Ngữ cảnh (Context Contract)** | `inherits`: metricId, entityFilter, periodFilter<br>`requiredParams`: — (không bắt buộc)<br>`restoreOnBack`: metricId, entityFilter, periodFilter |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| DAT-001 | Click vào "Truy vấn dữ liệu lịch sử" | DAT-007 |
| DAT-007 | Click Quay lại | DAT-001 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Workspace + view switch. Phù hợp vì task = **truy vấn và đối chiếu**
nhiều nhóm thông tin (registry, ingest, quality, observation) trên cùng một nền dữ liệu,
thay vì sửa một bản ghi đơn lẻ.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Bộ lọc {Metric · Quốc gia/ngành · Kỳ} + nút chuyển view {Ma trận · Thời gian} | R06 |
| Z-SUB | Upper | KPI strip {Số observation · Số nguồn · Kỳ phủ · Quy tắc chưa đạt} | R07 |
| Z-WORK | Center | 4 card: Registry · Observation (ma trận/series) · Ingest + Quality · Coverage | R09 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — Historical Data Explorer)
┌─ Z-CMD ────────────────────────────────────────────────────────────┐
│ Metric:[All▼] Quốc gia/ngành:[All▼] Kỳ:[All▼]   [Ma trận][Thời gian] │
├─ Z-SUB ────────────────────────────────────────────────────────────┤
│ ┌ Observation ┐ ┌ Nguồn/dataset ┐ ┌ Kỳ phủ ┐ ┌ Quy tắc chưa đạt ┐ │
│ │    250      │ │   43 · 9      │ │   1    │ │        1          │ │
│ └─────────────┘ └──────────────┘ └────────┘ └───────────────────┘ │
├─ Z-WORK ───────────────────────────────────────────────────────────┤
│ ┌─ CARD: REGISTRY NGUỒN & TẬP DỮ LIỆU ─────────────────────────┐  │
│ │ Nguồn/dataset │ Lớp │ Phân loại │ Obs │ Trạng thái │ Truy xuất │  │
│ │ Country ERP   │ REF │ QUAN_SAT  │ 192 │ QUERYABLE  │ fcffginzu │  │
│ │ WACC          │ RAW │ QUAN_SAT  │  43 │ Đã ingest  │ wacccalc  │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ CARD: DANH SÁCH OBSERVATION (ma trận) ─────────────────────────┐  │
│ │ Metric │ Quốc gia │ Kỳ │ Value │ Unit │ Provenance chain        │  │
│ │ MTX-RISK-007 │ Albania │ 2026 │ 0.1425 │ PERCENT │ workbook→…  │  │
│ └────────────────────────────────────────────────────────────────┘  │
│ ┌─ CARD: LỊCH SỬ INGEST ────────────┐ ┌─ CARD: CHẤT LƯỢNG ──────┐  │
│ │ Run │ Dataset │ Source │ Rows │Err │ │ Rule │ Severity │ Status │  │
│ │ ING-2026-10-15-001 │ … │ 192/192 │ 0 │ │ QR-003 │ WARNING │ FAIL │  │
│ └────────────────────────────────────┘ └─────────────────────────┘  │
│ ┌─ CARD: ĐỘ PHỦ (COVERAGE) ─────────────────────────────────────┐  │
│ │ Dataset │ Metric │ Kỳ │ Count │ Trạng thái (COVERED / GAP)      │  │
│ └────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Đổi bộ lọc → lọc lại observation ngay (client-side trên nền đã ingest)
- Click `Mở quan sát` (từ registry) → set `metricFilter` + chuyển view Thời gian
- `GAP` trong Coverage = chưa có dữ liệu → hiển thị nổi bật, không giấu

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| metricFilter | Z-CMD | dropdown | ✓ | S | always |
| entityFilter | Z-CMD | dropdown | ✓ | S | always |
| periodFilter | Z-CMD | dropdown | ✓ | S | always |
| viewSwitch | Z-CMD | toggle group | ✓ | S | always |
| registryStatus | Z-CMD | badge | ✓ | S | always |
| kpiStrip | Z-SUB | kpi | ✓ | XL | state = LOADED |
| registryCard | Z-WORK | card | ✓ | XL | always |
| observationCard | Z-WORK | card | ✓ | XL | always |
| ingestCard | Z-WORK | card | ✓ | L | always |
| qualityCard | Z-WORK | card | ✓ | L | always |
| coverageCard | Z-WORK | card | ✓ | XL | always |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| metricFilter | change | filter observations | — | LOADED | — |
| entityFilter | change | filter observations | — | LOADED | — |
| periodFilter | change | filter observations | — | LOADED | — |
| viewSwitch | click | switch view mode | — | LOADED | — |
| registryStatus | mount | count ingested datasets | — | LOADED | — |
| observationCard | render | list observations | — | LOADED | — |
| ingestCard | render | read ingestion log | — | LOADED | — |
| qualityCard | render | read quality rules | — | LOADED | — |
| coverageCard | render | read coverage points | — | LOADED | — |
| openObservations | click | set metric + switch view | — | LOADED | DAT007_25 |

### 4.6 Exceptions

- Dataset ở trạng thái `BLOCKED` (chưa ingest) → hiển thị badge `BLOCKED`, không cho mở
  chi tiết; rule chất lượng tương ứng báo `FAIL` (ví dụ `QR-003`).
- Bộ lọc không khớp dòng nào → `EMPTY` trong card observation (không phải ERROR).
- Provenance thiếu cell → hiển thị workbook/sheet, ô trống (không suy diễn).

### 4.7 ALGO Mapping in Wireframe

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Registry nguồn & tập dữ liệu | ALGO-DAT-001 (Source/Dataset Registry) | `SourceRegistryEntry`, `DatasetRegistryEntry` |
| Danh sách observation | ALGO-DAT-002 (Historical Observation query) | `HistoricalObservation` |
| Lịch sử ingest | ALGO-DAT-003 (Ingestion / LoadRun log) | `IngestionRun` |
| Chất lượng | ALGO-DAT-004 (Quality rule evaluation) | `QualityRule` |
| Độ phủ | ALGO-DAT-005 (Coverage matrix) | `CoveragePoint` |

### 4.8 IA Review

| Câu hỏi | Trả lời |
|---|---|
| **Alternative đã cân nhắc** | (a) Tab strip {Tổng quan\|Cấu hình\|Sync} theo stub "Country ERP" cũ; (b) trang detail edit nguồn (pattern SDL-A/T2); (c) **Explorer filter-driven** (chọn) |
| **Vì sao chọn (c)** | Task là **truy vấn & kiểm chứng**, không phải edit một bản ghi. Một bộ filter + các card chỉ đọc (registry/ingest/quality/coverage/observation) khớp tốt hơn với việc "soi nền dữ liệu". |
| **Vì sao từ chối (a), (b)** | (a) Tab giả cho một danh sách ERP hard-code — không truy vấn được, thiếu provenance. (b) Edit form đặt nhầm trọng tâm (DAT là nền read-only, decision `D-01`). |

### 4.9 Financial UX Fit

**Archetype:** *reference lookup* (kiểm tra nguồn gốc dữ liệu) + *period comparison* (chuỗi theo kỳ) + *reconciliation* (quality & coverage đối chiếu).

Dạng trình bày **ma trận / series + badge trạng thái** khớp với archetype: số tài chính (ERP, β, WACC) hiển thị đúng đơn vị (`PERCENT`/`CURRENCY`), kèm **provenance** (workbook→sheet→cell) và **nhãn phân loại** (`QUAN_SAT`/`TINH_TOAN`/`MOCK`), để người dùng kiểm chứng trước khi dùng số vào phân tích. GAP được hiện rõ, không giấu.

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Ghi chú |
|----|---------|------|----|-----------------|
| `metricFilter` | Metric | Dropdown | ✓ | 43 metric thật từ `metric_registry.json` |
| `entityFilter` | Quốc gia / ngành | Dropdown | ✓ | distinct scope từ 250 observation thật |
| `periodFilter` | Kỳ | Dropdown | ✓ | distinct `period` từ observation thật |
| `viewMode` | Ma trận / Thời gian | Toggle | ✓ | `matrix` \| `time-series` |
| `layer` | Lớp | Badge | ✓ | `RAW` \| `REFERENCE` \| `CALCULATED` |
| `classification` | Phân loại | Badge | ✓ | `QUAN_SAT` \| `TINH_TOAN` \| `MOCK` \| `NHAP` |
| `provenance` | Truy xuất | Text (mono) | ✓ | `workbook → sheet → cell` |
| `ingestStatus` | Trạng thái ingest | Badge | ✓ | `SUCCESS` \| `PARTIAL` \| `FAILED` |
| `qualitySeverity` | Nặng | Badge | ✓ | `CRITICAL` \| `WARNING` \| `INFO` |
| `coverageStatus` | Độ phủ | Badge | ✓ | `COVERED` \| `GAP` |

> **Quy tắc nhãn:** nhãn phân loại dữ liệu **luôn hiển thị** cạnh giá trị; dữ liệu fixture
> bắt buộc mang nhãn `MOCK`. Không được hiển thị số mà không có nhãn phân loại.

---

## §6 Hành động

| Nút | Kết quả | Quyền |
|-----|---------|-------|
| Lọc (metric / entity / kỳ) | Lọc lại observation | QTV, KTT |
| Chuyển view (Ma trận / Thời gian) | Đổi cách trình bày cùng một nền dữ liệu | QTV, KTT |
| Đặt lại bộ lọc | Xóa toàn bộ filter | QTV, KTT |
| Mở quan sát | Set metric + sang view Thời gian | QTV, KTT |
| Quay lại | → DAT-001 | QTV, KTT |

---

## §7 API / Dữ liệu (DTO definitions)

### 7.1 Request DTO

```typescript
interface ExplorerQuery {
    metricId?: string;      // METRIC_ID, ví dụ 'MTX-RISK-007'
    entity?: string;        // quốc gia hoặc ngành
    period?: string;        // kỳ, ví dụ '2026'
    min?: number;
    max?: number;
}
```

### 7.2 Result DTO

```typescript
interface ProvenanceRef {
    workbook: string;       // 'wacccalc.json'
    sheet: string;         // 'Inputs'
    cell: string;          // 'B37'
    chain: string[];       // ['workbook:…', 'sheet:…', 'cell:…']
}

interface SourceRegistryEntry {
    sourceId: string;
    name: string;
    origin: 'DAMODARAN' | 'INTERNAL' | 'MOCK';
    classification: 'QUAN_SAT' | 'TINH_TOAN' | 'MOCK' | 'NHAP';
    layer: 'RAW' | 'REFERENCE' | 'CALCULATED';
    artifact: string;
    recordCount: number;
    ingestedAt: string;
    ingested: boolean;
    verificationStatus: 'VERIFIED' | 'PARTIALLY_VERIFIED' | 'DERIVED' | 'PENDING' | 'FAILED';
    provenance: ProvenanceRef[];
    metrics: string[];
    periods: string[];
}

interface DatasetRegistryEntry {
    datasetId: string;
    name: string;
    layer: 'RAW' | 'REFERENCE' | 'CALCULATED';
    classification: 'QUAN_SAT' | 'TINH_TOAN' | 'MOCK' | 'NHAP';
    recordCount: number;
    ingestedAt: string;
    ingested: boolean;
    metricIds: string[];
    periods: string[];
    columns: string[];
    status: 'QUERYABLE' | 'BLOCKED';
}

interface IngestionRun {
    runId: string;
    datasetId: string;
    source: string;
    startedAt: string;
    completedAt: string;
    rowIn: number;
    rowOut: number;
    errorCount: number;
    errors: string[];
    status: 'SUCCESS' | 'PARTIAL' | 'FAILED';
    classification: 'QUAN_SAT' | 'TINH_TOAN' | 'MOCK' | 'NHAP';
}

interface QualityRule {
    ruleId: string;
    datasetId: string;
    rule: string;
    severity: 'CRITICAL' | 'WARNING' | 'INFO';
    pass: boolean;
    detail: string;
}

interface CoveragePoint {
    datasetId: string;
    metricId?: string;
    period: string;
    entity?: string;
    present: boolean;
    count: number;
}

interface DatFoundation {
    sources: SourceRegistryEntry[];
    metrics: MetricRegistryLite[];
    datasets: DatasetRegistryEntry[];
    observations: HistoricalObservation[];
    formulas: FormulaRegistryEntry[];
    ingestion: IngestionRun[];
    quality: QualityRule[];
    coverage: CoveragePoint[];
}
```

**Nguồn dữ liệu (SoT):** `src/services/datFoundation.ts` đọc
`src/assets/data/metric_registry.json` (43 metric), `phase6_3_historical_data_domain.json`
(250 observation), `phase6_4_formula_registry.json`, và
`src/assets/data/damodaran_country_erp.json` (192 bản ghi thật).

---

## §8 Empty / Error states

| State | UX |
|-------|-----|
| LOADING | Skeleton 3 dòng |
| LOADED | Toàn bộ card hiển thị |
| ERROR | Banner lỗi + [Thử lại] |
| EMPTY | "Không có observation khớp bộ lọc." (chỉ trong card observation) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: foundation built
    LOADING --> ERROR: failure
    LOADED --> LOADING: filter change
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):** INITIAL, LOADING, LOADED, ERROR.

**Transitions (transition documentation):**

| Từ | Sự kiện (trigger) | Đến | Ghi chú |
|----|-------------------|-----|---------|
| INITIAL | mount | LOADING | Dựng nền DAT (foundation) |
| LOADING | foundation built | LOADED | Có registry/ingest/quality/coverage |
| LOADING | exception | ERROR | Banner lỗi + [Thử lại] |
| LOADED | đổi bộ lọc | LOADING | Lọc lại observation |
| ERROR | retry | LOADING | Thử lại |

Ngoài `INITIAL`, `LOADED` là trạng thái ổn định của Explorer: mọi thay đổi bộ lọc hoặc
chuyển view đều giữ nguyên trạng thái `LOADED` (lọc phía client trên nền đã ingest).

---

## §10 §36A Domain Traceability

> **Canonical traceability** sourced from `domain/design.md` §6.1 — Historical Data Domain
> (6 aggregate roots: `HistoricalDataPoint`, `TimeSeriesSnapshot`, `LoadRun`,
> `SourceConnection`, `PeriodSpineConfig`, `MetricDefinition`).

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | metricFilter | dropdown | MetricDefinition — chỉ chọn metric đã đăng ký trong registry | `MetricRegistryLite.metricId` | ALGO-DAT-001 | UC-DATA-01 | LOADED |
| 2 | entityFilter | dropdown | HistoricalDataPoint scope (geographic / industry) | `HistoricalObservation.geographicScope` | ALGO-DAT-002 | UC-DATA-01 | LOADED |
| 3 | periodFilter | dropdown | PeriodSpineConfig — kỳ có dữ liệu thật | `HistoricalObservation.period` | ALGO-DAT-002 | UC-DATA-01 | LOADED |
| 4 | registryCard | card | SourceConnection — nguồn đã kết nối + provenance | `SourceRegistryEntry` | ALGO-DAT-001 | UC-DATA-02 | LOADED |
| 5 | layerBadge | badge | Lớp dữ liệu RAW / REFERENCE / CALCULATED | `SourceRegistryEntry.layer` | ALGO-DAT-001 | UC-DATA-02 | LOADED |
| 6 | classificationBadge | badge | Phân loại dữ liệu QUAN_SAT / TINH_TOAN / MOCK / NHAP | `SourceRegistryEntry.classification` | ALGO-DAT-001 | UC-DATA-02 | LOADED |
| 7 | provenanceCell | text | DataLineage — workbook → sheet → cell | `ProvenanceRef.chain` | ALGO-DAT-002 | UC-DATA-03 | LOADED |
| 8 | observationCard | card | HistoricalDataPoint — quan sát lịch sử có giá trị + đơn vị | `HistoricalObservation.value` | ALGO-DAT-002 | UC-DATA-01 | LOADED |
| 9 | seriesCard | card | TimeSeriesSnapshot — chuỗi theo kỳ của một metric | `seriesByPeriod` | ALGO-DAT-002 | UC-DATA-01 | LOADED |
| 10 | ingestCard | card | LoadRun — lịch sử nạp dữ liệu (source, thời điểm, số dòng, lỗi) | `IngestionRun` | ALGO-DAT-003 | UC-DATA-04 | LOADED |
| 11 | qualityCard | card | DataQualityIssue / ValidationResult | `QualityRule` | ALGO-DAT-004 | UC-DATA-05 | LOADED |
| 12 | coverageCard | card | Độ phủ metric × kỳ × dataset (chỉ ra GAP) | `CoveragePoint` | ALGO-DAT-005 | UC-DATA-05 | LOADED |
| 13 | registryStatus | badge | Trạng thái ingest của registry (n/N dataset) | `DatasetRegistryEntry.ingested` | ALGO-DAT-003 | UC-DATA-04 | LOADED |
| 14 | kpiStrip | kpi | Tổng quan sát / nguồn / kỳ phủ / rule chưa đạt | `DatFoundation` | ALGO-DAT-005 | UC-DATA-05 | LOADED |

**Total: 14 items. Status: PASS (≥10 rows).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 14 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-DATA-01..05 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 4 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 10 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 30 keys `DAT007_N` |
| 13 | §14 Liên kết (back links) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |
| 15 | Số liệu có provenance (workbook→sheet→cell) | PASS | §7.2 `ProvenanceRef`; test `datFoundation.test.ts` |
| 16 | Dữ liệu fixture gắn nhãn MOCK | PASS | §5 quy tắc nhãn; `DataClassification` |

---

## §12 Damodaran BC Mapping

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| DATA | SourceArtifact / WorkbookArtifact | 41 Damodaran Excel files (cell-level extraction) | EXTRACTION_MATRIX.md §1 | registryCard |
| DATA | MetricDefinition Registry | Damodaran metrics (ERP, beta, WACC…) — 43 metric | FINANCIAL_CONCEPT_CATALOG.md | metricFilter |
| DATA | HistoricalObservation / NormalizedConcept | 250 observation, provenance workbook→sheet→cell | CONCEPT_RELATIONSHIP_GRAPH.md | observationCard |
| DATA | DataLineage / ProvenanceRecord | workbook → sheet → cell → formula | EXTRACTION_MATRIX.md §3 | provenanceCell |
| DATA | Data Ingestion Pipeline | SourceSystem → LoadRun → Normalized Dataset | DDD_DOMAIN_MAP.md Context 8 | ingestCard |
| DATA | DataQualityIssue / ValidationResult | Cell-level quality flags + rule theo dataset | EXTRACTION_MATRIX.md §2 | qualityCard |
| DATA | DatasetDefinition / DatasetVersion | Country ERP (192 bản ghi) + industry averages (BLOCKED) | DATASET_CATALOG.md | registryCard |
| DATA | FormulaDefinition | Damodaran formulas (WACC, FCFF, Beta, ERP) | FINANCIAL_CONCEPT_CATALOG.md | seriesCard |
| DATA | TimeSeriesSnapshot | Chuỗi theo kỳ (country ERP 2026) | reference_data_damodaran.json | seriesCard |
| DATA | DataFreshness / Staleness | Ngưỡng freshness theo loại nguồn | DAMODARAN_DOMAIN_AUDIT.md | ingestCard |

**Total: 10 BC mappings. Target: ≥5. Status: PASS.**

> **Ghi chú thực trạng:** `damodaran_industry_averages` và `damodaran_us_industry_averages`
> **chưa ingest** → hiển thị `BLOCKED`, rule `QR-003` báo `FAIL`, coverage ghi `GAP`.
> Đây là trạng thái thật, không phải dữ liệu giả — màn hình phải hiện rõ khoảng trống.

---

## §13 I18N keys

```json
{
  "DAT007_1": "Truy vấn dữ liệu lịch sử (Historical Data Explorer)",
  "DAT007_2": "Nhóm quan sát",
  "DAT007_3": "Metric",
  "DAT007_4": "Quốc gia / ngành",
  "DAT007_5": "Kỳ",
  "DAT007_6": "Registry nguồn & tập dữ liệu",
  "DAT007_7": "Lịch sử ingest",
  "DAT007_8": "Chất lượng & độ phủ",
  "DAT007_9": "Danh sách observation",
  "DAT007_10": "Tất cả",
  "DAT007_11": "Lớp",
  "DAT007_12": "Nguồn / dataset",
  "DAT007_13": "Hành động ingest",
  "DAT007_14": "Đã xảy ra lỗi",
  "DAT007_15": "Truy xuất (provenance)",
  "DAT007_16": "Workbook",
  "DAT007_17": "Sheet",
  "DAT007_18": "Cell",
  "DAT007_19": "Phân loại",
  "DAT007_20": "Trạng thái",
  "DAT007_21": "Số observation",
  "DAT007_22": "Kỳ phủ",
  "DAT007_23": "Quy tắc chất lượng",
  "DAT007_24": "Nặng",
  "DAT007_25": "Mở quan sát",
  "DAT007_26": "MOCK (fixture)",
  "DAT007_27": "Đã ingest",
  "DAT007_28": "Chưa ingest",
  "DAT007_29": "Thời gian / series",
  "DAT007_30": "Ma trận"
}
```

| Key | vi | en |
|-----|----|----|
| `DAT007_1` | Truy vấn dữ liệu lịch sử (Historical Data Explorer) | Historical Data Explorer |
| `DAT007_16` | Workbook | Workbook |
| `DAT007_17` | Sheet | Sheet |
| `DAT007_18` | Cell | Cell |

**§13 total: 30 keys (JSON = SoT, khớp `i18n` trong `dat007.vm.ts`). Format: `DAT007_{N}`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [DAT/001/a/SPEC.md](../001/a/SPEC.md)
- **Domain**: [SCREEN_MASTER/domain/design.md](../../../SCREEN_MASTER/domain/design.md) §6.1 (Historical Data Domain)
- **Prototype**: `src/views/dat/007/a/` — `dat007.vm.ts` (view-model), `index.vue` (view), `dat007.test.ts`
- **Data foundation**: `src/services/datFoundation.ts` (+ `datFoundation.test.ts`)
