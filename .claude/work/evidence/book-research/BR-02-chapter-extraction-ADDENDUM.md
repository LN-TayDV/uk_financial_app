# BR-02 ADDENDUM — Chapter extraction, 5 sách bổ sung 2026-11-04

**Ngày:** 2026-11-04 · **Bằng:** Claude · **Nguồn:** `.claude/knowledge/books/` (READ-ONLY)
**Công cụ:** `pdftotext` (đã extract vào `work/bookresearch/extract/`: `GT-notes.txt`, `ELTON9.txt`, `BENNINGA5.txt`, `TSAY638.txt`, `HARRIS.txt`)
**Rule:** mỗi phát hiện gắn `evidence_id` + trang PDF (bằng chứng trực tiếp), KHÔNG phát minh. Trang = số trang PDF (đo bằng `pdftotext`, khớp `pdfinfo` page count).

> Scope: 5 cuốn extractable (GRINOLD-KAHN notes, ELTON9, BENNINGA5, TSAY638, HARRIS).
> BODIE (190MB scan) = OCR-NEEDED, **không** trích trong addendum này.
> Mục đích: đóng vòng "đọc sách → sửa spec" — evidence ở đây là nguồn để sửa spec
> (rule evidence-gated 2026-11-04, `CLAUDE.md` §2).

---

## 1. WACC / Cost of Capital → **CFN-001, CFN-101** (validate, không đổi công thức)

### BR-02-BENNINGA5-WACC-001
- **Source:** Benninga `Financial-Modeling-Textbook5th-Ed.pdf` **Ch.3 "Calculating the WACC", pdf-p109**.
- **Claim (trích p.109):** "The WACC is a weighted average of the firm's cost of equity r_e and its cost of debt r_d, with the weights created by the **market values** of the firm's equity (E) and debt (D): WACC = r_e·E/(E+D) + r_d·D/(E+D)·(1−T)".
- **Verify vs Finora:** khớp `ALGO-001_calculate-WACC` step 2 (weights E/V, D/V) + step 7d (after-tax debt `rd×(1−t)`) + step 8 (WACC = Σ weight×cost).
- **Status:** DIRECTLY_VERIFIED · MATCH · no spec change (trace only).

### BR-02-BENNINGA5-CAPM-001
- **Source:** Benninga 5th pdf-p111 ("Computing the expected return on the market E(r_m) and the risk-free rate r_f in the CAPM", §3.7–3.8) + p109 cost-of-equity block.
- **Claim:** CAPM `Ke = Rf + β·(E(r_m)−Rf)`.
- **Verify vs Finora:** khớp `ALGO-001` step 6a (`re = riskFreeRate + betaAdjusted × MRP`); MRP = E(r_m)−Rf (step 5).
- **Status:** DIRECTLY_VERIFIED · MATCH · no spec change.

## 2. Portfolio performance → **ANL-001** (gap thật: Treynor)

### BR-02-ELTON9-TREYNOR-001
- **Source:** Elton/Gruber/Brown/Goetzmann `MODERN_PORTFOLIO.pdf` (MPT 9th) **Ch.26 "EVALUATION OF PORTFOLIO PERFORMANCE", pdf-p684**.
- **Claim (trích p.684):** "The Treynor Measure: Excess Return to Nondiversifiable Risk … ratio of portfolio's excess return to its beta." (Sharpe counterpart khi risk = total σ; Treynor dùng risk = β).
- **Formula:** `Treynor = (E(R_p) − Rf) / β`.
- **Verify vs Finora:** **ANL-001 có Sharpe + Sortino + Info Ratio + CVaR/VaR nhưng KHÔNG có Treynor** (grep `treynor` trong `screens/ANL/` = rỗng).
- **Status:** DIRECTLY_VERIFIED · **DOMAIN_GAP** → đề xuất thêm metric `treynorRatio` (xem change record CC-ANL-001-01).

### BR-02-ELTON9-SHARPE-001
- **Source:** Elton 9th Ch.26 pdf-p682 ("Excess Return to Variability … called the Sharpe measure").
- **Verify vs Finora:** khớp `ALGO-ANL-003` step 14 (`sharpeRatio = (meanReturn−Rf)/volatility`).
- **Status:** DIRECTLY_VERIFIED · MATCH.

## 3. Active management (IR / Fundamental Law) → **ANL-001** (validate)

### BR-02-GT-IR-001
- **Source:** Grinold & Kahn `Active Portfolio Management.pdf` (notes Yan) **Ch.5 "Residual Risk and Return: The Information Ratio", pdf-p6–8**.
- **Claim:** "information ratio = expected annual residual return / active risk (Std of active return)"; "information ratio increases with the square root of time" (p.8).
- **Verify vs Finora:** khớp `ALGO-ANL-003` step 16–17 (`informationRatio = excessReturn / trackingError`, trackingError = annualized active std).
- **Status:** DIRECTLY_VERIFIED · MATCH.

### BR-02-GT-FUNDAMENTAL-001
- **Source:** Grinold & Kahn notes **Ch.6 "Fundamental Law of Active Management", pdf-p9–10** (IR² = TDC × IC²; additive in square IR).
- **Verify vs Finora:** ANL-001 không model TDC/IC decomposition — **không áp dụng, ghi nhận như gap tương lai** (không sửa spec trong vòng này).
- **Status:** DIRECTLY_VERIFIED · NOT_APPLICABLE (không có UI/field cho TDC·IC).

## 4. Volatility / risk (GARCH, VaR) → **ANL-001** (validate)

### BR-02-TSAY-GARCH-001
- **Source:** Tsay `analysis-of-financial-time-series-copy-2ffgm3v.pdf` (638p) — GARCH pages (TOC/refs pdf-p11,12,16,81,123–125), VaR refs pdf-p14,122.
- **Verify vs Finora:** ANL-001 dùng **historical (empirical) VaR/CVaR** (ALGO-ANL-003 step 11–12: quantile + mean of tail) — Tsay mô hình GARCH là **alternative** cho VaR parametric; Finora chọn empirical (đơn giản, không cần fitting volatility process).
- **Status:** DIRECTLY_VERIFIED · NOT_APPLICABLE (Finora đã chọn empirical VaR; GARCH chỉ là reference nâng cao, không đổi spec).

