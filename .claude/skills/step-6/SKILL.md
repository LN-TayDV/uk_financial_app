---
name: step-6
description: >-
  Knowledge Reconstruction & Analytics Integration — biến tri thức Damodaran (Step-1),
  domain DDD (Step-2), SPEC (Step-3), audit (Step-4) và prototype Vue.js (Step-5) thành
  một hệ thống metric registry, historical data domain, formula registry, verification
  pipeline và provenance tracking có thể tái sử dụng trong Finora.
version: 1.0
domain: SHARED
status: WIP
inputs: [Step-1 to Step-5 outputs, Damodaran knowledge package, SPEC.md, Vue prototype]
outputs: [metric registry, historical data domain, formula registry, verification pipeline, provenance tracking, Vue integration adapter]
depends_on: [step-1, step-2, step-3, uk-design, uk-review]
---

# /step-6 — Damodaran Knowledge Reconstruction → Analytics Integration

> **Step-6 biến tri thức Damodaran thành nền tảng có thể kiểm chứng, truy xuất và tái sử dụng.**
>
> Không phải là một bước nghiên cứu Excel mới. Step-6 **kế thừa, chuẩn hóa, xác minh và tích hợp**
> những gì Step-1 đến Step-5 đã tạo ra.
>
> Pipeline mục tiêu:
>
> ```text
> STEP-1 (Excel Extraction) → STEP-2 (Domain Design) → STEP-3 (SPEC) → STEP-4 (Audit) → STEP-5 (Vue Prototype)
>     → STEP-6 (Metric Registry + Historical Data + Formula Registry + Verification + Provenance)
>     → Finora screens & analytics consume verified financial knowledge
> ```

---

## §1. MỤC TIÊU CHÍNH

Step-6 phải giải quyết đồng thời sáu mục tiêu (từ master prompt):

1. **Tái sử dụng tri thức** artifacts Step-1 đến Step-5.
2. **Kiểm chứng ngữ nghĩa** tài chính, dữ liệu lịch sử và công thức quan trọng.
3. **Xây dựng mô hình domain** cho chỉ tiêu tài chính, chuỗi lịch sử, phương pháp tính và nguồn dữ liệu.
4. **Tạo khả năng truy xuất** từ giao diện về workbook, sheet, cell và công thức khi có bằng chứng.
5. **Cung cấp dữ liệu lịch sử** cho các màn hình tra cứu, biểu đồ, bảng dữ liệu và mô hình phân tích.
6. **Tạo skill Step-6 có thể thực thi** với input/output rõ ràng, quality gates, checkpoint và khả năng chạy lại.

Kết quả cuối cùng: Finora có một **Financial Knowledge Base (FKB)** — nền tảng tri thức tài chính có thể kiểm chứng, thay vì chỉ có tập hợp file Excel đã phân tích bằng văn bản.

---

## §2. PHẠM VI — STEP-6 LÀM GÌ, KHÔNG LÀM GÌ

### Thuộc phạm vi Step-6

| Hoạt động | Mô tả |
|---|---|
| Metric Registry | Tạo danh mục chỉ tiêu tài chính thống nhất, truy xuất nguồn gốc |
| Historical Data Domain | Biến chuỗi dữ liệu lịch sử thành domain có cấu trúc |
| Formula Registry | Lưu giữ công thức Excel + ngữ nghĩa + phụ thuộc dòng tính toán |
| Verification Pipeline | Chạy lại công thức độc lập, so sánh với Excel gốc, lưu proof |
| Data Provenance | Mô hình truy xuất: Analysis Result → Calculation → Method → Input Metrics → Observations → Source Artifact → Workbook/Sheet/Cell |
| Vue Integration Adapter | Định nghĩa cách prototype Vue.js tiêu thụ registry + historical data |
| Historical Explorer Spec | Specification cho màn hình duyệt/dữ liệu lịch sử (KHÔNG build UI nếu ngoài scope) |
| Analysis Integration | Đưa dữ liệu đã xác minh vào các mô hình phân tích đầu tư |

### KHÔNG thuộc phạm vi Step-6

