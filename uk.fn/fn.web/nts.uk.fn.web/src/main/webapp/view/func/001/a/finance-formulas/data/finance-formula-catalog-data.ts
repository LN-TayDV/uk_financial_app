/** Navigation metadata — fn-func formula calculator */
import {FORMULA_PHASES} from '@view/func/001/a/finance-formulas/data/finance-formula-phases';

export type FormulaModuleBlock = {
    module: string;
    range: string;
    javaClass: string;
    description: string;
    descriptionVi: string;
};

export const FORMULA_CATALOG_MAX = 510;

export type CalculatorNavItem = {
    id: string;
    title: string;
    subtitle: string;
    count?: number;
};

/** Primary calculator groups — nhãn tab tiếng Việt */
export const CALCULATOR_NAV_CATALOG: CalculatorNavItem[] = [
    {
        id: 'all-formulas',
        title: 'Danh mục đầy đủ',
        subtitle: 'Tra cứu toàn bộ 510 công thức',
        count: FORMULA_CATALOG_MAX,
    },
    ...FORMULA_PHASES.map((p) => ({
        id: p.tabId,
        title: p.navTitle,
        subtitle: p.navSubtitle,
        count: p.end - p.start + 1,
    })),
    {
        id: 'calc-paths',
        title: 'Lộ trình tính toán',
        subtitle: 'Sơ đồ input→output, phụ thuộc công thức (dev)',
    },
];

/** Scenario demos & API reference */
export const CALCULATOR_NAV_TOOLS: CalculatorNavItem[] = [
    {id: 'quick', title: 'Tính nhanh', subtitle: 'Gordon, NPV, BSM, VaR'},
    {id: 'leverage', title: 'Đòn bẩy & WACC', subtitle: 'Debt sweep, min WACC'},
    {id: 'apv', title: 'Mô hình APV', subtitle: 'APV full, max APV sweep'},
    {id: 'portfolio', title: 'Danh mục đầu tư', subtitle: 'Rebalance tangency, rủi ro'},
    {id: 'integrated', title: 'Phân tích tích hợp', subtitle: 'Vốn + APV + portfolio một lần gọi'},
    {id: 'overview', title: 'Tài liệu kỹ thuật', subtitle: 'Bản đồ module, điểm cuối REST'},
];

/** Map catalog nav → nts-tab-panel :data-source (TabPanel catalog pattern) */
export function toNtsTabSource(
    items: CalculatorNavItem[],
    opts?: { compact?: boolean },
): { id: string; title: string }[] {
    const compactTitles: Record<string, string> = {
        'all-formulas': 'Danh mục',
        'phase-1': 'BCTC & Ross',
        'phase-2': 'Rủi ro & vốn',
        'phase-3': 'Danh mục & ĐG',
        'phase-4': 'Học thuật',
        'phase-5': 'Cơ cấu & kịch bản',
        'calc-paths': 'Lộ trình',
        quick: 'Tính nhanh',
        leverage: 'Đòn bẩy',
        apv: 'APV',
        portfolio: 'Danh mục',
        integrated: 'Tích hợp',
        overview: 'Tài liệu',
    };
    return items.map((item) => ({
        id: item.id,
        title: opts?.compact && compactTitles[item.id] ? compactTitles[item.id] : item.title,
    }));
}

