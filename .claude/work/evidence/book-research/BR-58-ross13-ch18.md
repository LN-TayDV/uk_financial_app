# BR-58-ross13-ch18 — Ross, Westerfield, Jaffe & Jordan: Corporate Finance 13th Ed — Chapter 18: Valuation and Capital Budgeting for the Levered Firm

**Source:** Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed.
**Extraction:** CF_ROSS13.txt — Chapter 18 spans lines ~49479–~51500 (pages ~556–588)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-58-ross13-ch18-001 — Adjusted Present Value (APV) Approach

| Field | Value |
|-------|-------|
| evidence_id | BR-58-ross13-ch18-001 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 18 |
| section | 18.1 APV Approach |
| page | ~557–558 |
| content_supported | **APV = NPV(all-equity) + Tc × B** (tax shield on debt); values project as if all-equity (discount UCF at R0), then adds PV of debt tax shield. P.B. Singer example: all-equity NPV = −$13,000; debt $121,900 @ 21% tax → APV = −13,000 + .21×121,900 = $12,599 (accept). Debt = 25% of project PV (target debt-market-value ratio, not % of initial investment). APV handles LBOs, subsidies, flotation costs, lease-vs-buy better than WACC/FTE. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-001 (APV), CFN-003 (levered valuation) |
| linked_test | none-yet |
| source_file | `BR-58-ross13-ch18.md` |

---

## BR-58-ross13-ch18-002 — Flow to Equity (FTE) and WACC Approaches

| Field | Value |
|-------|-------|
| evidence_id | BR-58-ross13-ch18-002 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 18 |
| section | 18.2 FTE; 18.3 WACC |
| page | ~558–559 |
| content_supported | **FTE:** discount LCF (levered cash flow to equity) at RS; LCF = UCF − (1−Tc)×RB×B; RS = R0 + (B/S)(1−Tc)(R0−RB); P.B. Singer: LCF $82,770, RS 22.63% → PV $365,699; NPV = 365,699 − (475,000−121,900) = $12,599. **WACC:** WACC = (S/(S+B))×RS + (B/(S+B))×RB×(1−Tc); discount UCF at WACC; Singer: WACC = .75×.2263 + .25×.10×.79 = 18.95% → PV $487,599; NPV = 487,599−475,000 = $12,599. All three methods give identical NPV. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-001 (FTE/WACC), CFN-003, CFN-007 (WACC) |
| linked_test | none-yet |
| source_file | `BR-58-ross13-ch18.md` |

---

## BR-58-ross13-ch18-003 — Comparison of APV/FTE/WACC & Estimation Guidelines

| Field | Value |
|-------|-------|
| evidence_id | BR-58-ross13-ch18-003 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed. |
| chapter | 18 |
| section | 18.4 Comparison & Guidelines |
| page | ~560–563 |
| content_supported | All three yield same NPV. APV vs WACC: both use UCF numerator; APV adds tax shield as separate term (discount at R0), WACC lowers discount rate below R0. FTE values LCF (net of interest) so initial investment reduced by debt. **Guidelines:** Use WACC or FTE if target debt-value ratio constant over project life; use APV if debt level known each period (LBO, subsidies, flotation, lease-buy). WACC most widely used in practice; APV useful for LBOs. Cost of capital estimation: unlever comparable's beta → RS via SML → R0 via MM Prop II → relever to target D/E → WACC (World-Wide Enterprises example). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-001, CFN-003, CFN-007 |
| linked_test | none-yet |
| source_file | `BR-58-ross13-ch18.md` |

---

## Chapter Summary

Chapter 18 presents three equivalent methods for valuing levered firms: APV (NPV + Tc×B, discount UCF at R0), FTE (discount LCF at RS), and WACC (discount UCF at WACC = (S/(S+B))RS + (B/(S+B))RB(1−Tc)). All give identical NPV (P.B. Singer $12,599). Guidelines: WACC/FTE for constant debt-value ratio, APV for known debt levels (LBO). WACC most used in practice.

**Related evidence:** BR-57-ross13-ch17 (distress/agency); BR-52-ross13-ch16 (MM); BR-07-benninga5-WACC-001 (WACC); BR-45-ross13-ch13 (CAPM)