```text
❌ KHÔNG: Re-extract toàn bộ Excel (Step-1 đã làm)
❌ KHÔNG: Redesign domain (Step-2 đã làm)
❌ KHÔNG: Tạo HTML mock mới (Step-3/Step-5 đã làm)
❌ KHÔNG: Audit SPEC (Step-4 đã làm)
❌ KHÔNG: Re-implement Vue code (Step-5 đã làm)
❌ KHÔNG: Tự tạo metric mới từ kiến thức model
❌ KHÔNG: Tự tạo công thức tài chính mới
❌ KHÔNG: Tự tạo backend/database/API
❌ KHÔNG: Tự ý sửa artifacts Step-1→Step-5
❌ KHÔNG: Đưa mock data như historical data thực
```

---

## §3. PIPELINE 8 PHASE — THỰC THI TUẦN TỰ

Step-6 thực hiện theo 8 phase, mỗi phase có phase output + quality gate.

---

### Phase 6.1 — SOURCE AND ARTIFACT RECONCILIATION

**Mục tiêu:** Xác định Step-6 thực sự có thể kế thừa những gì.

**Thực hiện:**

1. **Inventory workbooks** — đối chiếu `.claude/archive/docs/excel/damodaran/` (37 workbooks thực) với file list trong `README.md` (41 files, 4 missing). Tạo bảng inventory.

2. **Xác định artifact nguồn gốc vs bản trích xuất vs kết quả phân tích:**

| Loại | Vị trí | Là nguồn gốc? |
|---|---|---|
| Damodaran workbooks (.xls/.xlsx) | `.claude/archive/docs/excel/damodaran/` | ✅ Nguồn gốc |
| Cell-level extraction JSON | `.claude/archive/docs/excel/extracted_v2/*.json` | ❌ Bản trích (source = workbook) |
| EXTRACTION_MATRIX.md | `.claude/archive/docs/excel/EXTRACTION_MATRIX.md` | ❌ Phân tích (source = workbook) |
| FINANCIAL_CONCEPT_CATALOG.md | `.claude/archive/docs/excel/` | ❌ Phân tích |
| DDD_DOMAIN_MAP.md | `.claude/archive/docs/excel/` | ❌ Phân tích |
| CONCEPT_RELATIONSHIP_GRAPH.md | `.claude/archive/docs/excel/` | ❌ Phân tích |
| reference_data_damodaran.json | `.claude/workflows/step1/` | ❌ Data (source = wacccalc.xlsx) |
| STEP1_COMPUTATION.json | `.claude/workflows/step1/` | ❌ Parameter (source = workbook) |
| semantic_formula_catalog.md | `.claude/workflows/step1/` | ❌ Phân tích |

**Rule: không bao giờ coi Markdown tóm tắt thay thế Excel gốc khi cần xác minh công thức hoặc giá trị.**

3. **Liên kết báo cáo với workbook/sheet/vùng dữ liệu** — cho từng artifact, ghi `sourceFile` + `sheet` + `cellRange` hoặc `label`.

4. **Phát hiện artifacts trùng lặp, thiếu phiên bản, tham chiếu hỏng.**

5. **Đối chiếu inventory giữa Step-1 → Step-5.**

**Phase Output:** `.claude/workflows/step6/phase6_1_source_reconciliation.md`

**Quality Gate:** Tất cả artifact đều có `sourceFile` + `sourceSheet` + `sourceCell` hoặc `SOURCE_GAP`.

---

### Phase 6.2 — FINANCIAL METRIC REGISTRY

**Mục tiêu:** Tạo danh mục chỉ tiêu tài chính thống nhất (Financial Metric Registry).

**Với mỗi metric, bắt buộc có:**

| Thuộc tính | Bắt buộc | Nguồn |
|---|---|---|
| `metricId` | YES | Step-6-generated (format: `MTX-{category}-{NNN}`) |
| `canonicalName` | YES | FINANCIAL_CONCEPT_CATALOG.md |
| `aliases` | YES | Cell label / SPEC label / domain name |
| `definition` | YES | Damodaran workbook + academic source |
| `unit` | YES | Workbook format / formula |
| `valueType` | YES | NUMBER / PERCENT / CURRENCY / RATIO / BOOLEAN |
| `dataFrequency` | YES | Historical data period |
| `geographicScope` | YES | Country-specific? Global? |
| `industryScope` | YES | Industry-specific? All? |
| `measuredEntity` | YES | Company? Security? Portfolio? |
| `calculationMethod` | YES | Formula registry (Phase 6.4) |
| `references` | YES | Workbook/sheet/cell + Damodaran URL |
| `verificationStatus` | YES | VERIFIED / PARTIALLY_VERIFIED / SOURCE_GAP / CONFLICT |
| `usageConstraints` | YES | Assumptions, limitations |
| `relatedMetrics` | YES | Dependencies + dependents |
| `step1FormulaId` | YES | Trace to semantic_formula_catalog |
| `step2DomainConcept` | YES | Trace to domain/design.md |