export const FORMULA_MODULE_BLOCKS: FormulaModuleBlock[] = [
    {
        module: 'Financial Statements',
        range: '1–10',
        javaClass: 'FinancialStatementFormulas',
        description: 'OCF, FCF, EBITDA',
        descriptionVi: 'OCF, FCF, EBITDA',
    },
    {
        module: 'Financial Ratios',
        range: '11–30',
        javaClass: 'FinancialRatioFormulas',
        description: 'Liquidity, activity, profitability',
        descriptionVi: 'Thanh khoản, hiệu quả hoạt động, sinh lời',
    },
    {
        module: 'TVM',
        range: '31–44',
        javaClass: 'TimeValueOfMoneyFormulas',
        description: 'PV, FV, annuity, IRR',
        descriptionVi: 'PV, FV, niên kim, IRR',
    },
    {
        module: 'Bond / Stock',
        range: '45–61',
        javaClass: 'BondValuationFormulas / StockValuationFormulas',
        description: 'YTM, Gordon growth',
        descriptionVi: 'YTM, mô hình Gordon',
    },
    {
        module: 'Capital Budgeting',
        range: '62–70',
        javaClass: 'CapitalBudgetingFormulas',
        description: 'NPV, PI, payback',
        descriptionVi: 'NPV, PI, thời gian hoàn vốn',
    },
    {
        module: 'Risk & Return',
        range: '71–82',
        javaClass: 'RiskReturnFormulas',
        description: 'CAPM, Sharpe, beta',
        descriptionVi: 'CAPM, Sharpe, beta',
    },
    {
        module: 'Cost of Capital',
        range: '83–90',
        javaClass: 'CostOfCapitalFormulas',
        description: 'WACC, lever/unlever beta',
        descriptionVi: 'WACC, beta có/không đòn bẩy',
    },
    {
        module: 'Capital Structure',
        range: '91–96, 394–405',
        javaClass: 'CapitalStructureFormulas',
        description: 'DOL, DFL, coverage',
        descriptionVi: 'DOL, DFL, khả năng trả lãi',
    },
    {
        module: 'Portfolio',
        range: '206–225, 431–438',
        javaClass: 'PortfolioManagementFormulas / EfficientFrontierFormulas',
        description: 'Tangency, GMVP, rebalance',
        descriptionVi: 'Danh mục tiếp tuyến, GMVP, tái cân bằng',
    },
    {
        module: 'Valuation / APV',
        range: '226–245, 439–444',
        javaClass: 'ValuationModelsFormulas / ApvFullFormulas',
        description: 'DCF, APV full + distress',
        descriptionVi: 'DCF, APV đầy đủ + distress',
    },
    {
        module: 'Academic',
        range: '406–430',
        javaClass: 'AcademicFinanceFormulas',
        description: 'MM, Fisher, CRR binomial',
        descriptionVi: 'MM, Fisher, binomial CRR',
    },
    {
        module: 'Capital Structure Analysis',
        range: '456–490',
        javaClass: 'CapitalStructureAnalysisFormulas / CapitalStructureScenarioEngine',
        description: 'EBIT-EPS, debt sweep, min WACC',
        descriptionVi: 'EBIT-EPS, quét nợ, WACC tối thiểu',
    },
    {
        module: 'Finance Scenario Engine',
        range: '491–510',
        javaClass: 'FinanceScenarioEngine',
        description: 'APV sweep, portfolio rebalance, integrated',
        descriptionVi: 'Quét APV, tái cân bằng danh mục, phân tích tích hợp',
    },
];

export type FormulaApiEndpoint = {
    id: string;
    method: 'GET' | 'POST';
    path: string;
    bodyHint: string;
    formulas: string;
    formulasVi: string;
};

