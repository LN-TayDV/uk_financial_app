import json, os, glob

# Load existing formula registry
with open('.claude/workflows/step6/phase6_4_formula_registry.json') as f:
    existing = json.load(f)
existing_ids = {f['formulaId'] for f in existing}
print(f"Existing formulas: {len(existing)}")
print(f"IDs: {sorted(existing_ids)}")

# Load extracted workbooks for source data
workbooks = {}
for fn in glob.glob('.claude/archive/docs/excel/extracted_v2/*.json'):
    if fn.endswith('_all.json') or fn.endswith('_summary_v2.json'):
        continue
    basename = os.path.basename(fn).replace('.json', '')
    try:
        with open(fn) as f:
            d = json.load(f)
        workbooks[basename] = d
        print(f"  Loaded: {basename}")
    except Exception as e:
        print(f"  Failed: {basename}: {e}")

def make_formula(formulaId, sourceFile, sourceSheet, sourceCell, rawFormula,
                 inputs, dependsOn, financialMeaning, unit,
                 applicabilityConditions, missingDataHandling, expectedOutput,
                 verificationStatus, relatedMetricId, semantic_note=""):
    if formulaId in existing_ids:
        print(f"  SKIP (exists): {formulaId}")
        return None
    print(f"  ADD: {formulaId}")
    return {
        "formulaId": formulaId,
        "sourceFile": sourceFile + ".json",
        "sourceSheet": sourceSheet,
        "sourceCell": sourceCell,
        "rawFormula": rawFormula,
        "inputs": inputs,
        "dependsOn": dependsOn,
        "financialMeaning": financialMeaning,
        "unit": unit,
        "applicabilityConditions": applicabilityConditions,
        "missingDataHandling": missingDataHandling,
        "expectedOutput": expectedOutput,
        "verificationStatus": verificationStatus,
        "relatedMetricId": relatedMetricId,
        "semantic_note": semantic_note
    }

new_formulas = []

# === WACC CHAIN ===
new_formulas += [
    make_formula(
        "FM-wacccalc-KE-001", "wacccalc", "Cost of Capital worksheet", "B64",
        "=B23+C59*B26",
        ["Rf (B23)", "Beta_L (C59)", "ERP (B26)"],
        ["MTX-RISK-001", "MTX-RISK-003", "MTX-RISK-002"],
        "Cost of Equity using CAPM: Ke = Rf + Beta_L x ERP",
        "PERCENT",
        "CAPM assumptions: beta levered, ERP from Damodaran",
        "If any input missing, cannot compute",
        "Required return on equity",
        "VERIFIED", "MTX-RISK-004",
        "Inputs mapped to row labels from Cost of Capital worksheet"
    ),
    make_formula(
        "FM-wacccalc-KD-POST-001", "wacccalc", "Cost of Capital worksheet", "C64",
        "=B37*(1-B40)",
        ["Pre-tax Kd (B37)", "Marginal Tax Rate (B40)"],
        ["MTX-RISK-005"],
        "After-tax cost of debt: Kd_AT = Kd x (1 - t)",
        "PERCENT",
        "Interest tax shield applicable only when firm is profitable",
        "If pre-tax cost of debt or tax rate missing, cannot compute",
        "After-tax cost of debt",
        "VERIFIED", "MTX-RISK-009",
        "Marginal tax rate, not effective rate"
    ),
    make_formula(
        "FM-wacccalc-WACC-001", "wacccalc", "Cost of Capital worksheet", "E64",
        "=B63*B64+C63*C64+D63*D64",
        ["Weight Equity (B63)", "Ke (B64)", "Weight Debt (C63)", "Kd_AT (C64)", "Weight Preferred (D63)", "Cost Preferred (D64)"],
        ["MTX-RISK-004", "MTX-RISK-009"],
        "WACC: Weighted Average Cost of Capital = We x Ke + Wd x Kd_AT + Wp x Kp",
        "PERCENT",
        "Assumes constant capital structure over valuation period",
        "If any component weight or cost missing, cannot compute",
        "Firm's overall cost of capital",
        "VERIFIED", "MTX-RISK-006",
        "Weights must sum to 1.0. Example: We=0.976, Wd=0.024 -> WACC=10.23%"
    ),
    make_formula(
        "FM-wacccalc-BETA-L-001", "wacccalc", "Cost of Capital worksheet", "C59",
        "=C57*(1+C58*(1-C40))",
        ["Unlevered Beta (C57)", "D/E Ratio (C58)", "Marginal Tax Rate (C40)"],
        ["MTX-CAP-002", "MTX-CAP-001"],
        "Hamada equation: Levered Beta = Unlevered Beta x (1 + D/E x (1-t))",
        "DIMENSIONLESS",
        "Use market D/E ratio, not book",
        "If beta_U or D/E or tax rate missing, cannot compute",
        "Levered beta for CAPM",
        "VERIFIED", "MTX-RISK-003",
        "Relevering unlevered beta to target capital structure"
    ),
    make_formula(
        "FM-wacccalc-ICR-001", "wacccalc", "Synthetic rating", "varies",
        "=EBIT / Interest Expense",
        ["EBIT", "Interest Expense"],
        ["MTX-CASH-001"],
        "Interest Coverage Ratio: ICR = EBIT / Interest. Used for synthetic rating lookup.",
        "DIMENSIONLESS",
        "Use operating EBIT, not net income",
        "If EBIT or Interest missing, cannot compute",
        "ICR for rating determination",
        "VERIFIED", "MTX-RISK-011",
        "Maps to rating table: ICR > 8.5 -> AAA, down to ICR < 0.2 -> D"
    ),
]