## 5. Trading / market microstructure → **không mapping màn (không apply)**

### BR-02-HARRIS-MICRO-001
- **Source:** Harris `Trading-Exchanges...Draft Copy.pdf` (pdf-p1 title, 113p).
- **Assess:** trading cost / microstructure — **không có screen tương ứng trong catalog 19 module** (thị trường thực, không phải analytics tài chính mô phỏng). Ghi nhận, **không sửa spec**.
- **Status:** DIRECTLY_VERIFIED · OUT_OF_SCOPE.

---

## Evidence records (ghi vào evidence-registry)

| evidence_id | Subject | Scope | Evidence (source + page) | Status | Action |
|-------------|---------|-------|---------------------------|--------|--------|
| `BR-02-BENNINGA5-WACC-001` | WACC weighted-average (mkt-value weights, after-tax debt) | CFN-001/101 | Benninga 5th p109 | DIRECTLY_VERIFIED · MATCH | trace into ALGO |
| `BR-02-BENNINGA5-CAPM-001` | CAPM Ke = Rf + β·MRP | CFN-001/101 | Benninga 5th p111 | DIRECTLY_VERIFIED · MATCH | trace into ALGO |
| `BR-02-ELTON9-TREYNOR-001` | Treynor = (Rp−Rf)/β | ANL-001 | Elton 9th p684 | DIRECTLY_VERIFIED · **DOMAIN_GAP** | **add treynorRatio** (CC-ANL-001-01) |
| `BR-02-ELTON9-SHARPE-001` | Sharpe = (Rp−Rf)/σ | ANL-001 | Elton 9th p682 | DIRECTLY_VERIFIED · MATCH | trace |
| `BR-02-GT-IR-001` | IR = excess/active-risk | ANL-001 | Grinold-Kahn p6–8 | DIRECTLY_VERIFIED · MATCH | trace |
| `BR-02-GT-FUNDAMENTAL-001` | Fundamental Law IR²=TDC·IC² | ANL-001 | Grinold-Kahn p9–10 | DIRECTLY_VERIFIED · NOT_APPLICABLE | ghi nhận, không sửa |
| `BR-02-TSAY-GARCH-001` | GARCH / parametric VaR | ANL-001 | Tsay p11–16,123–125 | DIRECTLY_VERIFIED · NOT_APPLICABLE | empirical VaR giữ nguyên |
| `BR-02-HARRIS-MICRO-001` | Trading cost / microstructure | — | Harris p1 | DIRECTLY_VERIFIED · OUT_OF_SCOPE | không mapping |

## Change records sinh ra (→ sửa spec, gắn evidence_id)

| change_id | Screen | Thay đổi | Evidence | Scope |
|-----------|--------|----------|----------|-------|
| `CC-ANL-001-01` | ANL-001 | **Thêm metric `treynorRatio`** end-to-end (ALGO interface+step, entity column, i18n vi/en, SPEC grid + §5/§7/§8) | `BR-02-ELTON9-TREYNOR-001` (Elton p684) | evidence-gated, phê duyệt user |
## 6. Trace batch #2 (2026-11-04, wave 2) — validation-only, không đổi logic

> Scope: các metric risk còn lại của ANL-001 + performance/allocation PFL-001 + trade-sizing ANL-002.
> Mọi trace ở đây là **validation only** (gắn evidence vào ALGO hiện có, không sửa công thức).
> Trang PDF đã cross-check bằng `pdftotext -f N -l N` (PDF page, khớp page marker in sách).

### BR-02-TSAY-EMPVAR-001
- **Source:** Tsay `analysis-of-financial-time-series-copy-2ffgm3v.pdf` (638p) **Ch.7 §7.4 "Quantile Estimation", book p298–299 = PDF p323–324**.
- **Claim (trích §7.4 p298):** "Quantile estimation provides a nonparametric approach to VaR calculation. It makes no specific distributional assumption on the return of a portfolio … The first method is to use empirical quantile directly"; §7.4.1 p299: order statistic `r(np)` estimates pth quantile, "use the lower tail of the empirical distribution because it is relevant to holding a long position in VaR calculation".
- **Verify vs Finora:** khớp `ALGO-ANL-003` steps 11–12 (empirical VaR/CVaR = quantile order statistic + tail mean).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only (bổ sung, thu hẹp hơn `BR-02-tsay-GARCH-001`).

### BR-02-ELTON9-SEMIVAR-001
- **Source:** Elton/Gruber/Brown/Goetzmann MPT 9th **Ch.4 "The Characteristics of the Opportunity Set Under Risk", PDF p62** (cross-check `pdftotext -f 62`).
- **Claim (trích p62):** "One such measure considers only deviations below the mean … This measure is called the semivariance. Semivariance measures downside risk relative to a benchmark … including a risk-free return or zero return. These generalized measures are, in aggregate, referred to as lower partial moments. Yet another measure of downside risk is the so-called value at risk measure …" + "for well-diversified equity portfolios … variance is an appropriate measure of downside risk".
- **Verify vs Finora:** khớp `ALGO-ANL-003` step 15 (Sortino = downside risk, benchmark = zero return `r < 0`) và `PFL-001 ALGO-002` step 5c (std dev = risk measure cho portfolio phân tán tốt).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only.

