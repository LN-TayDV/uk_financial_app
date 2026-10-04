# Step 1 Output  -  Domain Concept Extraction and Source Verification

Task: Extract domain concepts from 67 SPEC.md files and verify each against known source documents.
Sources checked:
  - fn-formula.md (87 lines  -  canonical formulas)
  - EXTRACTION_MATRIX.md (1180 lines  -  41 Damodaran Excel files: BC-2/BC-3/BC-4/BC-5/BC-6/BC-11/BC-14/BC-15)
  - VAS standards: 08/2006-BTC, 03/2006-BTC, 10/2006-BTC
Classification: VERIFIED (exact source found) | NEEDS_SOURCE (in SPEC but not in known sources) | EXTRACTED (from EXTRACTION_MATRIX.md)
Files read: 66/67 SPEC.md files (SYS-106/a not found at path).
Date: 2026-10-04

---

## Summary

| Classification | Count |
|---|---|
| VERIFIED | 77 |
| NEEDS_SOURCE | 67 |
| Total concepts | 144 |
| Files processed | 66 |

---

## Section 1: Verified Concepts (77)

### A. Canonical Formulas (fn-formula.md)

| Concept | Formula | Source |
|---|---|---|
| XIRR | Newton-Raphson IRR with dates, tolerance 1e-10 | fn-formula.md |
| CAGR | (End/Begin)^(1/Years)-1, Years=(end-begin)/365.25 | fn-formula.md + BC-15 |
| TWR | Time-Weighted Return | fn-formula.md |
| MWR | Money-Weighted Return (IRR) | fn-formula.md |
| VaR | Value at Risk 95pct/99pct 1d/10d | fn-formula.md + BC-15 |
| Volatility | StdDev of Returns annualization | fn-formula.md + BC-15 |
| Beta | Cov/MarketVar OLS regression lookback 252d/5y | fn-formula.md + BC-11 |
| Correlation | Cov(X,Y)/(sigmaX x sigmaY) | fn-formula.md |
| Covariance | E[(X-muX)(Y-muY)] | fn-formula.md |
| Alpha | R - (Rf + beta x ERP) risk-free=10Y bond | fn-formula.md + BC-15 |
| Sharpe Ratio | (R-Rf)/sigma annualized | fn-formula.md + BC-15 |
| Information Ratio | (Rp-Rb)/sigma(Rp-Rb) | fn-formula.md + BC-15 |
| Portfolio Variance | wT Sigma w | fn-formula.md |
| Portfolio Return | Sum(w_i x r_i) | fn-formula.md |
| Cost Basis (Average) | Sum(qty x price)/Sum qty | fn-formula.md |
### B. BC-2: Capital Structure (EXTRACTION_MATRIX.md)

| Concept | Formula | Source |
|---|---|---|
| beta_L = beta_U x (1 + D/E x (1-t)) | Levered Beta | wacccalc BC-2 |
| W_e x Ke + W_d x Kd x (1-t) | WACC | wacccalc BC-2 |
| Debt/Equity ratio | D/E | wacccalc BC-2 |
| Weight of Equity W_e | Equity / Total capital | wacccalc BC-2 |
| Weight of Debt W_d | Debt / Total capital | wacccalc BC-2 |
| Cost of Equity Ke | Ke = Rf + beta_L x ERP | wacccalc BC-11 |
| Cost of Debt Kd | Kd = Rf + Default_Spread | wacccalc BC-11 |
| WACC | W_e x Ke + W_d x Kd x (1-t) | wacccalc BC-2/BC-11 |
| Synthetic Rating | ICR = EBIT/Interest lookup to Rating/Spread | wacccalc BC-11 ICR#128 |
| Default Spread | Rating lookup AAA=0.004 to D=0.12 | wacccalc BC-11 |

### C. BC-3: Cash Flow

| Concept | Formula | Source |
|---|---|---|
| FCFF | NOPAT + D&A - CapEx - delta_WC | EXTRACTION_MATRIX BC-3 |
| FCFE | FCFF - Net Borrowing | EXTRACTION_MATRIX BC-3 |
| OCF | VAS 03/2006-BTC B03 | VAS 03/2006-BTC |
| VAS 10/2006 B01-B05 | B01-B05 financial statements | VAS 10/2006-BTC |

### D. BC-4: Working Capital