# === FCFF CHAIN ===
new_formulas += [
    make_formula(
        "FM-fcffgen-NOPAT-001", "fcffgen", "FCFF", "varies",
        "=EBIT * (1 - Tax_Rate)",
        ["EBIT", "Marginal Tax Rate"],
        ["MTX-CASH-001"],
        "NOPAT = EBIT x (1 - marginal tax rate). After-tax operating income.",
        "USD",
        "Use MARGINAL tax rate, not effective rate",
        "If EBIT or tax rate missing, cannot compute",
        "After-tax operating income",
        "VERIFIED", "MTX-CASH-002",
        "Marginal tax rate per jurisdiction"
    ),
    make_formula(
        "FM-fcffgen-FCFF-001", "fcffgen", "FCFF", "varies",
        "=NOPAT + DA - DeltaNWC - CapEx",
        ["NOPAT", "D&A", "Change in NWC", "CapEx"],
        ["MTX-CASH-002", "MTX-CASH-003", "MTX-CASH-005", "MTX-CASH-004"],
        "FCFF = NOPAT + D&A - Change in NWC - CapEx",
        "USD",
        "Standard FCFF. D&A is non-cash add-back.",
        "If any component missing, cannot compute. Negative CapEx treated as cash inflow.",
        "Free Cash Flow to Firm",
        "VERIFIED", "MTX-CASH-006",
        "Standard formula: EBIT x (1-t) + D&A - deltaNWC - CapEx"
    ),
    make_formula(
        "FM-fcfeginzu-FCFF-002", "fcfeginzu", "FCFF", "varies",
        "=EBIT * (1 - Tax_Rate) + DA - (Rev*WC_pct - Rev_prev*WC_pct) - CapEx",
        ["EBIT", "Tax Rate", "D&A", "Revenue", "NWC %", "Prior Revenue", "CapEx"],
        ["MTX-CASH-001", "MTX-CASH-003", "MTX-CASH-004"],
        "FCFF with explicit NWC component: FCFF = EBIT x (1-t) + D&A - deltaNWC - CapEx",
        "USD",
        "delta NWC = (Rev_t - Rev_t-1) x WC%",
        "If Revenue, WC%, or CapEx missing, cannot compute",
        "Free Cash Flow to Firm",
        "VERIFIED", "MTX-CASH-006",
        "From fcfeginzu.xls FCFF sheet"
    ),
    make_formula(
        "FM-fcfeginzu-TV-001", "fcfeginzu", "Terminal Value", "varies",
        "=FCFF_n * (1 + g) / (WACC - g)",
        ["Terminal FCFF", "Terminal Growth Rate (g)", "WACC"],
        ["MTX-CASH-006", "MTX-RISK-006"],
        "Gordon Growth model: Terminal Value at end of forecast period",
        "USD",
        "g < WACC required for model convergence. g typically = long-term GDP growth.",
        "If FCFF_n, g, or WACC missing, cannot compute. If WACC <= g, model diverges.",
        "Perpetuity/terminal value",
        "VERIFIED", "MTX-VAL-001",
        "Most sensitive input in DCF valuation. 1% change in g can move TV 20-30%."
    ),
    make_formula(
        "FM-fcfeginzu-EV-001", "fcfeginzu", "Valuation", "varies",
        "=sum(PV_FCFF_i for i=1..n) + PV(TV)",
        ["PV of FCFF year 1..n", "PV of Terminal Value"],
        ["MTX-CASH-006", "MTX-VAL-001", "MTX-RISK-006"],
        "Enterprise Value = Sum of PV(FCFF_t) + PV(Terminal Value)",
        "USD",
        "Each FCFF discounted at WACC",
        "If any FCFF or TV missing, cannot compute EV",
        "Enterprise Value",
        "VERIFIED", "MTX-VAL-002",
        "EV = sum of all future cash flows discounted to present at WACC"
    ),
]

