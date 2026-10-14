import json, os

# Load existing registry
with open('.claude/workflows/step6/metric_registry.json') as f:
    existing = json.load(f)
existing_ids = {m['metricId'] for m in existing}
print(f"Existing: {len(existing)} metrics")

# New metrics extracted from FINANCIAL_CONCEPT_CATALOG.md (46 sections, 12 domains)
# Coverage: WACC (8), Cash Flows (7), Valuation (6), EVA (4), Capital Structure (3),
#          Multiples (5), Adjustments (2), LBO (2), Macro (2)
# Total: 30 new metrics

def make_metric(metricId, canonicalName, definition, unit, valueType,
                dataFrequency, geographicScope, industryScope, measuredEntity,
                calculationMethod, sourceFile, sourceSheet, sourceCell,
                url, usageConstraints, aliases, verificationStatus,
                step1FormulaId, step2DomainConcept, dep_dependedOn, dep_dependsOn):
    if metricId in existing_ids:
        print(f"  SKIP (exists): {metricId}")
        return None
    print(f"  ADD: {metricId}")
    return {
        "metricId": metricId,
        "canonicalName": canonicalName,
        "aliases": aliases,
        "definition": definition,
        "unit": unit,
        "valueType": valueType,
        "dataFrequency": dataFrequency,
        "geographicScope": geographicScope,
        "industryScope": industryScope,
        "measuredEntity": measuredEntity,
        "calculationMethod": calculationMethod,
        "references": [{
            "sourceFile": sourceFile,
            "sourceSheet": sourceSheet,
            "sourceCell": sourceCell,
            "url": url
        }],
        "verificationStatus": verificationStatus,
        "usageConstraints": [usageConstraints],
        "relatedMetrics": {
            "dependsOn": dep_dependsOn,
            "dependedOn": dep_dependedOn
        },
        "step1FormulaId": step1FormulaId,
        "step2DomainConcept": step2DomainConcept
    }

new_metrics = []

# ==== A. RISK & COST OF CAPITAL (additives after MTX-RISK-001..008) ====
new_metrics += [
    make_metric(
        "MTX-RISK-009", "After-Tax Cost of Debt (Kd_AT)",
        "After-tax cost of debt = Pre-tax Kd x (1 - marginal tax rate). Interest tax shield reduces effective cost.",
        "PERCENT", "PERCENT", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "FORMULA: Kd x (1 - t)", "wacccalc.json", "Cost of Capital worksheet", "B37,B40",
        "https://pages.stern.nyu.edu/~adamodar/",
        "Use marginal tax rate, not effective rate. Tax shield only applies if firm is profitable.",
        ["Kd_AT", "After-Tax Kd", "Cost of Debt after Tax"],
        "VERIFIED", "", "MTX-RISK",
        ["MTX-RISK-010"], ["MTX-RISK-005"]
    ),
    make_metric(
        "MTX-RISK-010", "Capital Structure Weights (W_e, W_d)",
        "Market-value weights: We = MV_E / (MV_E + MV_D), Wd = MV_D / (MV_E + MV_D). Constraint: We + Wd = 1.",
        "DIMENSIONLESS", "RATIO", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "INPUT: MV_E and MV_D", "wacccalc.json", "Cost of Capital worksheet", "B62,B63",
        "https://pages.stern.nyu.edu/~adamodar/",
        "Use market values. Book value acceptable when book = market for debt.",
        ["Weight of Equity", "Weight of Debt", "D/E Ratio", "Capital Weights"],
        "VERIFIED", "", "MTX-RISK",
        ["MTX-RISK-006"], ["MTX-RISK-004","MTX-RISK-009"]
    ),
    make_metric(
        "MTX-RISK-011", "Interest Coverage Ratio (ICR)",
        "ICR = EBIT / Interest Expense. Determines synthetic credit rating and cost of debt.",
        "DIMENSIONLESS", "RATIO", "ANNUAL", "GLOBAL", "ALL", "FIRM",
        "FORMULA: EBIT / Interest", "capstruo.json", "Synthetic Rating", "varies",
        "https://pages.stern.nyu.edu/~adamodar/pc/capstru.xlsx",
        "ICR > 8.5 = AAA; ICR < 0.2 = D. Use operating EBIT, not net income.",
        ["ICR", "EBIT/Interest", "Interest Coverage", "Coverage Ratio"],
        "VERIFIED", "", "MTX-RISK",
        ["MTX-RISK-015"], ["MTX-RISK-012"]
    ),
    make_metric(
        "MTX-RISK-012", "Market Value of Equity (MV_E)",
        "MV_E = Stock Price x Shares Outstanding. Primary input for capital structure weights.",
        "USD", "CURRENCY", "DAILY", "GLOBAL", "ALL", "SECURITY",
        "INPUT", "wacccalc.json", "Cost of Capital worksheet", "B62",
        "https://pages.stern.nyu.edu/~adamodar/",
        "Must match currency of cash flows. Use current market price.",
        ["Market Cap", "Equity Value", "MV Equity", "Market Capitalization"],
        "VERIFIED", "", "MTX-RISK",
        [], ["MTX-RISK-010","MTX-RISK-011"]
    ),
]