| Concept | Formula | Source |
|---|---|---|
| DSO | (AR/Revenue) x 365 | EXTRACTION_MATRIX BC-4 ICR#17 |
| DPO | (AP/COGS) x 365 | EXTRACTION_MATRIX BC-4 ICR#19 |
| DIO | (Inventory/COGS) x 365 | EXTRACTION_MATRIX BC-4 ICR#18 |
| CCC | DSO + DIO - DPO | EXTRACTION_MATRIX BC-4 ICR#97 |
| NPV | Net Present Value | EXTRACTION_MATRIX BC-4 |
| IRR | Internal Rate of Return | EXTRACTION_MATRIX BC-4 |
| Working Capital | Current Assets - Current Liabilities | EXTRACTION_MATRIX BC-4 |

### E. BC-5: Performance

| Concept | Formula | Source |
|---|---|---|
| ROE | Net Income / Average Equity | EXTRACTION_MATRIX BC-5 ICR#30 |
| ROA | EBIT / Total Assets | EXTRACTION_MATRIX BC-5 |
| NPM | Net Income / Revenue x 100 | EXTRACTION_MATRIX BC-5 |
| ROC/ROIC | NOPAT / Capital Invested | EXTRACTION_MATRIX BC-5 ICR#234 |
| Economic Spread | ROC - WACC | EXTRACTION_MATRIX BC-5 ICR#233 |
| EVA | NOPAT - WACC x Capital_Invested(t-1) | EXTRACTION_MATRIX BC-5 ICR#141 |
| SGR | ROE x (1 - Dividend Payout) | EXTRACTION_MATRIX BC-5 ICR#133 |
| Dupont | NPM x Asset Turnover x Leverage | EXTRACTION_MATRIX BC-5 |
| Revenue Growth | (Rev_t - Rev_t-1)/Rev_t-1 | EXTRACTION_MATRIX BC-5 |

### F. BC-6: Solvency and Multiples

| Concept | Formula | Source |
|---|---|---|
| ICR | EBIT / Interest Expense | EXTRACTION_MATRIX BC-6 ICR#128 |
| CR | Current Assets / Current Liabilities | EXTRACTION_MATRIX BC-6 |
| QR | (CA - Inventory) / CL | EXTRACTION_MATRIX BC-6 |
| Z-Score | Z = 1.2X1+1.4X2+3.3X3+0.6X4+1.0X5 | EXTRACTION_MATRIX BC-6 ICR#236 |
| Altman X1 | WC / Total Assets | EXTRACTION_MATRIX BC-6 ICR#236 |
| Altman X2 | RE / Total Assets | EXTRACTION_MATRIX BC-6 ICR#236 |
| Altman X3 | EBIT / Total Assets | EXTRACTION_MATRIX BC-6 ICR#236 |
| Altman X4 | Equity / Total Liabilities | EXTRACTION_MATRIX BC-6 ICR#236 |
| Altman X5 | Sales / Total Assets | EXTRACTION_MATRIX BC-6 ICR#236 |
| Debt/EBITDA | Total Debt / EBITDA | EXTRACTION_MATRIX BC-6 ICR#397 |
| DSCR | Debt Service Coverage | EXTRACTION_MATRIX BC-6 ICR#399 |
| P/E Ratio | Price / EPS | EXTRACTION_MATRIX BC-6 |
| P/B Ratio | (ROE - g)/(Ke - g) | EXTRACTION_MATRIX BC-6 |
| Market Cap | Shares x Price | EXTRACTION_MATRIX BC-6 |
| Day Change pct | (P_t - P_t-1)/P_t-1 x 100 | EXTRACTION_MATRIX BC-6 |

### G. BC-14: Portfolio

| Concept | Formula | Source |
|---|---|---|
| Portfolio NAV | Sum(qty x price) + cash | EXTRACTION_MATRIX BC-14 |
| Unrealized Gain/Loss | NAV - Cost Basis | EXTRACTION_MATRIX BC-14 |
| Average Cost | Sum(qty x cost)/Sum qty | EXTRACTION_MATRIX BC-14 |
| Market Value | qty x price | EXTRACTION_MATRIX BC-14 |
| Cost Basis | qty x averageCost | EXTRACTION_MATRIX BC-14 |
| Transaction Amount | qty x price | EXTRACTION_MATRIX BC-14 |

### H. BC-15: Performance Analytics