**Rule: không tạo metric từ nhãn cell. Hai metrics cùng tên nhưng khác định nghĩa → giữ riêng.**

**Phase Output:** `.claude/workflows/step6/metric_registry.json` + `metric_registry.md`

**Quality Gate:** Mỗi metric có `verificationStatus` không phải VERIFIED nếu chưa có evidence.

---

### Phase 6.3 — HISTORICAL DATA DOMAIN

**Mục tiêu:** Biến chuỗi dữ liệu lịch sử thành domain có thể truy xuất và tái sử dụng.

**Domain concepts (gợi ý — chỉ tạo khi có evidence):**

| Concept | Type | Mô tả |
|---|---|---|
| `FinancialMetricDefinition` | Entity/AggregateRoot | Định nghĩa metric (từ registry) |
| `HistoricalSeries` | Entity | Một chuỗi thời gian của một metric |
| `HistoricalObservation` | Entity | Một quan sát tại một thời điểm |
| `DataSourceArtifact` | ValueObject | Workbook/sheet/vùng nguồn |
| `SourceLocation` | ValueObject | Cell address + version |
| `MethodologyVersion` | ValueObject | Phiên bản cách tính |

**Mỗi HistoricalObservation phải giữ đủ ngữ cảnh:**

```json
{
  "metricId": "MTX-WACC-001",
  "value": 10.23,
  "unit": "PERCENT",
  "dataFrequency": "ANNUAL",
  "period": "FY2024",
  "effectiveDate": "2024-12-31",
  "geographicScope": "VN",
  "industryScope": "ALL",
  "sourceArtifact": "wacccalc.json",
  "sourceSheet": "Cost of Capital worksheet",
  "sourceCell": "J3",
  "methodologyVersion": "Damodaran-WACC-v2026.10",
  "verificationStatus": "VERIFIED",
  "provenanceChain": ["workbook:wacccalc.xls", "sheet:Cost of Capital", "cell:J3"]
}
```

**Phân biệt:**
- Historical Data (từ workbook cột thời gian)
- Assumptions (giá trị hardcoded trong workbook)
- Reference Data (rating tables, country ERP, industry betas)
- User Input Data (input cells)
- Computed Results (output cells)

**Phase Output:** `.claude/workflows/step6/historical_data_domain.json` + `.md`

**Quality Gate:** Có thể tạo HistoricalObservation từ reference_data_damodaran.json (154 countries, 96 industries, 4 rating tables).

---

### Phase 6.4 — FORMULA AND DEPENDENCY REGISTRY

**Mục tiêu:** Lưu giữ ngữ nghĩa và cấu trúc phụ thuộc của các mô hình Excel.

**Với mỗi công thức quan trọng:**

| Thuộc tính | Bắt buộc |
|---|---|
| `formulaId` | YES (format: `FM-{workbook}-{NNN}`) |
| `sourceFile` | YES |
| `sourceSheet` | YES |
| `sourceCell` | YES |
| `rawFormula` | YES |
| `inputs` | YES (cell references resolved to labels) |
| `dependsOn` | YES (cell dependencies) |
| `financialMeaning` | YES |
| `unit` | YES |
| `applicabilityConditions` | YES |
| `missingDataHandling` | YES |
| `expectedOutput` | YES |
| `verificationStatus` | YES |
| `relatedMetricId` | YES |

**Rule: không chỉ lưu công thức Excel dưới dạng chuỗi. Phải diễn giải ý nghĩa tài chính.**

**Phase Output:** `.claude/workflows/step6/formula_registry.json` + `.md`

**Quality Gate:** Mỗi công thức có `sourceFile` + `sourceCell` + `financialMeaning`.

---

### Phase 6.5 — CALCULATION VERIFICATION

**Mục tiêu:** Xác minh rằng cách diễn giải và triển khai lại công thức không thay đổi ý nghĩa tài chính.

**Workflow:**

```
1. Chọn model (WACC, DCF, DDM, v.v.)
2. Chọn dataset có thể truy xuất
3. Xác định công thức + phiên bản tham chiếu
4. Chạy lại tính toán độc lập (Python script)
5. Đối chiếu kết quả với Excel gốc
6. Giải thích mọi sai lệch
7. Xác định tolerance theo bản chất chỉ tiêu
8. Lưu proof
```

