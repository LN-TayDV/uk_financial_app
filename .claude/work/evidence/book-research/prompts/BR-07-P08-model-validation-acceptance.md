# BR-07-P08 — Model Validation & Acceptance

## Objective
Xác minh model có evidence, field mapping, lineage, numerical consistency và acceptance criteria đầy đủ. Đưa verdict PASS/IN_PROGRESS/BLOCKED.

## Inputs
- Tất cả P01–P07 outputs, BR-07-modeling-framework.md

## Execution Steps
1. **Evidence coverage**: % fields/metrics có evidence_id hoặc lý do
2. **Mapping check**: tables/matrices/entities/views có liên kết
3. **Lineage check**: bước quan trọng có implementation_status
4. **Numerical consistency**: ví dụ MM/TM có nhất quán nội tại
5. **Scope compliance**: không sửa ngoài phạm vi
6. **Framework checklist**: theo mục 3 của framework
7. **Verdict**: PASS/IN_PROGRESS/BLOCKED + lý do + next steps

## Artifacts
- `.claude/work/evidence/book-research/BR-07-acceptance-report.md`

## Acceptance Criteria (must pass for overall PASS)
- [ ] Framework đầy đủ
- [ ] 8 prompts tồn tại và có handoff
- [ ] Trial trên 3 domain có evidence status
- [ ] Bảng/ma trận có ý nghĩa thực tế
- [ ] Gap register tồn tại
- [ ] Không sửa ngoài phạm vi
- [ ] UTF-8, internal links valid
- [ ] STATUS/CHECKPOINT cập nhật trong phạm vi

## Verdict Rules
Chỉ PASS khi tất cả above. Nếu thiếu evidence quan trọng → BLOCKED. Nếu còn work → IN_PROGRESS.

## Handoff
Báo cáo theo mục 12 của BR-07 spec.
