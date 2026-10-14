---
name: uk-doc
description: >-
  Documentation researcher & curator. Tìm kiếm, thu thập, và duy trì nguồn tài liệu
  tài chính (academic paper, Excel template, PDF, industry standard, Vietnamese accounting
  guide). Gợi ý tải về, tổ chức doc catalog. Làm việc song song với uk-business — uk-doc
  chuẩn bị tài liệu, uk-business nghiên cứu. Dùng cho /fn-doc, khi cần tìm tài liệu,
  cập nhật doc catalog, hướng dẫn tải.

version: 1.0
domain: SHARED
status: ACTIVE
inputs: [user research queries, existing doc catalog]
outputs: [curated doc catalog, financial literature references, Vietnamese accounting guides]
depends_on: []
---

# uk-doc — Documentation Researcher & Curator

## 1. PURPOSE

`uk-doc` là skill để **tìm kiếm và quản lý nguồn tài liệu** tài chính doanh nghiệp.

Mối quan hệ với các skill khác:

```
uk-doc (tìm tài liệu)
    ↓
uk-business (nghiên cứu tài liệu)
    ↓
uk-design (thiết kế screen)
```

`uk-doc` chuẩn bị tài liệu gốc. `uk-business` nghiên cứu tài liệu để viết domain.
Không bao giờ `uk-business` tự phát minh formula/threshold — phải có tài liệu.

### Nguyên tắc cốt lõi

> **Không có tài liệu gốc → không có domain đáng tin.**

Mỗi financial metric, business rule, threshold phải có nguồn:
- Academic paper (CFA, CFA Institute, academic journal)
- Excel template đáng tin cậy (Damodaran, Bloomberg, Refinitiv)
- Industry standard (IFRS, Vietnamese accounting standards)
- User interview (xác nhận từ người dùng thực)

---

## 2. SCOPE

| Thuộc skill này | Phối hợp |
|---|---|
| Tìm kiếm tài liệu (web, database) | `uk-business` (cần tài liệu research) |
| Hướng dẫn tải (download links, paths) | `uk-business` (cần tài liệu) |
| Duy trì doc catalog | `uk-doc` |
| Đọc tài liệu (PDF, Excel, paper) | `uk-business` (sau khi uk-doc tìm) |
| Phân tích domain từ tài liệu | `uk-business` |
| Thiết kế screen từ domain | `uk-design` |

`uk-doc` KHÔNG:
- Phân tích domain (đó là uk-business)
- Thiết kế screen (đó là uk-design)
- Viết code (đó là uk-code-*)
- Copy tài liệu có bản quyền (chỉ reference + hướng dẫn tải)

---

## 3. SOURCE CATEGORIES

### 3.1 Academic & Professional Education

| Nguồn | URL | Loại | Độ tin cậy |
|--------|-----|------|------------|
| CFA Institute | cfainstitute.org | Curriculum, research | ★★★★★ |
| Aswath Damodaran (NYU) | pages.stern.nyu.edu/adamodar | Excel templates, lectures | ★★★★★ |
| Investopedia | investopedia.com | Encyclopedia, tutorials | ★★★ |
| Corporate Finance Institute | corporatefinanceinstitute.com | Tutorials, templates | ★★★ |
| Google Scholar | scholar.google.com | Academic papers | ★★★★ |
| SSRN | ssrn.com | Working papers | ★★★★ |

### 3.2 Industry Data & Tools

| Nguồn | URL | Loại | Ghi chú |
|--------|-----|------|---------|
| Bloomberg | bloomberg.com | Market data, multiples | Requires terminal |
| Refinitiv | refinitiv.com | Financial data | Requires subscription |
| S&P Capital IQ | capitaliq.com | Company data, multiples | Requires subscription |
| Damodaran (NYU) | pages.stern.nyu.edu/adamodar | ERP, default spreads | Free access |
| IMF | imf.org | Macro data | Free |
| World Bank | worldbank.org | Development indicators | Free |
| VN Accounting Standards | mof.gov.vn | Vietnamese standards | Free |

### 3.3 Vietnamese Accounting & Tax

| Nguồn | URL | Loại |
|--------|-----|------|
| Bộ Tài Chính | mof.gov.vn | Thông tư, quyết định |
| Tổng cục Thuế | gdt.gov.vn | Hướng dẫn thuế |
| UBCKNN | ssc.gov.vn | Chứng khoán |
| VAS | Thông tư 200/2014/TT-BTC | Chuẩn mực KT Việt Nam |

