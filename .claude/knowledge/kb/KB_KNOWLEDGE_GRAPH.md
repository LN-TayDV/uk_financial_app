# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3e: Knowledge Graph (quan hệ xuyên tri thức)

> **Nguồn:** Concept Registry (KB_CONCEPT_REGISTRY.md), Theory Registry (KB_THEORY_REGISTRY.md), Formula Registry (KB_FORMULA_REGISTRY.md), Method Registry (KB_METHOD_REGISTRY.md), Evidence Registry (evidence-registry.md).
> **Mục tiêu:** Cho phép truy vấn tri thức theo nhiều hướng (không chỉ tìm theo tên sách): Concept→Concept, Theory→Theory, Theory→Method, Method→Formula, Method→Input, Input→Output, Output→Analysis, Knowledge→Domain, Author→Contribution, Book→Chapter→Evidence.
> **Quy tắc:** Mỗi edge phải có `from_id`, `from_type`, `to_id`, `to_type`, `relation`, `evidence_id`, `note`. KHÔNG tạo edge không có nguồn.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_KNOWLEDGE_GRAPH.md`.

---

## 1. Node types

| Loại node | Prefix | Mô tả |
|-----------|--------|-------|
| Concept | CON- | Khái niệm, định nghĩa, thuật ngữ |
| Theory | THY- | Lý thuyết, nền tảng học thuật |
| Formula | FML- | Công thức, mô hình, thuật toán |
| Method | MTH- | Phương pháp, quy trình xử lý |
| Evidence | BR- | Bằng chứng trích dẫn (evidence-registry) |
| Book | BK- | Cuốn sách |
| Chapter | CH- | Chương sách |
| Domain | DOM- | Lĩnh vực kiến thức (xem §8 phân loại) |
| Finora | FIN- | Năng lực/domain Finora (ANL, CFN, PFL, TSX, DAT, CAS, APA, etc.) |

---

## 2. Knowledge Graph — edges

### 2.1 Concept → Concept

| from | to | relation | evidence_id | note |
|------|----|----------|-------------|------|
| CON-001 | CON-002 | contains anchor | `BR-02-benninga-ch09-Efficient-001` | Efficient frontier chạy từ GMVP đến max-return portfolio |
| CON-001 | CON-004 | uses | `BR-02-wp5-EXCEL-Correlation-001` | Correlation là đầu vào của covariance → frontier |
| CON-001 | CON-029 | uses | `BR-02-benninga-ch10-VarCov-001` | Covariance matrix là input của frontier optimization |
| CON-002 | CON-029 | computed from | `BR-02-benninga-ch10-VarCov-002` | GMVP = S⁻¹1/(1ᵀS⁻¹1) dùng covariance matrix S |
| CON-003 | CON-004 | uses | Elton Ch.5 extraction | σAB = ρAB·σA·σB |
| CON-003 | CON-029 | extends to | `BR-02-benninga-ch10-VarCov-001` | Two-asset variance → N-asset matrix Var(rp)=xᵀSx |
| CON-004 | CON-029 | element of | `BR-02-wp5-EXCEL-Correlation-001` | Correlation matrix là phần chuẩn hóa của covariance matrix |
| CON-005 | CON-006 | related | `BR-02-benninga5-IRR-001` | IRR là giá trị r làm NPV = 0 |
| CON-005 | CON-007 | discounted at | `BR-02-benninga-ch03-WACC-*` | NPV/DCf chiết khấu theo WACC |
| CON-006 | CON-007 | compared to | `BR-02-benninga5-IRR-001` | IRR so sánh với WACC (opportunity cost) |
| CON-007 | CON-008 | uses | `BR-02-benninga5-CAPM-001` | rE trong WACC đến từ CAPM |
| CON-008 | CON-007 | input of | `BR-02-benninga5-CAPM-001` | CAPM cho rE thành phần WACC |
| CON-009 | CON-007 | uses | `BR-02-benninga5-DCF-001` | DCF chiết khấu FCF theo WACC |
| CON-009 | CON-010 | values | `BR-02-benninga5-DCF-001` | DCF định giá FCF |
| CON-009 | CON-011 | terminal value | `BR-02-benninga5-GordonTV-001` | Gordon TV là terminal value của DCF |
| CON-010 | CON-009 | input of | `BR-02-benninga5-DCF-001` | FCF là input của DCF |
| CON-011 | CON-009 | component of | `BR-02-benninga5-GordonTV-001` | Gordon TV thành phần terminal value của DCF |
| CON-013 | CON-014 | precondition of | Tsay Ch.2 extraction | Stationarity là tiền đề để tính ACF |
| CON-013 | CON-015 | precondition of | `BR-02-tsay-GARCH-001` | Stationarity là tiền đề GARCH |
| CON-014 | CON-015 | related | Tsay Ch.2/3 extraction | ACF/GARCH đều mô hình phụ thuộc theo thời gian |
| CON-015 | CON-016 | alternative for | `BR-02-tsay-GARCH-001` | GARCH là alternative cho VaR parametric |
| CON-016 | CON-024 | complements | `BR-02-palomar-CVAR-001` | CVaR khắc phục khuyết điểm VaR (subadditivity) |
| CON-017 | CON-020 | limits | `BR-02-chan-Kelly-001` | Kelly là upper bound liên quan đến Max-DD ruin |
| CON-017 | CON-002 | alternative to | `BR-02-chan-Kelly-001` | Kelly position sizing vs GMVP (risk-based vs growth-based) |
| CON-018 | CON-019 | extends | `BR-02-gt-IR-001` | Fundamental Law mở rộng IR |
| CON-018 | CON-021 | compares to | `BR-02-elton9-Treynor-001` | IR (vs benchmark) vs Sharpe (vs risk-free) |
| CON-019 | CON-018 | decomposes | `BR-02-gt-Fundamental-001` | IR² = TDC × IC² |
| CON-020 | CON-017 | constraint of | `BR-02-wp5-chan-Drawdown-001` | Max-DD ràng buộc Kelly leverage |
| CON-021 | CON-022 | compared to | `BR-02-elton9-Sharpe-001` | Sharpe (total σ) vs Treynor (β) |
| CON-022 | CON-021 | Sharpe counterpart | `BR-02-elton9-Treynor-001` | Treynor dùng β, Sharpe dùng σ |
| CON-023 | CON-002 | risk-based like | `BR-02-palomar-RISKPARITY-001` | Risk parity phân bổ theo rủi ro như GMVP |
| CON-023 | CON-010 | uses | `BR-02-palomar-RISKPARITY-001` | Risk contribution từ covariance matrix |
| CON-024 | CON-016 | improves | `BR-02-palomar-CVAR-001` | CVaR cải thiện VaR (subadditive) |
| CON-025 | CON-010 | risk-based | `BR-02-palomar-RISKPARITY-001` | Risk parity vs dollar-based allocation |
| CON-026 | CON-027 | validated by | `BR-02-chan-ch01-Backtest-001` | Mean reversion/momentum cần backtest xác thực |
| CON-027 | CON-026 | tests | `BR-02-chan-ch01-Backtest-001` | Backtest xác thực chiến thuật mean reversion/momentum |
| CON-028 | CON-023 | related | `BR-02-harris-Micro-001` | Market microstructure ảnh hưởng transaction cost |
| CON-029 | CON-004 | contains | `BR-02-benninga-ch10-VarCov-001` | Covariance matrix chứa correlation |
| CON-030 | CON-029 | simplifies | Elton Ch.7-9 extraction | Single-index giảm kích thước covariance matrix |
| CON-031 | CON-008 | alternative to | Elton Ch.16 extraction | APT là alternative đa yếu tố đến CAPM |
| CON-034 | CON-002 | diversification removes | TP2006 p.15 | Diversification loại bỏ unsystematic risk,GMVP chỉ mang systematic |

### 2.2 Theory → Theory

| from | to | relation | evidence_id | note |
|------|----|----------|-------------|------|
| THY-001 | THY-002 | extends | Elton Ch.13 extraction | CAPM là equilibrio của MPT (market portfolio trên CML) |
| THY-001 | THY-003 | simplifies covariance | Elton Ch.7-9 extraction | Single-index làm giảm kích thước covariance trong MPT |
| THY-001 | THY-006 | active vs passive | `BR-02-gt-IR-001` | Fundamental Law lý-do tại sao active management có thể tạo giá trị |
| THY-002 | THY-004 | alternative | Elton Ch.16 extraction | APT là alternative đa yếu tố đến CAPM |
| THY-002 | THY-005 | market assumption | Elton Ch.17 extraction | EMH là điều kiện nền của CAPM (giá hiệu quả) |
| THY-006 | THY-001 | active extension | `BR-02-gt-IR-001` | Active management xây trên nền MPT (residual risk vs total risk) |
| THY-007 | THY-008 | alternative VaR | `BR-02-tsay-GARCH-001` | GARCH là alternative parametric cho VaR |
| THY-008 | THY-009 | improves | `BR-02-palomar-CVAR-001` | CVaR cải thiện khuyết điểm VaR (subadditivity) |
| THY-009 | THY-001 | position sizing vs | `BR-02-chan-Kelly-001` | Kelly (growth-based) vs MPT (risk-based) |

### 2.3 Theory → Method

| theory | method | relation | evidence_id | note |
|--------|--------|----------|-------------|------|
| THY-001 | MTH-001 | implements | `BR-02-benninga-ch08-Portfolio-*` | MPT thực hiện qua Mean-Variance Construction |
| THY-001 | MTH-002 | uses | `BR-02-benninga-ch10-VarCov-*` | MPT cần covariance matrix estimation |
| THY-002 | MTH-003 | input of | `BR-02-benninga5-CAPM-001` | CAPM cho rE trong WACC estimation |
| THY-009 | MTH-010 | implements | `BR-02-chan-Kelly-001` | Kelly criterion thực hiện qua optimal leverage |
| THY-008 | MTH-007 | implements | `BR-02-tsay-empVaR-001` | Empirical VaR thực hiện VaR theory |
| THY-006 | MTH-012 | implements | `BR-02-gt-IR-001` | Fundamental Law thực hiện qua IR |

### 2.4 Method → Formula

| method | formula | relation | evidence_id | note |
|--------|---------|----------|-------------|------|
| MTH-001 | FML-001 | uses | Elton Ch.5 extraction | Two-asset portfolio variance |
| MTH-001 | FML-002 | defines | `BR-02-benninga-ch09-Efficient-*` | Efficient frontier định nghĩa frontier |
| MTH-001 | FML-003 | computes | `BR-02-benninga-ch10-VarCov-002` | GMVP formula |
| MTH-002 | FML-004 | computes | `BR-02-benninga-ch10-VarCov-001` | Sample covariance matrix |
| MTH-003 | FML-007 | computes | `BR-02-benninga-ch03-WACC-*` | WACC formula |
| MTH-003 | FML-008 | uses | `BR-02-benninga5-CAPM-001` | CAPM cho rE |
| MTH-004 | FML-009 | computes | `BR-02-benninga5-DCF-001` | DCF EV formula |
| MTH-004 | FML-010 | terminal value | `BR-02-benninga5-GordonTV-001` | Gordon TV |
| MTH-005 | FML-005 | computes | `BR-02-benninga5-IRR-001` | NPV |
| MTH-005 | FML-006 | computes | `BR-02-benninga5-IRR-001` | IRR |
| MTH-006 | FML-010 | computes | `BR-02-benninga5-GordonTV-001` | Gordon TV |
| MTH-007 | FML-015 | computes | `BR-02-tsay-empVaR-001` | Empirical quantile VaR |
| MTH-008 | FML-016 | computes | `BR-02-chan-Kelly-001` | Kelly f = m/s² |
| MTH-008 | FML-016 | multi-portfolio | `BR-02-chan-Kelly-001` | F = C⁻¹M |
| MTH-009 | FML-020 | related | `BR-02-wp5-chan-Drawdown-001` | Max-DD trong backtest risk |
| MTH-010 | FML-023 | uses | `BR-02-palomar-RISKPARITY-001` | Risk parity risk contribution |
| MTH-011 | FML-022 | computes | `BR-02-palomar-TXNCOST-001` | Transaction cost T = fees + slippage |
| MTH-012 | FML-017 | computes | `BR-02-gt-IR-001` | Information Ratio |
| MTH-012 | FML-018 | computes | `BR-02-gt-Fundamental-001` | Fundamental Law IR² = TDC·IC² |
| MTH-013 | FML-021 | computes | `BR-02-wp5-chan-Drawdown-001` | Max-DD formula |

### 2.5 Method → Input / Output

| method | input/output | type | relation | evidence_id | note |
|--------|-------------|------|----------|-------------|------|
| MTH-001 | μ, Σ | input | `BR-02-benninga-ch08-Portfolio-002` | Expected returns & covariance matrix |
| MTH-001 | weights, E(Rp), σp | output | `BR-02-benninga-ch09-Efficient-001` | Optimal weights & frontier metrics |
| MTH-003 | E, D, T_C, rD, rE | input | `BR-02-benninga-ch03-WACC-001` | WACC inputs |
| MTH-003 | WACC | output | `BR-02-benninga-ch03-WACC-002` | WACC output |
| MTH-004 | FCF, WACC, g | input | `BR-02-benninga5-DCF-001` | DCF inputs |
| MTH-004 | EV, Equity Value | output | `BR-02-benninga5-DCF-001` | DCF output |
| MTH-005 | CFt, r | input | `BR-02-benninga5-IRR-001` | NPV/IRR inputs |
| MTH-005 | NPV, IRR | output | `BR-02-benninga5-IRR-001` | NPV/IRR output |
| MTH-007 | historical returns, p | input | `BR-02-tsay-empVaR-001` | VaR inputs |
| MTH-007 | VaR, CVaR | output | `BR-02-tsay-empVaR-001` | VaR output |
| MTH-008 | m, s² / C, M | input | `BR-02-chan-Kelly-001` | Kelly inputs |
| MTH-008 | f, F | output | `BR-02-chan-Kelly-001` | Kelly leverage output |

### 2.6 Output → Analysis

| output | analysis | relation | evidence_id | note |
|--------|----------|--------|-------------|------|
| WACC | DCF discount rate | `BR-02-benninga5-DCF-001` | WACC là tỷ lệ chiết khấu của DCF |
| NPV/IRR | accept/reject decision | `BR-02-benninga5-IRR-001` | NPV > 0 hoặc IRR > WACC → chấp nhận |
| VaR/CVaR | risk limit monitoring | `BR-02-tsay-empVaR-001` | VaR là giới hạn rủi ro |
| Kelly f | position sizing | `BR-02-chan-Kelly-001` | f决定 vị thế đòn bẩy |
| Max-DD | risk constraint | `BR-02-wp5-chan-Drawdown-001` | Max-DD là ràng buộc rủi ro |

### 2.7 Knowledge → Domain

| knowledge | domain | relation | evidence_id | note |
|-----------|--------|----------|-------------|------|
| CON-001 (Efficient Frontier) | Portfolio Theory | belongs to | `BR-02-benninga-ch09-Efficient-001` | Core domain portfolio optimization |
| CON-007 (WACC) | Corporate Finance | belongs to | `BR-02-benninga-ch03-WACC-001` | Cost of capital domain |
| CON-015 (GARCH) | Financial Econometrics | belongs to | `BR-02-tsay-GARCH-001` | Volatility modeling domain |
| CON-017 (Kelly) | Risk Management / Algo Trading | belongs to | `BR-02-chan-Kelly-001` | Position sizing domain |
| CON-023 (Risk Parity) | Portfolio Optimization | belongs to | `BR-02-palomar-RISKPARITY-001` | Asset allocation domain |
| CON-028 (Market Microstructure) | Market Microstructure | belongs to | `BR-02-harris-Micro-001` | Market structure domain |
| KB domain | Finora Domain | maps to | WP2-book-mapping.md | Xem KB_FINORA_DOMAIN_MAPPING.md |

### 2.8 Author → Contribution

| author | contribution | relation | evidence_id | note |
|--------|-------------|----------|-------------|------|
| Elton, Gruber, Brown, Goetzmann | MPT, efficient frontier, APT | `MODERN_PORTFOLIO.pdf` | Ch.4-9, 13, 16, 26 | Core portfolio theory |
| Benninga | WACC, DCF, CAPM, GMVP, portfolio | `Financial-Modeling.pdf` (4th) + `Financial-Modeling-Textbook5th-Ed.pdf` (5th) | Ch.3, 8-10, 28 | Corporate finance + portfolio modeling |
| Tsay | GARCH, VaR, stationarity, time series | `analysis-of-financial-time-series-copy-2ffgm3v.pdf` (638p) + Wiley 2002 (458p) | Ch.2, 3, 7 | Financial econometrics |
| Chan | Kelly, backtest, mean reversion/momentum, Max-DD | `Algorithmic Trading` (225p) | Ch.1, 8 | Algorithmic trading & risk |
| Grinold & Kahn | Information Ratio, Fundamental Law | `Active Portfolio Management` (notes Yan, 31p) | Ch.5, 6 | Active management |
| Palomar | Sharpe, CVaR, Max-DD, transaction cost, risk parity | `portfolio-optimization-book.pdf` (608p) | Ch.6, 11 | Portfolio optimization |
| Harris | Market microstructure, order types, bid-ask | `Trading-Exchanges...Draft Copy.pdf` (113p) | Ch.1-23 | Market microstructure |
| Bodie, Kane, Marcus | Investments (VN translation) | `Đầu Tư Tài Chính.pdf` (190MB scan) | UNVERIFIED (OCR needed) | General investments (not extracted) |

### 2.9 Book → Chapter → Evidence

| book | chapter | evidence_id | page | note |
|------|---------|-------------|------|------|
| BK-Elton9 | Ch.5 | Elton Ch.5 extraction | pp.78-82 | Efficient frontier, two-asset portfolio |
| BK-Elton9 | Ch.26 | `BR-02-elton9-Treynor-001`, `BR-02-elton9-Sharpe-001` | p684, p682 | Treynor, Sharpe |
| BK-Elton9 | Ch.13 | Elton Ch.13 extraction | — | Standard CAPM |
| BK-Elton9 | Ch.16 | Elton Ch.16 extraction | — | APT |
| BK-Elton9 | Ch.17 | Elton Ch.17 extraction | — | EMH |
| BK-Elton9 | Ch.7-9 | Elton Ch.7-9 extraction | — | Single/Multi-index |
| BK-Benninga4 | Ch.3 | `BR-02-benninga-ch03-WACC-*` | pp.77-81 | WACC |
| BK-Benninga4 | Ch.8 | `BR-02-benninga-ch08-Portfolio-*` | pp.197-220 | Portfolio models intro |
| BK-Benninga4 | Ch.9 | `BR-02-benninga-ch09-Efficient-*` | pp.221-250 | Efficient frontier |
| BK-Benninga4 | Ch.10 | `BR-02-benninga-ch10-VarCov-*` | pp.251-267 | Covariance matrix, GMVP |
| BK-Benninga5 | Ch.1 | `BR-02-benninga5-IRR-001` | p58 | IRR |
| BK-Benninga5 | Ch.2 | `BR-02-benninga5-DCF-001` | pp.89-90, 102-103 | DCF |
| BK-Benninga5 | Ch.3 | `BR-02-benninga5-WACC-001`, `BR-02-benninga5-CAPM-001`, `BR-02-benninga5-GordonTV-001` | p109, p111, pp.110,123 | WACC, CAPM, Gordon TV |
| BK-Benninga5 | Ch.5 | `BR-02-benninga5-CAGR-001` | p186 | CAGR |
| BK-Tsay638 | Ch.2 | Tsay Ch.2 extraction | pp.24-26 | Stationarity, ACF |
| BK-Tsay638 | Ch.3 | `BR-02-tsay-GARCH-001` | pp.102-122 | ARCH/GARCH |
| BK-Tsay638 | Ch.7 | `BR-02-tsay-empVaR-001` | book pp.298-299 = PDF pp.323-324 | Empirical VaR |
| BK-Chan | Ch.1 | `BR-02-chan-ch01-Backtest-*` | pp.1-38 | Backtest |
| BK-Chan | Ch.8 | `BR-02-chan-Kelly-001`, `BR-02-wp5-chan-Drawdown-001` | p172 = PDF p190; pp.197-198 | Kelly, Max-DD |
| BK-GTKahn | Ch.5 | `BR-02-gt-IR-001` | pp.6-8 | Information Ratio |
| BK-GTKahn | Ch.6 | `BR-02-gt-Fundamental-001` | pp.9-10 | Fundamental Law |
| BK-Palomar | Ch.6 | `BR-02-palomar-*` | pp.149-178 | TXN cost, Sharpe, IR, CVaR, Max-DD |
| BK-Palomar | Ch.11 | `BR-02-palomar-RISKPARITY-001` | book p292 = PDF p308 | Risk parity |
| BK-Harris | Ch.1-23 | `BR-02-harris-Micro-001` | p1 | Market microstructure |
| BK-TP2006 | p.15 | TP2006 p.15 extraction | p15 | Systematic/unsystematic risk |
| BK-PikeNeale | Ch.13 | Pike & Neale Ch.13 §13.9 | PDF pp.366-367 | Cash operating cycle = stock period + customer credit − supplier credit; CCC example 73+29−46=56 days |
| BK-PikeNeale | Ch.18 | Pike & Neale Ch.18 §18.5-18.7 | PDF pp.504-510 | WACC formula: cost of equity × equity weighting + post-tax cost of debt × debt weighting; WACC as cut-off rate |
| BK-PikeNeale | Ch.19 | Pike & Neale Ch.19 §19.9 | PDF pp.516-525 | WACC as cut-off rate for new investment; capital structure theory |

---

## 2.10 Knowledge → Domain edges (IPM/CFM — bổ sung)

| Knowledge | Domain | Relation | Evidence ID | Note |
|-----------|--------|----------|-------------|------|
| IPM-A1-001 | `portfolio` / `risk` | belongs to | IPM-A1-001 src | Risk & return measurement |
| IPM-A1-002 | `portfolio` | belongs to | IPM-A1-002 src | MPT / Mean-Variance |
| IPM-A1-003 | `valuation` / `portfolio` | belongs to | IPM-A1-003 src | CAPM cost of equity |
| IPM-A1-004 | `valuation` / `risk` | belongs to | IPM-A1-004 src | APT multifactor |
| IPM-A2-001 | `portfolio` | belongs to | IPM-A2-001 src | Asset allocation |
| IPM-A2-002 | `portfolio` | belongs to | IPM-A2-002 src | Portfolio optimization |
| IPM-A2-003 | `portfolio` | belongs to | IPM-A2-003 src | Risk parity |
| IPM-A3-001 | `risk` | belongs to | IPM-A3-001 src | VaR / CVaR |
| IPM-A3-002 | `risk` / `portfolio` | belongs to | IPM-A3-002 src | Max-DD |
| IPM-A3-003 | `portfolio` / `risk` | belongs to | IPM-A3-003 src | Sharpe / Treynor |
| IPM-A4-001 | `portfolio` / `risk` | belongs to | IPM-A4-001 src | Information Ratio |
| IPM-A4-002 | `portfolio` / `risk` | belongs to | IPM-A4-002 src | Fundamental Law |
| IPM-A5-001 | `trading` / `risk` | belongs to | IPM-A5-001 src | Kelly leverage |
| IPM-A5-002 | `trading` | belongs to | IPM-A5-002 src | Backtesting |
| IPM-A6-001 | `portfolio` / `insight` | belongs to | IPM-A6-001 src | Performance attribution |
| CFM-B1-001 | `accounting` | belongs to | CFM-B1-001 src | Financial statements |
| CFM-B1-002 | `accounting` / `insight` | belongs to | CFM-B1-002 src | DuPont ROE |
| CFM-B2-001 | `valuation` | belongs to | CFM-B2-001 src | TVM |
| CFM-B2-002 | `valuation` | belongs to | CFM-B2-002 src | NPV / IRR |
| CFM-B2-003 | `valuation` | belongs to | CFM-B2-003 src | WACC |
| CFM-B2-004 | `valuation` / `tax` | belongs to | CFM-B2-004 src | Capital structure |
| CFM-B3-001 | `cashflow` / `valuation` | belongs to | CFM-B3-001 src | Financial forecasting |
| CFM-B3-002 | `insight` / `valuation` | belongs to | CFM-B3-002 src | CAGR |
| CFM-B4-001 | `valuation` | belongs to | CFM-B4-001 src | DCF |
| CFM-B4-002 | `valuation` / `cashflow` | belongs to | CFM-B4-002 src | FCF |
| CFM-B4-003 | `valuation` | belongs to | CFM-B4-003 src | Gordon TV |
| CFM-B5-001 | `cashflow` | belongs to | CFM-B5-001 src | Working capital / CCC |
| CFM-B6-001 | `risk` | belongs to | CFM-B6-001 src | Systematic/Unsystematic |
| CFM-B7-001 | `valuation` | belongs to | CFM-B7-001 src | Investment decision |

---

## 2.11 Theory → Method edges (IPM/CFM)

| Theory | Method | Relation | Evidence ID | Note |
|--------|--------|----------|-------------|------|
| THY-001 (MPT) | IPM-A2-002 | implements | IPM-A1-002/002 src | MPT → Portfolio Optimization |
| THY-002 (CAPM) | IPM-A1-003 | input of | IPM-A1-003 src | CAPM → Cost of Equity |
| THY-007 (GARCH) | IPM-A3-001 | alternative VaR | IPM-A3-001 src | GARCH → VaR |
| THY-009 (Kelly) | IPM-A5-001 | implements | IPM-A5-001 src | Kelly → Optimal Leverage |
| THY-010 (DCF/Gordon) | CFM-B4-001 | implements | CFM-B4-001/003 src | DCF → Valuation |

---

## 2.12 Method → Formula edges (IPM/CFM)

| Method | Formula | Relation | Evidence ID | Note |
|--------|---------|----------|-------------|------|
| IPM-A1-002 | FML-001 | uses | IPM-A1-002 src | Two-asset portfolio variance |
| IPM-A1-002 | FML-002 | defines | IPM-A1-002 src | Efficient frontier |
| IPM-A1-002 | FML-003 | computes | IPM-A1-002 src | GMVP |
| IPM-A1-003 | FML-008 | computes | IPM-A1-003 src | CAPM |
| IPM-A2-001 | FML-001 | uses | IPM-A2-001 src | Portfolio return & variance |
| IPM-A2-002 | FML-002 | computes | IPM-A2-002 src | Efficient frontier optimization |
| IPM-A3-001 | FML-015 | computes | IPM-A3-001 src | Empirical VaR |
| IPM-A3-001 | FML-023 | computes | IPM-A3-001 src | CVaR |
| IPM-A3-002 | FML-021 | computes | IPM-A3-002 src | Max-DD |
| IPM-A3-003 | FML-019 | computes | IPM-A3-003 src | Sharpe |
| IPM-A3-003 | FML-020 | computes | IPM-A3-003 src | Treynor |
| IPM-A4-001 | FML-017 | computes | IPM-A4-001 src | Information Ratio |
| IPM-A4-002 | FML-018 | computes | IPM-A4-002 src | Fundamental Law |
| IPM-A5-001 | FML-016 | computes | IPM-A5-001 src | Kelly f = m/s² |
| CFM-B2-001 | FML-005 | computes | CFM-B2-001 src | PV |
| CFM-B2-001 | FML-006 | computes | CFM-B2-001 src | IRR |
| CFM-B2-002 | FML-005 | computes | CFM-B2-002 src | NPV |
| CFM-B2-002 | FML-006 | computes | CFM-B2-002 src | IRR |
| CFM-B2-003 | FML-007 | computes | CFM-B2-003 src | WACC |
| CFM-B2-003 | FML-008 | uses | CFM-B2-003 src | CAPM for r_E |
| CFM-B4-001 | FML-009 | computes | CFM-B4-001 src | DCF EV |
| CFM-B4-001 | FML-010 | terminal value | CFM-B4-001 src | Gordon TV |
| CFM-B4-003 | FML-010 | computes | CFM-B4-003 src | Gordon TV |
| CFM-B3-002 | FML-011 | computes | CFM-B3-002 src | CAGR |

---

## 3. Thống kê knowledge graph

| Chỉ số | Số lượng |
|--------|----------|
| Concept → Concept edges | 26 |
| Theory → Theory edges | 9 |
| Theory → Method edges | 14 (9 + 5 IPM/CFM) |
| Method → Formula edges | 40 (16 + 24 IPM/CFM) |
| Method → Input/Output edges | 10 |
| Output → Analysis edges | 5 |
| Knowledge → Domain edges | 35 (7 + 28 IPM/CFM) |
| Author → Contribution edges | 8 |
| Book → Chapter → Evidence edges | 28 (25 + 3 Pike & Neale) |
| **Tổng edges** | **175** |