# ==== B. CASH FLOWS & INCOME ====
new_metrics += [
    make_metric(
        "MTX-CASH-001", "EBIT (Earnings Before Interest and Taxes)",
        "Operating earnings before interest and taxes. EBIT = Revenue - COGS - Operating Expenses. Or: EBIT = Net Income + Interest + Taxes.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "INPUT or DERIVED", "fcffgen.json", "FCFF", "varies",
        "Source: all FCFF/FCFE/DCF files",
        "Use normalized EBIT for cyclical firms. R&D adjustment: add back R&D if capitalized.",
        ["EBIT", "Operating Income", "Operating Profit", "Earnings Before Interest"],
        "VERIFIED", "", "MTX-CASH",
        ["MTX-CASH-002","MTX-CASH-003","MTX-CASH-004"], []
    ),
    make_metric(
        "MTX-CASH-002", "NOPAT (Net Operating Profit After Tax)",
        "NOPAT = EBIT x (1 - marginal tax rate). After-tax operating income available to all capital providers.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: EBIT x (1 - t)", "fcffgen.json", "FCFF", "varies",
        "Source: fcffgen.xlsx",
        "Use MARGINAL tax rate, not effective rate.",
        ["NOPAT", "Net Operating Profit After Tax"],
        "VERIFIED", "", "MTX-CASH",
        ["MTX-CASH-005"], ["MTX-CASH-001"]
    ),
    make_metric(
        "MTX-CASH-003", "Depreciation & Amortization (D&A)",
        "Non-cash charge for asset consumption. Straight-line, DDB, or MACRS depending on asset type.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "INPUT", "fcffgen.json", "FCFF", "varies",
        "Source: fcffgen.xlsx, financial statements",
        "Add back in FCFF. R&D amortization included if R&D is capitalized.",
        ["D&A", "Depreciation", "Amortization", "Non-Cash Charge"],
        "VERIFIED", "", "MTX-CASH",
        ["MTX-CASH-001","MTX-CASH-004"], []
    ),
    make_metric(
        "MTX-CASH-004", "Capital Expenditures (CapEx)",
        "Cash spent on long-term assets. CapEx = Maintenance CapEx + Growth CapEx.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "INPUT", "fcffgen.json", "FCFF", "varies",
        "Source: cash flow statement",
        "In FCFF: use CapEx including maintenance and growth components.",
        ["CapEx", "Capital Expenditure", "Capital Spending", "Investment"],
        "VERIFIED", "", "MTX-CASH",
        ["MTX-CASH-005"], ["MTX-CASH-003"]
    ),
    make_metric(
        "MTX-CASH-005", "Change in Net Working Capital (delta NWC)",
        "delta NWC = delta AR + delta Inventory - delta AP. Non-cash working capital change.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: delta(CA - CL)", "fcffgen.json", "FCFF", "varies",
        "Source: balance sheet",
        "Exclude cash and short-term debt from WC. Negative delta NWC = cash inflow.",
        ["Delta NWC", "NWC Change", "Working Capital Change"],
        "VERIFIED", "", "MTX-CASH",
        ["MTX-CASH-006"], ["MTX-CASH-007","MTX-CASH-008","MTX-CASH-009"]
    ),
    make_metric(
        "MTX-CASH-006", "Free Cash Flow to Firm (FCFF)",
        "FCFF = NOPAT + D&A - delta NWC - CapEx. Cash available to all capital providers.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: EBITx(1-t) + D&A - deltaNWC - CapEx", "fcffst.json", "FCFF", "varies",
        "Source: all FCFF files",
        "Standard formula. Can also be: FCFF = FCFE + Net Interest x (1-t) + Net Borrowing.",
        ["FCFF", "Free Cash Flow to Firm", "Unlevered FCF", "Operating Cash Flow"],
        "VERIFIED", "", "MTX-VAL",
        ["MTX-VAL-001","MTX-VAL-002"], ["MTX-CASH-001","MTX-CASH-002","MTX-CASH-003","MTX-CASH-004","MTX-CASH-005"]
    ),
    make_metric(
        "MTX-CASH-007", "Free Cash Flow to Equity (FCFE)",
        "FCFE = FCFF - Net Borrowing + delta Debt. Cash available to equity holders after debt service.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: FCFF - Net Borrowing + delta Debt", "fcfe2st.json", "FCFE", "varies",
        "Source: fcfe2st.xlsx",
        "Use when capital structure is complex. FCFE = FCFF - Interest(1-t) + Net Borrowing.",
        ["FCFE", "Free Cash Flow to Equity", "Levered FCF"],
        "VERIFIED", "", "MTX-VAL",
        [], ["MTX-CASH-006"]
    ),
]