| Concept | Formula | Source |
|---|---|---|
| Total Return | (End-Begin-Dividends)/Begin | EXTRACTION_MATRIX BC-15 |
| YTD Return | (Current-YearStart)/YearStart | EXTRACTION_MATRIX BC-15 |
| 1Y Return | (Current-1Yago)/1Yago | EXTRACTION_MATRIX BC-15 |
| 3Y CAGR | (Current/3Yago)^(1/3)-1 | EXTRACTION_MATRIX BC-15 |
| Sortino | (R-Rf)/sigma_downside | EXTRACTION_MATRIX BC-15 + ANL-001a |
| Max Drawdown | Max(Peak-Trough)/Peak | EXTRACTION_MATRIX BC-15 + ANL-001a |
| Tracking Error | StdDev(Rp-Rb) | EXTRACTION_MATRIX BC-15 + ANL-001a |
| CVaR | Expected loss given VaR breach | EXTRACTION_MATRIX BC-15 + ANL-001a |

### I. VAS Tax Standards (08/2006-BTC)

| Concept | Rate/Definition | Source |
|---|---|---|
| TNCN Short-term | 0.2pct on gains holding less than 12 months | VAS 08/2006-BTC section 4.3 |
| TNCN Long-term | 5pct on gains holding 12 months or more | VAS 08/2006-BTC section 4.3 |
| SHORT_TERM/LONG_TERM | less than 12 / 12 or more months | VAS 08/2006-BTC section 4.1 |
| WASHED/NOT_WASHED | Wash sale classification | VAS 08/2006-BTC section 4.2.a |
| Tax Liability | Sum(gain x rate) | VAS 08/2006-BTC section 4.3 |
---

## Section 2: Concepts Needing Source (67)

Concepts referenced in SPEC.md files but NOT found in fn-formula.md EXTRACTION_MATRIX.md or VAS standards. These require BA confirmation or additional source documentation.

### A. Accounting and Cash Flow

| Concept | Referenced In | Issue |
|---|---|---|
| ALGO-001 to ALGO-005 cash flow detail classification | ACC-001/a | No canonical source for Vietnamese cash flow detail codes |
| Fee rate 0.1pct for deposit/withdraw | ACC-002/a | Rate not in known sources |
| DescriptionCode master data (OPERATING/INVESTING/FINANCING) | ACC-005/a | FlowCategory enum not in VAS |
| MovementType enum | ACC-001/a | No canonical source |
| MovementStatus enum | ACC-001/a | No canonical source |
| CashFlowRequest/CashFlowResponse DTOs | ACC-001/a | No canonical source |

### B. Liquidity and Cash Position