**Tolerance theo metric type:**

| Metric Type | Tolerance | Lý do |
|---|---|---|
| Monetary (VND) | ±0.01 | Đơn vị tiền tệ |
| Monetary (USD) | ±0.01 | Đơn vị tiền tệ |
| Percent | ±0.01% | Độ chính xác báo cáo |
| Ratio | ±0.001 | Tỷ lệ tài chính |
| Boolean | Exact | Logic điều kiện |

**Phase Output:** `.claude/workflows/step6/verification_results/` (JSON proof files)

**Quality Gate:** PASS khi max |difference| ≤ tolerance. Không sửa công thức để trùng kết quả.

---

### Phase 6.6 — DATA ACCESS AND ANALYTICS INTEGRATION

**Mục tiêu:** Định nghĩa cách các màn hình Vue.js và service phân tích sử dụng dữ liệu đã chuẩn hóa.

**Nghiên cứu các cơ chế hiện có trước khi quyết định triển khai:**

- Vue.js prototype structure (`.claude/screens/prototype/src/`)
- `types/models.ts` — domain types hiện có
- `types/screens.ts` — screen registry (62 screens)
- `router/index.ts` — routing convention
- Mỗi screen VM (`.vue` + `.vm.ts`) — i18n inline pattern

**Vue.js Integration Adapter specification:**

Step-6 tạo một **Knowledge Provider** interface cho prototype:

```typescript
// Step-6 creates: src/services/fkb.ts (Financial Knowledge Base)
interface FinancialKnowledgeBase {
  getMetric(id: string): Metric | undefined
  getSeries(metricId: string, options?: SeriesQuery): HistoricalObservation[]
  getFormula(id: string): Formula | undefined
  searchMetrics(query: string): Metric[]
  verifyCalculation(formulaId: string, inputs: Record<string, any>): VerificationResult
}
```

**Data classification trong Vue:**

```typescript
// Step-6 creates: src/types/fkb.ts (type definitions only)
type DataSourceClass =
  | 'HISTORICAL_VERIFIED'      // Dữ liệu lịch sử đã xác minh từ workbook
  | 'REFERENCE_VERIFIED'       // Dữ liệu tham chiếu đã xác minh (rating, country, industry)
  | 'USER_INPUT'               // Input của người dùng
  | 'COMPUTED'                 // Kết quả tính toán
  | 'ASSUMPTION'               // Giả định trong workbook
  | 'MOCK'                     // Dữ liệu mock cho prototype
  | 'UNVERIFIED'               // Chưa xác minh
  | 'MISSING'                  // Thiếu
```

**Phase Output:** `.claude/workflows/step6/phase6_6_data_access_spec.md`

**Quality Gate:** Mỗi data provider có `sourceClass`. Mock phải đánh dấu rõ.

---

### Phase 6.7 — HISTORICAL DATA EXPLORER

**Mục tiêu:** Tạo specification cho các màn hình tra cứu và xem dữ liệu lịch sử.

**Nghiên cứu SPEC, design system, navigation trước khi xác định màn hình mới hoặc mở rộng:**

- Screens liên quan: `TSX-001` (workspace đa kỳ), `TSX-002` (heatmap), `TSX-003` (so sánh), `FRM-001` (formula library), `DAT-001` (data readiness)
- Prototype views hiện có trong `.claude/screens/prototype/src/views/{ctx}/`

**Chức năng cần có:**

1. Duyệt nhóm dữ liệu và chỉ tiêu (theo bounded context / subdomain)
2. Tìm kiếm metric
3. Xem định nghĩa và đơn vị
4. Lọc theo thời gian
5. Lọc theo quốc gia/ngành nếu nguồn hỗ trợ
6. Xem bảng dữ liệu lịch sử
7. Xem biểu đồ chuỗi thời gian
8. Xem nguồn và trạng thái xác minh
9. Truy ngược đến workbook/sheet/cell/công thức
10. So sánh các chuỗi có ngữ nghĩa tương thích
11. Mở thông tin phương pháp tính
12. Điều hướng từ quan sát sang phân tích

**Rule: không tạo filter không có trường dữ liệu. Không so sánh chuỗi chỉ vì cùng đơn vị.**

**Phase Output:** `.claude/workflows/step6/phase6_7_explorer_spec.md`

