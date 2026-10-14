---
name: investment-architecture
description: >-
  Business architecture SoT: Domain → Business Concept → Entity Research → Entity Model →
  Data → Calculation → Analytics → API → Screen Mapping. Dùng khi task hỏi về nghiệp vụ,
  domain, entity, quan hệ/lifecycle, business rule, data model, công thức tài chính,
  analytics, API contract, hoặc mapping domain→screen. KHÔNG dùng cho UI layout/CSS/
  component/responsive/viewport — các việc đó thuộc `uk-design`.
version: 2.0
domain: SHARED
status: ACTIVE
inputs: []
outputs: [Business architecture artifacts (Domain, Business Concept, Entity, Data, Calculation, Analytics, API, Screen Mapping)]
depends_on: []
---

# investment-architecture — Business & Analytics Architecture SoT

## 1. SCOPE

| Thuộc skill này | Không thuộc skill này |
|---|---|
| Domain / business concept | UI layout · CSS · spacing · color |
| Entity research · modeling · lifecycle | Component · visual hierarchy |
| Business rules · source of truth | Responsive · viewport |
| Data model · persistence intent | UI implementation · UI QA |
| Calculation model (CAGR, XIRR, TWR, MWR, VaR…) | Screen architecture (S1–S12) |
| Analytics model (Performance, Risk, CAPM, MPT) | |
| API contract · domain→screen mapping | |

**Không được dùng Screen làm nguồn gốc để suy ra business model.**

## 2. PRECEDENCE

```text
USER MESSAGE
    ↓
LAW.md / active project rules
    ↓
investment-architecture          (business/architecture)
    ↓
uk-design                        (UI/screen presentation)
    ↓
path-scoped backend rules        (fn-be-python-ddd.md · fn-formula.md)
    ↓
existing project docs            (.claude/screens/**)
    ↓
archive/                         REFERENCE ONLY — never overrides
```

Xung đột → **không tự chọn âm thầm**: ghi evidence → chỉ ra nguồn nào là SoT → đề xuất resolution.

## 3. CANONICAL FLOW

```text
DOMAIN → BUSINESS CONCEPT → ENTITY RESEARCH → ENTITY MODEL
       → BUSINESS RULES → DATA → CALCULATION → ANALYTICS → API
       → SCREEN MAPPING  ──(handoff)──▶ uk-design
```

Ba luật cứng:

```text
CẤM  SCREEN      → ENTITY            (UI không sinh ra business object)
CẤM  DATABASE    → ENTITY            (schema không định nghĩa entity)
CẤM  CALCULATION → ENTITY            (metric không tự thành entity)
BẮT  DOMAIN → ENTITY RESEARCH → ENTITY MODEL là bước bắt buộc
```

Một metric chỉ có **một** canonical definition và **một** source of truth.

## 3B. INPUT → CALCULATION → OUTPUT (mandatory for every financial metric)

> **Đây là bước Bắt BUộC cho mọi financial calculation.** Không bỏ qua. Không tóm tắt.

```
RAW DATA (Accounting / Financial Statement)
    ↓ NORMALIZATION
NORMALIZED INPUT
    ↓ ADJUSTMENT
ADJUSTED INPUT
    ↓ FORMULA
INTERMEDIATE CALCULATION
    ↓ FORMULA
OUTPUT (Analytics / Screen KPI)
    ↓ PROVENANCE
SOURCE TRACEABILITY
```

**Every material financial calculation MUST identify all 7 steps:**

| Step | Question | Example |
|---|---|---|
| 1. RAW DATA | Data nằm ở đâu trong financial statement? | EBIT from Income Statement |
| 2. NORMALIZATION | Cần biến đổi gì trước khi dùng? | EBIT = Revenue − Operating Expenses |
| 3. ADJUSTMENT | Có adjustment nào (one-off, extraordinary, non-cash)? | Add back D&A, subtract CapEx |
| 4. FORMULA | Công thức chuẩn ở đâu? | Damodaran wacccalc.xls Row X |
| 5. INTERMEDIATE CALC | Kết quả trung gian nào là đầu vào tiếp? | NOPAT = EBIT × (1 − Tax) |
| 6. OUTPUT | Kết quả cuối là gì? | WACC, ROIC, EVA |
| 7. PROVENANCE | Nguồn gốc của từng bước? | Cell reference, sheet name, file |

**Tại sao bước này bắt buộc:**
- Agent khác phải trace được WACC về EBIT/Interest Expense/Risk-Free Rate
- Agent khác phải biết MV_Debt cần PV(Interest, Maturity, Kd) và đang MISSING
- Agent khác phải biết SyntheticRating có 2 lookup tables (15 bands mỗi)

**WACC chain (G-01..G-06, G-13..G-17):** xem `fn-formula.md` §WACC CHAIN.
**Damodaran verified mechanism chain (CM-01..CM-16):** xem `.claude/step1/06_DAMODARAN_REGISTRY.md` §8A.

