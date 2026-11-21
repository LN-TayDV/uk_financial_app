# BR-41-ross13-ch03 — Ross, Westerfield, Jaffe & Jordan: Corporate Finance 13th Ed — Chapter 3: Financial Statements Analysis and Financial Models

**Source:** Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed., ~1000p
**Extraction:** CF_ROSS13.txt — Chapter 3 spans extract lines ~7745–11726 (pages ~43–69+)
**Verification:** DIRECTLY_VERIFIED (read directly from extracted text)

---

## BR-41-ross13-ch03-001 — ROE, ROA, and the DuPont Identity

| Field | Value |
|-------|-------|
| evidence_id | BR-41-ross13-ch03-001 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed., ~1000p |
| chapter | 3 |
| section | 3.2–3.3 |
| page | ~43–58 |
| content_supported | Return on Equity (ROE) = Net income / Total equity. Relationship: ROE = ROA × Equity multiplier = ROA × (1 + Debt-equity ratio). DuPont identity: ROE = Profit margin × Total asset turnover × Equity multiplier = (Net income / Sales) × (Sales / Total assets) × (Total assets / Total equity). Three drivers: (1) operating efficiency (profit margin), (2) asset use efficiency (total asset turnover), (3) financial leverage (equity multiplier). Example: Prufrock ROE = 13.99% via profit margin 15.69% × total asset turnover .64 × equity multiplier 1.38. Table 3.8: DuPont breakdown for Amazon and Alibaba (2017–2019). Problems: no underlying theory for benchmark selection, conglomerate diversification, non-GAAP international statements, regulated vs competitive industries, different fiscal year ends, one-time events. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | ANL-001 (ROE/ROA/DuPont), CFN-002 (profitability analysis), CFN-003 (leverage analysis) |
| linked_test | none-yet |
| source_file | `BR-41-ross13-ch03.md` |

---

## BR-41-ross13-ch03-002 — Financial Planning Models and Percentage of Sales Approach

| Field | Value |
|-------|-------|
| evidence_id | BR-41-ross13-ch03-002 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed., ~1000p |
| chapter | 3 |
| section | 3.4 |
| page | ~60–65 |
| content_supported | Pro forma financial statements ("as a matter of form") summarize projected future financial status. Simple planning model: all variables scale with sales. Example: Computerfield Corporation — sales +20% → costs +20%, assets +20%, all balance sheet items +20%; dividend as "plug" variable ($190) or debt as plug variable. Percentage of sales approach: separate accounts that vary with sales from those that don't. Income statement: costs at constant % of sales → constant profit margin. Dividend payout ratio = dividends / net income; retention/plowback ratio = addition to retained earnings / net income = 1 − payout ratio. Balance sheet: spontaneous liabilities (accounts payable) vary with sales; notes payable, long-term debt, common stock marked "n/a" (management-set). Capital intensity ratio = total assets / sales (reciprocal of total asset turnover). |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-001 (financial forecasting), CFN-004 (pro forma modeling) |
| linked_test | none-yet |
| source_file | `BR-41-ross13-ch03.md` |

---

## BR-41-ross13-ch03-003 — External Financing Needed (EFN), Internal Growth Rate, Sustainable Growth Rate

| Field | Value |
|-------|-------|
| evidence_id | BR-41-ross13-ch03-003 |
| book | Corporate Finance-13th.pdf — Ross, Westerfield, Jaffe, Jordan, 13th Ed., ~1000p |
| chapter | 3 |
| section | 3.5 |
| page | ~65–69 |
| content_supported | External Financing Needed (EFN) = (Assets / Sales) × ΔSales − (Spontaneous liabilities / Sales) × ΔSales − PM × Projected sales × (1 − d), where PM = profit margin, d = dividend payout ratio. Three components: (1) projected increase in assets (capital intensity × ΔSales), (2) spontaneous increase in liabilities, (3) projected addition to retained earnings (PM × projected sales × retention ratio). Internal growth rate = ROA × b / (1 − ROA × b), where b = plowback/retention ratio — maximum growth with no external financing. Example: Hoffman Company ROA = 13.2%, b = 66.67% → internal growth rate = 9.64%. Sustainable growth rate = ROE × b / (1 − ROE × b) — maximum growth with no external equity, constant debt-equity ratio. Example: Hoffman ROE = 26.4%, b = 66.67% → sustainable growth rate ≈ 20%. Figure 3.1: asset needs vs retained earnings crossover at ~9.64% growth; debt-equity ratio passes 1.0 at ~20% growth. |
| verification_status | DIRECTLY_VERIFIED |
| linked_domain_usecase | CFN-001 (external financing need), CFN-004 (growth planning), CAS-002 (financing gap) |
| linked_test | none-yet |
| source_file | `BR-41-ross13-ch03.md` |

---

## Chapter Summary

Chapter 3 extends Chapter 2's ratio analysis into the DuPont identity (ROE decomposition), financial statement analysis problems, and financial planning models. Key formulas: DuPont identity, EFN equation, internal growth rate (ROA × b / (1 − ROA × b)), sustainable growth rate (ROE × b / (1 − ROE × b)). The chapter introduces pro forma statements, percentage of sales approach, capital intensity ratio, and spontaneous vs. discretionary financing items.

**Related evidence:** BR-40-ross13-ch02 (Chapter 2 — foundation ratios and cash flow identity); BR-02-fnamslx7-DuPont-001 (Mayes Excel — DuPont cross-reference)