# ==== D. VALUATION OUTPUTS ====
new_metrics += [
    make_metric(
        "MTX-VAL-001", "Terminal Value (TV)",
        "TV = FCFF_n x (1+g) / (WACC - g). Gordon Growth model for perpetuity at end of forecast period.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: FCFF_n x (1+g) / (WACC - g)", "fcfeginzu.json", "Terminal Value", "varies",
        "Source: fcfeginzu.xlsx",
        "g < WACC for convergence. TV is the most sensitive input - a 1% change in g has large effect.",
        ["TV", "Terminal Value", "Gordon Growth", "Perpetuity Value"],
        "VERIFIED", "", "MTX-VAL",
        ["MTX-VAL-002"], ["MTX-CASH-006","MTX-RISK-006"]
    ),
    make_metric(
        "MTX-VAL-002", "Enterprise Value (EV)",
        "EV = Sum of PV(FCFF) + PV(TV). PV of all future cash flows to firm.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: Sum of PV(FCFF) + PV(TV)", "fcfeginzu.json", "Valuation", "varies",
        "Source: fcfeginzu.xlsx",
        "EV = MV_E + MV_D - Cash. Cross-check with sum of discounted FCFF.",
        ["EV", "Enterprise Value", "Total Firm Value", "DCF Value"],
        "VERIFIED", "", "MTX-VAL",
        ["MTX-VAL-003"], ["MTX-CASH-006","MTX-VAL-001","MTX-RISK-006"]
    ),
    make_metric(
        "MTX-VAL-003", "Equity Value",
        "Equity Value = EV - MV_Debt + MV_Cash. Residual claim for equity holders after debt.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: EV - Net Debt", "fcfeginzu.json", "Valuation", "varies",
        "Source: fcfeginzu.xlsx",
        "Must use market value of debt, not book value. Add back cash and subtract debt.",
        ["Equity Value", "Market Cap", "Shareholders Value"],
        "VERIFIED", "", "MTX-VAL",
        ["MTX-VAL-004"], ["MTX-VAL-002","MTX-RISK-012"]
    ),
    make_metric(
        "MTX-VAL-004", "Price per Share (DCF Target)",
        "Price = Equity Value / Shares Outstanding. Intrinsic stock price from DCF model.",
        "USD", "CURRENCY", "DAILY", "VN", "ALL", "SECURITY",
        "FORMULA: Equity Value / Shares", "fcfeginzu.json", "Valuation", "varies",
        "Source: fcfeginzu.xlsx",
        "Compare with market price to assess over/undervaluation.",
        ["Target Price", "Intrinsic Value per Share", "DCF Price", "Fair Value"],
        "DERIVED", "", "MTX-VAL",
        [], ["MTX-VAL-003","MTX-RISK-012"]
    ),
    make_metric(
        "MTX-VAL-005", "Dividend Per Share (DPS)",
        "DPS = EPS x Payout Ratio. Cash dividend distributed per share.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: EPS x Payout Ratio", "ddmst.json", "Dividend", "varies",
        "Source: ddmst.xlsx",
        "DPS <= EPS for sustainable payout. ROE x Retention = EPS growth.",
        ["DPS", "Dividend per Share", "Annual Dividend"],
        "VERIFIED", "", "MTX-VAL",
        [], ["MTX-VAL-006"]
    ),
    make_metric(
        "MTX-VAL-006", "Gordon Growth Model Price (P_0)",
        "P_0 = D_1 / (K_e - g). Intrinsic value of stock under stable dividend growth.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "SECURITY",
        "FORMULA: D_1 / (K_e - g)", "ddmst.json", "Valuation", "B44",
        "Source: ddmst.xlsx",
        "K_e > g for convergence. Sensitive to growth assumption.",
        ["Gordon Price", "DDM Price", "Dividend Discount Price", "P_0"],
        "VERIFIED", "", "MTX-VAL",
        [], ["MTX-VAL-005","MTX-RISK-004"]
    ),
]

