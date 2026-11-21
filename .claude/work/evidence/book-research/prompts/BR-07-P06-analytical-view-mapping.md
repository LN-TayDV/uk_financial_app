# BR-07-P06 — Analytical Table/Matrix/View Mapping

## Objective
Xác định mỗi analytical use case cần bảng/ma trận/bảng so sánh/chart nào; tránh card KPI rời rạc không đối chiếu được.

## Inputs
- P01–P05 outputs

## Execution Steps
1. **Use case mapping**: UC-* → views
2. **View modeling**: cấu trúc hàng/cột/metrics/filters/agg/interaction
3. **Source linkage**: liên kết ngược về TM/MM/EN
4. **Chart rationale**: chỉ dùng chart nếu table/matrix không đủ
5. **Anti-pattern check**: phát hiện card KPI rời rạc không đối chiếu

## Artifacts
- `.claude/work/evidence/book-research/BR-07-analytical-view-mapping.md`

## Output Schema
UIR-*

## Acceptance
- [ ] Mỗi use case quan trọng có mapping
- [ ] Link đến nguồn dữ liệu
- [ ] Chart có rationale hoặc không dùng

## Handoff
P07
