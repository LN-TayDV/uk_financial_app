/**
 * Taxonomy nguồn dữ liệu — SSOT phán đoán IN→OUT cho mọi công thức.
 * Dev: nhìn badge biết lấy số ở đâu / tính gì / tra cứu gì.
 */

/** Loại lá & nút trung gian trong cây đệ quy */
export type DataSourceKind =
    | 'output'
    | 'chain'
    | 'calculate'
    | 'bctc'
    | 'market'
    | 'statistical'
    | 'assumption'
    | 'reference'
    | 'flow_array';

export type DataSourceMeta = {
    label: string;
    /** Viết tắt thống nhất tiếng Việt — hiển thị trên badge mind map */
    short: string;
    verb: string;
    css: string;
    /** Kịch bản dev — khi nào dùng loại này */
    scenario: string;
    examples: string[];
};

/** Thứ tự hiển thị chú thích — từ nguồn IN → kết quả OUT */
export const DATA_SOURCE_KIND_ORDER: DataSourceKind[] = [
    'bctc',
    'market',
    'statistical',
    'assumption',
    'reference',
    'flow_array',
    'calculate',
    'chain',
    'output',
];

export const DATA_SOURCE_TAXONOMY: Record<DataSourceKind, DataSourceMeta> = {
    output: {
        label: 'Kết quả công thức',
        short: 'OUT',
        verb: 'Output evaluate — feed bước sau hoặc API response',
        css: 'output',
        scenario: 'Sau POST evaluate thành công',
        examples: ['result BigDecimal', 'wacc', 'sharpeRatio'],
    },
    chain: {
        label: 'Chuỗi lộ trình',
        short: 'CHUỖI',
        verb: 'Output bước trước trong cùng CalculationPath — không nhập lại',
        css: 'chain',
        scenario: 'FormulaPathEngine map step→step',
        examples: ['OCF từ #3 → #177', 'Ke từ #81 → #88'],
    },
    calculate: {
        label: 'Tính từ công thức khác',
        short: 'TÍNH',
        verb: 'Evaluate #N upstream trước — copy output vào param',
        css: 'calculate',
        scenario: 'Param phụ thuộc công thức catalog (#80 beta, #186 T…)',
        examples: ['beta ← #80', 'NOPAT ← #122', 'WACC ← #88'],
    },
    bctc: {
        label: 'Báo cáo tài chính',
        short: 'BCTC',
        verb: 'Lấy từ báo cáo tài chính công ty — Balance, P&L, Cash flow',
        css: 'bctc',
        scenario: 'Dữ liệu lịch sử đã công bố',
        examples: ['EBIT, Dep, CA, CL, CapEx CFI', 'Interest expense'],
    },
    market: {
        label: 'Thị trường',
        short: 'TT',
        verb: 'Giá/thuộc tính giao dịch trên thị trường — bond, equity, FX, commodity',
        css: 'market',
        scenario: 'Rf, Rm, beta regression, price, yield curve',
        examples: ['Rf 10Y gov bond', 'S&P500 return', 'Stock price, YTM'],
    },
    statistical: {
        label: 'Thống kê / xác suất',
        short: 'TK',
        verb: 'Phân phối xác suất, chuỗi lợi suất, ma trận cov — estimate từ sample',
        css: 'statistical',
        scenario: 'CAPM probability form #72–76, Markowitz Σ, Monte Carlo',
        examples: ['Pi[] scenario', 'Ri[] Rm[]', 'σ, Var, Cov matrix', 'regression β'],
    },
    assumption: {
        label: 'Giả định / dự báo',
        short: 'GD',
        verb: 'User hoặc model dự báo — chưa có trên thị trường/BCTC',
        css: 'assumption',
        scenario: 'Forecast, terminal growth, scenario planning',
        examples: ['FCFF[] forecast', 'terminal g', 'debtLevels[] sweep'],
    },
    reference: {
        label: 'Tham chiếu ngoài',
        short: 'TC',
        verb: 'Sách, database, industry benchmark — không tính trong engine',
        css: 'reference',
        scenario: 'Damodaran ERP, comparable multiples, CFA curriculum default',
        examples: ['Damodaran country ERP', 'Industry median P/E', 'McKinsey TV multiple'],
    },
    flow_array: {
        label: 'Dòng tiền / vector',
        short: 'DÒNG',
        verb: 'cashFlows / cashFlows2 / cashFlows3 — semantics theo phase (#206 Wi vs #228 FCFF)',
        css: 'flow_array',
        scenario: 'Luôn validate FLOW_SEMANTICS trước evaluate',
        examples: ['Wi[] weights', 'FCFF[]', 'interest[] APV', 'debtLevels[]'],
    },
};

/** Ma trận kịch bản — dev checklist theo domain */
export const DATA_SOURCE_SCENARIOS: {
    id: string;
    title: string;
    kinds: DataSourceKind[];
    when: string;
}[] = [
    {
        id: 'stmt-valuation',
        title: 'Định giá từ BCTC',
        kinds: ['bctc', 'calculate', 'market', 'assumption'],
        when: 'DCF/APV: EBIT→FCFF (BCTC) + WACC (TT+TÍNH) + forecast (GD)',
    },
    {
        id: 'capm-chain',
        title: 'CAPM / chi phí vốn',
        kinds: ['statistical', 'market', 'calculate', 'bctc'],
        when: 'Pi,Ri,Rm (TK) → β (TÍNH) → Ke (TT+TÍNH) → WACC (BCTC weights)',
    },
    {
        id: 'portfolio',
        title: 'Danh mục Markowitz',
        kinds: ['flow_array', 'statistical', 'market', 'calculate'],
        when: 'Wi[] (DÒNG) + Ri[] (TT/TK) + Σ (TK) → Sharpe (TÍNH)',
    },
    {
        id: 'tax-shield',
        title: 'Thuế & lá chắn nợ',
        kinds: ['bctc', 'calculate', 'reference'],
        when: 'Interest, T (BCTC/TÍNH) → shield (TÍNH) → APV/WACC',
    },
    {
        id: 'scenario-p5',
        title: 'Scenario tích hợp',
        kinds: ['assumption', 'flow_array', 'calculate', 'chain'],
        when: 'Bundle inputs (GD) + debt sweep (DÒNG) → #506',
    },
];