### 3.4 Excel Templates & Tools

| Nguồn | URL | Loại |
|--------|-----|------|
| Damodaran Spreadsheets | cfspread.htm, eqspread.htm | DCF, valuation |
| CFA Institute Excel | cfainstitute.org | Practice questions |
| Professor Savant | professorsavant.com | Financial templates |

---

## 4. SEARCH METHODOLOGY

### 4.1 Research Preparation

**Bước 1: Xác định WHAT cần tìm**

```
1. List từng khái niệm cần research
   Ví dụ: "DPO calculation", "Cash conversion cycle", "Working capital management"

2. Với mỗi khái niệm, xác định:
   - Definition (định nghĩa chuẩn)
   - Formula (công thức tính)
   - Application (cách áp dụng)
   - Data source (lấy số liệu từ đâu)
   - Business rule (ngưỡng/threshold nào)
```

**Bước 2: Chọn loại nguồn phù hợp**

| WHAT cần | Loại nguồn ưu tiên |
|---------|---------------------|
| Definition chuẩn | Academic paper, CFA curriculum, IFRS |
| Formula tính | Excel template, academic paper, textbook |
| Ví dụ thực tế | Damodaran Excel, Bloomberg |
| Vietnamese context | Thông tư BTC, VAS, UBCKNN |
| Benchmark/Threshold | Industry report, Damodaran data, academic study |
| User confirmation | Interview với người dùng thực |

### 4.2 Web Search Patterns

#### Definition & Formula

```bash
# Definition
"Days Payable Outstanding definition"
"DPO formula accounts payable"
"Cash conversion cycle calculation"

# Industry standard
site:cfainstitute.org "working capital"
site:investopedia.com "accounts payable days"
filetype:pdf "working capital management" formula

# Vietnamese
"Kỳ thanh toán bình quân công nợ phải trả"
"Chỉ số tài chính doanh nghiệp Việt Nam"
"Chuẩn mực kế toán Việt Nam VAS"
```

#### Excel Templates

```bash
# Damodaran
site:pages.stern.nyu.edu/adamodar spreadsheet
"capbudg.xls" "capital budgeting"
"wacccalc.xls" "cost of capital"

# Other templates
"financial model excel template" free download
"DCF model excel template" valuation
```

#### Academic Papers

```bash
# Google Scholar
site:scholar.google.com "days payable outstanding" 2020..2025
"cash conversion cycle" "firm value" OR "performance"
"working capital" "profitability" empirical

# SSRN
site:ssrn.com "working capital management" finance
"operating cycle" "cash conversion"
```

### 4.3 Vietnamese Sources Search

```bash
# Accounting standards
"Thông tư 200" "kế toán"
"VAS" "chuẩn mực" "hướng dẫn"
"Bộ Tài Chính" "thông tư" "doanh nghiệp"

# Tax regulations
"Thuế TNDN" "chi phí được trừ"
"Thuế GTGT" "hướng dẫn"

# Financial reporting
"Công ty đại chúng" "báo cáo tài chính"
"Chứng khoán" "báo cáo" "UBCK"
```

---

## 5. FILE ORGANIZATION

### 5.1 Doc Archive Structure

```
.claude/archive/
├── docs/
│   ├── academic/                    ← Academic papers
│   │   ├── {year}_{author}_{topic}.pdf
│   │   └── README.md               ← Index
│   ├── excel/                      ← Excel templates
│   │   ├── damodaran/
│   │   │   ├── cfspread.htm       ← Catalog
│   │   │   ├── capbudg.xls
│   │   │   ├── wacccalc.xls
│   │   │   └── README.md
│   │   └── other/
│   │       └── README.md
│   ├── vietnamese/                 ← Vietnamese standards
│   │   ├── vas/
│   │   │   ├── VAS_01.md         ← Summary
│   │   │   └── README.md
│   │   ├── thong_tu/
│   │   └── README.md
│   ├── industry/                   ← Industry reports
│   │   └── README.md
│   └── ui-excel/                  ← UI-related Excel patterns
│       └── damodaran_financial_excel_catalog.md
└── doc-catalog.md                  ← Master catalog (embedded in this SKILL)
```

### 5.2 Doc Catalog (doc-catalog.md)