**Quality Gate:** Spec phải liệt kê screens nào được mở rộng vs screens mới. Nếu cần thay đổi prototype ngoài scope, ghi blocker.

---

### Phase 6.8 — ANALYSIS INTEGRATION

**Mục tiêu:** Đưa dữ liệu đã xác minh vào các phép phân tích đầu tư.

**Với mỗi phép phân tích, xác định:**

| Thuộc tính | Mô tả |
|---|---|
| BusinessPurpose | Mục đích nghiệp vụ |
| InputMetrics | Chỉ tiêu đầu vào |
| DataSource | Nguồn + kỳ |
| CalculationMethod | Công thức |
| Assumptions | Các giả định |
| ApplicabilityConditions | Điều kiện áp dụng |
| Unit | Đơn vị |
| MissingDataHandling | Xử lý thiếu |
| Output | Output |
| VerificationSteps | Các bước kiểm chứng |
| ScreenConsumer | Màn hình sử dụng |

**Example:**
```
Analysis: WACC Calculation
├── InputMetrics: Rf, ERP, Beta, D/V, Rd, TaxRate
├── DataSource: wacccalc.xls (workbook) → CFN-101 SPEC.md → prototype store
├── CalculationMethod: FM-WACC-001 (Formula Registry)
├── ScreenConsumer: CFN-101, CFN-003, CFN-004
└── Verification: Phase 6.5 pilot result
```

**Phase Output:** `.claude/workflows/step6/analysis_integration.json`

**Quality Gate:** Mỗi analysis có `InputMetrics` → `CalculationMethod` → `ScreenConsumer` trace. Nếu thiếu evidence → `BLOCKED_SOURCE_GAP`.

---

## §4. DATA PROVENANCE MODEL — LUÔN TRUY NGƯỢC ĐƯỢC NGUỒN

### Mô hình truy xuất mục tiêu

```text
Analysis Result
  → Calculation Run (có proof)
  → Calculation Method (Formula Registry)
  → Input Metrics (Metric Registry)
  → Historical Observations (Historical Data Domain)
  → Source Artifact (JSON extraction / workbook cell)
  → Workbook / Sheet / Cell
```

### Source Artifact Identification

| Loại | Identifier | Version |
|---|---|---|
| Workbook | `workbook:wacccalc` | hash của file |
| Sheet | `sheet:Cost of Capital worksheet` | sheet name (stable) |
| Cell | `cell:J3` | cell address |
| JSON extraction | `json:wacccalc.json` | extraction timestamp |
| Markdown analysis | `doc:FINANCIAL_CONCEPT_CATALOG.md` | file mtime |

### Artifact Version Tracking

Step-6 tạo file `.claude/workflows/step6/artifact_versions.json` ghi:

```json
{
  "wacccalc.xls": {
    "sha256": "...",
    "extractedAt": "2026-10-03",
    "json": "extracted_v2/wacccalc.json",
    "jsonSha256": "...",
    "sizeBytes": 248832
  }
}
```

**Rule:** không ghi đè lịch sử nguồn. Nếu workbook thay đổi → tạo version mới, không overwrite.

---

## §5. ANTI-FABRICATION — QUY TẮC NGHIÊM NGẶT

### Bắt buộc (MUST)

```text
✅ PHẢI: trace metric về workbook + formula + domain concept
✅ PHẢI: trace formula về cell + workbook + sheet
✅ PHẢI: trace historical observation về data source
✅ PHẢI: ghi verificationStatus cho mỗi artifact
✅ PHẢI: ghi UNKNOWN / UNVERIFIED / SOURCE_GAP / CONFLICT khi thiếu evidence
✅ PHẢI: giữ riêng metric nếu định nghĩa khác nhau
✅ PHẢI: chạy verification trước khi gán VERIFIED
✅ PHẢI: ghi tolerance cho từng metric type
✅ PHẢI: đánh dấy MOCK rõ ràng trong Vue integration
✅ PHẢI: lưu proof khi chạy lại calculation
```

### Cấm kỵ lực (MUST NOT)

