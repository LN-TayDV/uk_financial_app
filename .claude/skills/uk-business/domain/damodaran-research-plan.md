# Research Plan — Damodaran BC Entity Extraction

> **Layer:** uk-business Step 1 — Vòng 0: Research Preparation
> **Date:** 2026-10-03
> **Status:** COMPLETE — sources identified and cataloged

---

## Research Objectives

1. Extract domain entities from Damodaran Excel (BC-1 WACC, BC-3 FCFF, BC-4 FCFE, BC-9 Options)
2. Map to existing FormulaCatalog #1-521
3. Identify gaps and missing domain artifacts
4. Design reconciliation engine (FCFF↔EVA↔FCFE)
5. Map VAS alignment for Vietnamese context

---

## Metrics Research Matrix

| Metric | Priority | Definition | Formula | Data Source | Business Rule | Evidence |
|--------|----------|------------|---------|-------------|--------------|---------|
| WACC | P1 | Chi phí vốn bình quân | w_e×Ke + w_d×Kd×(1-t) | Damodaran wacccalc.xls | g_stable < WACC | ✅ |
| Cost of Equity | P1 | Chi phí vốn chủ sở hữu | Rf + β×ERP | Damodaran wacccalc.xls | β > 0 | ✅ |
| FCFF | P1 | Dòng tiền tự do cho firm | NOPAT + D&A - CapEx - ΔWC | Damodaran fcffeva.xls | FCFF có thể âm | ✅ |
| Terminal Value | P1 | Giá trị cuối kỳ | FCFF×(1+g)/(WACC-g) | Damodaran fcffeva.xls | g < WACC | ✅ |
| EVA | P1 | Economic Value Added | NOPAT - WACC×CI | Damodaran fcffeva.xls (sheet 2) | CI tracking | ✅ |
| Cost of Debt | P2 | Chi phí nợ | Rf + Spread(rating) | Damodaran ratings.xls | Kd > Rf | ✅ |
| Synthetic Rating | P2 | Rating từ ICR | ICR→Rating→Spread | Damodaran ratings.xls | 15 bands | ✅ |
| Black-Scholes | P2 | Giá quyền chọn | S×N(d1) - K×e^(-rT)×N(d2) | Damodaran optst.xls | Put-call parity | ✅ |
| FCFE | P2 | Dòng tiền về cổ đông | FCFF - Interest×(1-t) + ΔDebt | Damodaran fcfest.xls | FCFF↔FCFE reconciliation | ✅ |
| Capital Invested | P2 | Vốn đầu tư tích lũy | CI_(t-1) + NetCapEx + ΔWC | Damodaran fcffeva.xls | CI ≥ 0 | ✅ |
| MV_Debt | P3 | Giá trị thị trường nợ | PV(coupons + principal) | Damodaran wacccalc.xls | G-01 GAP | ✅ |
| Greeks | P3 | Delta, Gamma, Vega, Theta | BS derivatives | Damodaran optst.xls | Per-unit definitions | ✅ |

---

## Nguồn tài liệu (đã có)

### Excel Templates (Damodaran)

