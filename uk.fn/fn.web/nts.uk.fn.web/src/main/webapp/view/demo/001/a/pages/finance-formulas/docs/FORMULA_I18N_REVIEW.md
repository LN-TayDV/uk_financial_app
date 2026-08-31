# Rà soát i18n & công thức — 510 entries / 20 group

> Screen: `com-demo-001` · SSOT group: `data/formula-i18n-review-phases.ts`  
> Audit: `scripts/audit-formula-phase-review.mjs`  
> Pipeline: `scripts/run-formula-i18n-review-pipeline.mjs`

## Phạm vi mỗi group (không sót #1–#510)

| Group   | #       | Count | Gợi ý nội dung                        |
|---------|---------|-------|---------------------------------------|
| **G1**  | 1–26    | 26    | BCTC Ross, ratios thanh khoản         |
| **G2**  | 27–52   | 26    | Ratios, TVM đầu, bond                 |
| **G3**  | 53–78   | 26    | Stock Gordon, capital budgeting       |
| **G4**  | 79–104  | 26    | Risk-return, CAPM, cost of capital    |
| **G5**  | 105–130 | 26    | Options, working capital              |
| **G6**  | 131–156 | 26    | Additional core (+ reserved #151–159) |
| **G7**  | 157–182 | 26    | Tax, cash flow, Miller-Orr            |
| **G8**  | 183–208 | 26    | Portfolio cơ bản                      |
| **G9**  | 209–234 | 26    | Valuation, credit                     |
| **G10** | 235–260 | 26    | FX, IFRS16 (+ reserved #250–254)      |
| **G11** | 261–285 | 25    | Portfolio mgmt                        |
| **G12** | 286–310 | 25    | APV, lease                            |
| **G13** | 311–335 | 25    | Credit, ESG                           |
| **G14** | 336–360 | 25    | Bond duration/convexity               |
| **G15** | 361–385 | 25    | Monte Carlo                           |
| **G16** | 386–410 | 25    | Banking metrics                       |
| **G17** | 411–435 | 25    | Academic MM/Fisher/Fama-French        |
| **G18** | 436–460 | 25    | Quant extensions                      |
| **G19** | 461–485 | 25    | Capital structure analysis            |
| **G20** | 486–510 | 25    | Scenario engine & REST sweep          |

**Tổng: 10×26 + 10×25 = 510**

## Checklist mỗi công thức

| # | Hạng mục                                            | Nguồn                                                      |
|---|-----------------------------------------------------|------------------------------------------------------------|
| 1 | **EN title** — chính tả, tách equation              | `finance-formula-full-catalog.ts`                          |
| 2 | **Vi title** — không dính chữ                       | `formula-vi-titles.ts`                                     |
| 3 | **Viết tắt**                                        | `EN_TITLE_ABBREV` + `formula-en-title-abbrev.generated.ts` |
| 4 | **Công thức / LaTeX** — space `×`, không token dính | catalog + `equationToLatex`                                |
| 5 | **Param** (nếu evaluate)                            | `formula-param-vi.ts`                                      |

## Lệnh

```powershell
cd uk.com/com.web/nts.uk.com.web/src/main/webapp/view/demo/001/a/pages/finance-formulas/scripts

# Pipeline đầy đủ (regen catalog → sửa Vi → abbrev → audit)
node run-formula-i18n-review-pipeline.mjs

# Bảng 20 group
node audit-formula-phase-review.mjs

# Chi tiết group N
node audit-formula-phase-review.mjs --group 17
```

## Gate audit

- **errors = 0** và **warns = 0** trên cả 20 group → đánh dấu `status: 'done'` trong SSOT
- **16 reserved** slots — bỏ qua nội dung (info only)

## LaTeX / công thức chuẩn

| Thành phần                         | Path                                            |
|------------------------------------|-------------------------------------------------|
| Canonical SSOT (#num → equation)   | `data/formula-equation-canonical.ts`            |
| Supplement (textbook)              | `data/formula-equation-canonical.supplement.ts` |
| Resolver UI                        | `utils/formula-equation-resolve.ts`             |
| LaTeX converter                    | `utils/formula-equation-latex.ts`               |
| Audit LaTeX                        | `scripts/audit-equation-latex-render.mjs`       |
| Audit textbook LaTeX               | `scripts/audit-formula-latex-textbook.mjs`      |
| **Audit học thuật (Ross/BKM/BMA)** | `scripts/audit-formula-academic-accuracy.mjs`   |

```powershell
node audit-formula-academic-accuracy.mjs
node audit-formula-academic-accuracy.mjs --group 4
node audit-equation-latex-render.mjs
node audit-formula-academic-accuracy.mjs --group 17
```
