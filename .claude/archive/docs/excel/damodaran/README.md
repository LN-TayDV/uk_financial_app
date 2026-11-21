# Damodaran Spreadsheets — Local Archive

> **Source:** Aswath Damodaran, NYU Stern
> **URL:** https://pages.stern.nyu.edu/~adamodar/pc/
> **Downloaded:** 2026-10-03
> **Total:** 41 files (2.8 MB)

## Cách đọc Excel (Methodology)

### Bước 1: README / Overview sheet
- Tìm mục đích của model
- Tìm input cells (thường có màu xanh/đỏ)
- Tìm output cells (thường có màu đen đậm)
- Tìm assumption cells

### Bước 2: Trace Formula Chain
- Từ OUTPUT đi NGƯỢC về INPUT
- Mỗi cell = 1 step trong calculation
- Ghi lại: Cell → Formula → Meaning

### Bước 3: Extract Key Formulas
- Copy formula (không phải value)
- Ghi lại: `= cell reference + formula`
- Ví dụ: `DPO = AVERAGE(AP_start, AP_end) / COGS * 365`

### Bước 4: Identify Assumptions
- Tìm hardcoded values (thường nằm riêng)
- Tìm industry-specific assumptions
- Ghi lại: Assumption → Value → Rationale

### Bước 5: Extract Business Rules
- Tìm IF/THEN logic trong formula
- Tìm threshold/benchmark dùng trong model
- Ghi lại: Rule → Condition → Action

---

## File Index

### Tier 1 — Core (Dùng trước)

| File | Size | Chủ đề | Công thức chính |
|------|------|---------|-----------------|
| capbudg.xls | 32K | Capital Budgeting | NPV, IRR, PI, Payback |
| risk.xls | 40K | Risk / Beta | Beta = Cov(Ri,Rm)/Var(Rm) |
| levbeta.xls | 24K | Levered/Unlevered Beta | βL = βU × (1 + D/E × (1-t)) |
| ratings.xls | 48K | Credit Rating | Synthetic rating → Cost of debt |
| capstru.xlsx | 100K | Capital Structure | WACC, optimal D/E |
| capstruo.xls | 104K | Capital Structure (variant) | Operating income thay đổi theo rating |
| macrodur.xls | 272K | Duration | Duration tài sản, độ nhạy vĩ mô |
| dividends.xls | 92K | Dividend Policy | FCFE vs dividend payout |
| wacccalc.xls | 244K | WACC | WACC = w_e × r_e + w_d × r_d × (1-t) |
| implprem.xls | 36K | Implied ERP | Implied premium từ P/E |

### Tier 2 — DCF: FCFF Models

| File | Size | Chủ đề | Model Type |
|------|------|---------|-----------|
| fcffst.xls | 20K | FCFF Stable | One-stage DCF |
| fcff2st.xls | 48K | FCFF Two-stage | Two-stage DCF |
| fcff3st.xls | 36K | FCFF Three-stage | Three-stage DCF |
| fcffgen.xls | 68K | FCFF Generalized | Changing margins |
| fcffginzu.xlsx | 172K | FCFF Ginzu | Model đầy đủ |
| fcffsimpleginzu.xlsx | 284K | FCFF Simple Ginzu | Model đơn giản hơn |
| fcffginzulambda.xls | 212K | FCFF + Country Risk | Country-risk exposure |
| fcffneg.xls | 64K | FCFF (negative earnings) | High growth / earnings âm |
| fcffeva.xls | 40K | FCFF vs EVA | DCF ↔ EVA comparison |

### Tier 2 — DCF: FCFE Models

| File | Size | Chủ đề | Model Type |
|------|------|---------|-----------|
| fcfest.xls | 36K | FCFE Stable | One-stage |
| fcfe2st.xls | 28K | FCFE Two-stage | Two-stage |
| fcfe3st.xls | 44K | FCFE Three-stage | Three-stage |
| fcfeginzu.xls | 236K | FCFE Ginzu | FCFE + R&D + options |

### Tier 2 — DCF: DDM Models

| File | Size | Chủ đề | Model Type |
|------|------|---------|-----------|
| ddmst.xls | 16K | DDM Stable | One-stage |
| ddm2st.xls | 24K | DDM Two-stage | Two-stage |
| ddm3st.xls | 28K | DDM Three-stage | Three-stage |