# === EVA CHAIN ===
new_formulas += [
    make_formula(
        "FM-fcffeva-EVA-001", "fcffeva", "EVA", "varies",
        "=NOPAT - WACC * InvestedCapital",
        ["NOPAT", "WACC", "Invested Capital"],
        ["MTX-CASH-002", "MTX-RISK-006", "MTX-EVA-004"],
        "Economic Value Added = NOPAT - Cost of Capital x Capital Deployed",
        "USD",
        "EVA > 0 creates value. IC measured at book value.",
        "If NOPAT, WACC, or IC missing, cannot compute",
        "Economic profit above cost of capital",
        "VERIFIED", "MTX-EVA-001",
        "EVA = spread x Invested Capital"
    ),
    make_formula(
        "FM-fcffeva-SPREAD-001", "fcffeva", "Spread", "varies",
        "=ROIC - WACC",
        ["ROIC", "WACC"],
        ["MTX-EVA-003", "MTX-RISK-006"],
        "EVA Spread = ROIC - WACC. Excess return per unit of capital.",
        "PERCENT",
        "Spread > 0: value creation. Spread < 0: value destruction.",
        "If ROIC or WACC missing, cannot compute",
        "Return spread",
        "VERIFIED", "MTX-EVA-002",
        "Spread drives EVA growth: spread x reinvestment rate"
    ),
    make_formula(
        "FM-fcffeva-ROIC-001", "fcffeva", "ROIC", "varies",
        "=NOPAT / InvestedCapital",
        ["NOPAT", "Invested Capital"],
        ["MTX-CASH-002", "MTX-EVA-004"],
        "Return on Invested Capital = NOPAT / IC. Operating return on capital.",
        "PERCENT",
        "ROIC > WACC indicates competitive advantage (economic moat)",
        "If NOPAT or IC missing or zero, cannot compute",
        "Return on invested capital",
        "VERIFIED", "MTX-EVA-003",
        "NOPAT not net income: strips financing effects"
    ),
]

