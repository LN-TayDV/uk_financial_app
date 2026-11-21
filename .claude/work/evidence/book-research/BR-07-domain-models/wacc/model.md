# BR-07 Domain Model Trial — WACC

## Evidence Base
- BR-02: Benninga Ch3 WACC pp.77–81 (DIRECTLY_VERIFIED, BR-02-benninga-ch03-WACC-001/002)
- BR-03: BR-03-validation-wacc.md (APPLICABLE) — note Damodaran vs Benninga differences
- BR-04: BR-04-impact-wacc.md (INFERRED_NEEDS_VERIFICATION)
- BR-05: BR-05-verify-wacc.md (VERIFIED_AS_PROPOSAL)

## Tables (TM-WACC-*)
### TM-WACC-001 — WACC Inputs (by component)
- grain: 1 row = 1 WACC component/scenario context (định nghĩa rõ)
- row_key: logical (component_id) — status: DERIVED (cần xác minh schema thực tế)
- columns: component, source (equity/debt/other), rate, weight, tax_adjustment, notes
- time: as-of/effective (nếu có) — status: NOT_VERIFIED
- evidence_status: DERIVED (dựa trên Benninga structure), cần mapping với Formula #88

### TM-WACC-002 — WACC Sensitivity Table (scenario)
- grain: 1 row = 1 scenario (ke/rf/spread/tax/weights)
- purpose: sensitivity analysis
- evidence_status: DERIVED (theo Benninga discussion), implementation chưa xác minh
- mock_allowed: true (nếu minh họa) với tag MOCK

## Matrix (MM-WACC-*)
Không bắt buộc. Chỉ mô hình nếu evidence rõ ràng. Hiện tại: không thấy evidence cho matrix cố định → status: NOT_VERIFIED/DOMAIN_GAP (không tạo placeholder rỗng).

## Data Dictionary (highlights)
- Cost of Equity (rE): phân biệt CAPM vs other approaches — status: DERIVED, cần rõ theo Finora
- Cost of Debt (rD): Benninga Method 1/2 vs Damodaran (Rf+spread) — cần làm rõ (BR-04 đề xuất)
- WACC: weighted average after-tax — VERIFIED structure, method details cần xác minh

## Lineage (LF-WACC-*)
Source (inputs/assumptions) → Domain object (CostOfCapital) → Calculation (#88) → Table/Result → UI
- exists_in_impl: unknown (không khẳng định)
- gaps: làm rõ sensitivity recompute (FIN-016), provenance mapping

## UI Representation
- detail/summary table cho inputs
- comparison table cho scenarios nếu có
- avoid standalone KPI cards without reconciliation

## Evidence Status Summary
- Structure: DERIVED/VERIFIED mix
- Method details: INFERRED_NEEDS_VERIFICATION
- Implementation: NOT_VERIFIED
- No APPLIED changes from BR-04