**Operating Lease (CM-11 — verified):** PV(OperatingLease) = `=B_n/(1+r)^n` per year (years 1–5) + annuity for residual.
`capstru.xlsx` Operating leases C33: `=SUM(C27:C32)`. EBIT adjustment: `=D20+E7-C33/(5+D23)`.
`fcffginzu.xlsx` Operating lease converter C30: `=SUM(C24:C29)`. Three treatment options — BA decision required before WACC finalized:
- VAS (assumed): rent = expense, no debt adjustment
- IFRS 16 (assumed): ROU + liability on balance sheet
- Damodaran: analytical debt adjustment only (PV added to debt for WACC weights)
See `fn-formula.md` §Operating Lease Three-Layer Reconciliation.

**New verified mechanisms from Damodaran Excel (2026-10-05):**

| CM-ID | Mechanism | Evidence | Status |
|---|---|---|---|
| CM-01 | Data Table Optimal CS (10 D/C scenarios) | `capstru.xlsx` Optimal CS — 2 parallel data tables | ✅ VERIFIED |
| CM-02 | Iteration / Circular Reference | `capstru.xlsx` Inputs B5 note: *"check the iteration box"* | ✅ VERIFIED |
| CM-03 | Synthetic Rating (3 firm-type variants) | `capstru.xlsx` Default Spreads A15:D29, A34:D48, A52:D66 | ✅ VERIFIED |
| CM-04 | ICR = EBIT/Interest | `capstru.xlsx` Default Spreads D7: `=IF(F4>0,F3/F4,10000000)` | ✅ VERIFIED |
| CM-05 | Operating Lease PV conversion | `capstru.xlsx` Operating leases C33 + `fcffginzu.xlsx` C30 | ✅ VERIFIED |
| CM-06 | Hamada Beta Re-levering | `capstru.xlsx` Optimal CS B50: `=β_U×(1+D/E×(1−t))` | ✅ VERIFIED |
| CM-07 | Two-stage WACC (high growth + stable) | `fcffginzu.xlsx` Cost of capital worksheet | ✅ VERIFIED |
| CM-08 | Interest Deduction Constraint (163j) | `capstru.xlsx` Inputs B30-B32 + Optimal CS rows 67-68 | ✅ VERIFIED |
| CM-09 | Weighted ERP (multinational) | `fcffginzu.xlsx` Cost of capital K5: `=IF(J5=0,0,I5*J5)` | ✅ VERIFIED |
| CM-10 | Black-Scholes Merton (d1/d2/NORMSDIST) | `fcffginzu.xlsx` Option Value sheet (24 formulas) | ✅ VERIFIED |
| CM-11 | Operating Lease PV → Debt | `capstru.xlsx` + `fcffsimpleginzu.xlsx` PV conversion | ✅ VERIFIED |
| CM-12 | R&D Converter | `fcffginzu.xlsx` R&D converter sheet | ⚠️ PARTIAL |
| CM-13 | Weighted ERP by country | `wacccalc.xls` Country ERP sheet (158 rows × 6 cols = 882 cells, 144 countries + 11 regional summaries) + `fcffginzu.xlsx` Cost of capital | ✅ VERIFIED |
| CM-14 | Binomial Default Probability Lattice | `fcffsimpleginzu.xlsx` Failure Rate worksheet (110 formulas, 10-year cascade) | ✅ VERIFIED |
| CM-15 | Two-stage WACC | `fcffginzu.xlsx` Cost of capital + `capstru.xlsx` Optimal CS | ✅ VERIFIED |
| CM-16 | EPV + DCF Hybrid | `fcffsimpleginzu.xlsx` Valuation output | ⚠️ PARTIAL |
| CM-17 | Multi-Business Beta Blend | `wacccalc.xls` Cost of Capital H38:L68: Revenue-weighted β_U across business segments | ✅ VERIFIED |
| CM-18 | Operating Countries ERP | `wacccalc.xls` Cost of Capital H2:L22: Revenue-weighted ERP across operating countries | ✅ VERIFIED |
| CM-19 | Operating Regions ERP | `wacccalc.xls` Cost of Capital H24:L35: 9 regions with revenue weights | ✅ VERIFIED |
| CM-20 | Synthetic Rating — Large Mfg | `wacccalc.xls` Synthetic Rating A18:D33: 15 ICR bands, spreads 0.004–0.12 | ✅ VERIFIED |
| CM-21 | Synthetic Rating — Small/Risky | `wacccalc.xls` Synthetic Rating A38:D52: 15 ICR bands, spreads 0.004–0.12 | ✅ VERIFIED |
| CM-22 | Operating Lease PV (wacccalc) | `wacccalc.xls` Operating Lease Converter: PV = `CF/(1+r)^n` per year + annuity for residual | ✅ VERIFIED |
| CM-23 | Global Industry Averages | `wacccalc.xls` Global Industry Averages: 96 industries × 26 metrics (UnlevBeta, CostEquity, EV multiples, etc.) | ✅ VERIFIED |
| CM-24 | Country Risk & Taxes | `wacccalc.xls` Country Risk & Taxes: 161 countries + 10 regional summaries | ✅ VERIFIED |
| CM-25 | Macro Duration Regression | `macrodur.xls`: Annual (1984-2025) + Quarterly (166q×21v) + SIC Averages (393 codes × 8 metrics) | ✅ VERIFIED |