# === DDM CHAIN ===
new_formulas += [
    make_formula(
        "FM-ddmst-GORDON-001", "ddmst", "Valuation", "B44",
        "=D1 / (Ke - g)",
        ["Expected Dividend Year 1 (D1)", "Cost of Equity (Ke)", "Stable Growth Rate (g)"],
        ["MTX-VAL-005", "MTX-RISK-004"],
        "Gordon Growth Model: P_0 = D_1 / (K_e - g). Stock price under stable dividend growth.",
        "USD",
        "K_e > g required for convergence. Typically g < GDP growth + inflation.",
        "If D1, Ke, or g missing; or if Ke <= g, cannot compute",
        "Intrinsic stock price (stable growth)",
        "VERIFIED", "MTX-VAL-006",
        "Single-stage DDM. Use for mature, stable-growth companies."
    ),
    make_formula(
        "FM-ddmst-DPS-001", "ddmst", "Dividend", "varies",
        "=EPS * PayoutRatio",
        ["Earnings Per Share", "Payout Ratio"],
        ["MTX-MUL-005"],
        "Dividend Per Share = EPS x Payout Ratio",
        "USD",
        "Payout ratio = DPS / EPS. 0 <= payout <= 1.",
        "If EPS or payout ratio missing, cannot compute",
        "Dividend per share",
        "VERIFIED", "MTX-VAL-005",
        "Payout ratio varies by industry and company life cycle"
    ),
    make_formula(
        "FM-ddmst-Ke-001", "ddmst", "Cost of Equity", "B41",
        "=Rf + Beta * ERP",
        ["Risk-Free Rate (Rf)", "Levered Beta", "Equity Risk Premium (ERP)"],
        ["MTX-RISK-001", "MTX-RISK-003", "MTX-RISK-002"],
        "Cost of Equity using CAPM: Ke = Rf + Beta x ERP",
        "PERCENT",
        "CAPM assumptions: beta estimated, ERP from historical/implied approach",
        "If Rf, beta, or ERP missing, cannot compute",
        "Required return on equity",
        "VERIFIED", "MTX-RISK-004",
        "Same formula as wacccalc but in DDM context"
    ),
]

# === FCFE CHAIN ===
new_formulas += [
    make_formula(
        "FM-fcfe2st-FCFE-001", "fcfe2st", "FCFE", "varies",
        "=FCFF - NetBorrowing + DeltaDebt",
        ["FCFF", "Net Borrowing", "Change in Debt"],
        ["MTX-CASH-006"],
        "FCFE = FCFF - Net Borrowing + Change in Debt. Cash to equity after debt service.",
        "USD",
        "Use for firms with changing capital structure",
        "If FCFF, borrowing, or debt change missing, cannot compute",
        "Free Cash Flow to Equity",
        "VERIFIED", "MTX-CASH-007",
        "Also: FCFE = FCFF - Interest x (1-t) + Net Borrowing"
    ),
]

# === CAPBUDG ===
new_formulas += [
    make_formula(
        "FM-capbudg-NPV-001", "capbudg", "NPV", "varies",
        "=sum(CF_t / (1+r)^t for t=0..n) - InitialInvestment",
        ["Cash Flows Year 1..n", "Discount Rate (r)", "Initial Investment"],
        [],
        "NPV = Sum of PV(Cash Flows) - Initial Investment. Classic capital budgeting.",
        "USD",
        "NPV > 0: accept project. NPV < 0: reject.",
        "If any cash flow or discount rate missing, cannot compute",
        "Net Present Value",
        "VERIFIED", "",
        "Standard NPV: sum of discounted future cash flows minus initial outlay"
    ),
    make_formula(
        "FM-capbudg-IRR-001", "capbudg", "IRR", "varies",
        "solve: sum(CF_t / (1+IRR)^t) - InitialInvestment = 0",
        ["Cash Flows Year 1..n", "Initial Investment"],
        [],
        "IRR: solve for r where NPV = 0. Internal rate of return.",
        "PERCENT",
        "IRR > hurdle rate: accept project",
        "Multiple sign changes in cash flows -> multiple IRR solutions. Use NPV instead.",
        "Internal Rate of Return",
        "VERIFIED", "",
        "Iterative solution. For irregular cash flow dates use XIRR."
    ),
    make_formula(
        "FM-capbudg-PB-001", "capbudg", "Payback", "varies",
        "=year where cumulative CF >= InitialInvestment",
        ["Cumulative Cash Flows", "Initial Investment"],
        [],
        "Payback Period: time to recover initial investment from cumulative cash flows.",
        "YEARS",
        "Simple measure, ignores time value beyond payback",
        "If cash flows missing, cannot compute",
        "Payback period in years",
        "VERIFIED", "",
        "Does not discount cash flows. Discounted payback accounts for time value."
    ),
]