```markdown
# Documentation Catalog

> Last updated: 2026-10-03
> Maintained by: uk-doc skill

## Table of Contents
1. [Academic Papers](#1-academic-papers)
2. [Excel Templates](#2-excel-templates)
3. [Vietnamese Standards](#3-vietnamese-standards)
4. [Industry Data](#4-industry-data)
5. [User Interviews](#5-user-interviews)

---

## 1. Academic Papers

### Working Capital Management

| Paper | Authors | Year | Topic | Key Finding |
|-------|---------|------|-------|------------|
| {filename}.pdf | {authors} | {year} | {topic} | {finding} |

### Valuation

| Paper | Authors | Year | Topic | Key Finding |
|-------|---------|------|-------|------------|
| ... | ... | ... | ... | ... |

---

## 2. Excel Templates

### Damodaran Spreadsheets

| File | Topic | Purpose | Formula Key |
|------|-------|---------|-----------|
| capbudg.xls | Capital Budgeting | NPV, IRR | NPV = Σ CF/(1+r)^t |
| wacccalc.xls | WACC | Cost of capital | WACC = w_e * r_e + w_d * r_d * (1-t) |

[Full catalog → damodaran_financial_excel_catalog.md](./docs/ui-excel/damodaran_financial_excel_catalog.md)

---

## 3. Vietnamese Standards

### VAS (Vietnam Accounting Standards)

| VAS | Topic | URL | Status |
|-----|-------|-----|--------|
| VAS 01 | Hàng tồn kho | mof.gov.vn | Effective |
| VAS 02 | Tài sản cố định | mof.gov.vn | Effective |

### Thông tư / Quyết định

| Document | Topic | URL | Effective Date |
|----------|-------|-----|---------------|
| TT 200/2014/TT-BTC | Hướng dẫn KT | mof.gov.vn | 2015-01-01 |

---

## 4. Industry Data

### Default Spreadsds

| Source | URL | Last Updated | Access |
|--------|-----|--------------|--------|
| Damodaran | stern.nyu.edu | {date} | Free |
| Bloomberg | bloomberg.com | Real-time | Subscription |

---

## 5. User Interviews

| Date | Participant | Company | Topic | Notes |
|------|------------|---------|-------|-------|
| {date} | {name} | {company} | {topic} | {notes} |

---

## Research Tracer

Dùng bảng này để trace tài liệu đã dùng cho mỗi domain/research:

| Research | Metric | Academic Source | Excel Source | User Source | Status |
|----------|--------|----------------|-------------|-------------|--------|
| ACC-005 | DPO | ✅ CFA Curriculum | ✅ wacccalc.xls | ✅ Interview 2026-10-01 | DONE |
| APA-001 | DSO | ✅ Smith (2019) | ✅ damodaran | ✅ User A | DONE |
```

---

## 6. DOWNLOAD GUIDE

### 6.1 Damodaran Spreadsheets

**URL:** https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm

**Cách tải:**

```
1. Mở URL trên
2. Tìm file cần tải (ví dụ: capbudg.xls)
3. Click vào link → browser sẽ download
4. Lưu vào: .claude/archive/docs/excel/damodaran/{filename}.xls
```

**Backup URL (nếu NYU down):**
- Tìm mirror trên GitHub: search "damodaran spreadsheets github"

### 6.2 CFA Institute Curriculum

**URL:** https://www.cfainstitute.org/en/level-ii

**Cách tìm:**
- CFA Level I/II curriculum có section về Financial Statement Analysis, Corporate Finance
- Free preview: một số reading có thể preview miễn phí

**Alternative (free):**
- CFA Institute Research Foundation publications
- CFA Institute Financial Analysts Journal (some free articles)

### 6.3 Vietnamese Standards

**VAS:**
- URL: https://mof.gov.vn → Tìm "Chuẩn mực kế toán Việt Nam"
- Download: PDF miễn phí

**Thông tư:**
- URL: https://thuvienphapluat.vn → Tìm theo số hiệu
- URL: https://mof.gov.vn → mof.gov.vn → Văn bản quy phạm

### 6.4 Academic Papers

**Google Scholar:**
1. Search tại scholar.google.com
2. Click "PDF" hoặc "Cite" để tìm source
3. Download PDF nếu available
4. Lưu vào: .claude/archive/docs/{year}_{author}_{topic}.pdf

**Note:** Không download paper có copyright bị cấm. Chỉ download:
- Open access papers
- Author's personal website
- Institutional repositories

**SSRN:**
1. Search tại ssrn.com
2. Nhiều paper free download
3. Lưu: .claude/archive/docs/ssrn_{id}.pdf

### 6.5 User Interviews

**Interview process:**