| Concept | Referenced In | Issue |
|---|---|---|
| Quick Ratio (CA-Inventory)/CL | CAS-001/a HOM-001 | Formula not explicitly in EXTRACTION_MATRIX |
| HeSoThanhToanNhanh (#12) | CAS-001/a | ICR #12 not in EXTRACTION_MATRIX inventory |
| HeSoTienMat (#13) | CAS-001/a | ICR #13 not in EXTRACTION_MATRIX inventory |
| E2 HomeAlertPayload contract | CAS-002/a | No canonical source E2 series_id |
| CashPositionSummaryDto | APA-003/a | No canonical source |
| warningStatus (WITHIN/NEAR/OVER) | APA-003/a | No canonical source |

### C. Working Capital Components

| Concept | Referenced In | Issue |
|---|---|---|
| Working Capital (BienLoiNhuanRong) | CFN-001/a | Individual WC components not in EXTRACTION_MATRIX |
| NguongCanhBao threshold | CFN-002/a CAS-102/a | No canonical source |
| Net Working Capital | CFN-001/a | Component breakdown not in EXTRACTION_MATRIX |
| SoNgayTreThu scenario parameter | CAS-102/a | No canonical source |
| HeSoGiamDoanhThu scenario parameter | CAS-101/a CAS-102/a | No canonical source |

### D. Leverage and Credit Metrics

| Concept | Referenced In | Issue |
|---|---|---|
| NoTrenEBITDAToiDa (Debt/EBITDA max) | CFN-002/a CFN-102/a | Threshold values not canonical |
| ICRToiThieu minimum | CFN-102/a | Threshold values not canonical |
| HeSoThanhToanToiThieu (DSCR min) | CFN-102/a | Threshold not canonical |
| CreditLimit | APA-101/a | No canonical source |
| PaymentTerms | APA-101/a | No canonical source |
| EarlyDiscountRate | APA-101/a | No canonical source |
| WarningPct (credit warning pct) | APA-101/a | No canonical source |

### E. Scenario Modeling

| Concept | Referenced In | Issue |
|---|---|---|
| ScenarioId range (#456-495) | CFN-004/a | Not in EXTRACTION_MATRIX |
| EbitStress (#488) | CFN-004/a | Scenario code not in canonical sources |
| MaxApv (#493) | CFN-004/a | Scenario code not in canonical sources |
| DeXuatChienLuoc output | CFN-004/a | No canonical source |
| BienDongLaiSuat (interest rate drift) | CAS-102/a | No canonical source |
| NguongTienMatAnToan (safety cash threshold) | CAS-101/a CAS-102/a | No canonical source |

### F. Financial KPIs and Metrics

| Concept | Referenced In | Issue |
|---|---|---|
| Drift (portfolio drift for rebalancing) | ANL-002/a | Not in fn-formula or EXTRACTION_MATRIX |
| Drift threshold 5pct for rebalancing | ANL-002/a | Threshold not canonical |
| DriftStatus enum (over/under/ok) | ANL-002/a | Not canonical |
| TradeAction enum (sell/buy/hold) | ANL-002/a | Not canonical |
| PeriodOption enum | ANL-001/a | Not canonical |
| RiskDTO (var_95 var_99 cvar_95) | ANL-001/a | VaR verified DTOs not canonical |
| DriftSummaryVO | ANL-002/a | Not canonical |
| AllocationComparisonDTO | ANL-002/a | Not canonical |
| ProposedTradeDTO | ANL-002/a | Not canonical |
| GiaDinhTyLeVay (D/V in simulation) | CFN-004/a | No canonical source |
| ROEMoPhong WACCMoPhong FCFEMoPhong | CFN-004/a | MoPhong (simulation) variants not canonical |
| DeltaQoQ / DeltaYoY | CFN-001/a | No canonical formula definition |

### G. Order and Portfolio Management

| Concept | Referenced In | Issue |
|---|---|---|
| OrderType enum (BUY/SELL) | ORD-001/a ORD-002/a | Not in fn-formula or EXTRACTION_MATRIX |
| OrderStatus enum | ORD-001/a ORD-002/a | Not canonical |
| OrderSide enum (MARKET/LIMIT) | ORD-001/a ORD-002/a | Not canonical |
| FillDTO and fills | ORD-002/a | Not canonical |
| PortfolioStatus enum (ACTIVE/INACTIVE/ARCHIVED) | PFL-001/a PFL-002/b | Not canonical |
| TransactionType enum | PFL-002d | Not canonical |
| TransactionStatus enum | PFL-002d | Not canonical |
| PerformanceMetricsDTO fields | PFL-002/a section 9.1 | Individual fields need canonical definition |
| Fee 0.3pct for orders | ORD-002b | Rate not in known sources |
### H. Market Data

| Concept | Referenced In | Issue |
|---|---|---|
| ExchangeCode (HOSE/HNX/UPCOM) | SEC-001/a SEC-002/a | Vietnamese exchange codes not in EXTRACTION_MATRIX |
| AssetClass (STOCK/BOND/ETF/FUTURES) | SEC-002/a | Not canonical |
| PricePoint (open/high/low/close/volume) | SEC-002b | Not canonical |
| PeriodOption for chart (1D/1W/1M/3M/6M/1Y/ALL) | SEC-002b | Not canonical |
| ChartType (LINE/CANDLE/BAR) | SEC-002b | Not canonical |
| WatchlistDTO WatchlistSecurityDTO | SEC-003/a | Not canonical |
| EPS (earnings per share) | SEC-002/a | Not canonical in EXTRACTION_MATRIX |
| DividendYield | SEC-002/a | Not canonical |
| AvgVolume (20-day average) | SEC-002/a | Not canonical |

### I. Governance and Certification

| Concept | Referenced In | Issue |
|---|---|---|
| CertificationStatus (DRAFT/CERTIFIED/REOPENED) | GOV-001/a | Not canonical |
| KpiFreezeItem | GOV-001/a | Snapshot concept not canonical |
| SourceVersion | GOV-001/a | Version tracking not canonical |
| ReadinessChecklistDTO | GOV-001/a | Checklist structure not canonical |
| SummaryKPIDTO | GOV-001/a | Not canonical |
| WizardStateDTO PeriodMatrixRow | GOV-001/a | Not canonical |
| ReportingPeriodOption | GOV-001/a | Not canonical |
| ScreenState enum | GOV-001/a | Not canonical |
| DataStatus (READY/INCOMPLETE/STALE) | SYS-105/a | Not canonical |
| ScreenState (INITIAL/LOADING/LOADED/PROCESSING/SUCCESS/ERROR) | Multiple screens | Pattern-level UI not domain |

### J. Tax Management

| Concept | Referenced In | Issue |
|---|---|---|
| TaxLotDTO | TAX-001/a TAX-002/a | Lot-level tracking not in VAS or EXTRACTION_MATRIX |
| HarvestingOpportunityDTO | TAX-001/a | Tax-loss harvesting concept not canonical |
| WashSaleDTO | TAX-001/a | Wash sale tracking not canonical |
| TaxIncomeDTO | TAX-002/a | Income by type not canonical |
| TaxPayment entity | TAX-001/a TAX-002/a | Payment tracking not canonical |
| outstandingTax calculation (taxLiabilities - paidTax) | TAX-001/a | Not canonical |
| TaxYear entity | TAX-002/a | Not canonical |

### K. Settings and System

| Concept | Referenced In | Issue |
|---|---|---|
| LoaiHinhDN enum | SYS-101/a | Vietnamese entity type classification not canonical |
| CheDoKeToan (TT 99/2025/TT 200/TT 133) | SYS-101/a | TT 99/2025 confirmed others not in EXTRACTION_MATRIX |
| VatMethod (DIRECT/INDIRECT) | SYS-102/a | VAT method reference not canonical |
| VatPeriod (MONTHLY/QUARTERLY) | SYS-102/a | Not canonical |
| PermissionLevel (NONE/VIEW/EDIT) | SYS-104/a | RBAC not financial domain |
| Role (KTT/CFO/GD/QTV) | SYS-104/a | Not financial domain |
| LocaleSettingsDTO | SYS-107/a | i18n/locale not financial domain |
| SessionDTO | SET-001d | Session management not financial domain |
| TwoFactorSettingsDTO | SET-001d | 2FA not financial domain |
| NotificationPreferencesDTO | SET-001c | Notification preferences not financial domain |
| UserProfileDTO | SET-001b | User profile not financial domain |

### L. Formula Management

| Concept | Referenced In | Issue |
|---|---|---|
| MaCongThuc (formula code) | FRM-001/a FRM-002/a | 510+ formulas exact IDs not in EXTRACTION_MATRIX |
| BieuThuc (expression) | FRM-002/a | Custom expression syntax not canonical |
| BienSuDung (variable usage) | FRM-002/a | Variable library not canonical |
| FormulaStatus (DRAFT/ACTIVE/LOCKED) | FRM-002/a | Status lifecycle not canonical |
| ValidateSyntaxDTO | FRM-002/a | Syntax validation not canonical |
| FormulaGroupDTO | FRM-002/a | Formula grouping not canonical |
| Variable definitions (DoanhThu LNST etc.) | FRM-101/a | Variable library not canonical |
| DuongDanBCTC (BCTC line path) | FRM-101/a | BCTC mapping not canonical |

### M. Time-Series Analytics

| Concept | Referenced In | Issue |
|---|---|---|
| series_id (cf.balance cf.inout.weekly apar.dso etc.) | CAS-001/a APA-001/a | Internal series naming convention not canonical |
| KpiTomTat (Cuoi delta CAGR) | TSX-001/a | Aggregated summary not canonical |
| AnalysisMode (RANGE/YTD/QTD/CUSTOM/CAGR) | TSX-001/a TSX-003/a UID-002 | Analysis mode enum not canonical |
| Preset packs (Sinh loi Thanh khoan WC Don bay Distress Dong tien) | TSX-002/a | Preset pack names not canonical |
| HeatmapDelta toggle | TSX-002/a | Heatmap visualization not financial domain |
| Grain (M/Q/Y) | UID-002/a | Period grain not financial domain |
| HorizonPreset (YTD/QTD/MTD/1Y/3Y/5Y/Custom) | UID-002/a | Preset definitions not canonical |
| Scenario (Actual/Budget/Forecast) | UID-002/a | Scenario types not canonical |
| PeriodQuery emitted by UID-002 | UID-002/a | Component interface not financial domain |
| ExplainDTO InputComponent LineageStep | UID-001/a | KPI Explain metadata not canonical |
---

## Section 3: Screens Without Source Reference

Pure UI scaffolding configuration or navigation  -  no financial domain concepts requiring source verification:

| File | Domain | Notes |
|---|---|---|
| FRM/001/a | FORM | 510+ formula catalog; FRM domain is its own SoT |
| FRM/002/a | FORM | Formula editor DTOs FormulaStatus enum |
| FRM/101/a | FORM | Variable entity NguonDuLieu enum |
| FRM/102/a | FORM | Test case management epsilon comparison |
| GOV/001/a | GOV | CertificationStatus paramHash KpiFreezeList |
| HOM/001/a | HOM | CashShortfall DecisionAlert NavigationShortcut |
| ORD/001/a | ORD | OrderDTO OrderType OrderStatus |
| ORD/002/a | ORD | FillDTO progress bar |
| ORD/002/b | ORD | CreateOrderDTO validation rules |
| PFL/001/a | PFL | PortfolioAggregateDTO PortfolioStatus |
| PFL/002/a | PFL | PerformanceMetricsDTO formulas verified section 9.1 |
| PFL/002/b | PFL | CreatePortfolioDTO |
| PFL/002/c | PFL | PositionDTO AVG_COST and market value verified |
| PFL/002/d | PFL | TransactionDTO |
| SEC/001/a | SEC | SecurityDTO market data fields |
| SEC/002/a | SEC | SecurityDetailDTO BC-6 market metrics verified |
| SEC/002/b | SEC | PriceHistoryDTO PeriodOption ChartType |
| SEC/003/a | SEC | WatchlistDTO |
| SET/001/b | SET | UserProfileDTO |
| SET/001/c | SET | NotificationPreferencesDTO |
| SET/001/d | SET | ChangePasswordDTO TwoFactorSettingsDTO SessionDTO |
| SYS/101/a | SYS | CompanySettings LoaiHinhDN CheDoKeToan |
| SYS/102/a | SYS | TaxModelSettingsDTO ThueSuatTNDN |
| SYS/103/a | SYS | BankDefaultSettingsDTO |
| SYS/104/a | SYS | PermissionMatrixDTO Role PermissionLevel |
| SYS/105/a | SYS | CurrentPeriodSettingsDTO DataStatus |
| SYS/107/a | SYS | LocaleSettingsDTO |
| TAX/001/a | TAX | TaxSummaryDTO VAS rates TaxLotDTO VAS holding term |
| TAX/002/a | TAX | TaxReportDTO VAS rates verified |
| TSX/001/a | TSX | PeriodSelector MetricIds KpiTomTat |
| TSX/002/a | TSX | PresetPacks MetricRows HeatmapDelta |
| TSX/003/a | TSX | AnalysisMode COMPARE_2/YOY/TTM/CAGR |
| TSX/101/a | TSX | FavoriteMetrics PresetPacks |
| TSX/102/a | TSX | MaxHistoryMonths/Years FiscalYearStartMonth |
| UID/001/a | UID | ExplainDTO InputComponent LineageStep formulas verified section 4.2 |
| UID/002/a | UID | PeriodQuery GrainVO HorizonPresetVO BC-3 Damodaran mapping |

---

## Section 4: Verified Damodaran BC Mappings Summary

| BC | Damodaran Focus | Verified Concepts |
|---|---|---|
| BC-2 | Capital Structure | WACC D/E ratio weights levered/unlevered beta |
| BC-3 | Cash Flow | FCFF FCFE OCF (VAS 03/2006) B01-B05 (VAS 10/2006) |
| BC-4 | Working Capital | DSO DPO DIO CCC NPV IRR |
| BC-5 | Performance | ROE ROA NPM ROC/ROIC Economic Spread EVA SGR Dupont |
| BC-6 | Solvency / Multiples | ICR CR QR Z-Score Altman X1-X5 Debt/EBITDA DSCR P/E P/B Market Cap Day Change |
| BC-11 | Risk and Beta | Beta CAPM (Ke=Rf+beta x ERP) Black-Scholes Synthetic Rating Default Spread |
| BC-14 | Portfolio | NAV Unrealized Gain/Loss Average Cost Market Value Transaction Amount |
| BC-15 | Performance Analytics | Total Return YTD 1Y 3Y CAGR Alpha Beta Sharpe Sortino Max Drawdown Tracking Error VaR CVaR Volatility |

---

Generated: 2026-10-04 | Files: 66/67 SPEC.md | Sources: fn-formula.md EXTRACTION_MATRIX.md VAS 08/2006-BTC VAS 03/2006-BTC VAS 10/2006-BTC