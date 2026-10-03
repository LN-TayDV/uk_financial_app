# Documentation Catalog

> **Master index** cho mọi nguồn tài liệu tài chính trong dự án uk.fn.
>
> **Maintained by:** uk-doc skill
> **Last updated:** 2026-10-03 (BC-based structure v2 — 14 bounded contexts mapped)
> **BC Audit:** [DAMODARAN_DOMAIN_AUDIT.md](./docs/excel/DAMODARAN_DOMAIN_AUDIT.md)

---

## Table of Contents

1. [Quick Reference](#1-quick-reference)
2. [Excel Templates — Damodaran](#2-excel-templates--damodaran)
3. [Academic Papers](#3-academic-papers)
4. [Vietnamese Standards](#4-vietnamese-standards)
5. [Industry Data & Tools](#5-industry-data--tools)
6. [Research Tracer — BC Map & Gaps](#6-research-tracer)
7. [User Interviews](#7-user-interviews)
8. [How to Use This Catalog](#8-how-to-use-this-catalog)

---

## 1. Quick Reference

| Loại | Nguồn tốt nhất | Độ tin cậy |
|------|----------------|------------|
| Formula tài chính | Damodaran Excel | ★★★★★ |
| Definition chuẩn | CFA Curriculum | ★★★★★ |
| Benchmark VN | Thông tư BTC | ★★★★★ |
| Threshold/ngưỡng | Damodaran data | ★★★★★ |
| Vietnamese context | User interview + VAS | ★★★★ |
| Market data | Bloomberg/Refinitiv | ★★★★★ |
| Free market data | Damodaran (ERP, default spread) | ★★★★ |

### Most Used Files

| File | Chủ đề | Khi nào dùng |
|------|---------|---------------|
| `damodaran_financial_excel_catalog.md` | Catalog đầy đủ | Tìm file Excel |
| Damodaran `wacccalc.xls` | WACC, Cost of Capital | Tính chi phí vốn |
| Damodaran `fcffsimpleginzu.xlsx` | DCF, FCFF | Định giá cơ bản |
| Damodaran `capbudg.xls` | Capital Budgeting | NPV, IRR project |
| Damodaran `ratings.xls` | Credit Rating | Synthetic rating |

---

## 2. Excel Templates

### 2.1 Damodaran Spreadsheets

> **Source:** Aswath Damodaran, NYU Stern
> **URL:** https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm
> **Status:** Free, no copy protection, downloadable and modifiable

**Local path:** `.claude/archive/docs/ui-excel/`

**Full catalog:** [damodaran_financial_excel_catalog.md](./docs/ui-excel/damodaran_financial_excel_catalog.md)

#### Tier 1 — Core (dùng trước)

| File | Chủ đề | Công thức chính | Output |
|------|---------|-----------------|--------|
| `capbudg.xls` | Capital Budgeting | NPV, IRR, PI, Payback | Dự án chấp nhận/từ chối |
| `risk.xls` | Risk / Beta | Beta = Cov(Ri,Rm)/Var(Rm) | Jensen's Alpha, Beta |
| `levbeta.xls` | Levered/Unlevered Beta | βL = βU × (1 + D/E × (1-t)) | Beta theo đòn bẩy |
| `ratings.xls` | Credit Rating | Synthetic rating từ interest coverage | Cost of debt |
| `capstru.xls` | Capital Structure | WACC, optimal D/E | Cấu trúc vốn tối ưu |
| `wacccalc.xls` | WACC | WACC = w_e × r_e + w_d × r_d × (1-t) | Chi phí vốn |
| `implprem.xls` | Implied ERP | Implied premium từ price/earnings | Equity Risk Premium |
| `fcffsimpleginzu.xlsx` | FCFF Simple | FCFF = NOPAT - ΔWC - Capex | Định giá DCF |
| `fcffginzu.xls` | FCFF Full | FCFF + R&D + options | Định giá đầy đủ |

#### Tier 2 — DCF Architecture

| File | Chủ đề | Model Type |
|------|---------|-----------|
| `fcffst.xls` | FCFF Stable | One-stage DCF |
| `fcff2st.xls` | FCFF Two-stage | Two-stage DCF |
| `fcff3st.xls` | FCFF Three-stage | Three-stage DCF |
| `fcfest.xls` | FCFE Stable | FCFE one-stage |
| `fcfe2st.xls` | FCFE Two-stage | FCFE two-stage |
| `ddmst.xls` | DDM Stable | Dividend discount one-stage |
| `ddm2st.xls` | DDM Two-stage | Dividend discount two-stage |

#### Tier 3 — Supporting Adjustments

| File | Chủ đề | Adjustment |
|------|---------|-----------|
| `R&DConv.xls` | R&D Capitalization | Chuyển R&D thành vốn |
| `oplease.xls` | Operating Lease | Lease → Debt equivalent |
| `cpxest.xls` | Capex Estimation | Net capex ở stable growth |
| `impliedROC&ROE.xls` | Implied ROC/ROE | Tính ROC/ROE hàm ý trong TV |
| `GrossvsNet.xls` | Gross vs Net Debt | Điều chỉnh net debt |

#### Tier 4 — Advanced

| File | Chủ đề |
|------|---------|
| `eqmult.xls` | Equity multiples |
| `firmmult.xls` | Firm value multiples |
| `lboval.xls` | Leveraged Buyout |
| `controlvalue.xls` | Value of control |
| `synergyvaluation.xls` | Synergy value |
| `distress.xls` | Distress probability |
| `liqdisc.xls` | Illiquidity discount |

#### Damodaran Company Valuation Examples

| Company | Model | Notes |
|---------|-------|-------|
| Con Ed | Stable DDM | Stable growth example |
| ABN Amro | Two-stage DDM | European bank |
| S&P 500 | Dividend/FCFE | Index valuation |
| Sony | Stable FCFE | Electronics |
| Nestle | Two-stage FCFE | Consumer goods |
| Brahma | Three-stage FCFE | Emerging market |
| Daimler Chrysler | Stable FCFF | Auto |
| Tube Investments | Two-stage FCFF | Indian conglomerate |
| Amazon | Various | Growth company |
| 3M | Pre/post crisis | Mature company |

### 2.2 Other Excel Templates

| File | Source | Chủ đề | URL |
|------|--------|---------|-----|
| `{company_business_model}.xlsx` | Local | CBM template | `.claude/archive/docs/ui-excel/` |

---

## 3. Academic Papers

### 3.1 CFA Institute Curriculum

| Reading | Level | Chủ đề | Key Metrics |
|---------|-------|---------|-------------|
| R17 | Level II | Working Capital Management | DPO, DSO, DIO, CCC |
| R18 | Level II | Capital Budgeting | NPV, IRR, MIRR |
| R19 | Level II | Cost of Capital | WACC, CAPM |
| R20 | Level II | Capital Structure | D/E optimal |
| R21 | Level II | Dividends & Share Repurchases | Payout ratio |
| R22 | Level II | M&A | Synergy, premium |

**Source:** https://www.cfainstitute.org/en/level-ii
**Access:** CFA Program curriculum (subscription required)
**Local backup:** Tìm reading summaries trong `.claude/archive/docs/academic/`

### 3.2 Key Academic Topics & Recommended Papers

| Topic | Paper | Author | Year | Key Finding | Local Path |
|-------|-------|--------|------|-------------|------------|
| Working Capital | {tên paper} | {tác giả} | {năm} | {finding} | `.claude/archive/docs/academic/` |
| Cash Conversion Cycle | {tên paper} | {tác giả} | {năm} | CCC → firm value | `.claude/archive/docs/academic/` |

*(Cập nhật khi tìm được paper cụ thể)*

### 3.3 Free Academic Sources

| Source | URL | Notes |
|--------|-----|-------|
| Google Scholar | scholar.google.com | Tìm papers miễn phí |
| SSRN | ssrn.com | Nhiều working papers free |
| NBER | nber.org | National Bureau of Economic Research |
| RePEc | repec.org | Economics papers |

---

## 4. Vietnamese Standards

### 4.1 VAS — Vietnam Accounting Standards

| VAS | Tên tiếng Việt | Tên tiếng Anh | Áp dụng |
|-----|----------------|---------------|---------|
| VAS 01 | Hàng tồn kho | Inventories | COGS, inventory valuation |
| VAS 02 | Tài sản cố định | Fixed Assets | Depreciation, Capex |
| VAS 03 | Bất động sản đầu tư | Investment Property | Fair value |
| VAS 04 | Thuê tài sản | Leases | Operating/finance lease |
| VAS 06 | Nợ phải trả | Liabilities | AP, debt classification |
| VAS 07 | Tài sản cố định vô hình | Intangible Assets | Goodwill, R&D |
| VAS 10 | Doanh thu và Other Income | Revenue | Revenue recognition |
| VAS 14 | Thông tin tài chính bổ sung | Supplementary info | Segment reporting |
| VAS 15 | Hợp đồng xây dựng | Construction contracts | % completion |

**Source:** Bộ Tài Chính
**URL:** https://mof.gov.vn → Chuẩn mực kế toán
**Local:** `.claude/archive/docs/vietnamese/vas/`

### 4.2 Thông tư & Quyết định liên quan

| Document | Số | Chủ đề | Effective | Link |
|----------|-----|---------|-----------|------|
| Thông tư | 200/2014/TT-BTC | Hướng dẫn kế toán DN | 2015-01-01 | mof.gov.vn |
| Thông tư | 53/2016/TT-BTC | Sửa đổi TT 200 | 2016-07-01 | mof.gov.vn |
| Thông tư | 96/2015/TT-BTC | Hướng dẫn thuế TNDN | 2015-08-15 | gdt.gov.vn |
| Thông tư | 78/2014/TT-BTC | Hướng dẫn thuế GTGT | 2014-09-01 | gdt.gov.vn |
| QĐ | 206/2003/QĐ-TTg | Chuẩn mực KT | 2003-12-31 | mof.gov.vn |

**Local:** `.claude/archive/docs/vietnamese/thong_tu/`

### 4.3 Securities & Stock Market

| Document | Nguồn | Chủ đề |
|----------|--------|---------|
| Cổ phiếu niêm yết | UBCKNN / HNX | Báo cáo tài chính công ty |
| Báo cáo tài chính | cafef.vn, cophieu68.vn | Dữ liệu tài chính |
| Indices | VN-Index, HNX-Index | Market benchmarks |

### 4.4 Vietnamese Financial Terms Reference

| Thuật ngữ EN | Thuật ngữ VI | Định nghĩa ngắn |
|-------------|-------------|-----------------|
| Accounts Payable (AP) | Công nợ phải trả | Số tiền DN nợ người bán |
| Accounts Receivable (AR) | Công nợ phải thu | Số tiền khách hàng nợ DN |
| Days Payable Outstanding (DPO) | Kỳ thanh toán bình quân | Số ngày trả nợ nhà cung cấp |
| Days Sales Outstanding (DSO) | Kỳ thu tiền bình quân | Số ngày thu tiền khách |
| Days Inventory Outstanding (DIO) | Kỳ tồn kho bình quân | Số ngày tồn kho |
| Cash Conversion Cycle (CCC) | Chu kỳ tiền mặt | DSO + DIO - DPO |
| Cost of Goods Sold (COGS) | Giá vốn hàng bán | Chi phí trực tiếp sản xuất |
| Net Working Capital (NWC) | Vốn lưu động thuần | Current assets - current liabilities |
| Current Ratio | Hệ số thanh toán ngắn hạn | Current assets / Current liabilities |
| Quick Ratio | Hệ số thanh toán nhanh | (CA - Inventory) / CL |
| Inventory Turnover | Vòng quay hàng tồn kho | COGS / Average Inventory |
| Return on Assets (ROA) | Tỷ suất sinh lời trên tài sản | Net Income / Total Assets |
| Return on Equity (ROE) | Tỷ suất sinh lời trên vốn chủ | Net Income / Shareholders' Equity |
| Return on Invested Capital (ROIC) | Tỷ suất sinh lời trên vốn đầu tư | NOPAT / Invested Capital |
| Earnings Per Share (EPS) | Lãi trên cổ phiếu | Net Income / Shares outstanding |
| Price-to-Earnings (P/E) | Hệ số P/E | Market price / EPS |
| Enterprise Value (EV) | Giá trị doanh nghiệp | Market cap + debt - cash |
| EBITDA | Lợi nhuận trước lãi, thuế, khấu hao | EBIT + D&A |
| Free Cash Flow (FCF) | Dòng tiền tự do | Operating CF - Capex |
| Free Cash Flow to Equity (FCFE) | Dòng tiền về cho cổ đông | FCF - Net debt issued |
| Free Cash Flow to Firm (FCFF) | Dòng tiền về cho all capital holders | EBIT × (1-t) + D&A - ΔWC - Capex |
| Net Present Value (NPV) | Giá trị hiện tại ròng | Σ CFt / (1+r)^t |
| Internal Rate of Return (IRR) | Tỷ suất hoàn vốn nội bộ | r where NPV = 0 |
| Weighted Average Cost of Capital (WACC) | Chi phí sử dụng vốn bình quân | w_e × r_e + w_d × r_d × (1-t) |
| Cost of Equity (CAPM) | Chi phí vốn chủ sở hữu | r_f + β × (r_m - r_f) |
| Equity Risk Premium (ERP) | Phần bù rủi ro | r_m - r_f |
| Dividend Payout Ratio | Tỷ lệ chi trả cổ tức | Dividends / Net Income |
| Interest Coverage Ratio | Hệ số khả năng trả lãi | EBIT / Interest expense |
| Debt-to-Equity (D/E) | Tỷ lệ nợ/vốn | Total Debt / Total Equity |
| Altman Z-Score | Chỉ số Z | Bankruptcy prediction model |

---

## 5. Industry Data & Tools

### 5.1 Free Market Data

| Source | URL | Data Provided | Update |
|--------|-----|---------------|--------|
| Damodaran | stern.nyu.edu/adamodar | ERP, default spread, country risk | Monthly |
| IMF World Economic Outlook | imf.org | GDP, inflation, macro | Quarterly |
| World Bank | worldbank.org | Development indicators | Varies |
| VN Customs | customs.gov.vn | Trade data | Monthly |
| GSO Vietnam | gso.gov.vn | GDP, CPI, industry data | Monthly |

### 5.2 Damodaran Data Files

| File | Chủ đề | URL section |
|------|---------|------------|
| Implied ERP | Equity Risk Premium | New_Home_Page/spreadsh.htm |
| Default Spreads | Credit spreads by rating | New_Home_Page/spreadsh.htm |
| Country Risk Premium | Country risk by market | New_Home_Page/spreadsh.htm |
| Valuation Inputs | Historical data | New_Home_Page/spreadsh.htm |

### 5.3 Paid Tools (note for future)

| Tool | URL | Data | Access |
|------|-----|------|--------|
| Bloomberg | bloomberg.com | Market data, multiples | Terminal (subscription) |
| Refinitiv | refinitiv.com | Financial data | Subscription |
| S&P Capital IQ | capitaliq.com | Company data | Subscription |
| FactSet | factset.com | Financial data | Subscription |
| VBA | — | Excel automation | Local |

---

## 6. Research Tracer

> **Bounded Context Map** — từ Damodaran extraction, Layer 1 audit (2026-10-03)
> **Full audit:** [DAMODARAN_DOMAIN_AUDIT.md](./docs/excel/DAMODARAN_DOMAIN_AUDIT.md)
> **Domain extraction:** [DAMODARAN_DOMAIN_EXTRACTION.md](./docs/excel/DAMODARAN_DOMAIN_EXTRACTION.md)
> **Workflow vision:** [DAMODARAN_BUSINESS_WORKFLOWS_VISION.md](./docs/excel/DAMODARAN_BUSINESS_WORKFLOWS_VISION.md)
> **Gap analysis:** [DAMODARAN_CATALOG_GAP_ANALYSIS.md](./docs/excel/DAMODARAN_CATALOG_GAP_ANALYSIS.md)

### Bounded Context Map (14 BCs from Damodaran Excel)

| BC | Tên | Files | Source | Quality | Layer 2/3 Status |
|----|-----|-------|--------|---------|-------------------|
| BC-1 | Cost of Capital | wacccalc, ratings, oplease (MISSING) | Damodaran | ★★★★★ | ✅ DONE — entities + 3 UCs + WACCResult DTO |
| BC-2 | Capital Structure | levbeta, capstruo, capstru.xlsx | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-3 | Firm Valuation — FCFF | fcffst/2st/3st/gen/eva, fcffginzu.xlsx | Damodaran | ★★★★★ | ✅ DONE — entities + UC-DAMO-001 + ReconciliationService |
| BC-4 | Firm Valuation — FCFE | fcfest/2st/3st, fcfeginzu | Damodaran | ★★★★★ | ⚠️ PARTIAL — entity partial |
| BC-5 | Equity Valuation — DDM | ddmst/2st/3st, impliedprem, divginzu (MISSING) | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-6 | Relative Valuation | eqmult, firmmult | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-7 | Capital Budgeting | capbudg | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-8 | LBO & M&A | lboval, synergyvaluation, controlvalue (MISSING) | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-9 | Financial Options | optst, optlt, warrant, bstobin (MISSING) | Damodaran | ★★★★★ | ✅ DONE — entities + UC-DAMO-005 |
| BC-10 | Real Options | expand, delay, abandon, flexval, natres, project | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-11 | Risk & Beta | risk | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-12 | Credit Risk & Distress | equity, distress (MISSING) | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-13 | Duration & Macro | macrodur | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-14 | Dividend Policy | dividends, buybacks (MISSING) | Damodaran | ★★★★★ | ⬜ PENDING |
| BC-15 | Private Firm Valuation | liqdisc (MISSING), pvtdiscrate (MISSING), minoritydiscount (MISSING) | Damodaran | ★★★★☆ | ⬜ BLOCKED (P0 download) |

> **Layer 2/3 deliverable coverage:** 3 BCs ✅ DONE (BC-1/3/9), 1 BC ⚠️ PARTIAL (BC-4), 10 BCs ⬜ PENDING.

### Formula Gap Status (vs FormulaCatalog #1-521)

| Gap Category | Count | Priority Gaps |
|-------------|-------|--------------|
| G-01–G-05 | 5 | MV_Debt, SyntheticRating, DDB Dep, DepTaxShield, EquityGrowth |
| G-06–G-12 | 7 | Risk-free rate, BetaUnlever, CountryRisk, WACC schedule, etc. |
| G-13–G-20 | 8 | EVA_PV, CumWACC, CapInv, NormalizeEBIT, FCFFneg, FCFFginzu, ImpliedERP, RevenueGrowth |
| G-21–G-36 | 16 | EquityValuation, RevenueGrowth, CapExStable, DebtSchedule, FCFFAdj, FCFEAdj, OptimalCap, WACCcurve, etc. |
| G-37–G-49 | 13 | Options + Real Options |
| G-50–G-62 | 13 | Merton, CreditRisk, Volatility, CountryLambda, VaR, Duration |
| G-63–G-75 | 13 | Dividend + Capital Structure |

**Total gaps: 75** → Range proposed: #522-640 in FormulaCatalog

### Missing Reference Entities

| REF | Entity | Used In | Status |
|-----|--------|---------|--------|
| REF-01 | IndustryBetaRepository | BC-1, BC-2 | ✅ 97 industries in wacccalc.xls |
| REF-02 | CountryERPRepository | BC-1, BC-3 | ✅ 228 countries in fcffginzu.xlsx |
| REF-03 | DefaultSpreadRepository | BC-1 | ✅ 15 bands in ratings.xls |
| REF-04 | VolatilityReference | BC-9 | ⚠️ 97 industries in optlt.xls |
| REF-05 | DurationBySIC | BC-13 | ✅ 6 SIC groups in macrodur.xls |

### Domain Research Pipeline

```
Layer 1 (uk-doc):         ✅ DONE — BC map + source quality + gaps documented
Layer 2 (uk-business):    ✅ DONE — BC entity/VO/service extracted (BC-1/3/4/9)
Layer 3 (uk-business):    ✅ DONE — Audit + Use Cases + DTOs + Rules + Handoff
Layer 4 (uk-design):      PENDING — BC → Screen → Workflow
Layer 5 (uk-code-*):      PENDING — Domain → API → Screen implementation
```

**Layer 2 artifacts:**
- `skills/uk-business/domain/damodaran-bc-domain.md` — entity/VO/enum/service (BC-1/3/4/9)
- `skills/uk-business/domain/damodaran-research-plan.md` — metrics matrix + source inventory
- `skills/uk-business/domain/damodaran-research-evidence.md` — 14 evidence citations (C1-C14)

**Layer 3 artifacts:**
- `skills/uk-business/domain/damodaran-domain-audit.md` — Steps 2–7

### Key Reconciliation Relationships (BC-3 ↔ BC-1 ↔ BC-4)

| Method A | Method B | Cross-check | Invariant | File |
|----------|----------|-------------|----------|------|
| FCFF EV | EVA EV | FCFF↔EVA must equal | INV-REC-001 | fcffeva.xls |
| EVA EV | FCFE Equity EV | EVA↔FCFE via debt | INV-REC-002 | fcffeva.xls |
| FCFF EV | ΣPV(FCFE) | FCFF↔FCFE (via net debt) | INV-REC-003 | fcffvsfcfe.xls (MISSING) |
| DDM Price | Market Price | Intrinsic vs market | — | ddmst.xls |
| Merton Equity | Market Equity | Model vs market | — | equity.xls |
| Implied ERP | Historical ERP | Cross-check | — | implprem.xls |

> **Critical invariant:** `|FCFF_EV - EVA_EV| / FCFF_EV < 1%` — ReconciliationService enforces this.

### Next Priority Downloads (for uk-doc to complete)

```
P0: liqdisc.xls, pvtdiscrate.xls, minoritydiscount.xls  (→ unblock BC-15)
P1: oplease.xls, evavaln.xls, R&DConv.xls, cpxest.xls
P2: fcffvsfcfe.xls, divginzu.xls, buybacks.xls
P3: bstobin.xls, controlvalue.xls, distress.xls
```

**BC-15 unblocked after P0 downloads.**

> Theo dõi tài liệu đã dùng cho mỗi màn hình / nghiệp vụ.

| Screen | Metric | Academic | Excel (Damodaran) | Vietnamese | User | Status |
|--------|--------|----------|------------------|-----------|------|--------|
| *Chưa có* | — | — | — | — | — | — |

**Layer 2 tracking (BC-based):**

| BC | Bounded Context | Research | Entity | Use Case | DTO | Status |
|----|----------------|----------|--------|----------|-----|--------|
| BC-1 | Cost of Capital | ✅ C5-C7 | ✅ | ✅ UC-DAMO-002/003/004 | ✅ WACCResult | ✅ DONE |
| BC-3 | Firm Valuation — FCFF | ✅ C1-C4 | ✅ | ✅ UC-DAMO-001 | ✅ FCFFValuationResult | ✅ DONE |
| BC-4 | Firm Valuation — FCFE | ✅ C1 | ⚠️ partial | ✅ UC-DAMO-001 | — | ⚠️ PARTIAL |
| BC-9 | Financial Options | ✅ C9-C10 | ✅ | ✅ UC-DAMO-005 | — | ✅ DONE |
| Reconciliation | FCFF↔EVA | ✅ E11 | ✅ | ✅ UC-DAMO-005 | ✅ ReconciliationResult | ✅ DONE |

**Cách update:** Sau khi hoàn thành research cho một màn, cập nhật bảng này:
- Screen: mã màn (ví dụ: ACC-005)
- Metric: chỉ số tài chính đã research
- Academic: nguồn academic đã dùng
- Excel: file Damodaran đã đọc
- Vietnamese: Thông tư/VAS đã tham khảo
- User: ngày interview đã thực hiện
- Status: PENDING (đang research) / DONE (hoàn thành)

---

## 7. User Interviews

> Lưu trữ kết quả interview với người dùng thực.

| Date | Participant | Role | Company | Topic | Key Findings | Notes |
|------|-------------|------|---------|-------|-------------|-------|
| *Chưa có* | — | — | — | — | — | — |

**Lưu trữ:** Mỗi interview lưu thành file riêng:
`.claude/archive/user-interviews/{YYYY-MM-DD}_{participant}_{topic}.md`

**Template:** Xem `uk-business/SKILL.md` → Step 1 → Vòng 1 → User Interview Notes Template

---

## 8. How to Use This Catalog

### Khi cần research một chỉ số tài chính mới:

```
1. Đọc doc-catalog.md này
   → Tìm Damodaran file phù hợp (Tier 1 trước)

2. Mở damodaran_financial_excel_catalog.md
   → Copy URL của file cần tải
   → Download vào .claude/archive/docs/ui-excel/

3. Đọc Excel theo methodology:
   Bước 1: Đọc README/Overview sheet
   Bước 2: Trace formula chain (OUTPUT → INPUT)
   Bước 3: Extract key formulas
   Bước 4: Identify assumptions
   Bước 5: Extract business rules

4. Cross-check với:
   - CFA Curriculum (definition)
   - Vietnamese standard (nếu có)
   - User interview (thực tế bên user)

5. Viết research-evidence.md với citation
```

### Khi cần hướng dẫn tải tài liệu:

```
1. Damodaran Excel:
   → URL: pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm
   → Click file name → browser download
   → Lưu vào ui-excel/

2. CFA Curriculum:
   → https://www.cfainstitute.org/en/level-ii
   → Cần subscription

3. Vietnamese standards:
   → https://mof.gov.vn
   → Tìm "Chuẩn mực kế toán"
   → Download PDF

4. Academic papers:
   → scholar.google.com → tìm topic
   → Download PDF (open access)
   → Lưu vào academic/
```

### Danh sách folder hiện có

```
.claude/archive/
├── doc-catalog.md          ← (file này)
├── docs/
│   ├── academic/           ← Academic papers (PDF)
│   ├── excel/
│   │   └── damodaran/
│   │       ├── cfspread.htm
│   │       ├── eqspread.htm
│   │       └── README.md
│   │   └── ui-excel/
│   │       └── damodaran_financial_excel_catalog.md
│   └── vietnamese/
│       ├── vas/
│       └── thong_tu/
├── user-interviews/        ← Interview notes (MD)
└── history/               ← Archived decisions
```

---

## 9. Maintenance

### Cập nhật định kỳ

| Task | Frequency | Owner |
|------|-----------|-------|
| Kiểm tra link Damodaran còn sống | Monthly | uk-doc |
| Cập nhật Vietnamese standards | Khi có thông tư mới | uk-doc |
| Thêm academic paper mới | Khi tìm được | uk-doc |
| Update Research Tracer | Sau mỗi research | uk-business |

### Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-10-03 | Initial catalog |