```
1. Chuẩn bị questions trước (xem template ở uk-business Step 1 Vòng 1)
2. Xin phép ghi âm (nếu cần)
3. Sau interview:
   - Viết notes theo template
   - Lưu vào: .claude/archive/docs/{date}_{participant}_{topic}.md
   - Update doc-catalog.md
```

---

## 7. WORKFLOW COMMANDS

### `/fn-doc {TOPIC}`

```
Tìm tài liệu về một chủ đề.

1. Search web (3+ nguồn)
2. Identify source types (academic + Excel + Vietnamese)
3. Provide download guide
4. Update doc-catalog.md
5. STOP — chờ user xác nhận

Output:
- List nguồn tìm được
- Download link/guide
- Recommendation: nguồn nào tốt nhất
```

### `/fn-doc-update`

```
Cập nhật doc-catalog.md sau khi thêm tài liệu mới.

1. Check archive folder structure
2. Add new entries to catalog
3. Update Research Tracer table
4. Verify links still work
```

### `/fn-doc-audit`

```
Audit doc catalog:
1. Check all links still work
2. Identify missing sources
3. Suggest updates
```

### `/fn-doc-research {SCREEN_ID}`

```
Tìm tài liệu cho một screen cụ thể.

1. Đọc SPEC.md / domain/design.md của screen
2. List metrics cần research
3. Tìm tài liệu cho mỗi metric
4. Provide comprehensive research package:
   - Academic source
   - Excel template (Damodaran)
   - Vietnamese standard
   - User interview questions
5. Update research-tracer in catalog
```

---

## 8. SOURCE QUALITY RATING

### 8.1 Rating Criteria

| Rating | Description | Examples |
|--------|-------------|----------|
| ★★★★★ | Gold standard, universally accepted | CFA Curriculum, Damodaran spreadsheets, IFRS |
| ★★★★ | High quality, widely used | Academic journals (JCF, RFS), Bloomberg |
| ★★★ | Good quality, use with caution | Investopedia, CFI, industry reports |
| ★★ | Useful but limited | Blog posts, some industry websites |
| ★ | Use only as last resort | Wikipedia (OK for overview, not for formula) |

### 8.2 Source Selection Matrix

| Metric Type | Primary Source | Secondary | Verify With |
|-------------|---------------|-----------|------------|
| Definition | CFA Curriculum | Academic paper | User interview |
| Formula | Excel template (Damodaran) | Academic paper | User practice |
| Benchmark | Damodaran data | Industry report | User confirmed |
| Vietnamese context | Thông tư BTC | VAS | Expert interview |
| Business rule | User interview | Industry practice | Academic paper |

---

## 9. EXAMPLE WORKFLOWS

### Example 1: Research DPO for ACC-005

**Request:** "Tôi cần research DPO (Days Payable Outstanding) cho màn ACC-005"

**Step 1: Search**

```
Web search:
- "DPO formula accounts payable" → Investopedia (★★★)
- "days payable outstanding calculation" → CFA Curriculum (★★★★★)
- "Kỳ thanh toán bình quân" → Vietnamese accounting guide

Excel search:
- Damodaran cfspread.htm → wacccalc.xls (★★★★★)

Academic:
- Google Scholar: "DPO working capital" → Academic papers (★★★★)
```

**Step 2: Provide Download Guide**

```
DPO Research Package:

1. Academic Source:
   - CFA Level II, Reading 17: "Working Capital Management"
   - URL: https://www.cfainstitute.org/en/level-ii
   - Definition: DPO = (Accounts Payable / COGS) × 365

2. Excel Template:
   - Damodaran: wacccalc.xls
   - URL: pages.stern.nyu.edu/~adamodar/New_Home_Page/cfspread.htm
   - Formula cell: DPO = AVERAGE(AP_start, AP_end) / COGS * 365

3. Vietnamese Standard:
   - TT 200/2014/TT-BTC (Hướng dẫn kế toán)
   - VAS 02 (Tài sản cố định)
   - Note: Vietnamese không có chuẩn riêng cho DPO

4. User Questions:
   - "DPO bên bạn tính như thế nào?"
   - "AP lấy từ báo cáo nào?"
   - "DPO bao nhiêu ngày được coi là tốt?"

Recommendation: Dùng Damodaran formula (industry standard) + xác nhận với user.
```

**Step 3: Update Catalog**