### BR-02-CHAN-KELLY-001
- **Source:** Chan `Algorithmic Trading` (2013, 225p) **Ch.8 §Kelly Formula, book p172 = PDF p190** (cross-check `pdftotext -f 190`).
- **Claim (trích p172):** "the Kelly formula gives us a very simple answer for optimal leverage f: f = m/s² (8.1), where m is the mean excess return, and s² is the variance of the excess returns"; "Many traders justifiably prefer … half of what the Kelly formula recommends: the so-called half-Kelly leverage"; "the Kelly leverage … best viewed as an upper bound".
- **Verify vs Finora:** `ALGO-ANL-008` (ANL-002) dùng **drift-based sizing** (rebalance-to-target), KHÔNG phải Kelly leverage → **DOMAIN_GAP, ghi nhận không sửa** (nhất quán `BR-04-backtest-risk-impact-002` NEEDS_BUSINESS_DECISION).
- **Status:** DIRECTLY_VERIFIED · **DOMAIN_GAP (recorded only)** · no spec change.

### Evidence records (ghi vào evidence-registry §3b)

| evidence_id | Subject | Scope | Evidence (source + page) | Status | Action |
|-------------|---------|-------|---------------------------|--------|--------|
| `BR-02-tsay-empVaR-001` | Empirical quantile VaR (lower-tail order statistic) | ANL-001 | Tsay Ch.7 §7.4 book p298–299 = PDF p323–324 | DIRECTLY_VERIFIED · MATCH | trace (CC-ANL-001-02) |
| `BR-02-elton9-SemiVar-001` | Semivariance / downside risk family (incl. VaR, zero-return benchmark) | ANL-001, PFL-001 | Elton 9th Ch.4 PDF p62 | DIRECTLY_VERIFIED · MATCH | trace (CC-ANL-001-02, CC-PFL-001-01) |
| `BR-02-chan-Kelly-001` | Kelly f = m/s², half-Kelly, upper bound | ANL-002 | Chan Ch.8 book p172 = PDF p190 | DIRECTLY_VERIFIED · **DOMAIN_GAP** | ghi nhận, không sửa (CC-ANL-002-01) |

## 7. Trace batch #3 (2026-11-04, wave 3) — corporate valuation: CFN-001/003/004/102

> Scope: DCF/FCFF chain, CAGR, leverage, terminal value, IRR — validate-only, không đổi logic.
> Mọi trang đã cross-check bằng `pdftotext -f N -l N` (PDF page).

### BR-02-BENNINGA5-DCF-001
- **Source:** Benninga 5th **§2.5 "Enterprise Value as the Present Value of the Free Cash Flows: DCF", PDF p89–90** (cross-check `pdftotext -f 89 -l 90`); §2.6 "Simplified Approach Based on Consolidated Statement" PDF p102–103.
- **Claim (trích p89):** "The discounted cash flow (DCF) approach values the EV as the present value of the firm's future anticipated free cash flows (FCFs) discounted at the weighted average cost of capital (WACC) … in Chapter 4 we base our projections of future anticipated FCFs on an analysis of the firm's consolidated statement of cash flows."
- **Verify vs Finora:** khớp `ALGO-002_calculate-FCFF` (build FCF từ CFS: NOPAT + D&A − CapEx − ΔWC) + `ALGO-002_calculate-dcf-valuation` step 5–6 (PV at WACC). **MATCH.**

### BR-02-BENNINGA5-GORDONTV-001
- **Source:** Benninga 5th **PDF p110 + p123** ("'Abnormal Growth' and the Gordon Model").
- **Claim (trích p123):** "a basic condition of the Gordon formula r_e = D/P0 + g"; Gordon used to model terminal value (p110 "model the firm's terminal value").
- **Verify vs Finora:** khớp `ALGO-004_calculate-terminal-value` (TV = FCFF×(1+g)/(WACC−g), constraint g<WACC). **MATCH**, variant ghi nhận: Benninga applies Gordon to **dividends discounted at r_e** (equity value); Finora applies the same TV form to **FCFF discounted at WACC** (firm-level EV) — enterprise-value adaptation, không đổi logic.

### BR-02-BENNINGA5-IRR-001
- **Source:** Benninga 5th **§1.3 "The Internal Rate of Return (IRR) and Loan Tables", PDF p58** (cross-check `pdftotext -f 58`).
- **Claim (trích p58):** "The internal rate of return (IRR) is defined as the compound rate of return r, which makes the NPV equal to zero."
- **Verify vs Finora:** khớp `ALGO-002_calculate-dcf-valuation` step 11 (IRR = rate where NPV = 0; solver Newton-Raphson/bisection vs Excel `IRR()` — implementation detail, không đổi định nghĩa). **MATCH.**

### BR-02-BENNINGA5-CAGR-001
- **Source:** Benninga 5th **Ch.5 "Pro Forma Financial Statements", PDF p186** (cross-check `pdftotext -f 186`; CAGR example Merck sales).
- **Claim (trích p186):** "Cumulative average growth rates (CAGR) … CAGR = (B3/B12)^(1/9) − 1 = 4.93%"; book note: "CAGR is … a suspect measure of long-term growth unless verified by other time spans" (sample-dependent).
- **Verify vs Finora:** khớp `CFN-004 ALGO-002` step 6 `cagr = (toValue/fromValue)^(1/periodCount) − 1` + step 7b annualization. **MATCH.**

