# BR-07 — Domain Data Modeling & Structured Financial Visualization Foundation

## 1. Identity, Objective, Rationale

- **ID:** BR-07
- **Type:** Foundation / Modeling Engineering (không phải thiết kế màn hình trực tiếp, không phải audit báo cáo)
- **Status:** IN_PROGRESS
- **Depends on:** BR-01–BR-06 (DONE) — sử dụng bằng chứng đã có, không coi hoàn tất là đủ để triển khai schema
- **Owner:** Kilo (theo phân quyền hiện tại)
- **Objective:** Xây dựng phương pháp, cấu trúc đầu ra và bộ prompt thực thi để Claude có thể mô hình hóa có hệ thống: bảng, ma trận, data model, data dictionary, data lineage, UI data representation. Các kết quả trở thành nền tảng dữ liệu có cấu trúc cho các giai đoạn sau.
- **Rationale:** BR-01–BR-06 đã xác minh nguồn sách và truy vết domain impact, nhưng chưa có framework thống nhất để biểu diễn table/matrix/entity/lineage mapping từ domain sang cấu trúc người dùng nhìn thấy. Cần chuẩn hóa trước khi mở rộng vào redesign/domain implementation.

## 2. Dependencies & Unlock Conditions

| Dependency | Status | Notes |
|---|---|---|
| BR-01–BR-06 | DONE | Sử dụng evidence-registry, BR-06 master matrix làm đầu vào. |
| CHECKPOINT scope boundaries | READ | Chỉ sửa trong `.claude/work/tasks/`, `.claude/work/evidence/`, `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md` theo quyền. |
| P4/P5/P9/P10/P11/P12 | UNTOUCHED | Không thay đổi workflow hiện tại chỉ để thuận tiện BR-07. |

**Unlocks:** Cung cấp framework + prompts để P5 (provenance), P9 (gap closure), P2 (domain audit) sử dụng khi có nhu cầu mô hình hóa dữ liệu có cấu trúc.

## 3. Sources of Truth

- `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`, `.claude/work/ROADMAP.md`
- `.claude/work/evidence/book-research/evidence-registry.md`
- `.claude/work/evidence/book-research/BR-01-book-inventory.md` → `BR-06-master-matrix.md`
- `uk.fn/fn.ctx/FormulaCatalog` (tham khảo khi liên quan provenance, chỉ đọc)
- `.claude/screens/` (chỉ đọc tham khảo cấu trúc nếu cần, không sửa)
- `scripts/`, `uk.vue`, `uk.core`, `uk.fn/fn.web/view/` — **READ-ONLY/ FORBIDDEN** theo CHECKPOINT

## 4. Scope & Permission Boundaries

### In Scope
- Tạo đặc tả BR-07, modeling framework chung, bộ prompt P01–P08, model artifact thử nghiệm (WACC, Portfolio/Var-Cov/Efficient Frontier, Backtest/Risk), gap register, acceptance report.
- Cập nhật `STATUS.md`/`CHECKPOINT.md` nếu nằm trong quyền và cần ghi nhận BR-07 khởi động/tiến độ.

### Out of Scope
- Sửa `.claude/screens/**`, `uk.fn`, `uk.vue`, `uk.core`, production code
- Triển khai domain changes, business decisions phê duyệt, chạy test/build ngoài quyền
- Thay đổi P2/P5/P9/P10/P11 workflow
- Tự tạo schema DB/API/persistence claim khi chưa có evidence

## 5. Modeling Methodology

### 5.1 Table Modeling
Yêu cầu: business purpose, grain (1 hàng = gì), row key, column semantics, data type/unit/precision/nullability (nếu có bằng chứng), key/logical identifier (nếu xác minh), source/derived/transformation, time dimension/as-of/effective/frequency, relationships, filtering/grouping/sorting/aggregation/drill-down, data quality/missing, mapping business object → table UI. Mọi field chưa xác minh đánh dấu rõ.

### 5.2 Matrix Modeling
Xác định cần ma trận nào: business purpose/câu hỏi, ý nghĩa hàng/cột, row/column key, ý nghĩa+đơn vị cell, nguồn+biến đổi, chiều thời gian/phân loại, quy tắc tổng hợp/diagonal/symmetry/constraint, missing/invalid, filter/sort/highlight/drill-down, hiển thị lớn, quan hệ với nguồn/analytical output, evidence status, điều kiện nghiệm thu. Chọn theo domain, không ép covariance/correlation cố định.

