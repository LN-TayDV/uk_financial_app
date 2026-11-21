# BR-07-P01 — Domain Inventory & Business Object Discovery

## Objective
Xác định domain, business object, input/output, use case và câu hỏi nghiệp vụ cần trả lời. Tạo cơ sở cho P02–P08.

## Scope
Chỉ đọc evidence từ BR-01–BR-06, CHECKPOINT/STATUS/ROADMAP. Không sửa production.

## Inputs
- `.claude/work/evidence/book-research/BR-06-master-matrix.md`
- `.claude/work/evidence/book-research/evidence-registry.md`
- `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`
- Các BR-02/03 evidence liên quan (WACC/Portfolio/Backtest-Risk)

## Execution Steps
1. **Inventory domains**: liệt kê domain từ BR-06 (WACC, Portfolio/Var-Cov/Efficient Frontier, Backtest/Risk). Ghi evidence coverage.
2. **Business objects**: xác định business objects (entity-level) từ evidence, phân loại VERIFIED/DERIVED/NOT_VERIFIED.
3. **Use cases & questions**: liệt kê câu hỏi nghiệp vụ cần trả lời cho từng domain.
4. **Inputs/Outputs**: xác định dữ liệu đầu vào/đầu ra, nguồn nếu có.
5. **Evidence map**: map evidence_id → business object/use case.
6. **Initial gaps**: ghi DOMAIN_GAP/NOT_VERIFIED.

## Artifacts to Create/Update
- `.claude/work/evidence/book-research/BR-07-domain-inventory.md` (theo schema)

## Output Schema (BR-07-domain-inventory.md)
```yaml
domains:
  - name: string
    evidence_status: <status>
    business_objects: [{ id: BO-XXX, name: string, definition: string, evidence_id: [], status: <status> }]
    use_cases: [{ id: UC-XXX, question: string, required_data: [], outputs: [], status: <status> }]
    inputs: [{ name: string, source: string|null, status: <status> }]
    outputs: [{ name: string, view_target: string|null, status: <status> }]
evidence_map: [{ evidence_id: string, maps_to: ["BO-XXX","UC-XXX"], notes: string }]
gaps_initial: [{ type: <status>, description: string, question_for_decision: string|null }]
```

## Evidence Status Rules
Chỉ gán VERIFIED khi có evidence_id trực tiếp. DERIVED cần giải thích. Không suy diễn quá rộng.

## Validation Rules
- Mỗi business object/use case có status
- evidence_map chỉ link tới evidence đã tồn tại
- Không khẳng định tồn tại implementation

## Acceptance Criteria
- [ ] Có ít nhất 3 domain được inventory
- [ ] Business objects/use cases có evidence mapping
- [ ] Gaps được ghi rõ

## Stop Conditions/Blockers
- Thiếu BR-06/evidence-registry → BLOCKED, ghi lý do

## Permission Boundaries
Chỉ đọc. Không sửa production/screens.

## Handoff
Đưa BR-07-domain-inventory.md cho P02.