### BR-02-ELTON9-LEVERAGE-001
- **Source:** Elton 9th **PDF p164** (cross-check `pdftotext -f 164`; security-analysis context).
- **Claim (trích p164):** "x6 represents nine descriptors of financial risk. These include measures of **leverage, interest coverage, and liquidity**."
- **Verify vs Finora:** khớp `CFN-003 ALGO-001` (debtToEquity, interestCoverage = EBIT/interest, equityMultiplier) như standard financial-risk descriptors. **MATCH (descriptive)** — book confirms recognition; ratio definitions theo BCTC (BC-3 #128/#397), không có conflict công thức.
- **Guardrail ghi nhận:** chuỗi `"DuPont"` trong extract Benninga 4th/5th = **ticker công ty DuPont (DD)**, KHÔNG phải DuPont ROE decomposition → **không có book evidence cho DuPont decomposition trong knowledge base này** (không bịa).

### Evidence records (ghi vào evidence-registry §3b)

| evidence_id | Subject | Scope | Evidence (source + page) | Status | Action |
|-------------|---------|-------|---------------------------|--------|--------|
| `BR-02-benninga5-DCF-001` | DCF/FCF at WACC, FCF from consolidated CFS | CFN-001, CFN-102 | Benninga 5th §2.5 PDF p89–90, §2.6 p102–103 | DIRECTLY_VERIFIED · MATCH | trace (CC-CFN-001-02, CC-CFN-102-01) |
| `BR-02-benninga5-GordonTV-001` | Gordon TV (constant-growth terminal value) | CFN-001, CFN-102 | Benninga 5th PDF p110, p123 | DIRECTLY_VERIFIED · MATCH (firm-level variant) | trace (CC-CFN-001-02, CC-CFN-102-01) |
| `BR-02-benninga5-IRR-001` | IRR = rate where NPV = 0 | CFN-102 | Benninga 5th §1.3 PDF p58 | DIRECTLY_VERIFIED · MATCH | trace (CC-CFN-102-01) |
| `BR-02-benninga5-CAGR-001` | CAGR = (end/begin)^(1/n) − 1 | CFN-004 | Benninga 5th Ch.5 PDF p186 | DIRECTLY_VERIFIED · MATCH | trace (CC-CFN-004-01) |
| `BR-02-elton9-Leverage-001` | Leverage/interest-coverage as financial-risk descriptors | CFN-003 | Elton 9th PDF p164 | DIRECTLY_VERIFIED · MATCH (descriptive) | trace (CC-CFN-003-01) |

### Change records sinh ra (wave 3)

| change_id | Screen | Thay đổi | Evidence | Scope |
|-----------|--------|----------|----------|-------|
| `CC-CFN-001-02` | CFN-001 | Gắn trace DCF/FCF + Gordon TV vào `ALGO-002_calculate-FCFF` + `ALGO-004_calculate-terminal-value` — **không đổi logic** | `BR-02-benninga5-DCF-001`, `BR-02-benninga5-GordonTV-001` | evidence-gated |
| `CC-CFN-004-01` | CFN-004 | Gắn trace CAGR vào `ALGO-002_get-cagr-calculation` — không đổi logic | `BR-02-benninga5-CAGR-001` | evidence-gated |
| `CC-CFN-003-01` | CFN-003 | Gắn trace leverage/interest-coverage (descriptive) + guardrail "DuPont = ticker, không phải DuPont decomposition" vào `ALGO-001_get-leverage-ratios` — không đổi logic | `BR-02-elton9-Leverage-001` | evidence-gated |
| `CC-CFN-102-01` | CFN-102 | Gắn trace DCF/FCF + Gordon TV + IRR (NPV=0) + sensitivity vào `ALGO-002_calculate-dcf-valuation` — không đổi logic | `BR-02-benninga5-DCF-001`, `BR-02-benninga5-GordonTV-001`, `BR-02-benninga5-IRR-001`, `BR-02-benninga-ch03-WACC-002` (existing) | evidence-gated |

### Change records sinh ra (wave 2)

| change_id | Screen | Thay đổi | Evidence | Scope |
|-----------|--------|----------|----------|-------|
| `CC-ANL-001-02` | ANL-001 | Gắn Book Evidence Trace vào `ALGO-ANL-003` (empirical VaR/CVaR, Sortino, maxDD) — **không đổi logic** | `BR-02-tsay-empVaR-001`, `BR-02-elton9-SemiVar-001`, `BR-02-chan-ch08-Risk-002` (existing) | evidence-gated |
| `CC-PFL-001-01` | PFL-001 | Gắn Book Evidence Trace vào `ALGO-002` (volatility/Sharpe/alpha) + `ALGO-003` (weights Σ=100%) — **không đổi logic** | `BR-02-elton9-SemiVar-001`, `BR-02-elton9-Sharpe-001` (existing), `BR-02-benninga5-CAPM-001` (existing), `BR-02-benninga-ch08-Portfolio-002` (existing) | evidence-gated |
| `CC-ANL-002-01` | ANL-002 | Gắn trace vào `ALGO-ANL-008`; ghi nhận **DOMAIN_GAP Kelly** (drift-based sizing hiện tại ≠ Kelly) — không sửa | `BR-02-chan-Kelly-001` | evidence-gated, ghi nhận |

---

## 8. Trace batch #4 (2026-11-04, wave 4) — financial statement analysis: CFN-002, APA-001, CAS-002

> Scope: margins/DuPont, DSO, cash-budget scenario analysis — validation-only, không đổi logic.
> Nguồn mới: **`Financial Analysis with Microsoft Excel`, 7th ed. (Cengage, 2015, 546p)**
> (extract `work/bookresearch/extract/EXCELANALYSIS.txt`). Mọi trang đã cross-check
> bằng `pdftotext -f N -l N` (PDF page).

### BR-02-FNANSLX7-DUPONT-001
- **Source:** Financial Analysis w/ Excel 7th **§DuPont Analysis, PDF p149–153** (eq 4-29: `ROE = (Net Profit Margin × Total Asset Turnover) / (1 − Total Debt Ratio)`; eq 4-33 extended form: NPM = operating margin × interest burden × tax burden).
- **Verify vs Finora:** khớp `CFN-002 ALGO-001` step 6a (3-factor DuPont) + step 6b–6c (extended split). **MATCH.**
  - **Guardrail:** đây là DuPont decomposition **thật** — khác Benninga 4th/5th (nơi "DuPont" chỉ là ticker DD).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only.

### BR-02-FNANSLX7-DSO-001
- **Source:** Financial Analysis w/ Excel 7th **§Average Collection Period (DSO), PDF p138–139** (eq 4-5: `ACP = AR / (Credit Sales / 360)`; note "lower is usually better").
- **Verify vs Finora:** khớp `APA-001 ALGO-002` step 4a `dso = (average_ar / netCreditSales) × daysInPeriod`. **MATCH**, variant: sách dùng 360-day Banker's year; Finora dùng actual period days (30/90/365).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only.

### BR-02-FNANSLX7-SCENARIO-001
- **Source:** Financial Analysis w/ Excel 7th **Ch.3 "The Cash Budget" — What-If Analysis / Scenario Manager, PDF p126** (build simple cash budget → add borrowing/interest/investing; Scenario Manager stores alternative assumptions & recalculates a results table).
- **Verify vs Finora:** khớp `CAS-002 ALGO-001` steps 6–8 (rolling cash balance + 3-scenario sweep OPTIMISTIC/BASE/PESSIMISTIC + breach flags). **MATCH** (Finora's explicit 3-scenario sweep = the Scenario Manager's what-if idea, no logic change).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only.

### BR-02-FNANSLX7-NEGNPV-001
- **Source:** Financial Analysis w/ Excel 7th **Ch.12 "Risk and Capital Budgeting — Probability of a Negative NPV", PDF p417**.
- **Verify vs Finora:** khớp `CAS-002 ALGO-001` step 7a (scenario probabilities PESSIMISTIC/BASE/OPTIMISTIC). **MATCH (descriptive)** — Finora hard-codes 80/50/20% (not fitted), documented, no logic change.
- **Status:** DIRECTLY_VERIFIED · MATCH (descriptive) · trace only.

### BR-02-CCC-NOEVID-001
- **Assess:** `ALGO-003_get-ccc` (`ccc = dso + dio − dpo`) checked against **all available books**
  (Benninga 4th/5th, Elton 9th, Chan, Tsay, Grinold-Kahn, Holdings, Financial-Analysis-Excel, Palomar, TP-2006):
  **NO book contains "cash conversion cycle"** (the string "CCC" appears only as a credit rating in Benninga
  and as a conditional-correlation model in Palomar — neither is the operating CCC).
- **Status:** **NO_EVIDENCE — do-not-trace.** CCC remains a Finora internal formula (fn-formula #99),
  not book-validated. Recorded to prevent fabrication.

### Evidence records (ghi vào evidence-registry §3b)

| evidence_id | Subject | Scope | Evidence (source + page) | Status | Action |
|-------------|---------|-------|---------------------------|--------|--------|
| `BR-02-fnamslx7-DuPont-001` | DuPont 3-factor ROE + extended (eq 4-29/4-33) | CFN-002 | FinAnalysis-Excel 7th PDF p149–153 | DIRECTLY_VERIFIED · MATCH | trace (CC-CFN-002-01) |
| `BR-02-fnamslx7-DSO-001` | DSO / average collection period (eq 4-5) | APA-001 | FinAnalysis-Excel 7th PDF p138–139 | DIRECTLY_VERIFIED · MATCH | trace (CC-APA-001-01) |
| `BR-02-fnamslx7-Scenario-001` | Cash budget + scenario/what-if (Scenario Manager) | CAS-002 | FinAnalysis-Excel 7th Ch.3 PDF p126 | DIRECTLY_VERIFIED · MATCH | trace (CC-CAS-002-01) |
| `BR-02-fnamslx7-NegNPV-001` | Probability of a negative outcome | CAS-002 | FinAnalysis-Excel 7th Ch.12 PDF p417 | DIRECTLY_VERIFIED · MATCH (descriptive) | trace (CC-CAS-002-01) |
| `BR-02-CCC-NOEVID-001` | CCC = DSO+DIO−DPO — **no book source** | APA-001 | (all 13 books checked, none) | **NO_EVIDENCE** | do-not-trace (ghi nhận) |

### Change records sinh ra (wave 4)

| change_id | Screen | Thay đổi | Evidence | Scope |
|-----------|--------|----------|----------|-------|
| `CC-CFN-002-01` | CFN-002 | Gắn trace DuPont 3-factor + extended vào `ALGO-001_get-profitability-analysis` — không đổi logic | `BR-02-fnamslx7-DuPont-001` | evidence-gated |
| `CC-APA-001-01` | APA-001 | Gắn trace DSO/average-collection-period vào `ALGO-002_get-dso` (variant 360d vs actual days) + **CCC guardrail (NO_EVIDENCE, do-not-trace)** — không đổi logic | `BR-02-fnamslx7-DSO-001`, `BR-02-CCC-NOEVID-001` | evidence-gated |
| `CC-CAS-002-01` | CAS-002 | Gắn trace cash-budget scenario/what-if + probability-of-negative-into `ALGO-001_get-cash-forecast` — không đổi logic | `BR-02-fnamslx7-Scenario-001`, `BR-02-fnamslx7-NegNPV-001` | evidence-gated |

## 9. Trace batch #5 (2026-11-12, wave 5) — WP2 book→screen mapping (4-domain ANL/TSX/DAT/CFN)

> **WP2** (chương trình "4 domain"): map sách → nghiệp vụ → công thức → màn hình để các domain thêm/cô cải
> chỉ tiêu tài chính có **bằng chứng nghiệp vụ** (không bịa). Đây là lớp evidence; các domain dùng
> `WP2-book-mapping.md` (bài riêng, wave 5) để justify chỉ tiêu.
> Nguồn: EXCELANALYSIS, BENNINGA5, CHAN, TSAY638, ELTON9 (extracts sẵn). BODIE = OCR-NEEDED, không trích.
> **Mọi trang đã cross-check bằng `pdftotext -f N -l N`** (PDF page, khớp marker in sách).
> **KHÔNG xoá §1–§8** — đây là mục nối tiếp.

### Quy ước status (WP2)
- **VERIFIED** = công thức/định nghĩa có explicit trong sách **và** khớp Finora (trace-only).
- **FINANCIAL_REFERENCE** = sách có nêu chủ đề/định nghĩa, Finora dùng **variant** (không trace công thức).
- **UNVERIFIED** = Finora có nhưng không có book evidence (policy nội bộ).
- **NO_EVIDENCE** (do-not-trace) = concept không có trong bất kỳ cuốn corpus.

### 9a. TSX (statements · variance · DuPont · ROIC · WACC · EVA · Z-score · working capital)
- Statements build (IS/BS/CF) = FINANCIAL_REFERENCE (EXCEL p74; p84 cash statement VERIFIED).
- Period-over-period **% change** = concept YoY "% Difference From" (EXCEL p523) — **không trace công thức Δ%** (nội bộ, BR-TSX-006).
- **DuPont** re-anchored (EXCEL p150–152, eq 4-29/4-33) — VERIFIED (đã trace wave 4).
- **ROIC** (Benninga5 p172 §4.7): `ROIC = NOPAT / IC`, IC = operational (NFA+NWC+intangibles) — **FINANCIAL_REFERENCE variant** (Finora IC = funded debt+equity).
- **WACC / DCF / Gordon TV / IRR / CAGR** = đã VERIFIED wave 1–3 (bảng re-anchor §B trong WP2-book-mapping.md).
- **Z-score cutoffs** (CFN-002): Finora zone 2.99/1.81 **KHÔNG khớp** book (public 1.81/2.675 · private 1.21/2.90, EXCEL p153–155) → **UNVERIFIED** (VN calibration nội bộ).
- Working capital / NOWC = VERIFIED (EXCEL p135); **CCC = NO_EVIDENCE** (wave 4, giữ).

### 9b. CFN (assumption · revenue · cost · capex/dep · discount rate · DCF/Gordon/FCF · scenario · sensitivity)
- **Assumption management / input-area** (EXCEL p98–99) = VERIFIED (design DAT-005).
- **Revenue model** (sales → collections on AR → payments) = VERIFIED (EXCEL p99).
- **Capex & depreciation** (NPV initial outlay + ATCF add-back, EXCEL p357–374) = VERIFIED (khớp FCFF build ben5 p101–102).
- **Sensitivity** (one-variable data table + SLOPE, EXCEL p407–411) = VERIFIED (khớp OAT/tornado CFN-102).
- **Scenario analysis + probability of negative NPV** (EXCEL p412–417) = VERIFIED (re-anchor wave 4).
- **Monte Carlo** (EXCEL p418–419) = FINANCIAL_REFERENCE (Finora chưa có → ghi nhận, không thêm).
- **Discount-rate uncertainty: RADR / Certainty-Equivalent** (EXCEL p425–427) = FINANCIAL_REFERENCE (Finora dùng WACC trực tiếp).
- **EVA** (eq 4-36/4-37, EXCEL p161) = trace vào CFN-001 ALGO-003 (variant IC funded vs operational).

### 9c. ANL (profitability · liquidity · solvency · efficiency · growth · risk · comparative · trend · correlation)
- **Max Drawdown** (Chan p197–198 §8.2) = VERIFIED (ANL-001 có maxDrawdown, trace-only).
- **Correlation** (EXCEL p439; khớp fn §7 `Cov/σiσj`) = VERIFIED (portfolio.domain.ts correlation-times-stddev).
- **Trend** (EXCEL p526 YoY profitability) = VERIFIED (sparkline ANL-001 / TSX-003).
- **Ratio 5-category** (liquidity/efficiency/leverage/coverage/profitability, EXCEL p164–165 Table 4-1) = VERIFIED (checklist CFN-002/003 + ANL KPI).
- VaR / downside / Sharpe / Sortino / IR = đã VERIFIED wave 1–2 (re-anchor).
- **Treynor = DOMAIN_GAP** (Elton9 p684, wave 1) — nhắc lại, chờ user approve thêm `treynorRatio`.

### 9d. DAT (data quality · coverage · reconciliation · normalization)
- **Data quality (statistical outlier/missing, MCMC)** (Tsay p583–589 §12.6) = FINANCIAL_REFERENCE (Finora = rule-based severity, không trace công thức).
- **Data quality (vendor/intraday)** (Chan p101–102) = FINANCIAL_REFERENCE.
- **CFS reconciliation (cash tie-out)** (Benninga5 p165–166) = VERIFIED (khác working-capital recon).
- **Cash-budget reconciliation (actual vs forecast)** (EXCEL p98) = VERIFIED (DAT-005).
- **Coverage metric** = **NO_EVIDENCE** (do-not-trace).
- **DQ scoring (completeness/consistency/timeliness/accuracy)** = **NO_EVIDENCE** (do-not-trace).
- **Row-level matchRate reconciliation** = **NO_EVIDENCE** (book recon = cash-balance tie-out, không phải row-match; do-not-trace).
- **Provenance / normalization (source/dataset/observation)** = **NO_EVIDENCE** (không tồn tại trong corpus; "normalization" chỉ là pandas/ML; do-not-trace).

### 9e. Evidence records (ghi vào evidence-registry §3b + §5c)
→ Xem `WP2-book-mapping.md` §A (bảng đầy đủ, có evidence_id + page đã cross-check) và phần ghi trong
`evidence-registry.md` (mục mới §5c WP2-wave5, giữ nguyên §1–§5b cũ).

### 9f. Change records sinh ra (wave 5 — trace-only / ghi nhận, không đổi logic)
| change_id | Screen | Thay đổi | Evidence |
|---|---|---|---|
| `CC-W5-CFN-001-03` | CFN-001 | Trace EVA + ROIC (variant IC funded vs operational) | `wp5-BEN5-ROIC-001`, `wp5-EXCEL-EVA-001` |
| `CC-W5-CFN-002-02` | CFN-002 | Ghi UNVERIFIED zone cutoffs (2.99/1.81) + note Z′ weights = eq 4-35 | `wp5-EXCEL-ZCutoff-001` |
| `CC-W5-TSX-002-01` | TSX-002 | Trace pop % change (concept); không trace công thức Δ% | `wp5-EXCEL-YoY-001` |
| `CC-W5-ANL-001-03` | ANL-001 | Trace max drawdown + correlation (không đổi logic) | `wp5-CHAN-Drawdown-001`, `wp5-EXCEL-Correlation-001` |
| `CC-W5-DAT-005-01` | DAT-005 | Trace cash-recon (p98) + CFS cash tie (ben5 p165); NO_EVIDENCE row-matchRate | `wp5-EXCEL-CashReconBudget-001`, `wp5-BEN5-CashRecon-001`, `wp5-RowRecon-NOEVID-001` |
| `CC-W5-DAT-002-01` | DAT-002 | FINANCIAL_REFERENCE outlier/quality + NO_EVIDENCE scoring/coverage | `wp5-TSAY-MissOut-001`, `wp5-CHAN-DataQual-001`, `wp5-Coverage-NOEVID-001`, `wp5-DQMetric-NOEVID-001` |
| `CC-W5-ANL-001-04` | ANL-001 | Nhắc lại DOMAIN_GAP Treynor (wave 1) | `BR-02-elton9-Treynor-001` |

### 9g. Decision cần user (WP2)
1. CFN-002 Z-cutoffs (2.99/1.81): giữ "VN calibration" (UNVERIFIED) hay đổi về cutoff book?
2. CFN-001 EVA/ROIC Invested Capital: giữ funded (variant) hay đổi operational? (guardrail "không đổi logic" đang áp dụng)
3. CFN-102 Monte Carlo: mở DOMAIN_GAP hay giữ reference?
4. Treynor (ANL-001): approve thêm `treynorRatio`?

## 10. Trace batch #6 (2026-11-15, wave 6) — Palomar: transaction cost (PFL-002f) + performance measures (PFL-001/ANL-001)

> Scope: `portfolio-optimization-book.pdf` (Feng & Palomar, 608p) — source extract
> `work/bookresearch/extract/PALOMAR.txt`. Trang = PDF page, cross-check `pdftotext -f N -l N`.
> Mọi trace validation-only, không đổi logic (rule evidence-gated 2026-11-04, `CLAUDE.md` §2).
>
> **Lưu ý mapping:** user yêu cầu "trace Palomar vào PFL-002f". PFL-002f = **Transaction Detail**
> (KPI executedValue / realizedGain / brokerFee + detail grid, pattern FB-02). Màn này KHÔNG chứa
> optimization/performance logic (chưa có `domain/service/`, chỉ SPEC.md; performance metrics sống ở
> PFL-001 ALGO-002). Vậy mapping thật của Palomar: **Ch.6 §6.1 transaction cost → PFL-002f brokerFee
> (MATCH)**; performance measures (Sharpe/IR/CVaR/MaxDrawdown) → PFL-001 / ANL-001 (bổ sung trace, không
> trace vào 002f vì không có field tương ứng); risk parity Ch.11 = **NOT_APPLICABLE** (PFL-002f không model
> risk allocation — ghi nhận, không phát minh).

### BR-02-palomar-TXNCOST-001
- **Source:** Feng & Palomar `Portfolio Optimization` (608p) **Ch.6 §6.1 "Fundamentals — Transaction costs", book p149–150 = PDF p165–166**.
- **Claim (trích p149):** "Slippage refers to the difference between the expected price of a trade and the price at which the trade is actually executed … liquid assets have smaller slippage than illiquid assets." + "the transaction cost function … decomposed into fees and slippage: T = fees + slippage … fees ≈ proportional to turnover, fee factor typically around 1–30 bps" (footnote 7: Interactive Brokers fees).
- **Verify vs Finora:** `PFL-002f` §7.1 `TransactionDetailVO.brokerFee` ("Phí giao dịch" — KPI + grid) = transaction fee component. Finora dùng **flat brokerFee per transaction** (không model slippage / turnover-proportional). **MATCH (descriptive)** — book xác nhận cấu trúc cost = fees + slippage; Finora mô hình hóa component fees, slippage = KHÔNG có (VN market assumption).
- **Status:** DIRECTLY_VERIFIED · MATCH (descriptive) · **noted-variant: slippage không mô hình hóa**.

### BR-02-palomar-SHARPE-001
- **Source:** Palomar **Ch.6 §6.3.4 "Sharpe Ratio (SR)", book p158 = PDF p174**.
- **Claim (trích p158):** "The Sharpe ratio (SR) is the risk-adjusted expected excess return, SR = (wᵀμ − rf)/√(wᵀΣw) … proposed by William Sharpe in 1966 … annualized SR uses √n scaling where n = number of periods over a year."
- **Verify vs Finora:** `PFL-001 ALGO-002` step 5d `sharpeRatio = (annualizedReturn − riskFreeRate)/volatility` (volatility annualized ×√252, step 5c). **MATCH** — bổ sung trace (bên cạnh `BR-02-elton9-Sharpe-001` existing; hai nguồn độc lập cùng công thức).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only (CC-PFL-001-02).

### BR-02-palomar-IR-001
- **Source:** Palomar **Ch.6 §6.3.5 "Information Ratio (IR)", book p159 = PDF p175**.
- **Claim (trích p159):** "The information ratio (IR) instead uses an arbitrary benchmark, for example the market index: IR = E(Rp − Rb)/Std(Rp − Rb)" (IR so với benchmark; Sharpe so với risk-free).
- **Verify vs Finora:** `ANL-001 ALGO-ANL-003` step 16–17 `informationRatio = excessReturn/trackingError` (trackingError = annualized std of active return so với benchmark). **MATCH** — bổ sung trace (bên cạnh `BR-02-gt-IR-001` Grinold-Kahn existing).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only (CC-ANL-001-05).

### BR-02-palomar-CVAR-001
- **Source:** Palomar **Ch.6 §6.3.9–6.3.10 "VaR / Conditional Value-at-Risk (CVaR)", book p160–161 = PDF p176–177**.
- **Claim (trích p161):** "The conditional value-at-risk (CVaR), also known as expected shortfall (ES), is defined as the expected value of the loss tail: CVaR = E[ | | VaR] … the CVaR is subadditive, which means that the measure satisfies what is expected from diversification by merging portfolios." (VaR drawback: not subadditive; CVaR fixes this).
- **Verify vs Finora:** `ANL-001 ALGO-ANL-003` step 11–12 empirical VaR/CVaR (quantile + tail mean). **MATCH** — bổ sung trace (bên cạnh `BR-02-tsay-empVaR-001` existing; Palomar = xác nhận subadditivity rationale).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only (CC-ANL-001-05).

### BR-02-palomar-DRAWDOWN-001
- **Source:** Palomar **Ch.6 §6.3.11 "Drawdown", book p161–162 = PDF p177–178**.
- **Claim (trích p161–162):** "The drawdown (DD) measures the decline from a historical peak of the cumulative profit or NAV: D = HWM − NAV, HWM = max{NAV, τ∈[0,t]} … the drawdown is a path-dependent measure … maximum drawdown (Max-DD) = max{normalized D, t}".
- **Verify vs Finora:** `PFL-001 ALGO-002` step 5e `maxDrawdown = computeMaxDrawdown(portfolioValues) × 100` + INV-003 (maxDrawdown ≤ 0). **MATCH** — bổ sung trace (bên cạnh `BR-02-wp5-chan-Drawdown-001` existing; Palomar xác nhận high-water-mark definition).
- **Status:** DIRECTLY_VERIFIED · MATCH · trace only (CC-PFL-001-02).

### BR-02-palomar-RISKPARITY-001
- **Source:** Palomar **Ch.11 "Risk Parity Portfolios", book p292 = PDF p308** (ch.11.2 "From Dollar to Risk Diversification": "design the asset allocation so that each asset (or asset class) contributes the same risk level to the overall portfolio").
- **Assess:** PFL-002f = transaction detail — **không có risk allocation / optimization logic**. PFL-001 ALGO-003 = target allocation + drift (value-based, `percentage = value/totalValue`, Σ=100%) — **không phải risk parity** (risk-based allocation chưa có trong Finora). **NOT_APPLICABLE** — ghi nhận như reference nâng cao (PFL-002f/001 chưa model), **không sửa spec**.
- **Status:** DIRECTLY_VERIFIED · NOT_APPLICABLE · ghi nhận (không change record spec).

## Evidence records (ghi vào evidence-registry §5d)

| evidence_id | Subject | Scope | Evidence (source + page) | Status | Action |
|-------------|---------|-------|---------------------------|--------|--------|
| `BR-02-palomar-TXNCOST-001` | Transaction cost = fees + slippage (fees ∝ turnover, 1–30 bps) | PFL-002f | Palomar Ch.6 §6.1 book p149–150 = PDF p165–166 | DIRECTLY_VERIFIED · MATCH (descriptive) | trace (CC-PFL-002F-01) |
| `BR-02-palomar-SHARPE-001` | SR = (wᵀμ − rf)/√(wᵀΣw), annualized √n | PFL-001 | Palomar Ch.6 §6.3.4 book p158 = PDF p174 | DIRECTLY_VERIFIED · MATCH | trace (CC-PFL-001-02) |
| `BR-02-palomar-IR-001` | IR = E(Rp−Rb)/Std(Rp−Rb) vs benchmark | ANL-001 | Palomar Ch.6 §6.3.5 book p159 = PDF p175 | DIRECTLY_VERIFIED · MATCH | trace (CC-ANL-001-05) |
| `BR-02-palomar-CVAR-001` | CVaR/ES = expected loss tail; subadditive | ANL-001 | Palomar Ch.6 §6.3.10 book p161 = PDF p177 | DIRECTLY_VERIFIED · MATCH | trace (CC-ANL-001-05) |
| `BR-02-palomar-DRAWDOWN-001` | Max-DD via high-water mark; path-dependent | PFL-001 | Palomar Ch.6 §6.3.11 book p161–162 = PDF p177–178 | DIRECTLY_VERIFIED · MATCH | trace (CC-PFL-001-02) |
| `BR-02-palomar-RISKPARITY-001` | Risk parity = equal risk contribution per asset | PFL-002f/001 | Palomar Ch.11 §11.2 book p292 = PDF p308 | DIRECTLY_VERIFIED · NOT_APPLICABLE | ghi nhận, không sửa |

## Change records sinh ra (wave 6 — trace-only, không đổi logic)

| change_id | Screen | Thay đổi | Evidence |
|-----------|--------|----------|----------|
| `CC-PFL-002F-01` | PFL-002f | Gắn Book Evidence Trace vào SPEC §12 (brokerFee = transaction fee; slippage không mô hình hóa — noted-variant) — không đổi logic | `BR-02-palomar-TXNCOST-001` |
| `CC-PFL-001-02` | PFL-001 | Gắn Book Evidence Trace vào `ALGO-002_get-portfolio-performance` (Sharpe 5d, MaxDrawdown 5e — bổ sung nguồn) — không đổi logic | `BR-02-palomar-SHARPE-001`, `BR-02-palomar-DRAWDOWN-001` |
| `CC-ANL-001-05` | ANL-001 | Gắn Book Evidence Trace vào `ALGO-ANL-003_get-risk-metrics` (IR step 16–17, CVaR step 11–12 — bổ sung nguồn subadditivity) — không đổi logic | `BR-02-palomar-IR-001`, `BR-02-palomar-CVAR-001` |

### 10b. Decision cần user (wave 6)
1. **PFL-002f slippage:** giữ flat `brokerFee` (hiện tại, VN assumption) hay mở DOMAIN_GAP mô hình slippage (1–30 bps turnover-proportional theo book)? (guardrail "không đổi logic" đang áp dụng — trace-only)
2. **Risk parity (Ch.11):** ghi nhận NOT_APPLICABLE (PFL-002f/001 chưa model risk allocation) hay mở PFL optimization screen mới (PFL-002g candidate)? Default: ghi nhận, không mở screen.