export const FORMULA_API_ENDPOINTS: FormulaApiEndpoint[] = [
    {
        id: 'catalog',
        method: 'POST',
        path: 'ctx/func/formula/catalog',
        bodyHint: '—',
        formulas: 'Catalog general-info',
        formulasVi: 'Thông tin catalog',
    },
    {
        id: 'evaluate',
        method: 'POST',
        path: 'ctx/func/formula/evaluate',
        bodyHint: '{ formulaNumber, params, cashFlows[]?, cashFlows2[]?, cashFlows3[]? }',
        formulas: 'Generic evaluate (P1–P5)',
        formulasVi: 'Evaluate chung (P1–P5)',
    },
    {
        id: 'evaluate-specs',
        method: 'POST',
        path: 'ctx/func/formula/evaluate/specs?phase=2',
        bodyHint: '— (query: phase)',
        formulas: 'Input specs per phase',
        formulasVi: 'Thông số input theo phase',
    },
    {
        id: 'evaluate-phases',
        method: 'POST',
        path: 'ctx/func/formula/evaluate/phases',
        bodyHint: '—',
        formulas: 'Phase rollout',
        formulasVi: 'Danh sách phase triển khai',
    },
    {
        id: 'path-list',
        method: 'POST',
        path: 'ctx/func/formula/path/list',
        bodyHint: '—',
        formulas: 'Lộ trình tính toán (summary)',
        formulasVi: 'Lộ trình tính toán (tóm tắt)',
    },
    {
        id: 'path-tree',
        method: 'POST',
        path: 'ctx/func/formula/path/tree',
        bodyHint: '{ pathId } hoặc { formulaNumber }',
        formulas: 'Cây đệ quy IN→OUT',
        formulasVi: 'Cây đệ quy IN→OUT',
    },
    {
        id: 'path-taxonomy',
        method: 'POST',
        path: 'ctx/func/formula/path/taxonomy',
        bodyHint: '—',
        formulas: '9 loại nguồn dữ liệu',
        formulasVi: '9 loại nguồn dữ liệu',
    },
    {
        id: 'gordon',
        method: 'POST',
        path: 'ctx/func/formula/gordon-growth',
        bodyHint: '{ dividend1, requiredReturn, growth }',
        formulas: 'Gordon growth',
        formulasVi: 'Mô hình Gordon',
    },
    {
        id: 'npv',
        method: 'POST',
        path: 'ctx/func/formula/npv',
        bodyHint: '{ rate, cashFlows[] }',
        formulas: 'NPV',
        formulasVi: 'NPV',
    },
    {
        id: 'bsm',
        method: 'POST',
        path: 'ctx/func/formula/black-scholes-call',
        bodyHint: '{ spot, strike, riskFreeRate, timeToMaturity, volatility, dividendYield }',
        formulas: 'BSM call',
        formulasVi: 'Quyền mua BSM',
    },
    {
        id: 'var',
        method: 'POST',
        path: 'ctx/func/formula/dollar-var',
        bodyHint: '{ portfolioValue, meanReturn, stdDev, zScore }',
        formulas: 'Dollar VaR',
        formulasVi: 'VaR theo giá trị danh mục',
    },
    {
        id: 'debt-scenarios',
        method: 'POST',
        path: 'ctx/func/formula/capital-structure/debt-scenarios',
        bodyHint: '{ input, baselineDebt, targetDebtLevels[] }',
        formulas: 'Debt sweep',
        formulasVi: 'Quét mức nợ',
    },
    {
        id: 'min-wacc',
        method: 'POST',
        path: 'ctx/func/formula/capital-structure/min-wacc',
        bodyHint: 'same as debt-scenarios',
        formulas: 'Min WACC',
        formulasVi: 'WACC tối thiểu',
    },
    {
        id: 'apv-debt',
        method: 'POST',
        path: 'ctx/func/formula/scenario/apv-debt-scenarios',
        bodyHint: '+ apvOverlay { unleveredFreeCashFlows[], unleveredCostOfCapital, ... }',
        formulas: 'APV debt sweep',
        formulasVi: 'Quét nợ theo APV',
    },
    {
        id: 'max-apv',
        method: 'POST',
        path: 'ctx/func/formula/scenario/max-apv',
        bodyHint: 'same as apv-debt',
        formulas: 'Max APV',
        formulasVi: 'APV tối đa',
    },
    {
        id: 'rebalance',
        method: 'POST',
        path: 'ctx/func/formula/scenario/rebalance-tangency',
        bodyHint: '{ currentWeights[], expectedReturns[], covarianceMatrix[][], ... }',
        formulas: 'Rebalance tangency',
        formulasVi: 'Tái cân bằng về danh mục tiếp tuyến',
    },
    {
        id: 'integrated',
        method: 'POST',
        path: 'ctx/func/formula/scenario/integrated',
        bodyHint: 'capitalInput + apvOverlay + portfolioInput + debt levels',
        formulas: 'Integrated analysis',
        formulasVi: 'Phân tích tích hợp',
    },
];
