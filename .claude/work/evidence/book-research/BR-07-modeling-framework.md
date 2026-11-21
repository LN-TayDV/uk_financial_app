# BR-07 Modeling Framework (Shared Schema)

## 1. Evidence Status Taxonomy
| Status | Meaning | Rule |
|---|---|---|
| VERIFIED | Trực tiếp được source hỗ trợ (BR-01–BR-06 evidence_id) | Chỉ dùng khi có trích dẫn trang/cite xác minh |
| DERIVED | Suy luận có giải thích rõ ràng từ VERIFIED | Phải ghi assumption + reasoning, không nâng thành VERIFIED |
| MOCK | Dữ liệu minh họa để kiểm chứng cấu trúc | Gắn MOCK, nhất quán nội tại, không dùng như production |
| DOMAIN_GAP | Thiếu quyết định nghiệp vụ/thông tin cần thiết | Ghi rõ câu hỏi cần trả lời, không tự lấp |
| NOT_VERIFIED | Chưa xác minh được nguồn/implementation | Chưa khẳng định tồn tại |

## 2. Shared Model Objects

### Table Model (TM-*)
```yaml
id: TM-XXX
title: string
business_purpose: string
grain: "1 row = ..."
row_key: { fields: [], logical: bool, verified: <status> }
columns:
  - name: string
    business_name: string
    definition: string
    unit: string|null
    sign_convention: string|null
    data_type: string|null
    precision: string|null
    nullability: "unknown|no|yes" # based on evidence
    source: "verified|derived|mock|gap"
    derived_from: []
    transformation: string|null
    evidence_id: []|null
    status: <status>
time_dimension: { has: bool, type: "as-of|period|series", frequency: null|string, evidence: <status> }
relationships: [{ to: TM-YYY, type: "logical", cardinality: "unknown|1:N|N:1|1:1|N:N", verified: <status> }]
filters_grouping_agg: { filters: [], grouping: [], aggregation: [], drilldown: [] }
data_quality: { rules: [], missing: "unknown|policy|none", notes: [] }
ui_mapping: { view_context: string, notes: string }
evidence_status: <status>
```

### Matrix Model (MM-*)
```yaml
id: MM-XXX
title: string
business_purpose: string
question_to_answer: string
rows: { key_field: string, meaning: string, values_source: string|null, status: <status> }
cols: { key_field: string, meaning: string, values_source: string|null, status: <status> }
cells: { meaning: string, unit: string|null, formula_or_source: string|null, status: <status> }
dimensions: { time: bool, classification: bool, notes: [] }
rules: { sum: null|{scope:[],rule:""}, diagonal: null, symmetry: null, constraints: [], notes: [] }
missing_invalid: { missing: "unknown|policy", invalid: "unknown|policy" }
interaction: { filter: [], sort: [], highlight: [], drilldown: [] }
large_matrix_handling: { strategy: "paginate|collapse|virtual|unknown", notes: [] }
relations_to_sources: [{ id: TM-YYY|MM-ZZZ, relation: string, status: <status> }]
evidence_status: <status>
examples: [{ label: string, values: {}, consistent: bool, mock: bool }]
```

### Entity/Relationship (ER-*)
```yaml
entities:
  - id: EN-XXX
    name: string
    type: "master|transaction|snapshot|time-series|analytical"
    definition: string
    identifiers: [{ name: string, type: "natural|surrogate|logical", verified: <status> }]
    attributes: [{ name: string, definition: string, unit: null|string, status: <status> }]
    provenance: { owner: "unknown", source: [], status: <status> }
    evidence_status: <status>
relationships:
  - from: EN-XXX
    to: EN-YYY
    cardinality: "unknown|1:1|1:N|N:1|N:N"
    meaning: string
    temporal: { has: bool, notes: [] }
    verified: <status>
    evidence_id: []
data_contracts:
  - id: DC-XXX
    applies_to: [EN-XXX|TM-YYY]
    fields: []
    invariants: []
    boundaries: "subsystem boundary notes"
    evidence_status: <status>
```

### Data Dictionary Entry (DD-*)
```yaml
id: DD-XXX
field_or_metric: string
business_definition: string
financial_meaning: string
unit: string|null
sign_convention: string|null
grain: string|null
time_basis: "point-in-time|period|cumulative|unknown"
source: string|null
calculation_or_transformation: string|null
related_metrics: []
evidence_id: []
evidence_status: <status>
ambiguities: ["distinction notes vs similar concepts"]
```

### Lineage (LF-*)
```yaml
id: LF-XXX
field_path: "Source.X -> ... -> View.Y"
steps:
  - step: "Source|Ingestion|Validation|DomainObject|Transformation|Calculation|Analytics|TableMatrixView|UserAction"
    input: []
    output: []
    transformation: string|null
    dependency: []
    evidence: <status>
    exists_in_impl: "unknown|yes|no"
implementation_status: "exists|proposed|gap"
notes: "if no impl, mark proposed/gap"
```

### UI Data Representation (UIR-*)
```yaml
id: UIR-XXX
view_type: "detail_table|summary_table|cross_tab|pivot|number_matrix|relation_matrix|comparison_table|time_series_table|hierarchical_table|matrix_heatmap|chart(exploratory)"
goal: string
data_inputs: [{ source_id: TM-YYY|MM-ZZZ|EN-XXX, fields: [], status: <status> }]
structure: { rows: [], cols: [], grouping: [], metrics: [] }
filters_agg_interaction: { filters: [], aggregation: [], interaction: [], drillback: [] }
link_to_source: true|false
chart_rationale: string|null  # only if table/matrix insufficient
evidence_status: <status>
```

## 3. Validation Checklist (P08)
- [ ] Mỗi artifact có evidence_status rõ ràng
- [ ] Không khẳng định entity/cardinality/API/DB schema/persistence chưa có evidence
- [ ] Bảng/ma trận có grain/row/col/cell mô tả
- [ ] Data dictionary phân biệt khái niệm dễ nhầm lẫn
- [ ] Lineage đánh dấu exists_in_impl (unknown/yes/no), proposed nếu chưa có
- [ ] UI mapping tránh card KPI rời rạc không đối chiếu
- [ ] Trial dùng VERIFIED từ BR-01–BR-06; MOCK có gắn tag và nhất quán
- [ ] Gap register đầy đủ (DOMAIN_GAP/NOT_VERIFIED)
- [ ] Liên kết nội bộ tồn tại, UTF-8
- [ ] Tuân thủ scope boundaries