```text
❌ KHÔNG: suy diễn metric từ nhãn cell
❌ KHÔNG: suy diễn unit từ format số
❌ KHÔNG: nhầm phần trăm với số thập phân
❌ KHÔNG: nhầm năm tài chính với năm lịch
❌ KHÔNG: nhầm giá trị lịch sử với giả định
❌ KHÔNG: coi kết quả Excel là đúng tuyệt đối
❌ KHÔNG: coi formula đã extract là formula đã verified
❌ KHÔNG: thay thế nguồn gốc bằng báo cáo tóm tắt
❌ KHÔNG: hợp nhất metric có ý nghĩa khác nhau
❌ KHÔNG: tự tạo API/database/provider
❌ KHÔNG: gắn nhãn VERIFIED khi thiếu evidence
❌ KHÔNG: bỏ qua lỗi/xung đột trong artifacts Step-1→5
❌ KHÔNG: tự đặt ID metric trái với convention
❌ KHÔNG: tự sửa artifacts Step-1→5
❌ KHÔNG: chạy lại thứ cấp nếu artifact không thay đổi
❌ KHÔNG: dùng mock như historical data thực
❌ KHÔNG: tự ý sửa prototype Vue.js ngoài scope
```

### Evidence Status (chỉ dùng các trạng thái này)

```text
VERIFIED           — Có authoritative source + verification proof
PARTIALLY_VERIFIED — Một phần có evidence + verification
DERIVED            — Có thể suy ra từ verified evidence
SOURCE_GAP         — Thiếu nguồn để xác minh
SOURCE_CONFLICT    — Nguồn mâu thuẫn
DOMAIN_GAP         — Thiếu domain concept
UNKNOWN            — Chưa xác định
UNREADABLE         — Không thể đọc/phân tích
```

---

## §6. ANTI-FABRICATION — DỮ LIỆU VỚI STEP-1 → STEP-5

Step-6 KHÔNG được tự tạo:

```text
❌ new financial metric definition
❌ new formula
❌ new business rule
❌ new calculation method
❌ new data source
❌ new API endpoint
```

Step-6 CHỈ được:

```text
✅ Reorganize metrics từ Step-1 catalog thành registry
✅ Reorganize formula từ semantic_formula_catalog thành formula registry
✅ Reorganize historical data từ reference_data_damodaran.json thành HistoricalObservation
✅ Verify công thức bằng cách chạy lại tính toán độc lập
✅ Create provenance tracking model
✅ Create Vue integration adapter spec
✅ Create explorer spec
✅ Create analysis integration map
```

---

## §7. OUTPUT STRUCTURE — CẤU TRÚC FILE TẠO RA

```text
.claude/skills/step-6/
├── SKILL.md                      (file này — main instruction)
└── TEMPLATES/
    ├── metric_record_template.json
    ├── historical_observation_template.json
    ├── formula_record_template.json
    └── verification_result_template.json

.claude/workflows/step6/
├── checkpoint.json               (idempotency — trạng thái hiện tại)
├── artifact_versions.json        (nguồn artifact version + hash)
├── phase6_1_source_reconciliation.md
├── phase6_2_metric_registry.json
├── phase6_2_metric_registry.md
├── phase6_3_historical_data_domain.json
├── phase6_3_historical_data_domain.md
├── phase6_4_formula_registry.json
├── phase6_4_formula_registry.md
├── phase6_5_calculation_verification_spec.md
├── verification_results/
│   ├── WACC_verification.json
│   └── DCF_verification.json
├── phase6_6_data_access_spec.md
├── phase6_7_explorer_spec.md
├── phase6_8_analysis_integration.json
└── FINAL_REPORT.md
```

---

## §8. PIPELINE THỰC THI TUẦN TỰ

```text
1.  Discovery
     → Read all 5 skill SKILL.md files
     → Read Step-1-5 output artifacts
     → Inventory Damodaran workbooks (37 available, 4 missing)
     → Read extracted_v2 JSON schema
     → Read reference_data_damodaran.json structure
     → Read prototype Vue.js structure

2.  Artifact Reconciliation (Phase 6.1)
     → Map source → extraction → analysis → result
     → Detect duplicates, gaps, conflicts
     → Create source reconciliation report

3.  Metric Registry (Phase 6.2)
     → Build metric catalog from FINANCIAL_CONCEPT_CATALOG
     → Trace each metric to workbook/formula/domain
     → Assign verification status
     → Output metric_registry.json

4.  Historical Data Domain (Phase 6.3)
     → Load reference_data_damodaran.json
     → Convert to HistoricalObservation format
     → Preserve provenance chain
     → Output historical_data_domain.json

5.  Formula Registry (Phase 6.4)
     → Extract key formulas from semantic_formula_catalog
     → Map to metric registry
     → Record dependencies
     → Output formula_registry.json

6.  Calculation Verification (Phase 6.5)
     → Select pilot model (WACC — highest evidence)
     → Run independent Python calculation
     → Compare with workbook results
     → Save verification proof

7.  Data Access Spec (Phase 6.6)
     → Review prototype Vue.js structure
     → Define Knowledge Provider interface
     → Define DataSourceClass for Vue integration
     → Output data_access_spec.md

8.  Explorer Spec (Phase 6.7)
     → Review existing screens (TSX, FRM, DAT)
     → Define explorer capabilities
     → Output explorer_spec.md

9.  Analysis Integration (Phase 6.8)
     → Map metrics → analysis → screens
     → Output analysis_integration.json

10. Checkpoint
     → Save state to checkpoint.json
     → Enable idempotent rerun

11. Final Report
     → Write evidence-based report
```