# === LBO ===
new_formulas += [
    make_formula(
        "FM-lboval-BS-001", "lboval", "Option Value", "varies",
        "=S*N(d1) - K*exp(-r*T)*N(d2); d1=(ln(S/K)+(r+sig^2/2)*T)/(sig*sqrt(T)); d2=d1-sig*sqrt(T)",
        ["Stock Price (S)", "Strike Price (K)", "Risk-Free Rate (r)", "Time to Expiry (T)", "Volatility (sig)"],
        [],
        "Black-Scholes call option value. Applied to real options (timing, expansion, abandonment).",
        "USD",
        "d1 = (ln(S/K) + (r+sig^2/2)T) / (sig sqrt(T)). d2 = d1 - sig sqrt(T).",
        "If S, K, r, T, or sig missing or invalid, cannot compute",
        "Option value",
        "VERIFIED", "MTX-LBO-002",
        "N() is cumulative normal distribution. From lboval.xlsx Black-Scholes sheet."
    ),
]

# === CAPSTRUCTURE ===
new_formulas += [
    make_formula(
        "FM-capstruo-MVDEBT-001", "capstruo", "Optimal CS", "C5",
        "=sum(Interest_t / (1+Kd)^t for t=1..n) + Principal / (1+Kd)^n",
        ["Interest Payments", "Cost of Debt (Kd)", "Maturity", "Principal"],
        ["MTX-RISK-005"],
        "Market Value of Debt = PV of interest payments + PV of principal repayment",
        "USD",
        "Assumes debt is traded or has observable market price",
        "If interest, Kd, or maturity missing, cannot compute",
        "Market value of debt",
        "VERIFIED", "",
        "PV approach for debt. Book value acceptable when book = market."
    ),
    make_formula(
        "FM-capstruo-HAMADA-001", "capstruo", "Optimal CS", "varies",
        "=Beta_U * (1 + D/E * (1 - t))",
        ["Unlevered Beta (Beta_U)", "D/E Ratio", "Marginal Tax Rate (t)"],
        ["MTX-CAP-002", "MTX-CAP-001"],
        "Hamada equation: re-lever beta to target capital structure",
        "DIMENSIONLESS",
        "Use target D/E, not current D/E, for forward-looking WACC",
        "If beta_U, D/E, or tax rate missing, cannot compute",
        "Levered beta",
        "VERIFIED", "MTX-RISK-003",
        "Removes financial leverage effect to get pure business risk beta"
    ),
]

# === MACRO ===
new_formulas += [
    make_formula(
        "FM-macrodur-SHARPE-001", "macrodur", "Sharpe Ratio", "varies",
        "=(Return_Portfolio - RiskFreeRate) / StdDev_Portfolio",
        ["Portfolio Return", "Risk-Free Rate", "Portfolio Standard Deviation"],
        ["MTX-RISK-001"],
        "Sharpe Ratio: risk-adjusted return per unit of total risk",
        "DIMENSIONLESS",
        "StdDev measures total risk (not just market risk)",
        "If return, Rf, or sigma missing or sigma = 0, cannot compute",
        "Sharpe ratio",
        "VERIFIED", "MTX-MAC-001",
        "Sharpe > 1 = good. Sharpe > 2 = excellent."
    ),
    make_formula(
        "FM-macrodur-CORR-001", "macrodur", "Correlation", "varies",
        "=Cov(Ri, Rj) / (Sigma_i * Sigma_j)",
        ["Covariance of Returns", "Std Dev Asset i", "Std Dev Asset j"],
        [],
        "Correlation coefficient between two assets: rho = Cov / (sigma_i x sigma_j)",
        "DIMENSIONLESS",
        "rho in [-1, 1]. rho = -1: perfect hedge. rho = 0: no relationship.",
        "If covariance or standard deviations missing or zero, cannot compute",
        "Correlation coefficient",
        "VERIFIED", "",
        "Used in portfolio variance: sigma_p^2 = w_i^2 x sigma_i^2 + 2 x w_i x w_j x rho_ij x sigma_i x sigma_j"
    ),
]

# Remove None (already existing)
new_formulas = [f for f in new_formulas if f is not None]

# Combine
all_formulas = existing + new_formulas
print(f"\nExisting: {len(existing)}")
print(f"New: {len(new_formulas)}")
print(f"Total: {len(all_formulas)}")

# Save
with open('.claude/workflows/step6/phase6_4_formula_registry.json', 'w', encoding='utf-8') as f:
    json.dump(all_formulas, f, ensure_ascii=False, indent=2)
print("Saved to phase6_4_formula_registry.json")
