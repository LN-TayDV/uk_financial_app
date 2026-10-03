# Documentation Catalog

> **Master index** cho mọi nguồn tài liệu tài chính trong dự án uk.fn.
>
> **Maintained by:** uk-doc skill
> **Last updated:** 2026-10-03

---

## Table of Contents

1. [Quick Reference](#1-quick-reference)
2. [Excel Templates](#2-excel-templates)
3. [Academic Papers](#3-academic-papers)
4. [Vietnamese Standards](#4-vietnamese-standards)
5. [Industry Data & Tools](#5-industry-data--tools)
6. [Research Tracer](#6-research-tracer)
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

> Theo dõi tài liệu đã dùng cho mỗi màn hình / nghiệp vụ.

| Screen | Metric | Academic | Excel (Damodaran) | Vietnamese | User | Status |
|--------|--------|----------|------------------|-----------|------|--------|
| *Chưa có* | — | — | — | — | — | — |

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