### 5.3 Data Model & Relationship Modeling
Entities/business objects, attributes/identifiers, relationships/cardinality, master/transaction/snapshot/time-series/analytical outputs, temporal, provenance/ownership, data contracts/boundaries. Dùng ER/Mermaid khi hữu ích. Không tự khẳng định entity/cardinality/API/DB schema/persistence chưa có evidence.

### 5.4 Data Dictionary & Semantic Model
Mỗi field/metric quan trọng: tên/định nghĩa nghiệp vụ, ý nghĩa tài chính, đơn vị/quy ước dấu, grain/time basis, nguồn, cách tính/transformation nếu xác minh, quan hệ với metric khác, evidence status, trường hợp dễ nhầm lẫn. Phân biệt khái niệm gần nhau (covariance vs correlation, market value vs cost basis, return vs P/L, portfolio weight vs asset quantity).

### 5.5 Data Lineage & Flow
`Source → Ingestion/Validation → Domain Object → Data Transformation → Calculation/Analytics → Table/Matrix/View → User Action`. Với mỗi bước: input/output/field mapping/transformation/dependency/evidence. Nếu chưa tồn tại implementation → đánh dấu đề xuất/khoảng trống, không vẽ như đã chạy thực tế.

### 5.6 UI Data Representation Model
Tập trung cấu trúc trình bày: bảng chi tiết/tổng hợp, cross-tab/pivot, ma trận số/quan hệ, bảng so sánh theo thời kỳ/tài sản/danh mục/kịch bản, time-series, hierarchical, matrix heatmap (nếu phù hợp), chart chỉ khi giúp giải thích chiều dữ liệu/quan hệ table/matrix không thể hiện rõ. Với mỗi view: input, cấu trúc hàng/cột, metrics, filters, aggregation, interaction, liên kết ngược về nguồn.

## 6. Required Artifacts

| Artifact | Path | Purpose |
|---|---|---|
| BR-07 Task Spec | `.claude/work/tasks/BR-07-domain-data-modeling-foundation.md` | Đặc tả này |
| Modeling Framework | `.claude/work/evidence/book-research/BR-07-modeling-framework.md` | Schema dùng chung + quy tắc evidence + checklist |
| Prompts P01–P08 | `.claude/work/evidence/book-research/prompts/BR-07-P01-domain-inventory.md` ... `BR-07-P08-model-validation-acceptance.md` | Bộ prompt thực thi độc lập, có handoff |
| Domain Models (trial) | `.claude/work/evidence/book-research/BR-07-domain-models/{wacc,portfolio-varcov,backtest-risk}/` | Thử nghiệm trên 3 domain, rõ VERIFIED/DERIVED/MOCK/DOMAIN_GAP/NOT_VERIFIED |
| Gap Register | `.claude/work/evidence/book-research/BR-07-gap-register.md` | Khoảng trống, blocker, cần quyết định nghiệp vụ |
| Acceptance Report | `.claude/work/evidence/book-research/BR-07-acceptance-report.md` | Kiểm chứng theo acceptance criteria |

## 7. Prompt Generation Workflow

Tạo 8 prompt theo thứ tự logic (có thể chạy độc lập theo dependency):

| Prompt | Mục tiêu | Inputs chính | Outputs |
|---|---|---|---|
| P01 | Domain Inventory & Business Object Discovery | BR-06 master matrix, evidence-registry, domain context | Business objects, use cases, input/output, questions cần trả lời, evidence map |
| P02 | Table & Data Dictionary Modeling | P01 output, BR-02/03, FormulaCatalog (read-only) | Table models, grain/keys/fields/units, data dictionary, quality rules |
| P03 | Matrix & Cross-Tab Modeling | P01-P02, BR-02 evidence | Matrix definitions, row/col/cell semantics, examples (nhất quán), visualization notes |
| P04 | Entity Relationship & Data Contract Modeling | P01-P03 | Entities/relationships/cardinality, identifiers, data contracts, boundaries (không khẳng định persistence/API chưa có evidence) |
| P05 | Data Lineage & Transformation Mapping | P01-P04, BR-04 impact | Lineage map per field, transformations, dependencies, gaps (đề xuất nếu chưa tồn tại) |
| P06 | Analytical Table/Matrix/View Mapping | P01-P05 | Mapping use case → table/matrix/comparison/chart, tránh card KPI rời rạc không đối chiếu được |
| P07 | Cross-Domain Consistency & Gap Analysis | P01-P06 | Consistency check (units/temporal/identifiers/metrics/relationships), conflict resolution proposal, gap classification |
| P08 | Model Validation & Acceptance | P01-P07 + framework checklist | Validation report, numerical consistency check, evidence coverage, acceptance verdict (PASS/IN_PROGRESS/BLOCKED) + handoff |