### Tier 3 — Supporting Adjustments

| File | Size | Chủ đề | Adjustment |
|------|------|---------|-----------|
| evavaln.xls | 40K | EVA Valuation | Three-stage + projected EVA |
| eqmult.xls | 60K | Equity Multiples | P/E, P/B, P/S |
| firmmult.xls | 48K | Firm Multiples | EV/EBITDA, EV/Sales |

### Tier 4 — M&A / Acquisitions

| File | Size | Chủ đề |
|------|------|--------|
| lboval.xls | 44K | Leveraged Buyout |
| synergyvaluation.xls | 24K | Synergy Value |

### Tier 4 — Options

| File | Size | Chủ đề |
|------|------|--------|
| optst.xls | 28K | Short-term options |
| optlt.xls | 44K | Long-term options |
| warrant.xls | 28K | Warrants / diluted options |

### Tier 4 — Real Options

| File | Size | Chủ đề |
|------|------|--------|
| expand.xls | 16K | Option to Expand |
| delay.xls | 12K | Option to Delay |
| abandon.xls | 16K | Option to Abandon |
| flexval.xls | 20K | Financial Flexibility |
| equity.xls | 60K | Equity as an Option |
| natres.xls | 20K | Natural Resource valuation |
| project.xls | 16K | Patent / Product option |

---

## Source URLs

```
Base: https://pages.stern.nyu.edu/~adamodar/pc/
```

Mỗi file: `{base}/{filename}.xls` hoặc `.xlsx`

## Missing Files (4)

4 files từ catalog gốc không tìm được trên server mới:
- `oplease.xls` — Operating Lease → Debt equivalent
- `cpxest.xls` — Capex Estimation
- `impliedROC&ROE.xls` — Implied ROC/ROE
- `GrossvsNet.xls` — Gross vs Net Debt

Có thể đã được gộp vào files khác hoặc đã bị loại bỏ.

## Extraction Artifacts (4 Files)

| Artifact | File | Purpose |
|----------|------|---------|
| 1 | `../EXTRACTION_MATRIX.md` | Structural extraction: 41 files, sheet architecture, formula chains |
| 2 | `../FINANCIAL_CONCEPT_CATALOG.md` | Semantic extraction: 40+ concepts with definitions, formulas, sources |
| 3 | `../DDD_DOMAIN_MAP.md` | DDD classification: **9 context** (DCF-centric), entities, VOs, services, events. ⚠️ **Không phải BC map** — xem note bên dưới |
| 4 | `../CONCEPT_RELATIONSHIP_GRAPH.md` | Relationship mapping: DCF pipeline, WACC, EVA, LBO, Real Options chains |

> ⚠️ **Corrected 2026-10-04.** `DDD_DOMAIN_MAP.md` có **9 context**, không phải 15.
> Và **BC-1…15 không phải 15 bounded context** — theo
> `.claude/architecture/ddd/DDD-DECISION-FRAMEWORK.md` R-102 (cùng language · cùng team ·
> **1 deployment unit** `fn.ctx/func` · FCFF/FCFE/EVA dùng chung `CapitalInvested`)
> → cả 15 là **capability / subdomain của một BC** `cval`.
>
> **Canonical BC-N catalog:** `skills/uk-doc/damodaran-input-formula-bc-map.md` §4.1
> **Authority matrix:** `skills/investment-architecture/ARCHITECTURE.md` §53

### Pipeline

```
Damodaran Excel (41 files)
    ↓
EXTRACTION_MATRIX.md           ← [1] File inventory, formula chains
    ↓
FINANCIAL_CONCEPT_CATALOG.md   ← [2] Concept definitions & sources
    ↓
DDD_DOMAIN_MAP.md              ← [3] DDD model (Entity/VO/Service/Event)
    ↓
CONCEPT_RELATIONSHIP_GRAPH.md  ← [4] Calculation dependencies
    ↓
uk-business (next)
    ↓
uk-design
    ↓
uk-code-*
```

## Related

- `../EXTRACTION_MATRIX.md`
- `../FINANCIAL_CONCEPT_CATALOG.md`
- `../DDD_DOMAIN_MAP.md`
- `../CONCEPT_RELATIONSHIP_GRAPH.md`
