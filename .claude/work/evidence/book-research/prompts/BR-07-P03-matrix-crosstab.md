# BR-07-P03 — Matrix & Cross-Tab Modeling

## Objective
Xác định và mô hình hóa ma trận/cross-tab thực sự có ý nghĩa, ý nghĩa hàng/cột/cell, ví dụ nhất quán.

## Scope
Chỉ mô hình hóa khi domain evidence hỗ trợ hoặc có use case rõ ràng.

## Inputs
- P01, P02 outputs
- BR-02 evidence (Benninga Ch8–10 cho covariance/efficient frontier)

## Execution Steps
1. **Need assessment**: xác định khi nào cần ma trận (không ép)
2. **Definition**: rows/cols/cells, keys, units
3. **Rules**: sum/diagonal/symmetry/constraints nếu có bằng chứng
4. **Examples**: tạo ví dụ số nhất quán, gắn MOCK nếu minh họa
5. **Large matrix**: chiến lược hiển thị
6. **Relations**: liên hệ với tables/sources

## Artifacts
- `.claude/work/evidence/book-research/BR-07-matrices.md`

## Output Schema
Theo MM-* trong framework

## Evidence Rules
Chỉ khẳng định symmetry/diagonal nếu có evidence. Covariance matrix chỉ mô hình khi có use case và evidence.

## Validation
- Mỗi cell có ý nghĩa + đơn vị
- Ví dụ nhất quán nội tại
- Nếu MOCK → gắn rõ

## Acceptance
- [ ] Ma trận có ý nghĩa nghiệp vụ (ít nhất 1–2 per domain nếu phù hợp)
- [ ] Rules/constraints có evidence status

## Handoff
P04