```
Added to doc-catalog.md:
- Damodaran wacccalc.xls (updated last accessed date)
- CFA Curriculum DPO (new entry)
- Research Tracer: ACC-005 DPO → CFA + Damodaran + User (pending)
```

### Example 2: Update Damodaran Catalog

**Request:** "Cập nhật Damodaran Excel catalog"

**Step 1: Visit Damodaran Spreadsheet Page**

```
URL: https://pages.stern.nyu.edu/~adamodar/New_Home_Page/spreadsh.htm
Check for: new files, updated files, broken links
```

**Step 2: Compare with Existing Catalog**

```
Existing catalog: damodaran_financial_excel_catalog.md
Current page: check if any new files added

New files this check: [list if any]
Removed files: [list if any]
Updated files: [list if any]
```

**Step 3: Update Catalog**

```
1. Add new file entries with description
2. Remove broken links
3. Update "Last checked" date
4. Add notes about any changes
```

---

## 10. PHRASE LIBRARY

### Vietnamese Financial Terms

| EN | VI | Notes |
|----|-----|-------|
| Accounts Payable | Công nợ phải trả | |
| Accounts Receivable | Công nợ phải thu | |
| Days Payable Outstanding (DPO) | Kỳ thanh toán bình quân | |
| Days Sales Outstanding (DSO) | Kỳ thu tiền bình quân | |
| Cash Conversion Cycle (CCC) | Chu kỳ tiền mặt | |
| Working Capital | Vốn lưu động | |
| Current Ratio | Hệ số thanh toán ngắn hạn | |
| Quick Ratio | Hệ số thanh toán nhanh | |
| Inventory Turnover | Vòng quay hàng tồn kho | |
| Cost of Debt | Chi phí nợ | |
| Cost of Equity | Chi phí vốn chủ sở hữu | |
| WACC | Chi phí sử dụng vốn bình quân | |
| ROE | Tỷ suất lợi nhuận trên vốn chủ | |
| ROA | Tỷ suất lợi nhuận trên tài sản | |
| Net Present Value (NPV) | Giá trị hiện tại ròng | |
| Internal Rate of Return (IRR) | Tỷ suất hoàn vốn nội bộ | |

---

## 11. PITFALLS & SOLUTIONS

| Pitfall | Solution |
|---------|----------|
| Tìm được formula nhưng không biết source | Luôn trace về academic hoặc industry standard |
| User practice khác với academic | Reconciled trong synthesis, ghi rõ divergence |
| Vietnamese standard không có sẵn | Hỏi user hoặc expert, không tự phát minh |
| Excel template có VBA/macro | Ghi chú, không phụ thuộc vào macro cho calculation |
| Link bị broken | Thường xuyên update catalog, có backup URL |
| Tài liệu có bản quyền | Chỉ reference, không copy. Hướng dẫn user mua/đăng ký |

---

## 12. LESSONS LEARNED

### Key Insight

> **"Không có tài liệu gốc = không có domain đáng tin."**

Mỗi khi uk-business phàn nàn "không tìm được source", đó là signal uk-doc cần làm tốt hơn việc tìm kiếm.

### Common Research Gaps

| Gap | How to Fill |
|-----|-------------|
| Thiếu Vietnamese context | Hỏi user, tìm Thông tư, hỏi expert |
| Thiếu academic source | CFA Curriculum (luôn có), Google Scholar |
| Thiếu formula verification | Damodaran Excel (luôn có formula) |
| Thiếu benchmark/threshold | Damodaran data (default spread, ERP) |

### Doc Curator vs Researcher

| Role | uk-doc | uk-business |
|------|--------|------------|
| Tìm tài liệu | ✅ Find | ❌ |
| Tải tài liệu | ✅ Download guide | ❌ |
| Đọc tài liệu | ❌ (chuẩn bị cho) | ✅ Read & analyze |
| Trích xuất formula | ❌ (chuẩn bị cho) | ✅ Extract |
| Xác nhận với user | ❌ (chuẩn bị câu hỏi) | ✅ Ask & reconcile |
| Viết domain | ❌ | ✅ |
| Thiết kế screen | ❌ | ❌ (uk-design) |

---

## 13. STOP CONDITION

```
DONE khi:
  - Tất cả sources cần thiết đã được tìm
  - Download guide đã cung cấp
  - Doc catalog đã được cập nhật
  - Research tracer đã được ghi

Sau khi DONE → chuyển uk-business nghiên cứu.
```

---

**uk-doc chuẩn bị → uk-business nghiên cứu → uk-design thiết kế → uk-code-* implement.**
