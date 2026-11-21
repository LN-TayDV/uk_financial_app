# BR-07-P05 — Data Lineage & Transformation Mapping

## Objective
Truy vết field từ nguồn đến domain model, calculation, analytical result, view UI.

## Inputs
- P01–P04 outputs

## Execution Steps
1. **Map critical fields**: từ tables/matrices/entities
2. **Trace steps**: theo flow Source→...→View
3. **Transformations**: ghi rõ nếu đã xác minh, else null + gap
4. **Dependencies**: liệt kê
5. **Implementation status**: exists/unknown/no; nếu no → proposed/gap
6. **Gaps**: phân loại DOMAIN_GAP/NOT_VERIFIED

## Artifacts
- `.claude/work/evidence/book-research/BR-07-data-lineage.md`

## Output Schema
LF-*

## Rules
Không vẽ pipeline như đang chạy thực tế nếu chưa xác minh. Đánh dấu rõ đề xuất.

## Acceptance
- [ ] Lineage cho metric quan trọng
- [ ] Implementation status cho mỗi bước quan trọng
- [ ] Gaps được ghi

## Handoff
P06