| File | Path | BC | Coverage |
|------|------|----|---------|
| wacccalc.xls | damodaran/ | BC-1 | WACC, CAPM, β, industry/global beta |
| levbeta.xls | damodaran/ | BC-1/2 | β lever/unlever, Hamada equation |
| ratings.xls | damodaran/ | BC-1 | Synthetic rating, ICR→rating→spread |
| capstruo.xls | damodaran/ | BC-2 | Capital structure, optimal D/E |
| capstru.xlsx | damodaran/ | BC-2 | 14 sheets, full WACC schedule |
| fcffeva.xls | damodaran/ | BC-3 | FCFF + EVA (sheet 2), reconciliation |
| fcffst.xls | damodaran/ | BC-3 | 1-stage FCFF DCF |
| fcff2st.xls | damodaran/ | BC-3 | 2-stage FCFF DCF |
| fcff3st.xls | damodaran/ | BC-3 | 3-stage FCFF DCF |
| fcffginzu.xlsx | damodaran/ | BC-3 | FCFF ginzu (12 sheets), country ERP |
| fcffsimpleginzu.xlsx | damodaran/ | BC-3 | Simple FCFF ginzu |
| fcffginzulambda.xls | damodaran/ | BC-3 | Country risk lambda |
| fcfest.xls | damodaran/ | BC-4 | 1-stage FCFE |
| fcfe2st.xls | damodaran/ | BC-4 | 2-stage FCFE |
| fcfe3st.xls | damodaran/ | BC-4 | 3-stage FCFE |
| fcfeginzu.xls | damodaran/ | BC-4 | FCFE ginzu |
| optst.xls | damodaran/ | BC-9 | Black-Scholes, dividend-adjusted |
| optlt.xls | damodaran/ | BC-9 | Long-term options, volatility reference |
| warrant.xls | damodaran/ | BC-9 | Warrant dilution, treasury stock method |
| capbudg.xls | damodaran/ | BC-7 | NPV, IRR, DDB depreciation |
| risk.xls | damodaran/ | BC-11 | Historical beta, Jensen's alpha |
| equity.xls | damodaran/ | BC-12 | Merton model, default probability |
| macrodur.xls | damodaran/ | BC-13 | Duration, modified duration |
| dividends.xls | damodaran/ | BC-14 | FCFE dividends, payout ratio |
| implprem.xls | damodaran/ | BC-5 | Implied equity risk premium |
| lboval.xls | damodaran/ | BC-8 | LBO structure, IRR, MOIC |
| synergyvaluation.xls | damodaran/ | BC-8 | Synergy NPV |
| expand.xls | damodaran/ | BC-10 | Expansion real option |
| delay.xls | damodaran/ | BC-10 | Delay real option |
| abandon.xls | damodaran/ | BC-10 | Abandonment real option |
| flexval.xls | damodaran/ | BC-10 | Flexibility real option |
| natres.xls | damodaran/ | BC-10 | Natural resource option |
| project.xls | damodaran/ | BC-10 | Project real option |
| eqmult.xls | damodaran/ | BC-6 | Equity multiples |
| firmmult.xls | damodaran/ | BC-6 | Firm value multiples |

### Existing Code (FormulaCatalog)

| File | BC | Coverage |
|------|----|---------|
| native/capital.py | BC-1 | K.wacc, K.capmExpectedReturn, K.unleveredBeta, K.leveredBeta, K.costOfDebt |
| native/valuation.py | BC-3/4 | enterpriseValueFromFcff, twoStageDcfValue, economicSpread, altmanZScore |
| native/options.py | BC-9 | K.bsCall, K.bsPut, K.bsDelta, K.bsGamma, K.bsVega |
| budgeting/capital_budgeting_formulas.py | BC-7 | NPV, IRR |
| credit/credit_risk_formulas.py | BC-1/12 | interestCoverageRatio, altmanZScore |

### Extraction Artifacts

| File | Content |
|------|---------|
| DAMODARAN_DOMAIN_EXTRACTION.md | Cell-level extraction (2417 lines, 23 BCs, 41 files) |
| DAMODARAN_CATALOG_GAP_ANALYSIS.md | Gap analysis (75 gaps, catalog mapping vs #1-521) |
| DAMODARAN_BUSINESS_WORKFLOWS_VISION.md | 8 workflows → screen mapping |
| DAMODARAN_DOMAIN_AUDIT.md | BC map + source quality + P0-P2 download priorities |
| extract_formulas_v2.py | Extraction script (openpyxl + xlrd) |

---

## Cần tìm thêm (gọi uk-doc)

| Item | Priority | Notes |
|------|---------|-------|
| CFA L2 R19 | HIGH | Cost of Capital — WACC, CAPM definitions |
| CFA L2 R31 | HIGH | FCFF Valuation — DCF methodology |
| CFA L2 R32 | MED | FCFE Valuation |
| Pratt (2002) | MED | Private company discount — BC-15 |
| Luehrman (1998) | MED | Real options sensitivity |
| Merton-Miller taxes | MED | WACC with personal tax |
| VAS 07 (R&D) | HIGH | VN context: R&D ≠ IFRS capitalization |
| VAS 04 (Lease) | HIGH | VN context: lease ≠ IFRS 16 (pre-2019) |

---

## Questions cho user

1. "Doanh nghiệp VN bạn dùng VAS hay IFRS financials?"
2. "R&D có được ghi nhận là tài sản hay chi phí trong báo cáo?"
3. "Operating lease có được capitalize trong balance sheet không?"
4. "WACC VN thường dùng Rf nào (TPCP 5Y, 10Y)?"
5. "Reconciliation tolerance 1% có phù hợp không?"
6. "Giá trị cuối kỳ: Gordon Growth hay Exit Multiple là default?"

---

## Output

- ✅ `damodaran-bc-domain.md` — entity/VO/enum/service extracted (4 BC priority)
- ✅ `damodaran-research-plan.md` — this file
- ✅ `damodaran-research-evidence.md` — citations from all sources