---

## §9. CHECKPOINT & IDEMPOTENCY

### Checkpoint file: `.claude/workflows/step6/checkpoint.json`

```json
{
  "skillVersion": "1.0",
  "lastUpdated": "2026-10-13T00:00:00Z",
  "phase": "6.1",
  "status": "IN_PROGRESS",
  "phaseCompletions": {
    "6.1": false, "6.2": false, "6.3": false, "6.4": false,
    "6.5": false, "6.6": false, "6.7": false, "6.8": false
  },
  "artifactsFound": 0,
  "artifactsRead": 0,
  "metricsRegistered": 0,
  "formulasRegistered": 0,
  "historicalObservations": 0,
  "verificationsRun": 0,
  "gapsRemaining": [],
  "blockers": [],
  "nextSteps": []
}
```

### Idempotency rules:

- Nếu workbook hash không thay đổi → tái sử dụng verification result đã có
- Khi chạy lại → resume từ phase chưa complete (đọc checkpoint.json trước)
- Không tạo file trùng lặp — dùng `write` để overwrite canonical, không append
- Nếu workbook thay đổi → hash mismatch → chạy lại verification cho model liên quan

---

## §10. QUALITY GATES — STOP CONDITION

Step-6 không được đánh dấu `DONE` khi chưa PASS tất cả:

```text
[ ] Phase 6.1: Source reconciliation — tất cả artifact có sourceFile + verificationStatus
[ ] Phase 6.2: Metric Registry — mỗi metric có definition + unit + calculationMethod + verificationStatus
[ ] Phase 6.3: Historical Data — mỗi observation có metricId + value + period + sourceArtifact + verificationStatus
[ ] Phase 6.4: Formula Registry — mỗi formula có sourceFile + sourceCell + financialMeaning + verificationStatus
[ ] Phase 6.5: Verification — pilot model (WACC) PASS so sánh với workbook gốc
[ ] Phase 6.6: Data Access Spec — Vue integration adapter spec có DataSourceClass rõ ràng
[ ] Phase 6.7: Explorer Spec — liệt kê screens mở rộng vs screens mới, có blocker nếu thay đổi prototype
[ ] Phase 6.8: Analysis Integration — mỗi analysis có InputMetrics → CalculationMethod → ScreenConsumer
[ ] Checkpoint file được tạo và cập nhật
[ ] Final Report có evidence thực tế (số lượng metrics, formulas, observations, verification results)
[ ] Không có VERIFIED nào thiếu evidence
[ ] Không có CONFLICT nào chưa ghi nhận
[ ] Không có SOURCE_GAP nào chưa liệt kê
```

---

## §11. REFERENCES — NGUỒN CẦN ĐỌC TRƯỚC

Step-6 PHẢI đọc trước:

| # | File | Purpose |
|---|---|---|
| 1 | `.claude/skills/step-1/SKILL.md` | Convention step-1 |
| 2 | `.claude/skills/step-2/SKILL.md` | Convention step-2 |
| 3 | `.claude/skills/step-3/SKILL.md` | Convention step-3 (placeholder) |
| 4 | ~~`.claude/skills/step-4/SKILL.md`~~ | Convention step-4 (archived 2026-10-14; functionality moved to `uk-review`) |
| 5 | `.claude/skills/step-5/SKILL.md` | Convention step-5 |
| 6 | `.claude/skills/uk-damodaran/SKILL.md` | Damodaran handling context |
| 7 | `.claude/skills/investment-architecture/ARCHITECTURE.md` §53 | Canonical source authority |
| 8 | `.claude/archive/docs/excel/damodaran/README.md` | Workbook inventory + tiers |
| 9 | `.claude/archive/docs/excel/extracted_v2/_all.json` | Aggregate extraction metadata |
| 10 | `.claude/archive/docs/excel/extracted_v2/{workbook}.json` | Per-workbook cell-level extraction |
| 11 | `.claude/workflows/step1/STEP1_MASTER.md` | Master knowledge package |
| 12 | `.claude/workflows/step1/STEP1_COMPUTATION.json` | WACC parameter values |
| 13 | `.claude/workflows/step1/reference_data_damodaran.json` | Reference data (ratings, countries, industries) |
| 14 | `.claude/workflows/step1/reference_data_damodaran.md` | Reference data (markdown) |
| 15 | `.claude/workflows/step2/STEP2_DOMAIN_ARCHITECTURE.md` | Domain architecture |
| 16 | `.claude/screens/MATRIX.md` | Screen registry + uk-review status |
| 17 | `.claude/workflows/step4/step4_audit_report.md` | Audit findings |
| 18 | `.claude/workflows/step5/SESSION_REVIEW_STEP5.md` | HTML stub status |
| 19 | `.claude/screens/{CTX}/{NNN}/{variant}/SPEC.md` | SPEC files for relevant screens |
| 20 | `.claude/screens/{CTX}/{NNN}/{variant}/domain/design.md` | Domain design files |
| 21 | `.claude/screens/prototype/src/types/models.ts` | Vue prototype domain types |
| 22 | `.claude/screens/prototype/src/types/screens.ts` | Vue screen registry |
| 23 | `.claude/screens/prototype/src/router/index.ts` | Vue router conventions |

---

## §12. PHASED DELIVERABLES & ACCEPTANCE

### Phase 6.1 — Source Reconciliation
- ✅ Inventory: 37 available workbooks, 4 missing (documented)
- ✅ Source map: workbook → JSON → MD → domain design
- ✅ Gaps listed with verificationStatus

### Phase 6.2 — Metric Registry
- ✅ ≥20 metrics registered (WACC, Ke, Kd, Beta, ERP, Rf, FCFF, FCFE, etc.)
- ✅ Each metric traced to workbook + domain concept
- ✅ verificationStatus per metric

### Phase 6.3 — Historical Data
- ✅ reference_data_damodaran.json loaded as HistoricalObservation
- ✅ 154 countries + 96 industries + 4 rating tables = 278 observations
- ✅ Provenance chain preserved

### Phase 6.4 — Formula Registry
- ✅ ≥20 formulas registered with sourceCell + financialMeaning
- ✅ Dependencies mapped (WACC chain: Rf → ERP → Beta → Ke → Kd → WACC)

### Phase 6.5 — Verification Pilot
- ✅ WACC pilot: Python-independent calculation vs wacccalc.json expected output
- ✅ Verification proof saved with tolerance
- ✅ Gap documented if mismatch

### Phase 6.6 — Data Access Spec
- ✅ Vue integration adapter: `src/services/fkb.ts` interface spec
- ✅ DataSourceClass type for mock vs verified distinction

### Phase 6.7 — Explorer Spec
- ✅ Screens mapped: TSX-001, TSX-002, TSX-003, FRM-001, DAT-001
- ✅ Capabilities listed with evidence basis

### Phase 6.8 — Analysis Integration
- ✅ WACC → CFN-101, CFN-003, CFN-004
- ✅ FCFF → CFN-004 (DCF valuation)
- ✅ DDM → CFN-004 (dividend discount)

---

## §13. STOP CONDITION

```text
✅ Phase 6.1–6.8 completed với evidence
✅ checkpoint.json created
✅ Final report written with actual numbers
✅ All VERIFIED metrics have proof
✅ All gaps/blockers documented
✅ All CONFLICTs recorded
```

**KHÔNG dừng khi:**
- Chỉ có kế hoạch mà không có thực thi
- Chỉ có tài liệu dài mà không có artifact thực
- Chưa có pilot verification
- Chưa có checkpoint
- Chưa liệt kê gaps

---

> **Step-6 không phải là một bước nghiên cứu Excel mới.**
>
> **Step-6 biến những gì Step-1 đã rút ra thành nền tảng tri thức tài chính có thể truy xuất, kiểm chứng và tái sử dụng trong Finora.**