Mỗi prompt phải có: objective/scope, inputs, execution steps, files/artifacts to create/update, output schema, evidence status rules, validation rules, acceptance criteria, stop conditions/blockers, permission boundaries, handoff.

## 8. Trial Application (Framework Validation)

Áp dụng trên 3 domain dựa trên BR-01–BR-06:

| Domain | Focus | Rules |
|---|---|---|
| WACC | Components/assumptions, scenario/sensitivity table, output by time if supported | Dùng evidence BR-02/03/04; làm rõ Damodaran vs Benninga nếu cần; không tự triển khai thay đổi chưa phê duyệt |
| Portfolio/Var-Cov/Efficient Frontier | Holdings/allocation, asset-level, covariance/correlation matrix, comparison tables | Dùng evidence Benninga Ch8–10; phân biệt covariance vs correlation; ghi rõ symmetry/PD constraints nếu có bằng chứng |
| Backtest/Risk | Time-series, trades/performance, drawdown, benchmark comparison | Chỉ metrics đã xác minh (VaR/drawdown/downside deviation); Kelly/CPPI/stop loss/backtesting engine = DOMAIN_GAP NEEDS_BUSINESS_DECISION, không triển khai |

Quy tắc: chỉ dùng dữ liệu thực khi source xác minh; nếu minh họa → gắn `MOCK` + nhất quán nội tại; không coi đề xuất BR-04 là domain truth.

## 9. Evidence & Quality Rules

Phân loại trạng thái: `VERIFIED` (trực tiếp từ source), `DERIVED` (suy luận có giải thích), `MOCK` (minh họa), `DOMAIN_GAP` (thiếu quyết định/thông tin), `NOT_VERIFIED` (chưa xác minh). Không biến `DERIVED`→`VERIFIED`, không coi mock là production, không lấp bằng kiến thức chung như sự thật Finora. Mọi bảng/ma trận phải có ý nghĩa nghiệp vụ, mô tả hàng/cột/cell.

## 10. Validation & Acceptance Criteria

BR-07 đạt **PASS** khi:
1. Đặc tả BR-07 hoàn chỉnh và tương thích workflow hiện tại
2. Có modeling framework cho table/matrix/data model/relationship/dictionary/lineage/UI data representation
3. Có đủ 8 prompt P01–P08, độc lập, thực thi được, có handoff rõ ràng
4. Đã thử framework trên 3 domain, ghi rõ VERIFIED/DERIVED/MOCK/DOMAIN_GAP/NOT_VERIFIED
5. Bảng/ma trận mẫu có cấu trúc và ý nghĩa thực tế (không chỉ placeholder)
6. Có gap register và acceptance criteria kiểm tra được
7. Không sửa ngoài phạm vi quyền
8. STATUS/CHECKPOINT cập nhật theo convention trong phạm vi được phép
9. Artifact UTF-8, liên kết nội bộ có thật

Nếu chưa đạt → `IN_PROGRESS` hoặc `BLOCKED`, không tự tuyên bố PASS.

## 11. Checkpoint & Next Task

- **Checkpoint:** Ghi nhận khởi động BR-07 trong CHECKPOINT.md (section BR chain hoặc cập nhật tương thích). Cập nhật STATUS.md nếu cần.
- **Next:** Sau khi hoàn thành artifacts theo trên, chạy validation theo P08 logic (self-check). Nếu PASS → báo cáo theo mục 12. Nếu có blocker → ghi gap register + trạng thái BLOCKED.
- **Handoff:** Kết quả framework+prompts sẵn sàng cho P5/P9/P2 sử dụng (không thay thế các phase đó).

## 12. End Report (Vietnamese)

Báo cáo ngắn:
- Đặc tả BR-07 ở đâu
- Danh sách prompt P01–P08 + đường dẫn
- Các domain model đã tạo (WACC/Portfolio/Backtest-Risk)
- Số lượng bảng/ma trận/relationship/data-flow model thực sự đã tạo
- Khoảng trống quan trọng
- File nào đã sửa và quyền nào được sử dụng
- Trạng thái BR-07 và điều kiện để workflow tiếp theo sử dụng kết quả