**Reference Data Inventory (RD-01..RD-25):** xem `fn-formula.md` §REFERENCE DATA INVENTORY.

**CountryERP count correction:** 144 countries (verified from `wacccalc.xls` Country ERP sheet, 158 rows including 11 regional summaries), NOT 228 or 192.

## 4. ROUTING — câu hỏi → nơi trả lời

| Task | Vào | Đọc |
|---|---|---|
| "Portfolio có những Entity nào?" | đây | `ARCHITECTURE.md` §6, §7, §9 |
| "Entity X này lifecycle thế nào?" | đây | `ARCHITECTURE.md` §11, §34 |
| "XIRR tính thế nào / định nghĩa chuẩn?" | đây | `ARCHITECTURE.md` §14, §17, §18 |
| "Data model của domain Y?" | đây | `ARCHITECTURE.md` §15, §16, §41 |
| "Analytics/risk/CAPM/MPT thuộc đâu?" | đây | `ARCHITECTURE.md` §19, §20, §43 |
| "API contract cho capability Z?" | đây | `ARCHITECTURE.md` §25 |
| "Domain này map sang màn nào?" | đây | `ARCHITECTURE.md` §21, §26, §44 |
| "Audit kiến trúc" | đây | `ARCHITECTURE.md` §30–§33 |
| "Sửa / làm đẹp / layout màn" | **`uk-design`** | — |
| "Chạy test / build / lint" | không skill nào | đọc `AGENTS.md` §Dev |

## 5. READ POLICY

```text
READ FIRST
  .claude/LAW.md            (precedence chung, phần MUST/MUST NOT)
  .claude/fn-formula.md     (chỉ khi chạm calculation/formula BE)

READ IF NEEDED
  ARCHITECTURE.md           theo đúng § trong bảng routing ở §4
  .claude/screens/{CTX}/{NNN}/{sec}/domain/design.md   (spec domain của 1 màn)
  .claude/screens/{CTX}/{NNN}/{sec}/entity/design.md   (spec entity của 1 màn)
  .claude/fn-be-python-ddd.md                          (chạm uk.core / fn.ctx)

DO NOT READ
  uk-design/RULES.md và toàn bộ section UI      (không liên quan business)
  .claude/archive/**                            trừ khi skill trỏ đúng 1 file tên
  toàn bộ .claude/screens/**                     (chỉ đọc domain/entity của màn đang làm)
  file code thay vì tài liệu domain/entity      (đọc code khi cần verify, không để sinh Entity)

HAND OFF TO
  uk-design           khi đã có API/Domain/Analytics/Screen Mapping và cần trình bày
  .claude/fn-formula.md   khi cần implement công thức vào FormulaCatalog
```

**Cascade-read guard:** mỗi lần định đọc file thứ 2 trở đi, hỏi *"file này có materially ảnh hưởng task hiện tại không?"* — không thì **STOP**, không đọc.

## 6. WORKFLOW (có stop condition)

```text
START
  ↓ CLASSIFY   task ở tầng nào? (domain/entity/data/calc/analytics/api/screen-mapping)
  ↓ READ       §4 routing → đúng 1 section của ARCHITECTURE.md
  ↓ DECIDE     đủ 16 câu hỏi §9 chưa?  chưa → ENTITY = NOT READY
  ↓ ACT        ghi vào .claude/screens/.../{domain,entity}/design.md (theo template §39/§40)
  ↓ VERIFY     checklist DoD đúng nhóm (§34/§35/§36/§37)
  ↓ STOP       báo cáo + nêu GAP/OPEN QUESTION.  KHÔNG tự sửa gap, KHÔNG handoff để code UI
```

**STOP — không đọc thêm, không audit thêm, không refactor thêm.** Chỉ tiếp tục khi user yêu cầu.
Phát hiện gap → ghi `evidence · impact · owner · recommended resolution` (§32) rồi **dừng**.

## 7. HANDOFF CONTRACT

```text
investment-architecture  ──(Domain/Entity/Data/Calculation/Analytics/API/Screen Mapping)──▶ uk-design
uk-design               ──(cần business meaning chưa rõ)──▶ investment-architecture
```

- `uk-design` **không** tự định nghĩa business meaning và **không** tự sinh Entity.
- skill này **không** tự thiết kế UI layout/CSS/component/viewport.
- Vấn đề chạm cả hai → **luôn** business trước, rồi mới presentation. Không đảo thứ tự.

## 8. TÀI LIỆU ĐẦU RA

Mỗi domain dùng `design.md` theo convention hiện hành của repo:

```text
.claude/screens/{CTX}/{NNN}/{section}/
├── domain/design.md      # template §39
├── entity/design.md      # template §40
└── (data|calculation|analytics|api)/design.md   # template §41–§43 — chỉ tạo khi thật cần
```

> **Lưu ý hướng:** thư mục lưu theo màn chỉ là **nơi lưu**, không phải nguồn gốc.
> `entity/design.md` **phải** trả lời từ Domain — không được suy ngược từ bảng DB hay từ UI.