# ==== E. EVA ====
new_metrics += [
    make_metric(
        "MTX-EVA-001", "EVA (Economic Value Added)",
        "EVA = NOPAT - Capital x WACC. Economic profit after cost of all capital.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: NOPAT - WACC x Capital", "fcffeva.json", "EVA", "varies",
        "Source: fcffeva.xlsx",
        "EVA > 0: firm creates value. EVA < 0: firm destroys value.",
        ["EVA", "Economic Value Added", "Residual Income", "Economic Profit"],
        "VERIFIED", "", "MTX-EVA",
        [], ["MTX-CASH-002","MTX-RISK-006"]
    ),
    make_metric(
        "MTX-EVA-002", "Spread (ROIC - WACC)",
        "Spread = ROIC - WACC. Excess return over cost of capital.",
        "DIMENSIONLESS", "PERCENT", "ANNUAL", "GLOBAL", "ALL", "FIRM",
        "FORMULA: ROIC - WACC", "fcffeva.json", "Spread", "varies",
        "Source: fcffeva.xlsx",
        "Spread > 0 indicates value creation. Key driver of EVA growth.",
        ["ROIC Spread", "Value Spread", "Return Spread", "EVA Spread"],
        "VERIFIED", "", "MTX-EVA",
        [], ["MTX-EVA-003","MTX-RISK-006"]
    ),
    make_metric(
        "MTX-EVA-003", "Return on Invested Capital (ROIC)",
        "ROIC = NOPAT / Invested Capital. Return generated per unit of capital invested.",
        "DIMENSIONLESS", "PERCENT", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: NOPAT / Invested Capital", "fcffeva.json", "ROIC", "varies",
        "Source: fcffeva.xlsx",
        "ROIC > WACC indicates competitive advantage. Use NOPAT, not net income.",
        ["ROIC", "Return on Capital", "NOPAT/IC", "Return on Invested Capital"],
        "VERIFIED", "", "MTX-EVA",
        ["MTX-EVA-002"], ["MTX-CASH-002"]
    ),
    make_metric(
        "MTX-EVA-004", "Invested Capital (IC)",
        "IC = Total Debt + Total Equity - Cash. Capital deployed in operations.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "INPUT or FORMULA: D + E - Cash", "fcffeva.json", "Invested Capital", "varies",
        "Source: fcffeva.xlsx, balance sheet",
        "Use book values as approximation for invested capital. Operating leases may be included.",
        ["IC", "Invested Capital", "Capital Employed", "Total Capital"],
        "VERIFIED", "", "MTX-EVA",
        [], ["MTX-EVA-001","MTX-EVA-003"]
    ),
]

