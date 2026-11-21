# BR-07-P04 — Entity Relationship & Data Contract Modeling

## Objective
Mô hình hóa entities/relationships/identifiers/cardinality và data contracts dựa trên bằng chứng. Không tự khẳng định schema/API/persistence.

## Inputs
- P01–P03 outputs

## Execution Steps
1. **Entities**: master/transaction/snapshot/time-series/analytical
2. **Identifiers**: natural/surrogate/logical, verified status
3. **Relationships**: cardinality, meaning, temporal
4. **Data contracts**: invariants/boundaries, không giả định DB
5. **Provenance/ownership**: nếu không xác minh → unknown

## Artifacts
- `.claude/work/evidence/book-research/BR-07-entities-relationships.md`

## Output Schema
ER-* 

## Evidence Rules
Cardinality phải là `unknown` nếu không có evidence. Không viết CREATE TABLE/API schema.

## Validation
- Relationships có meaning
- Contracts không khẳng định persistence

## Acceptance
- [ ] Entities/relationships có status
- [ ] Data contracts rõ ràng không overclaim

## Handoff
P05
