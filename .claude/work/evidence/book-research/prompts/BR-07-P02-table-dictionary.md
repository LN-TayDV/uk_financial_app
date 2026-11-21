# BR-07-P02 — Table & Data Dictionary Modeling

## Objective
Mô hình hóa bảng chi tiết, grain, keys, fields/units, source/derived, constraints và data dictionary.

## Scope
Dựa trên P01 output. Chỉ dùng evidence đã xác minh.

## Inputs
- `.claude/work/evidence/book-research/BR-07-domain-inventory.md`
- BR-02/03 evidence, FormulaCatalog (read-only)

## Execution Steps
1. **Identify tables**: xác định bảng cần thiết cho từng use case
2. **Grain & keys**: định nghĩa grain, row key, logical identifier
3. **Column modeling**: field semantics, unit, sign convention, type/nullability, source/derived/transformation
4. **Data dictionary**: tạo DD-* entries cho field/metric quan trọng
5. **Quality rules**: data quality/missing handling
6. **UI mapping hint**: ánh xạ tới bảng UI tiềm năng

## Artifacts
- `.claude/work/evidence/book-research/BR-07-tables-dictionary.md`
- Có thể tách theo domain trong `BR-07-domain-models/*/tables-dictionary.md` khi cần

## Output Schema
Theo TM-* và DD-* trong modeling framework.

## Evidence Status Rules
Mỗi column có status; derived cần transformation + reasoning.

## Validation Rules
- Mỗi table có grain rõ ràng
- Keys có status (không khẳng định PK/FK schema)
- Data dictionary phân biệt khái niệm dễ nhầm lẫn

## Acceptance Criteria
- [ ] Tables cho 3 domain có cấu trúc đầy đủ
- [ ] Data dictionary cho metric quan trọng
- [ ] Quality rules rõ ràng

## Stop/Blockers
Thiếu P01 → BLOCKED

## Permission Boundaries
Chỉ đọc/sửa trong evidence/work tasks

## Handoff
Cho P03 (matrix) và P04 (ER/data contracts)