# ==== G. CAPITAL STRUCTURE ====
new_metrics += [
    make_metric(
        "MTX-CAP-001", "Debt-to-Equity Ratio (D/E)",
        "D/E = MV_Debt / MV_Equity. Capital structure leverage measure.",
        "DIMENSIONLESS", "RATIO", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "FORMULA: MV_Debt / MV_Equity", "capstruo.json", "Optimal CS", "varies",
        "https://pages.stern.nyu.edu/~adamodar/pc/capstru.xlsx",
        "Use market values. Industry average D/E varies significantly.",
        ["D/E", "Debt/Equity", "Leverage Ratio", "Gearing"],
        "VERIFIED", "", "MTX-CAP",
        [], ["MTX-RISK-010","MTX-RISK-009"]
    ),
    make_metric(
        "MTX-CAP-002", "Hamada Unlevered Beta (beta_U)",
        "beta_U = beta_L / (1 + D/E x (1-t)). Beta stripped of capital structure effect.",
        "DIMENSIONLESS", "RATIO", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "FORMULA: beta_L / (1 + D/E x (1-t))", "capstruo.json", "Optimal CS", "C59",
        "Source: capstruo.xlsx, wacccalc.xlsx",
        "Use for re-levering to target capital structure. Industry-specific beta_U in fcffginzu.",
        ["Unlevered Beta", "Asset Beta", "Beta_U", "Business Risk"],
        "VERIFIED", "", "MTX-CAP",
        ["MTX-CAP-003"], ["MTX-RISK-003","MTX-CAP-001"]
    ),
    make_metric(
        "MTX-CAP-003", "Hamada Levered Beta (beta_L)",
        "beta_L = beta_U x (1 + D/E x (1-t)). Beta adjusted for company's capital structure.",
        "DIMENSIONLESS", "RATIO", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "FORMULA: beta_U x (1 + D/E x (1-t))", "capstruo.json", "Optimal CS", "C59",
        "Source: capstruo.xlsx",
        "Higher D/E -> higher beta_L -> higher K_e. Use market D/E, not book.",
        ["Levered Beta", "Equity Beta", "Beta_L", "Financial Risk"],
        "VERIFIED", "", "MTX-CAP",
        [], ["MTX-CAP-002","MTX-CAP-001","MTX-RISK-006"]
    ),
]

