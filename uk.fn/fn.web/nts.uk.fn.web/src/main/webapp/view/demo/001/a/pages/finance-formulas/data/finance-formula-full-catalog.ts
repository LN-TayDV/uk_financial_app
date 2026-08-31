/** AUTO-GENERATED from Java DOM — do not edit by hand. */
/** Regenerate: node view/demo/001/a/pages/finance-formulas/scripts/generate-formula-catalog.mjs */

export type FormulaCatalogEntry = {
    num: number;
    desc: string;
    javaClass: string;
    module: string;
    hasApi: boolean;
    hasEvaluate: boolean;
};

export const FORMULA_FULL_CATALOG: FormulaCatalogEntry[] = [
    {
        num: 1,
        desc: 'NWC = CA - CL',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 2,
        desc: 'ΔNWC = Ending NWC - Beginning NWC',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 3,
        desc: 'OCF cash-basis (legacy): EBIT + Depreciation - Taxes. @deprecated Prefer Ross #4',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 4,
        desc: 'OCF = EBIT(1-T) + Depreciation (Ross / CFA preferred)',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 5,
        desc: 'CFFA = OCF - NCS - ΔNWC',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 6,
        desc: 'Cash Flow to Creditors = Interest Paid - Net New Borrowing',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 7,
        desc: 'Cash Flow to Stockholders = Dividends - Net New Equity Raised',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 8,
        desc: 'Net Capital Spending = Ending NFA - Beginning NFA + Depreciation',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 9,
        desc: 'Tax Shield = Depreciation × Tax Rate',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 10,
        desc: 'Free Cash Flow = OCF - Capital Spending - ΔNWC',
        javaClass: 'statements.FinancialStatementsFormulas',
        module: 'FINANCIAL_STATEMENTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 11,
        desc: 'Current Ratio = CA / CL',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 12,
        desc: 'Quick Ratio = (CA - Inventory) / CL',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 13,
        desc: 'Cash Ratio = Cash / CL',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 14,
        desc: 'Inventory Turnover = COGS / Inventory',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 15,
        desc: 'Days Inventory = 365 / Inventory Turnover',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 16,
        desc: 'Receivable Turnover = Sales / AR',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 17,
        desc: 'DSO = 365 / Receivable Turnover',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 18,
        desc: 'Payable Turnover = COGS / AP',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 19,
        desc: 'DPO = 365 / Payable Turnover',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 20,
        desc: 'Total Asset Turnover = Sales / Total Assets',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 21,
        desc: 'Fixed Asset Turnover = Sales / Net Fixed Assets',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 22,
        desc: 'Profit Margin = Net Income / Sales',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 23,
        desc: 'Operating Margin = EBIT / Sales',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 24,
        desc: 'ROA = Net Income / Total Assets',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 25,
        desc: 'ROE = Net Income / Equity',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 26,
        desc: 'EPS = Net Income / Shares Outstanding',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 27,
        desc: 'PE Ratio = Price / EPS',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 28,
        desc: 'Market-to-Book = Market Value Equity / Book Equity',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 29,
        desc: 'Equity Multiplier = Assets / Equity',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 30,
        desc: 'ROE = Profit Margin × Asset Turnover × Equity Multiplier (DuPont)',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 31,
        desc: 'FV = PV(1+r)^n',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 32,
        desc: 'PV = FV/(1+r)^n',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 33,
        desc: 'r = (FV/PV)^(1/n)-1',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 34,
        desc: 'n = ln(FV/PV)/ln(1+r)',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 35,
        desc: 'FV Annuity = PMT[((1+r)^n-1)/r]',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 36,
        desc: 'PV Annuity = PMT[(1-(1+r)^-n)/r]',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 37,
        desc: 'FV Annuity Due = FV Annuity × (1+r)',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 38,
        desc: 'PV Annuity Due = PV Annuity × (1+r)',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 39,
        desc: 'PV Perpetuity = C/r',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 40,
        desc: 'PV Growing Perpetuity = C1/(r-g); requires r > g (RWJ/BMA).',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 41,
        desc: 'PV Growing Annuity = PMT/(r-g)[1-((1+g)/(1+r))^n]; requires r > g.',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 42,
        desc: 'EAR = (1+APR/m)^m - 1',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 43,
        desc: 'APR = m[(1+EAR)^(1/m)-1]',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 44,
        desc: 'Continuous Compounding FV = PV e^(rt)',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 45,
        desc: 'Bond Price = PV(Coupons) + PV(Face Value) @param couponPerPeriod coupon cash flow each period @param faceValue redemption at maturity @param ytm yield to mat…',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 46,
        desc: 'Coupon = Coupon Rate × Face Value',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 47,
        desc: 'Current Yield = Annual Coupon / Bond Price',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 48,
        desc: 'YTM',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 49,
        desc: 'Capital Gain Yield = YTM - Current Yield',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 50,
        desc: 'Macaulay Duration = Σ[t × PV(CF)] / Price @param cashFlows per-period cash flows including face at last period',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 51,
        desc: 'Modified Duration = Duration / (1 + YTM)',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 52,
        desc: 'Convexity = Σ[PV(CF) t(t+1)] / [P(1+y)^2]',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 53,
        desc: 'P0 = D1/(k-g)',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 54,
        desc: 'D1 = D0(1+g)',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 55,
        desc: 'Dividend Yield = D1/P0',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 56,
        desc: 'Capital Gain Yield = g',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 57,
        desc: 'Total Return = Dividend Yield + Capital Gain Yield',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 58,
        desc: 'k = D1/P0 + g',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 59,
        desc: 'Sustainable Growth = ROE × Retention Ratio',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 60,
        desc: 'Retention Ratio = 1 - Dividend Payout Ratio',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 61,
        desc: 'Dividend Payout = Dividends / Net Income',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 62,
        desc: 'NPV = Σ CFt / (1+r)^t -CF[0] typically initial investment (negative)',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 63,
        desc: 'IRR -rate where NPV = 0 (secant/finite-diff fallback).',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 64,
        desc: 'MIRR -modified internal rate of return @param financeRate cost of capital for negative flows @param reinvestRate reinvestment rate for positive flows',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 65,
        desc: 'PI = PV Inflows / Initial Investment (absolute value of t=0 outflow)',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 66,
        desc: 'Payback Period -periods until cumulative CF ≥ 0',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 67,
        desc: 'Discounted Payback Period',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 68,
        desc: 'Incremental CF = CF with project - CF without project',
        javaClass: 'budgeting.CapitalBudgetingFormulas',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 69,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 70,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'CAPITAL_BUDGETING',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 71,
        desc: 'Holding Period Return = (P1 - P0 + D) / P0',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 72,
        desc: 'Expected Return = Σ Pi Ri',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 73,
        desc: 'Variance = Σ Pi (Ri - E(R))²',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 74,
        desc: 'Std Dev = √Variance',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 75,
        desc: 'Coefficient of Variation = σ/ E(R)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 76,
        desc: 'Covariance = Σ Pi (Ri - E(Ri))(Rm - E(Rm))',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 77,
        desc: 'Correlation = Cov / (σi σm)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 78,
        desc: 'Portfolio Return = Σ Wi Ri',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 79,
        desc: 'Portfolio Variance = Σ Wi² σi² + Σ Σ Wi Wj Covij @param weights asset weights @param covMatrix symmetric covariance matrix [i][j]',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 80,
        desc: 'Beta = Cov(Ri, Rm) / Var(Rm)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 81,
        desc: 'CAPM = Rf + β(Rm - Rf)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 82,
        desc: 'Sharpe Ratio = (Rp - Rf) / σp',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 83,
        desc: 'Cost of Debt = Interest / Market Value Debt',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 84,
        desc: 'After-tax Cost Debt = Kd(1-T)',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 85,
        desc: 'Cost Preferred = Dp / Pp',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 86,
        desc: 'Cost Equity = D1/P0 + g',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 87,
        desc: 'Cost Equity (CAPM) = Rf + β(Rm - Rf)',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 88,
        desc: 'WACC = Wd Kd(1-T) + Wp Kp + We Ke',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 89,
        desc: 'Unlevered Beta = Levered Beta / [1 + (1-T)(D/E)]',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 90,
        desc: 'Levered Beta = βU [1 + (1-T)(D/E)]',
        javaClass: 'capital.CostOfCapitalFormulas',
        module: 'COST_OF_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 91,
        desc: 'DOL = %ΔEBIT / %ΔSales',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 92,
        desc: 'DFL = %ΔEPS / %ΔEBIT',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 93,
        desc: 'DTL = DOL × DFL',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 94,
        desc: 'EPS = (NI - Preferred Dividends) / Shares',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 95,
        desc: 'Interest Tax Shield = Debt × Tax Rate',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 96,
        desc: 'PV(Tax Shield) = Tc × Debt',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 97,
        desc: 'CCC = Inventory Period + Receivable Period - Payable Period',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 98,
        desc: 'Inventory Period = Inventory / COGS × 365',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 99,
        desc: 'Receivable Period = AR / Sales × 365',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 100,
        desc: 'Payable Period = AP / COGS × 365',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 101,
        desc: 'NWC = CA - CL',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 102,
        desc: 'Working Capital Turnover = Sales / NWC',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 103,
        desc: 'EOQ = √(2DS/H)',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 104,
        desc: 'Reorder Point = Demand × Lead Time',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 105,
        desc: 'Baumol Cash Model C* = √(2FT/i)',
        javaClass: 'working.WorkingCapitalFormulas',
        module: 'WORKING_CAPITAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 106,
        desc: 'Call Payoff = max(S - K, 0)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 107,
        desc: 'Put Payoff = max(K - S, 0)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 108,
        desc: 'Call Profit = Payoff - Premium',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 109,
        desc: 'Put Profit = Payoff - Premium',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 110,
        desc: 'Put-Call Parity check residual: C + PV(K) - P - S (should be ≈ 0)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 111,
        desc: 'One-step binomial call option price @param upFactor u (>1), downFactor d (<1), riskNeutralProb q',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 112,
        desc: 'Black-Scholes-Merton Call (q=0); see overload with dividend yield',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 113,
        desc: 'Forward Premium = (F - S) / S',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 114,
        desc: 'Interest Rate Parity implied forward: F = S × (1+id)/(1+if)',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 115,
        desc: 'PPP implied spot ratio: S = S0 × (1+infl_d)/(1+infl_f)',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 116,
        desc: 'Cross Rate = (A/B) × (B/C)',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 117,
        desc: 'Enterprise Value = Equity + Debt - Cash',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 118,
        desc: 'EBITDA = EBIT + Depreciation + Amortization',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 119,
        desc: 'FCFF = EBIT(1-T) + Dep - ΔNWC - Capex',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 120,
        desc: 'FCFE = FCFF - Interest(1-T) + Net Borrowing',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 121,
        desc: 'Economic Profit = NOPAT - (Capital *WACC)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 122,
        desc: 'NOPAT = EBIT(1-T)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 123,
        desc: 'Book Value per Share = Equity / Shares',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 124,
        desc: 'Market Cap = Price *Shares',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 125,
        desc: 'PEG = (P/E) / Growth',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 126,
        desc: 'Debt Ratio = Debt / Assets',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 127,
        desc: 'Debt-to-Equity = Debt / Equity',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 128,
        desc: 'Times Interest Earned = EBIT / Interest',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 129,
        desc: 'Cash Coverage = (EBIT + Dep) / Interest',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 130,
        desc: 'Gross Margin = (Sales - COGS) / Sales',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 131,
        desc: 'Net Margin = NI / Sales',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 132,
        desc: 'Asset Growth = (Ending - Beginning) / Beginning',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 133,
        desc: 'Revenue Growth = (Current - Prior) / Prior',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 134,
        desc: 'CAGR = (Ending / Beginning)^(1/n) - 1',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 135,
        desc: 'Real Return = (1 + Nominal) / (1 + Inflation) - 1',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 136,
        desc: 'Fisher: (1+r) = (1+real)(1+inflation) -returns nominal r',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 137,
        desc: 'Break-even Quantity = Fixed Cost / (Price - Variable Cost)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 138,
        desc: 'Contribution Margin = Price - Variable Cost',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 139,
        desc: 'Accounting Break-even = FC / (Price - VC - D&A/Q)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 140,
        desc: 'Market Value Added = MVE - Book Equity',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 141,
        desc: 'EVA = NOPAT - Capital Charge',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 142,
        desc: 'Capital Charge = WACC *Invested Capital',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 143,
        desc: 'Retention Ratio = (NI - Dividends) / NI',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 144,
        desc: 'Dividend Payout = Dividends / NI',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 145,
        desc: 'Internal Growth Rate = (ROA *b) / (1 - ROA *b)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 146,
        desc: 'Sustainable Growth = ROE *b (Ross; constant D/E, no new equity)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 147,
        desc: 'Price-to-Sales = Market Cap / Sales',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 148,
        desc: 'EV/EBITDA = Enterprise Value / EBITDA',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 149,
        desc: 'Tobin\'s Q = Market Value Assets / Replacement Cost',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 150,
        desc: 'Jensen Alpha = Actual Return - CAPM Return',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 151,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 152,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 153,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 154,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 155,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 156,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 157,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 158,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 159,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 160,
        desc: 'Hedge fund net return (simplified 2/20)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 161,
        desc: 'DPI = cumulative distributions / paid-in capital',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 162,
        desc: 'RVPI = NAV / paid-in capital',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 163,
        desc: 'TVPI = DPI + RVPI',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 164,
        desc: 'Commodity roll yield = (Spot - Futures) / Spot',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 165,
        desc: 'FCFF = EBIT(1-T) + Dep - ΔNWC - Capex',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 166,
        desc: 'FCFE = FCFF - Interest(1-T) + Net Borrowing',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 167,
        desc: 'Cash flow from operations ratio = OCF / Current Liabilities',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 168,
        desc: 'Cash flow margin = OCF / Sales',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 169,
        desc: 'Cash flow to debt = OCF / Total Debt',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 170,
        desc: 'Cash interest coverage = (OCF + Interest Paid) / Interest Paid',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 171,
        desc: 'Cash conversion efficiency = OCF / Net Income',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 172,
        desc: 'Defensive interval = (Cash + Marketable Securities) / Daily Cash Outflow',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 173,
        desc: 'Cash burn rate (monthly) = (Beginning Cash - Ending Cash) / months',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 174,
        desc: 'Cash runway (months) = Cash / Monthly Burn',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 175,
        desc: 'Dividend coverage (cash) = OCF / Dividends Paid',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 176,
        desc: 'Capex to depreciation = Capex / Depreciation',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 177,
        desc: 'Reinvestment rate = (Capex + ΔNWC) / OCF',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 178,
        desc: 'Cash flow at risk (parametric) = μ - z ×σ',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 179,
        desc: 'Net debt = Total Debt - Cash',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 180,
        desc: 'Miller-Orr spread h = 3 ×∛(3Fσ²/4i); return point offset = h/3 (Ross)',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 181,
        desc: 'Miller-Orr return point = L + spread/3',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 182,
        desc: 'Miller-Orr upper cash = L + spread',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 183,
        desc: 'Cash flow identity check residual = OCF + CFI + CFF - ΔCash',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 184,
        desc: 'Quality of earnings = OCF / Net Income',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 185,
        desc: 'NWC turnover alias',
        javaClass: 'cashflow.CashFlowManagementFormulas',
        module: 'CASH_FLOW_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 186,
        desc: 'Effective tax rate = Taxes / Pre-tax Income',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 187,
        desc: 'Cash tax rate = Cash Taxes / Pre-tax Income',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 188,
        desc: 'NOPAT = EBIT × (1 - T)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 189,
        desc: 'Interest tax shield (annual) = Interest × T',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 190,
        desc: 'Depreciation tax shield = Depreciation × T',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 191,
        desc: 'PV interest tax shield (perpetuity) = T × D',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 192,
        desc: 'PV interest tax shield (finite) = T × D × [1 - (1+Kd)^-n] / Kd',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 193,
        desc: 'After-tax cost of debt = Kd × (1 - T)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 194,
        desc: 'Taxable income = EBIT - Interest (simplified)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 195,
        desc: 'Taxes payable = Taxable Income × T (if positive)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 196,
        desc: 'NOL carryforward shield value = NOL × T',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 197,
        desc: 'Deferred tax liability change impact on cash tax',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 198,
        desc: 'Dividend tax drag = Dividend × Td',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 199,
        desc: 'Personal tax WACC adjustment factor (Miller 1977 simplified)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 200,
        desc: 'APV tax shield component = PV(Tc × Interest stream)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 201,
        desc: 'Capital gains tax on sale = Gain × Tcg',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 202,
        desc: 'After-tax salvage = Salvage - max(0, Salvage - Book) × T (Ross NPV tax)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 203,
        desc: 'After-tax operating cash flow = OCF × (1 - T) + Dep × T',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 204,
        desc: 'Marginal tax rate (given bracket)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 205,
        desc: 'Transfer pricing markup = Cost × (1 + markup)',
        javaClass: 'tax.CorporateTaxFormulas',
        module: 'CORPORATE_TAX',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 206,
        desc: 'Portfolio beta = Σ Wi βi',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 207,
        desc: 'Portfolio expected return = Σ Wi E(Ri)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 208,
        desc: 'Portfolio std dev from variance',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 209,
        desc: 'Capital market line return = Rf + [(Rm-Rf)/σm]×σp',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 210,
        desc: 'Security market line expected return = Rf + β(Rm-Rf)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 211,
        desc: 'Tangency portfolio weight (asset 1, two-asset)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 212,
        desc: 'Herfindahl-Hirschman Index = Σ Wi²',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 213,
        desc: 'Effective number of bets = 1 / HHI',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 214,
        desc: 'Diversification ratio = Σ Wi σi / σp',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 215,
        desc: 'Rebalance trade amount = |target - current| *portfolio value',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 216,
        desc: 'Risk contribution (marginal) = Wi *Cov(i,p) / σp',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 217,
        desc: 'Optimal risky portfolio Sharpe',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 218,
        desc: 'Bond stock mix -equity weight from target beta',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 219,
        desc: 'Liability-relative surplus = Assets - PV(Liabilities)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 220,
        desc: 'Immunization -duration match residual',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 221,
        desc: 'Dollar VaR (parametric, positive loss) -CFA convention',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 222,
        desc: 'Maximum drawdown = (Peak - Trough) / Peak',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 223,
        desc: 'Downside deviation from MAR (full sample, CFA Sortino)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 224,
        desc: 'Sortino (computed)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 225,
        desc: 'Black-Litterman implied equilibrium return >=δ Σ w (simplified: CAPM aggregate)',
        javaClass: 'portfolio.PortfolioManagementFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 226,
        desc: 'APV = NPV(unlevered) + PV(tax shields) - PV(distress costs)',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 227,
        desc: 'Unlevered firm value = Σ UFCF / (1+Ru)^t (flows start period 1)',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 228,
        desc: 'WACC valuation',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 229,
        desc: 'Terminal value',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 230,
        desc: 'Two-stage DCF',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 231,
        desc: 'Modigliani-Miller with taxes',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 232,
        desc: 'Hamada equation',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 233,
        desc: 'Economic spread = ROIC - WACC',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 234,
        desc: 'ROIC = NOPAT / Invested Capital',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 235,
        desc: 'Invested capital = Debt + Equity - Cash',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 236,
        desc: 'Altman Z-score (public manufacturing)',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 237,
        desc: 'Merger accretion/dilution',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 238,
        desc: 'Synergy NPV = PV(synergies) - Premium paid',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 239,
        desc: 'LBO equity MOIC = Exit Equity / Equity Invested',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 240,
        desc: 'Real option',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 241,
        desc: 'Dividend discount two-stage terminal',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 242,
        desc: 'Flow-to-equity NPV (FCFE from period 1)',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 243,
        desc: 'APV unlevered cost check',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 244,
        desc: 'Tax-adjusted cost of equity (personal taxes simplified)',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 245,
        desc: 'Break-even credit spread ≈ (Interest coverage target × Debt) risk premium proxy',
        javaClass: 'models.ValuationModelsFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 246,
        desc: 'Lease liability at commencement = PV(lease payments)',
        javaClass: 'lease.Ifrs16LeaseFormulas',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 247,
        desc: 'Level payment annuity PV (equal payments each period)',
        javaClass: 'lease.Ifrs16LeaseFormulas',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 248,
        desc: 'ROU asset = Liability + initial direct costs + prepaid - incentives',
        javaClass: 'lease.Ifrs16LeaseFormulas',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 249,
        desc: 'Short-term/low-value exemption check (policy flag + months)',
        javaClass: 'lease.Ifrs16LeaseFormulas',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 250,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 251,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 252,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 253,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 254,
        desc: '(reserved —catalog slot)',
        javaClass: '—',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: false
    },
    {
        num: 255,
        desc: 'Total interest over lease term from schedule',
        javaClass: 'lease.Ifrs16LeaseFormulas',
        module: 'IFRS16_LEASE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 256,
        desc: 'Altman Z-score (private / non-manufacturing Z\'\')',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 257,
        desc: 'Altman Z\' (emerging markets variant, simplified coefficients)',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 258,
        desc: 'Public manufacturing Z (reuse)',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 259,
        desc: 'Distress zone flag: Z < 1.81',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 260,
        desc: 'Merton distance to default',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 261,
        desc: 'Merton / KMV-style risk-neutral default probability = N(-DD)',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 262,
        desc: 'Expected loss = PD × LGD × EAD',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 263,
        desc: 'Credit VaR (parametric) = EL + unexpected loss proxy = EL + z ×σ(EAD × LGD)',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 264,
        desc: 'Spread-implied PD (simplified): PD ≈ spread / (1-R)',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 265,
        desc: 'Point-in-time vs through-the-cycle scaling',
        javaClass: 'credit.CreditRiskFormulas',
        module: 'CREDIT_RISK',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 266,
        desc: 'Single-asset GBM terminal price: S_T = S_0 *exp((μ-σ²/2)T + ρ * T × Z)',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 267,
        desc: 'Monte Carlo dollar VaR (positive loss) from simulated terminal wealth',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 268,
        desc: 'Expected shortfall (CVaR) dollar loss from simulated distribution',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 269,
        desc: 'Stress scenario P&L = Portfolio Value *scenario return shock',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 270,
        desc: 'Multi-factor stress = Σ sensitivity_i *shock_i',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 271,
        desc: 'Reverse stress -loss as % of capital',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 272,
        desc: 'Box-Muller standard normal draw from uniform [0,1)',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 273,
        desc: 'Cornish-Fisher adjusted VaR quantile (skew/kurtosis adjustment)',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 274,
        desc: 'Gap risk stress = rate shock *duration *market value',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 275,
        desc: 'Liquidity stress haircut loss = MV *additional haircut',
        javaClass: 'simulation.MonteCarloSimulationFormulas',
        module: 'MONTE_CARLO_SIMULATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 276,
        desc: 'Net interest margin = (Interest income - Interest expense) / Avg earning assets',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 277,
        desc: 'Net interest income',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 278,
        desc: 'Cost-to-income ratio = Operating costs / Operating income',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 279,
        desc: 'Loan-to-deposit ratio = Loans / Deposits',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 280,
        desc: 'Liquidity Coverage Ratio = HQLA / Net cash outflows (30-day)',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 281,
        desc: 'Net stable funding ratio = Available stable funding / Required stable funding',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 282,
        desc: 'Tier 1 capital ratio = Tier 1 / RWA',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 283,
        desc: 'Common equity Tier 1 ratio',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 284,
        desc: 'Net cash outflows (30d) per Basel III: outflows - min(inflows, 75% × outflows)',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 285,
        desc: 'Return on risk-weighted assets = Net income / RWA',
        javaClass: 'banking.BankingMetricsFormulas',
        module: 'BANKING_METRICS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 286,
        desc: 'Weighted average coupon = Σ(w_i *rate_i)',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 287,
        desc: 'Weighted average maturity (months) = Σ(w_i *term_i)',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 288,
        desc: 'Pool factor = Current collateral balance / Original balance',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 289,
        desc: 'Overcollateralization = Collateral / Tranche notional',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 290,
        desc: 'Subordination credit enhancement = Junior tranche / Total pool',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 291,
        desc: 'First-loss piece allocation',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 292,
        desc: 'Residual loss to senior tranche after subordination',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 293,
        desc: 'ABS yield (simplified) = (Coupon + amortization) / Price',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 294,
        desc: 'Prepayment rate (CPR) from SMM: CPR = 1-(1-SMM)^12',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 295,
        desc: 'Default rate annualized from MDR: ADR = 1-(1-MDR)^12',
        javaClass: 'structured.StructuredProductFormulas',
        module: 'STRUCTURED_PRODUCTS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 296,
        desc: 'Carbon cost = Emissions × Carbon price',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 297,
        desc: 'Carbon intensity = Emissions / Revenue',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 298,
        desc: 'Emissions reduction value = Reduced tonnes × Carbon price',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 299,
        desc: 'Shadow carbon price NPV over horizon',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 300,
        desc: 'Social cost adjustment to discount rate (simplified)',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 301,
        desc: 'Green capex share = Green capex / Total capex',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 302,
        desc: 'Transition risk VaR proxy = Carbon cost shock × emissions',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 303,
        desc: 'Physical risk provision = Expected loss × climate scenario weight',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 304,
        desc: 'ESG-linked KPI payout = Base × (1 + k × KPI outperformance)',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 305,
        desc: 'Internal carbon price for investment hurdle',
        javaClass: 'esg.EsgCarbonFormulas',
        module: 'ESG_CARBON',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 306,
        desc: 'Arithmetic mean return',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 307,
        desc: 'Geometric mean return',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 308,
        desc: 'Harmonic mean',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 309,
        desc: 'Time-weighted return -chain-link (1+HPR) factors',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 310,
        desc: 'Money-weighted return = IRR on cash flows',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 311,
        desc: 'Roy safety-first ratio = (E(Rp)-RL)/σp',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 312,
        desc: 'Chebyshev min % within kσ= 1 - 1/k²',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 313,
        desc: 'Sample variance (n-1)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 314,
        desc: 'Sample standard deviation',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 315,
        desc: 'Standard error of the mean',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 316,
        desc: 'OLS regression slope',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 317,
        desc: 'OLS intercept',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 318,
        desc: 'R-squared',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 319,
        desc: 'Tracking error = σactive returns)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 320,
        desc: 'Two-asset portfolio variance',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 321,
        desc: 'Two-asset portfolio std dev',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 322,
        desc: 'Global minimum-variance weight (asset 1, two-asset case)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 323,
        desc: 'Treynor ratio = (Rp-Rf)/β',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 324,
        desc: 'Sortino ratio = (Rp-MAR)/downside deviation',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 325,
        desc: 'Information ratio = (Rp-Rb)/TE',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 326,
        desc: 'M² = Rf + Sharpe ×σm',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 327,
        desc: 'Active return = Rp - Rb',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 328,
        desc: 'Parametric VaR return quantile = μ - z ×σ()',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 329,
        desc: 'Expected shortfall (normal approximation)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 330,
        desc: 'Appraisal ratio = α/TE',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 331,
        desc: 'Implementation shortfall',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 332,
        desc: 'Effective spread = 2|Trade - Mid|',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 333,
        desc: 'Up-market capture ratio',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 334,
        desc: 'Down-market capture ratio',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 335,
        desc: 'Capital allocation line return',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 336,
        desc: 'Liquidity-adjusted value = MV*1-haircut)',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 337,
        desc: 'Levered portfolio return',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 338,
        desc: 'Weight drift |current - target|',
        javaClass: 'risk.RiskReturnFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 339,
        desc: 'Approximate % price change: -ModDur ×Δy + ½C × (Δy)²',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 340,
        desc: 'Money duration = ModDur × Price',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 341,
        desc: 'Price value of a basis point',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 342,
        desc: 'One-period forward rate from spot rates',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 343,
        desc: 'Credit spread = YTM - benchmark',
        javaClass: 'bond.BondValuationFormulas',
        module: 'BOND_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 344,
        desc: 'H-model price (two-stage DDM)',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 345,
        desc: 'Justified leading P/E = (1-b)/(r-g)',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 346,
        desc: 'Justified trailing P/E',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 347,
        desc: 'Justified P/B = (ROE-g)/(r-g)',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 348,
        desc: 'Residual income (single period)',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 349,
        desc: 'Residual income equity value',
        javaClass: 'stock.StockValuationFormulas',
        module: 'STOCK_VALUATION',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 350,
        desc: 'Altman Z-score (public manufacturing)',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 351,
        desc: 'Accruals ratio = (NI - CFO) / Avg total assets',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 352,
        desc: 'Cash flow to net income',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 353,
        desc: 'Defensive interval ratio',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 354,
        desc: 'Financial leverage = Avg assets / Avg equity',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 355,
        desc: 'Common-size percentage',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 356,
        desc: 'Tax burden = NI / EBT',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 357,
        desc: 'Interest burden = EBT / EBIT',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 358,
        desc: 'Extended DuPont ROE (5-factor)',
        javaClass: 'ratio.FinancialRatioFormulas',
        module: 'FINANCIAL_RATIOS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 359,
        desc: 'Required return for goal: r from FV/PV over n periods',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 360,
        desc: 'Required periodic contribution (ordinary annuity to FV)',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 361,
        desc: 'Sustainable withdrawal from portfolio value',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 362,
        desc: 'Tax-equivalent yield = Muni yield / (1 - tax rate)',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 363,
        desc: 'After-tax return',
        javaClass: 'tvm.TimeValueOfMoneyFormulas',
        module: 'TIME_VALUE_OF_MONEY',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 364,
        desc: 'Put-call parity',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 365,
        desc: 'Put-call parity',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 366,
        desc: 'Forward price (discrete): F = S(1+r)^T',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 367,
        desc: 'Forward price (continuous): F = S × e^(rT)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 368,
        desc: 'Black-Scholes-Merton put (continuous put-call parity)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 369,
        desc: 'Call delta = e^(-qT) N(d1)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 370,
        desc: 'Put delta = e^(-qT)(N(d1) - 1)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 371,
        desc: 'Gamma = e^(-qT) φ(d1) / (S σ √T)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 372,
        desc: 'Vega = S e^(-qT) φ(d1) √T (per 1.0 vol unit)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 373,
        desc: 'Theta call (per year, continuous BSM)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 374,
        desc: 'Rho call = K T e^(-rT) N(d2)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 375,
        desc: 'Rho put = -K T e^(-rT) N(-d2)',
        javaClass: 'options.OptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 376,
        desc: 'GDP deflator = Nominal GDP / Real GDP',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 377,
        desc: 'Inflation rate = (CPI1 - CPI0) / CPI0',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 378,
        desc: 'm = 1 / RRR',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 379,
        desc: 'Price elasticity of demand',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 380,
        desc: 'Income elasticity',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 381,
        desc: 'Taylor rule (simplified target rate)',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 382,
        desc: 'Unemployment rate',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 383,
        desc: 'Marginal propensity to consume',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 384,
        desc: 'Marginal propensity to save = 1 - MPC',
        javaClass: 'international.InternationalFinanceFormulas',
        module: 'INTERNATIONAL',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 385,
        desc: 'FCFF enterprise value = Σ FCFF/(1+WACC)^t + PV(TV)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 386,
        desc: 'FCFE equity value = Σ FCFE/(1+Re)^t',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 387,
        desc: 'Gordon terminal value = FCFF/(WACC-g)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 388,
        desc: 'Multi-factor expected return = Rf + Σβi × RPi',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 389,
        desc: 'Residual income terminal value',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 390,
        desc: 'Equity value -RI model with terminal value',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 391,
        desc: 'Net operating income (real estate)',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 392,
        desc: 'Capitalization rate = NOI / Value',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 393,
        desc: 'Property value from cap rate',
        javaClass: 'core.AdditionalCorporateFinanceFormulas',
        module: 'ADDITIONAL_CORE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 394,
        desc: 'DOL at point = Contribution / EBIT',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 395,
        desc: 'DFL at point = EBIT / (EBIT - Interest)',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 396,
        desc: 'Breakeven revenue = FC / (1 - VC/Sales)',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 397,
        desc: 'Debt / EBITDA',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 398,
        desc: 'Net debt / EBITDA',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 399,
        desc: 'Debt service coverage = (EBITDA - Capex) / (Interest + Principal)',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 400,
        desc: 'Fixed charge coverage = (EBIT + Fixed Charges) / (Fixed Charges + Interest)',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 401,
        desc: 'Financial leverage = Total Assets / Equity',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 402,
        desc: 'Interest coverage = EBIT / Interest',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 403,
        desc: 'Combined leverage at point = DOL × DFL',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 404,
        desc: 'EBIT-EPS indifference (simplified): higher EPS with debt if ROA > Kd(1-T)',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 405,
        desc: 'EBIT-EPS without debt',
        javaClass: 'leverage.CapitalStructureFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 406,
        desc: 'Log return = ln(P1/P0)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 407,
        desc: 'PV = FV × e^(-rT)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 408,
        desc: 'Fisher exact: (1+r_real) = (1+r_nom)/(1+π)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 409,
        desc: 'Fisher approximation: r_nom ≈ r_real + π',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 410,
        desc: 'MM Proposition I (no tax): V_L = V_U',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 411,
        desc: 'MM Proposition II (no tax): R_e = R_0 + (R_0 - R_d)(D/E)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 412,
        desc: 'E(R) = R_f + b_m(R_m-R_f) + b_s × SMB + b_v × HML',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 413,
        desc: 'CRR binomial European call: C = CRR_n(S, K, r, σ, T)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 414,
        desc: 'Target-capital WACC = W_d K_d(1-T) + W_p K_p + W_e K_e',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 415,
        desc: 'Two-asset portfolio return: E(R_p) = w_1 R_1 + w_2 R_2',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 416,
        desc: 'Immunization weight: w_a = D_l / D_a',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 417,
        desc: 'Bootstrap spot: r_t = (1/P_t)^{1/t} - 1',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 418,
        desc: 'IRR via Newton-Raphson — NPV = 0',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 419,
        desc: 'Annualized Sharpe ratio = Sharpe_period × √(N)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 420,
        desc: 'Covariance from correlation = ρ × σ_1 × σ_2',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 421,
        desc: 'Minimum-variance two-asset return = w_1^* R_1 + w_2^* R_2',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 422,
        desc: 'Damodaran CAPM cost of equity = R_f + β(R_m-R_f)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 423,
        desc: 'F = S × e^((r_d - r_f)T)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 424,
        desc: 'Covered interest arbitrage: Π = F - S × e^((r_d-r_f)T)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 425,
        desc: 'ΔP/P ≈ -ModDur × Δy + ½C × (Δy)²',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 426,
        desc: 'Sharpe ratio = (R_p-R_f)/σ_p',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 427,
        desc: 'C_{defer} = BS(V, I, r, σ, T)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 428,
        desc: 'TV = FCFF_1 × (1+g)/(WACC-g)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 429,
        desc: 'EBIT_{BE} = FC / (CM/S)',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 430,
        desc: 'Financial breakeven: EBIT = Interest',
        javaClass: 'academic.AcademicFinanceFormulas',
        module: 'ACADEMIC_FINANCE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 431,
        desc: 'Global minimum-variance weights: w = Σ^{-1}1 / (1^T Σ^{-1}1)',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 432,
        desc: 'Tangency portfolio weights: w = Σ^{-1}(μ - r_f 1) / [1^T Σ^{-1}(μ - r_f 1)]',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 433,
        desc: 'Efficient frontier weights: w = λ_1 Σ^{-1}1 + λ_2 Σ^{-1}μ',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 434,
        desc: 'Portfolio variance: σ_p^2 = w^T Σ w',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 435,
        desc: 'Portfolio standard deviation: σ_p = √(w^T Σ w)',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 436,
        desc: 'GMVP expected return μ_g.',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 437,
        desc: 'GMVP standard deviation σ_g.',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 438,
        desc: 'Efficient frontier expected return at given σ(two-asset analytic shortcut for N≥2 via weights).',
        javaClass: 'portfolio.EfficientFrontierFormulas',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 439,
        desc: 'Full APV = PV(UFCF) + PV(tax shields) - PV(distress costs)',
        javaClass: 'models.ApvFullFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 440,
        desc: 'PV interest tax shield schedule: Σ Tc × Interest_t / (1+r)^t.',
        javaClass: 'models.ApvFullFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 441,
        desc: 'PV expected distress costs: Σ P(distress_t)× Cost_t / (1+r)^t.',
        javaClass: 'models.ApvFullFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 442,
        desc: 'Distress probability from interest coverage (BMA-style step function). Coverage < 1.0 =>high distress; > 2.5 =>low.',
        javaClass: 'models.ApvFullFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 443,
        desc: 'Direct bankruptcy cost as fraction of firm value (BMA).',
        javaClass: 'models.ApvFullFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 444,
        desc: 'APV net of agency / indirect distress (BMA indirect cost add-on).',
        javaClass: 'models.ApvFullFormulas',
        module: 'VALUATION_MODELS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 445,
        desc: 'Trinomial American call -Hull Ch.21 (equal-probability center branch).',
        javaClass: 'options.TrinomialOptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 446,
        desc: 'Trinomial American put -Hull Ch.21.',
        javaClass: 'options.TrinomialOptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 447,
        desc: 'Trinomial European call (same tree, no early exercise).',
        javaClass: 'options.TrinomialOptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 448,
        desc: 'Trinomial parameters: Δx = ρ * (3Δt) -Hull spacing.',
        javaClass: 'options.TrinomialOptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 449,
        desc: 'Risk-neutral up probability (Hull trinomial branch).',
        javaClass: 'options.TrinomialOptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 450,
        desc: 'Early-exercise premium = American - European.',
        javaClass: 'options.TrinomialOptionsFormulas',
        module: 'OPTIONS',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 451,
        desc: 'Fama-French 5-factor expected return. E(R) = Rf + β_m(Rm-Rf) + β_s(SMB) + β_h(HML) + β_r(RMW) + β_c(CMA)',
        javaClass: 'risk.FactorModelFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 452,
        desc: 'Fama-French 6-factor (FF5 + momentum UMD) -Carhart (1997). E(R) = FF5 + β_UMD(MOM)',
        javaClass: 'risk.FactorModelFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 453,
        desc: 'Factor contribution = β *factor premium.',
        javaClass: 'risk.FactorModelFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 454,
        desc: 'Active factor risk premium sum (multi-factor alpha decomposition).',
        javaClass: 'risk.FactorModelFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 455,
        desc: 'Expected return with custom factor set (generic N-factor model).',
        javaClass: 'risk.FactorModelFormulas',
        module: 'RISK_RETURN',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 456,
        desc: 'Debt-to-equity D/E.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 457,
        desc: 'Equity-to-debt E/D.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 458,
        desc: 'Debt weight Wd = D / (D + E).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 459,
        desc: 'Equity weight We = E / (D + E).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 460,
        desc: 'MM Proposition II with taxes: Re = Ru + (D/E)(Ru − Rd)(1 − T)',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 461,
        desc: 'WACC (debt + equity only): Wd × Kd(1−T) + We × Ke.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 462,
        desc: 'WACC from capital structure with relevered beta (Hamada + CAPM)',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 463,
        desc: 'Net income = (EBIT − Interest)(1 − T) − Preferred dividends.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 464,
        desc: 'EPS with debt, tax, preferred dividends.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 465,
        desc: 'EBIT-EPS indifference: (EBIT − I_a)(1−T)/S_a = (EBIT − I_b)(1−T)/S_b',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 466,
        desc: 'Interest expense = Kd × Debt.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 467,
        desc: 'Shares repurchased = Debt proceeds / Share price.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 468,
        desc: 'Post-repurchase shares outstanding.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 469,
        desc: 'EPS accretion/dilution % = (EPS_new − EPS_old) / EPS_old.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 470,
        desc: 'Debt / Enterprise Value.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 471,
        desc: 'Net debt / Enterprise Value.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 472,
        desc: 'Equity value = Firm value − Debt (MM identity).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 473,
        desc: 'Firm value = Debt + Equity.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 474,
        desc: 'Return on equity = Net Income / Equity.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 475,
        desc: 'DFL at operating point (delegates to leverage module).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 476,
        desc: 'Percent ΔEPS from percent ΔEBIT via DFL.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 477,
        desc: 'MM levered firm value with tax shield: VL = VU + Tc × D.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 478,
        desc: 'Cost of equity from relevered Hamada beta + CAPM.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 479,
        desc: 'Financial breakeven EBIT (interest + preferred/(1−T)).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 480,
        desc: 'CF_cred = Interest - Net new borrowing',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 481,
        desc: 'CF_s = Dividends - Net new equity',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 482,
        desc: 'Equity multiplier = Assets / Equity = 1 + D/E.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 483,
        desc: 'Target debt from D/V target: D = target Wd × V.',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 484,
        desc: 'Distress probability proxy from interest coverage (BMA Ch.18).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 485,
        desc: 'Operating leverage DOL at point (contribution / EBIT).',
        javaClass: 'capitalstructure.CapitalStructureAnalysisFormulas',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 486,
        desc: 'Single scenario at target debt',
        javaClass: 'capitalstructure.CapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 487,
        desc: 'Debt capital structure sweep across target debt levels.',
        javaClass: 'capitalstructure.CapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 488,
        desc: 'EBIT stress scenarios at fixed debt.',
        javaClass: 'capitalstructure.CapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 489,
        desc: 'Debt level that minimizes WACC in the sweep.',
        javaClass: 'capitalstructure.CapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 490,
        desc: 'Compare two financing plans at given EBIT.',
        javaClass: 'capitalstructure.CapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 491,
        desc: 'Evaluate capital structure at target debt with full APV (#439–#444).',
        javaClass: 'scenario.ApvCapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 492,
        desc: 'Debt sweep with APV at each leverage level.',
        javaClass: 'scenario.ApvCapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 493,
        desc: 'Debt level that maximizes full APV in the sweep.',
        javaClass: 'scenario.ApvCapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 494,
        desc: 'APV components only (tax shield + distress schedule).',
        javaClass: 'scenario.ApvCapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 495,
        desc: 'Compare optimal debt by APV vs by WACC.',
        javaClass: 'scenario.ApvCapitalStructureScenarioEngine',
        module: 'CAPITAL_STRUCTURE',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 496,
        desc: 'Evaluate portfolio metrics at given weights.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 497,
        desc: 'Rebalance trade plan: current →target weights.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 498,
        desc: 'Rebalance scenario to tangency portfolio (max Sharpe).',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 499,
        desc: 'Efficient frontier point at target return.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 500,
        desc: 'Global minimum variance rebalance scenario.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 501,
        desc: 'Return stress scenarios: apply return shocks to current portfolio.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 502,
        desc: 'Volatility stress: scale covariance by shock factor.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 503,
        desc: 'Sweep target returns on efficient frontier.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 504,
        desc: 'Total rebalance notional = Σ |trade_i|.',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 505,
        desc: 'Turnover ratio = total rebalance notional / (2 *portfolio value).',
        javaClass: 'scenario.PortfolioScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 506,
        desc: 'Integrated analysis: debt sweep (APV) + portfolio tangency rebalance.',
        javaClass: 'scenario.FinanceScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: true,
        hasEvaluate: true
    },
    {
        num: 507,
        desc: 'Full capital & portfolio plan: optimal APV debt + tangency rebalance trades.',
        javaClass: 'scenario.FinanceScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 508,
        desc: 'Leverage + portfolio risk snapshot at current state.',
        javaClass: 'scenario.FinanceScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 509,
        desc: 'Stress both EBIT (leverage) and portfolio returns simultaneously.',
        javaClass: 'scenario.FinanceScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
    {
        num: 510,
        desc: 'Compare GMVP vs tangency rebalance (risk reduction vs return enhancement).',
        javaClass: 'scenario.FinanceScenarioEngine',
        module: 'PORTFOLIO_MANAGEMENT',
        hasApi: false,
        hasEvaluate: true
    },
];

export const FORMULA_FULL_CATALOG_COUNT = 510;
