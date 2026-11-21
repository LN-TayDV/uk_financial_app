---
name: s3-financial-reference-damodaran
description: Phân tích toàn bộ Damodaran Excel files và chuyển thành Domain Model chuẩn DDD (chỉ nghiệp vụ phân tích, không tạo UI). Đọc Excel files đã download → extract business knowledge → tạo Domain Model (Entity, VO, Aggregate, Service, Validation, Event, Relationship). Output: 4 artifacts trong archive/docs/excel/. Dùng khi cần extract domain từ Damodaran Excel. Đã hoàn thành: EXTRACTION_MATRIX, CONCEPT_CATALOG, DOMAIN_MAP, RELATIONSHIP_GRAPH.
---

# s3-financial-reference-damodaran — Damodaran Excel → DDD Domain Model

## Purpose

`s3-financial-reference-damodaran` phân tích Damodaran Excel files và chuyển thành **Domain Model chuẩn DDD**. Chỉ làm nghiệp vụ phân tích — không tạo UI.

Luồng:

```
Damodaran Excel
    ↓ Phase 1: Structural Extraction (workbook/sheet/cell/formula/input/output)
    EXTRACTION_MATRIX.md
    ↓ Phase 2: Semantic Extraction (label → financial concept)
    FINANCIAL_CONCEPT_CATALOG.md
    ↓ Phase 3: Domain Classification (Entity/VO/Service/Validation/Event/Aggregate)
    DDD_DOMAIN_MAP.md
    ↓ Phase 4: Relationship Mapping (calculation flow, dependencies)
    CONCEPT_RELATIONSHIP_GRAPH.md
```

## When to Use

Cần extract domain từ Damodaran Excel. Đầu vào: 41 Damodaran Excel workbooks (xlsx/xls) trong `.claude/archive/docs/excel/damodaran/`. Đầu ra: 4 artifacts gốc trong `archive/docs/excel/`.

## Workflow (4 Phase)

**Phase 1 — Structural Extraction:** Đọc từng workbook/sheet; extract rows, cells, formulas; classify cells (input/output/assumption/label). Tạo Evidence Catalog.

**Phase 2 — Semantic Mapping:** Map label → financial concept; map formula → calculation; map output → result. Merge concepts trùng nhau qua nhiều file (ví dụ: fcffst.xls + fcff2st.xls + fcffginzu.xlsx → FCFF concept). Tạo Concept Catalog.

**Phase 3 — Domain Classification:** Map concept → DDD artifact (ENTITY / VALUE_OBJECT / CALCULATION_RESULT / ASSUMPTION / REFERENCE_DATA / DOMAIN_SERVICE / DOMAIN_EVENT / AGGREGATE). Định nghĩa aggregates và quan hệ.

**Phase 4 — Relationship Mapping:** Map calculation flow (Revenue → EBIT → NOPAT → FCFF → PV → Terminal Value → Enterprise Value → Equity Value → Value Per Share) và domain dependencies. Tạo Domain Map Artifact.

## Rules and Constraints

- KHÔNG tạo UI/screen design (s7-screen-design), KHÔNG thiết kế domain chi tiết (s5-domain-design), KHÔNG implement code (s10-implementation-*), KHÔNG tạo mock data trước khi domain xong.
- Điều kiện tiên quyết: Damodaran Excel đã download; biết Python với xlrd/openpyxl; hiểu DDD (Entity, VO, Aggregate, Service, Validation, Event).
- Mỗi concept phải có: definition, sources, inputs, outputs, relationships.
- Ghi nhận 24 Excel file MISSING (chưa bắt buộc tải, phải ghi rõ).
- **BC-N catalog authority:** `s1-documentation-research/damodaran-input-formula-bc-map.md` §4.1 là canonical BC-N map (15 dòng). File này KHÔNG định nghĩa BC map — tránh conflict hai hệ thống khác nhau dưới cùng tên "bounded context".
- BC-1…15 là **subdomain**, không phải bounded context. Cả 15 là capability của MỘT bounded context (`Corporate Finance Valuation`). `uk.fn/fn.ctx/func` KHÔNG phải bounded context (0 entity, 0 repository, 0 invariant, 0 state) — là Shared Calculation Kernel.
- `fn.ctx/func` có 0 entity → không phải BC; `ffr/dom/` mới là bounded context duy nhất đã implement (6 AggregateRoot/Entity + 4 repository).
- Domain event phải có business significance (không phải CRUD-style). Hợp lệ: ValuationCompleted, CapitalStructureRecalculated, CostOfCapitalRefreshed, ReconciliationFailed, CashFlowActualRecorded, DividendReceived. Loại: CompanyUpdated, IndustryChanged, PriceUpdated, StatementUploaded, StatementPeriodChanged.

## Output and Validation

4 artifact gốc (archive/docs/excel/):
1. EXTRACTION_MATRIX.md — workbook/sheet/cell/formula/input/output
2. FINANCIAL_CONCEPT_CATALOG.md — concept/definition/source/inputs/outputs
3. DDD_DOMAIN_MAP.md — 9 context (DCF-centric, ARCHIVE, không phải SoT)
4. CONCEPT_RELATIONSHIP_GRAPH.md — calculation flow, dependencies

6 artifact bổ sung (derived evidence, không phải SoT): DAMODARAN_DOMAIN_EXTRACTION.md, DAMODARAN_DOMAIN_AUDIT.md, DAMODARAN_CATALOG_GAP_ANALYSIS.md, BOUNDED_CONTEXT_INTEGRATION_PLAN.md, DAMODARAN_BUSINESS_WORKFLOWS_VISION.md, và BC-N catalog tại s1-documentation-research.

Path authority:
- Raw Excel (evidence gốc): `.claude/archive/docs/excel/damodaran/*.xls` — verified external
- Derived markdown: `archive/docs/excel/*.md` — derived, KHÔNG phải SoT
- BC-N catalog: `s1-documentation-research/damodaran-input-formula-bc-map.md` — canonical
- Entity/VO/UC/DTO chi tiết: `s5-domain-design/domain/damodaran-bc-domain.md` — canonical BC-1/3/4/9
- Entity/rule quyết định: `s4-investment-architecture/ARCHITECTURE.md` §8A — Design SoT
- Số học thực thi: `uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` — Runtime SoT

DONE khi: tất cả 41 Excel đã extract; Evidence Catalog, Concept Catalog, DDD Domain Map (9 context, KHÔNG 15 BC), Relationship Graph hoàn chỉnh; BC-N catalog khớp Domain Map (15 dòng, 1 nguồn); 24 file MISSING đã ghi nhận; mỗi concept có full definition/sources/inputs/outputs/relationships.

Sau hoàn thành → chuyển `s5-domain-design` (detail design) → `s7-screen-design` → `s10-implementation-*`.

## References

- `s1-documentation-research/damodaran-input-formula-bc-map.md` — canonical BC-N catalog
- `s5-domain-design/domain/damodaran-bc-domain.md` — entity/VO/UC/DTO chi tiết
- `s4-investment-architecture/ARCHITECTURE.md` — design authority (§53 canonical source authority, §8A)
- `archive/docs/excel/DEEP_DAMODARAN_REPORT.md` — Damodaran deep-read (23 BCs, 200 formulas)