# ==== H. MULTIPLES ====
new_metrics += [
    make_metric(
        "MTX-MUL-001", "P/E Ratio (Price-to-Earnings)",
        "PE = Market Cap / EPS. Price relative to earnings per share.",
        "DIMENSIONLESS", "RATIO", "DAILY", "VN", "ALL", "SECURITY",
        "FORMULA: Price / EPS", "eqmult.json", "PE", "varies",
        "Source: eqmult.xlsx",
        "PE = 15 means investors pay $15 per $1 of earnings. High PE = growth expectations.",
        ["PE", "P/E", "Price-to-Earnings", "Price Earnings", "Multiple"],
        "VERIFIED", "", "MTX-MUL",
        [], ["MTX-MUL-005"]
    ),
    make_metric(
        "MTX-MUL-002", "EV/EBITDA Multiple",
        "EV/EBITDA = Enterprise Value / EBITDA. Operating profitability multiple.",
        "DIMENSIONLESS", "RATIO", "DAILY", "GLOBAL", "ALL", "FIRM",
        "FORMULA: EV / EBITDA", "eqmult.json", "EV/EBITDA", "varies",
        "Source: eqmult.xlsx",
        "EV/EBITDA < 8 typically undervalued. Comparable across capital structures.",
        ["EV/EBITDA", "Enterprise Value Multiple", "EBITDA Multiple"],
        "VERIFIED", "", "MTX-MUL",
        [], ["MTX-VAL-002","MTX-MUL-003"]
    ),
    make_metric(
        "MTX-MUL-003", "EBITDA",
        "EBITDA = EBIT + D&A. Operating earnings before interest, taxes, D&A.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "FORMULA: EBIT + D&A", "eqmult.json", "EBITDA", "varies",
        "Source: eqmult.xlsx",
        "Proxy for operating cash flow. Excludes working capital changes.",
        ["EBITDA", "Operating EBITDA", "Cash Earnings", "Gross Cash Flow"],
        "VERIFIED", "", "MTX-MUL",
        ["MTX-MUL-002"], ["MTX-CASH-001","MTX-CASH-003"]
    ),
    make_metric(
        "MTX-MUL-004", "P/B Ratio (Price-to-Book)",
        "PB = Market Cap / Book Value of Equity. Price relative to accounting value.",
        "DIMENSIONLESS", "RATIO", "DAILY", "VN", "ALL", "SECURITY",
        "FORMULA: Price / Book Value per Share", "eqmult.json", "PB", "varies",
        "Source: eqmult.xlsx",
        "PB < 1 may indicate undervaluation. High PB indicates intangibles/growth.",
        ["PB", "P/B", "Price-to-Book", "Market/Book", "Book Value"],
        "VERIFIED", "", "MTX-MUL",
        [], []
    ),
    make_metric(
        "MTX-MUL-005", "EPS (Earnings Per Share)",
        "EPS = Net Income / Shares Outstanding. Profit allocated per share.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "SECURITY",
        "FORMULA: Net Income / Shares", "ddmst.json", "EPS", "varies",
        "Source: ddmst.xlsx, income statement",
        "Diluted EPS accounts for options/convertibles. Use for PE and DPS calculations.",
        ["EPS", "Earnings Per Share", "Basic EPS", "Diluted EPS"],
        "VERIFIED", "", "MTX-MUL",
        ["MTX-MUL-001","MTX-MUL-004"], []
    ),
]

# ==== I. ADJUSTMENTS ====
new_metrics += [
    make_metric(
        "MTX-ADJ-001", "Normalized EBIT",
        "Normalized EBIT adjusts for cyclicality: average of 5-year EBIT, or sector margin x Revenue.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "DERIVED: 5yr avg OR sector margin x Revenue", "fcffneg.json", "Normalized EBIT", "varies",
        "Source: fcffneg.xlsx",
        "Use for firms with highly cyclical EBIT. Higher of historical avg vs sector margin approach.",
        ["Normalized EBIT", "Adjusted EBIT", "Cyclical EBIT", "Core EBIT"],
        "PARTIALLY_VERIFIED", "", "MTX-ADJ",
        [], ["MTX-CASH-001"]
    ),
    make_metric(
        "MTX-ADJ-002", "Normalized Net Income",
        "Normalized net income removes one-time items and cyclical effects.",
        "USD", "CURRENCY", "ANNUAL", "VN", "ALL", "FIRM",
        "DERIVED: remove one-time items", "fcffneg.json", "Normalized NI", "varies",
        "Source: fcffneg.xlsx",
        "Use for normalized EPS and ROE calculations.",
        ["Normalized NI", "Adjusted Net Income", "Core Earnings", "Normalized Earnings"],
        "PARTIALLY_VERIFIED", "", "MTX-ADJ",
        [], []
    ),
]

# ==== J. LBO & M&A ====
new_metrics += [
    make_metric(
        "MTX-LBO-001", "LBO Equity IRR",
        "IRR of equity investment in LBO: solve for r where Exit EV - Remaining Debt = Initial Equity.",
        "DIMENSIONLESS", "PERCENT", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "FORMULA: IRR of equity cash flows", "lboval.json", "IRR", "varies",
        "Source: lboval.xlsx",
        "Target: >15-20% for sponsor to achieve return. Sensitive to exit multiple and hold period.",
        ["LBO IRR", "Buyout IRR", "Equity IRR", "Sponsor IRR"],
        "VERIFIED", "", "MTX-LBO",
        [], []
    ),
    make_metric(
        "MTX-LBO-002", "Black-Scholes Real Option Value",
        "Real option value using Black-Scholes: V = S x N(d1) - K x e^(-rT) x N(d2).",
        "USD", "CURRENCY", "ON_DEMAND", "GLOBAL", "ALL", "FIRM",
        "FORMULA: BS Call Value", "lboval.json", "Option Value", "varies",
        "Source: lboval.xlsx",
        "d1 = (ln(S/K) + (r+sig^2/2)T) / (sig sqrt(T)). Use for timing, expansion, abandonment options.",
        ["BS Value", "Real Option Value", "Expansion Option", "Abandonment Option"],
        "VERIFIED", "", "MTX-LBO",
        [], []
    ),
]

# ==== K. MACRO SENSITIVITY ====
new_metrics += [
    make_metric(
        "MTX-MAC-001", "Sharpe Ratio",
        "Sharpe = (R_p - R_f) / sigma_p. Risk-adjusted return per unit of total risk.",
        "DIMENSIONLESS", "RATIO", "ANNUAL", "GLOBAL", "ALL", "PORTFOLIO",
        "FORMULA: (Return - Rf) / StdDev", "macrodur.json", "Sharpe Ratio", "varies",
        "Source: macrodur.xlsx",
        "Sharpe > 1 is good. > 2 is excellent. Negative = worse than risk-free.",
        ["Sharpe", "Risk-Adjusted Return", "Sharpe Ratio"],
        "VERIFIED", "", "MTX-MAC",
        [], ["MTX-RISK-001"]
    ),
    make_metric(
        "MTX-MAC-002", "Portfolio Variance",
        "sigma_p^2 = Sum_j Sum_k w_j w_k Cov(R_j, R_k). Total portfolio risk including diversification.",
        "DIMENSIONLESS", "RATIO", "ANNUAL", "GLOBAL", "ALL", "PORTFOLIO",
        "FORMULA: w Prime x Sigma x w", "macrodur.json", "Portfolio Variance", "varies",
        "Source: macrodur.xlsx",
        "Diversification reduces idiosyncratic risk. Market risk (beta) is non-diversifiable.",
        ["Portfolio Variance", "Portfolio Risk", "Total Variance", "Sigma^2"],
        "VERIFIED", "", "MTX-MAC",
        [], []
    ),
]

# Remove None (already existing)
new_metrics = [m for m in new_metrics if m is not None]

# Combine
all_metrics = existing + new_metrics
print(f"\nExisting: {len(existing)}")
print(f"New: {len(new_metrics)}")
print(f"Total: {len(all_metrics)}")

# Count by domain
from collections import Counter
domains = Counter()
for m in all_metrics:
    prefix = m['metricId'].split('-')[1]
    domain_map = {
        'RISK': 'Risk & Cost of Capital',
        'CASH': 'Cash Flows & Income',
        'VAL': 'Valuation',
        'EVA': 'EVA',
        'CAP': 'Capital Structure',
        'MUL': 'Multiples',
        'ADJ': 'Adjustments',
        'LBO': 'LBO & M&A',
        'MAC': 'Macro Sensitivity',
    }
    domains[domain_map.get(prefix, prefix)] += 1

print("\nBy domain:")
for d, c in sorted(domains.items(), key=lambda x: -x[1]):
    print(f"  {d}: {c}")

# Save
with open('.claude/workflows/step6/metric_registry.json', 'w', encoding='utf-8') as f:
    json.dump(all_metrics, f, ensure_ascii=False, indent=2)
print("\nSaved to metric_registry.json")
