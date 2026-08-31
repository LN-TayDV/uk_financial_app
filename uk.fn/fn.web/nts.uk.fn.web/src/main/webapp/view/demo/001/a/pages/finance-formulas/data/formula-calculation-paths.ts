/**
 * Lộ trình tính toán — SSOT tab "Lộ trình".
 * Quy tắc author: .claude/skills/screen-agent/SKILL.md + screens/com-demo-001/AGENT.md § Lộ trình.
 * Mỗi bước: narrative + equation + inputDefs (meaning, dataOrigin, from) + outputDef.
 */
import {
    EXTENDED_CALCULATION_PATHS,
    EXTENDED_PATH_GROUPS,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths-extended';
import {
    PHASE2_CALCULATION_PATHS,
    PHASE2_PATH_GROUPS,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-calculation-paths-phase2';
import type {DataSourceKind} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {enrichCalculationPath} from '@view/demo/001/a/pages/finance-formulas/utils/formula-path-metadata-enrich';

/** Loại nguồn IN — align taxonomy 9 loại (+ manual alias BCTC) */
export type PathInputSourceKind = Exclude<DataSourceKind, 'output'> | 'manual';

export type PathInputDef = {
    id: string;
    /** Tên biến / param */
    label: string;
    /** Diễn giải nghiệp vụ (tiếng Việt) */
    meaning: string;
    /** Nguồn: user nhập từ BCTC/thị trường, hoặc step id bước trước */
    from: 'user' | string;
    /** Ghi đè suy luận — manual | reference | calculate | chain */
    sourceKind?: PathInputSourceKind;
    /** Lấy ở đâu — báo cáo + dòng + kỳ; xem com-demo-001 AGENT.md § Lộ trình */
    dataOrigin?: string;
    /** Catalog # gợi ý dev lấy số liệu từ công thức nào (cross-step / cross-phase) */
    sourceFormulaNumber?: number;
    sourceHint?: string;
};

export type PathOutputDef = {
    key: string;
    label: string;
    meaning: string;
};

export type PathStepDef = {
    id: string;
    formulaNumber: number;
    title: string;
    titleVi: string;
    /** Phương trình dạng đọc được (không LaTeX) */
    equation: string;
    /** Vì sao bước này tồn tại trong luồng tài chính */
    narrative: string;
    inputDefs: PathInputDef[];
    outputDef: PathOutputDef;
    /** Liên kết bước trước → bước này (chỉ bước 2+) */
    linkFromPrior?: string;
    literature?: string[];
    devNote?: string;
};

export type CalculationPathDef = {
    id: string;
    name: string;
    /** Phase rollout (1–5) — tab calculator tương ứng */
    phase: number;
    /** Mọi # catalog trong lộ trình (dev tra cứu) */
    formulaNumbers: number[];
    /** Phân loại theo mô-đun tài chính quốc tế */
    domain: string;
    summary: string;
    target: string;
    targetMeaning: string;
    literature: string[];
    steps: PathStepDef[];
};

export type CalculationPathGroup = {
    id: string;
    label: string;
    phase: number;
    pathIds: string[];
};

export const SEMANTIC_PARAM_ALIASES: { semantic: string; keys: string[] }[] = [
    {semantic: 'Lãi suất phi rủi ro (Rf)', keys: ['riskFree', 'riskFreeRate', 'rate']},
    {semantic: 'Lợi suất thị trường (Rm)', keys: ['marketReturn', 'marketRiskPremium']},
    {semantic: 'Beta tài sản / danh mục', keys: ['beta', 'portfolioBeta', 'unleveredBeta', 'leveredBeta']},
    {semantic: 'Thuế (T)', keys: ['taxRate', 'T']},
    {semantic: 'WACC', keys: ['wacc', 'WACC']},
    {semantic: 'Trọng số Wi[]', keys: ['cashFlows (2-flow weights)', 'weight', 'weight1']},
    {semantic: 'Lợi suất Ri[]', keys: ['cashFlows2 (2-flow returns)', 'expectedReturn1']},
    {semantic: 'Dòng tiền FCFF/UFCF[]', keys: ['cashFlows (NPV/DCF)', 'unleveredFreeCashFlows']},
    {semantic: 'Mức nợ D[]', keys: ['cashFlows (debt sweep P5)', 'baselineDebt', 'targetDebt']},
];

export const CALCULATION_PATHS_RAW: CalculationPathDef[] = [
    {
        id: 'ocf-reinvest',
        name: 'Tỷ lệ tái đầu tư từ BCTC',
        phase: 2,
        formulaNumbers: [2, 3, 177],
        domain: 'Phân tích BCTC & tăng trưởng bền vững',
        summary:
            'Từ báo cáo tài chính, tính dòng tiền hoạt động và vốn lưu động ròng, rồi đo doanh nghiệp tái đầu tư bao nhiêu so với tiền mặt sinh ra từ kinh doanh.',
        target: 'Reinvestment rate = (CapEx + ΔNWC) / OCF',
        targetMeaning:
            'Chỉ số cho biết % dòng tiền HĐKD được dùng để mở rộng (CapEx + tăng vốn lưu động). Cao → tăng trưởng nhanh nhưng cần OCF đủ lớn.',
        literature: [
            'Ross, Westerfield & Jaffe — Corporate Finance (indirect OCF, reinvestment)',
            'Damodaran — Investment Valuation, Ch.10–12 (reinvestment & growth)',
            'CFA Program — Financial Statement Analysis (CFO, working capital)',
        ],
        steps: [
            {
                id: 'ocf',
                formulaNumber: 3,
                title: 'Operating Cash Flow',
                titleVi: 'Dòng tiền từ hoạt động kinh doanh (OCF)',
                equation: 'OCF = EBIT + Depreciation − Cash taxes',
                narrative:
                    'Phương pháp gián tiếp: bắt đầu từ lợi nhuận hoạt động, cộng lại khấu hao (chi phí không ra tiền), trừ thuế thực trả.',
                inputDefs: [
                    {
                        id: 'ebit',
                        label: 'EBIT',
                        meaning: 'Lợi nhuận hoạt động trước lãi vay & thuế',
                        from: 'user',
                        sourceKind: 'manual',
                        dataOrigin: 'BCTC — Income Statement (P&L), dòng LNTT hoạt động',
                        sourceFormulaNumber: 118,
                        sourceHint: 'Hoặc tính EBITDA #118 − D&A',
                    },
                    {
                        id: 'dep',
                        label: 'Depreciation',
                        meaning: 'Khấu hao — chi phí kế toán không làm giảm tiền mặt trong kỳ',
                        from: 'user',
                        sourceKind: 'manual',
                        dataOrigin: 'BCTC — Cash flow stmt (add-back) hoặc note tài sản cố định',
                    },
                    {
                        id: 'tax',
                        label: 'Taxes (cash)',
                        meaning: 'Thuế thu income thực trả bằng tiền trong kỳ',
                        from: 'user',
                        sourceKind: 'manual',
                        dataOrigin: 'BCTC — Cash flow from operations (taxes paid)',
                    },
                ],
                outputDef: {
                    key: 'OCF',
                    label: 'Operating Cash Flow',
                    meaning: 'Tiền thực sinh ra từ hoạt động cốt lõi — nền tảng mọi mô hình FCF',
                },
                literature: ['Ross Ch.2 — Statement of Cash Flows', 'CFA LII — FSA: CFO'],
            },
            {
                id: 'dnwc',
                formulaNumber: 2,
                title: 'Change in Net Working Capital',
                titleVi: 'Thay đổi vốn lưu động ròng (ΔNWC)',
                equation: 'ΔNWC = NWC_end − NWC_begin',
                narrative:
                    'Tăng NWC (phải thu + hàng tồn − phải trả) đối ứng tiền mặt bị “giam” trong vòng quay — cần trừ khỏi FCF.',
                linkFromPrior: 'OCF và ΔNWC là hai thành phần độc lập của luồng tái đầu tư; song song từ BCTC.',
                inputDefs: [
                    {
                        id: 'nwc_end',
                        label: 'Ending NWC',
                        meaning: 'Vốn lưu động ròng cuối kỳ = CA − CL (không gồm tiền & nợ ngắn hạn tài chính)',
                        from: 'user',
                        sourceFormulaNumber: 101,
                        sourceHint: 'Phase 2 #101 NWC = CA − CL',
                    },
                    {
                        id: 'nwc_beg',
                        label: 'Beginning NWC',
                        meaning: 'Vốn lưu động ròng đầu kỳ — cùng định nghĩa với cuối kỳ',
                        from: 'user',
                        sourceFormulaNumber: 101,
                    },
                ],
                outputDef: {
                    key: 'deltaNWC',
                    label: 'ΔNWC',
                    meaning: 'Lượng vốn lưu động cần thêm để duy trì/mở rộng kinh doanh',
                },
                literature: ['Brealey, Myers & Allen — Ch.4 Working capital', 'Damodaran — FCFF bridge'],
            },
            {
                id: 'reinv',
                formulaNumber: 177,
                title: 'Reinvestment Rate',
                titleVi: 'Tỷ lệ tái đầu tư',
                equation: 'Reinvestment rate = (CapEx + ΔNWC) / OCF',
                narrative:
                    'Damodaran: tỷ lệ tái đầu tư đo mức doanh nghiệp “tái phân bổ” OCF vào tài sản cố định và vốn lưu động. CapEx thường lấy từ BCTC lưu chuyển tiền (CFI).',
                linkFromPrior:
                    'OCF (#3) làm mẫu số — thu nhập hoạt động thực; ΔNWC (#2) + CapEx là tử số — nhu cầu vốn tái đầu tư.',
                inputDefs: [
                    {
                        id: 'capex',
                        label: 'CapEx',
                        meaning: 'Chi tiêu vốn (đầu tư tài sản cố định)',
                        from: 'user',
                        sourceKind: 'manual',
                        dataOrigin: 'BCTC — Cash flow investing (CFI), dòng mua TSCĐ',
                        sourceFormulaNumber: 176,
                        sourceHint: 'Kiểm tra #176 CapEx/Dep ratio',
                    },
                    {
                        id: 'dnwc_in',
                        label: 'ΔNWC',
                        meaning: 'Kết quả bước #2 — vốn lưu động cần bổ sung',
                        from: 'dnwc',
                    },
                    {
                        id: 'ocf_in',
                        label: 'OCF',
                        meaning: 'Kết quả bước #3 — tiền từ HĐKD làm chuẩn so sánh',
                        from: 'ocf',
                    },
                ],
                outputDef: {
                    key: 'reinvestmentRate',
                    label: 'Reinvestment rate',
                    meaning: 'Tỷ lệ OCF dùng cho CapEx + ΔNWC; liên hệ g ≈ Reinvestment × ROIC (Damodaran)',
                },
                literature: ['Damodaran — Growth & reinvestment rate', 'Ross — Sustainable growth links'],
            },
        ],
    },
    {
        id: 'capm-wacc',
        name: 'Chi phí vốn: CAPM → WACC',
        phase: 2,
        formulaNumbers: [76, 80, 81, 88],
        domain: 'Lý thuyết danh mục & cấu trúc vốn',
        summary:
            'Chuỗi chuẩn trong sách giáo khoa: từ dữ liệu lợi suất lịch sử → beta hệ thống → CAPM (Ke) → WACC có thuế.',
        target: 'WACC = (E/V)·Ke + (D/V)·Kd·(1−T)',
        targetMeaning:
            'Tỷ suất chiết khấu trung bình gia quyền cho toàn doanh nghiệp — dùng chiết khấu FCFF trong DCF (Ross, Brealey).',
        literature: [
            'Sharpe (1964), Lintner, Mossin — CAPM',
            'Ross, Westerfield & Jaffe — Ch.9–12 Risk, CAPM, WACC',
            'Brealey, Myers & Allen — Principles of Corporate Finance',
            'Modigliani–Miller (1963) — thuế & lá chắn nợ trong WACC',
        ],
        steps: [
            {
                id: 'cov',
                formulaNumber: 76,
                title: 'Covariance',
                titleVi: 'Hiệp phương sai với thị trường',
                equation: 'Cov(Ri, Rm) = E[(Ri − μi)(Rm − μm)]',
                narrative:
                    'Beta đo độ nhạy của lợi suất tài sản với thị trường; bước đầu cần hiệp phương sai với chỉ số thị trường (Ross Ch.11).',
                inputDefs: [
                    {
                        id: 'prob',
                        label: 'Pi[]',
                        meaning: 'Xác suất các trạng thái kinh tế (nếu dùng phân phối rời rạc)',
                        from: 'user',
                    },
                    {
                        id: 'ri',
                        label: 'Ri[]',
                        meaning: 'Lợi suất tài sản i theo từng trạng thái',
                        from: 'user',
                    },
                    {
                        id: 'rm',
                        label: 'Rm[]',
                        meaning: 'Lợi suất thị trường theo cùng trạng thái',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'covariance',
                    label: 'Cov(Ri, Rm)',
                    meaning: 'Độ đồng biến lợi suất cổ phiếu với danh mục thị trường',
                },
                literature: ['Ross Ch.11 — Measuring risk with beta'],
            },
            {
                id: 'beta',
                formulaNumber: 80,
                title: 'Beta',
                titleVi: 'Hệ số beta (độ nhạy hệ thống)',
                equation: 'βi = Cov(Ri, Rm) / Var(Rm)',
                narrative: 'Beta chuẩn hóa hiệp phương sai theo phương sai thị trường — đơn vị “nhạy” so với index.',
                linkFromPrior: 'Cov(Ri,Rm) từ #76 là tử số; Var(Rm) từ dữ liệu thị trường.',
                inputDefs: [
                    {
                        id: 'cov_in',
                        label: 'Cov(Ri, Rm)',
                        meaning: 'Output bước #76',
                        from: 'cov',
                    },
                    {
                        id: 'mvar',
                        label: 'Market variance',
                        meaning: 'Phương sai lợi suất thị trường Var(Rm)',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'beta',
                    label: 'β',
                    meaning: 'β=1: nhạy như thị trường; β>1: rủi ro hệ thống cao hơn',
                },
                literature: ['CFA LIII — Portfolio Management: beta estimation'],
            },
            {
                id: 'capm',
                formulaNumber: 81,
                title: 'CAPM / Cost of Equity',
                titleVi: 'Chi phí vốn cổ phần (Ke) — CAPM',
                equation: 'Ke = Rf + β × (Rm − Rf)',
                narrative:
                    'CAPM (Sharpe–Lintner–Mossin): nhà đầu tư được bù cho rủi ro hệ thống (beta), không bù rủi ro đặc thù (đa dạng hóa).',
                linkFromPrior: 'β từ #80 thay vào CAPM; Rf, Rm từ thị trường trái phiếu & chỉ số cổ phiếu.',
                inputDefs: [
                    {
                        id: 'rf',
                        label: 'Rf',
                        meaning: 'Lãi suất phi rủi ro (trái phiếu chính phủ cùng kỳ)',
                        from: 'user',
                    },
                    {
                        id: 'beta_in',
                        label: 'β',
                        meaning: 'Output bước #80',
                        from: 'beta',
                    },
                    {
                        id: 'rm_prem',
                        label: 'Rm (or ERP)',
                        meaning: 'Lợi suất thị trường hoặc phần bù rủi ro thị trường (Rm − Rf)',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'costOfEquity',
                    label: 'Ke',
                    meaning: 'Tỷ suất sinh lời yêu cầu của cổ đông — đầu vào WACC',
                },
                literature: ['Sharpe (1964) — CAPM', 'Ross Ch.12 — Cost of capital'],
            },
            {
                id: 'wacc',
                formulaNumber: 88,
                title: 'WACC',
                titleVi: 'Chi phí vốn bình quân gia quyền',
                equation: 'WACC = (E/V)·Ke + (D/V)·Kd·(1−T)',
                narrative:
                    'MM với thuế: nợ rẻ hơn nhờ lá chắn thuế (1−T). WACC là tỷ suất chiết khấu cho FCFF toàn doanh nghiệp.',
                linkFromPrior: 'Ke từ CAPM (#81); Wd, Kd, T từ cấu trúc vốn & BCTC.',
                inputDefs: [
                    {
                        id: 'wd',
                        label: 'Weight debt (D/V)',
                        meaning: 'Tỷ trọng nợ trên tổng giá trị doanh nghiệp (book hoặc market)',
                        from: 'user',
                    },
                    {
                        id: 'kd',
                        label: 'Kd',
                        meaning: 'Chi phí nợ trước thuế (lãi vay / nợ bình quân)',
                        from: 'user',
                    },
                    {
                        id: 'tax',
                        label: 'T',
                        meaning: 'Thuế suất marginal — giảm chi phí nợ thực',
                        from: 'user',
                    },
                    {
                        id: 'ke_in',
                        label: 'Ke',
                        meaning: 'Output CAPM bước #81',
                        from: 'capm',
                    },
                ],
                outputDef: {
                    key: 'wacc',
                    label: 'WACC',
                    meaning: 'Discount rate chuẩn cho DCF enterprise value (Ross Ch.18–19)',
                },
                literature: ['Modigliani–Miller (1963)', 'Brealey Ch.19 — WACC & valuation'],
            },
        ],
    },
    {
        id: 'portfolio-sharpe',
        name: 'Danh mục 2 tài sản → Sharpe',
        phase: 3,
        formulaNumbers: [206, 207, 217],
        domain: 'Lý thuyết danh mục Markowitz',
        summary:
            'Từ trọng số và lợi suất kỳ vọng từng tài sản, gộp thành danh mục; Sharpe đo lợi nhuận vượt Rf trên mỗi đơn vị rủi ro.',
        target: 'Sharpe = (Rp − Rf) / σp',
        targetMeaning:
            'Chỉ số hiệu suất risk-adjusted — so sánh danh mục trên đường vốn hiệu quả (Markowitz) và CML.',
        literature: [
            'Markowitz (1952) — Portfolio selection',
            'Sharpe (1966) — Mutual fund performance',
            'Bodie, Kane & Marcus — Investments (Ch.5–7)',
            'CFA LIII — Portfolio risk & return',
        ],
        steps: [
            {
                id: 'beta-p',
                formulaNumber: 206,
                title: 'Portfolio Beta',
                titleVi: 'Beta danh mục',
                equation: 'βp = Σ Wi × βi',
                narrative: 'Beta danh mục là trung bình gia quyền beta từng tài sản — tuyến tính theo trọng số.',
                inputDefs: [
                    {
                        id: 'wi',
                        label: 'Wi[]',
                        meaning: 'Trọng số từng tài sản trong danh mục (ΣWi = 1)',
                        from: 'user',
                    },
                    {
                        id: 'bi',
                        label: 'βi[]',
                        meaning: 'Beta từng tài sản (ước lượng từ CAPM/regression)',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'portfolioBeta',
                    label: 'βp',
                    meaning: 'Độ nhạy hệ thống của cả danh mục — dùng so sánh với CAPM danh mục',
                },
                literature: ['Markowitz — weighted portfolio statistics'],
            },
            {
                id: 'erp',
                formulaNumber: 207,
                title: 'Portfolio Expected Return',
                titleVi: 'Lợi suất kỳ vọng danh mục',
                equation: 'Rp = Σ Wi × Ri',
                narrative:
                    'Lợi suất kỳ vọng danh mục = trung bình gia quyền lợi suất kỳ vọng tài sản (Markowitz). Cùng Wi[] với bước beta.',
                linkFromPrior: 'Dùng cùng Wi[] với #206; Ri[] là E(R) từng cổ phiếu.',
                inputDefs: [
                    {
                        id: 'wi2',
                        label: 'Wi[]',
                        meaning: 'Cùng trọng số với bước #206',
                        from: 'user',
                    },
                    {
                        id: 'ri2',
                        label: 'Ri[]',
                        meaning: 'Lợi suất kỳ vọng từng tài sản (CAPM hoặc ước lượng lịch sử)',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'portfolioReturn',
                    label: 'Rp',
                    meaning: 'Lợi suất kỳ vọng danh mục — tử số Sharpe',
                },
                literature: ['Markowitz (1952)', 'Bodie Ch.6 — Portfolio return'],
            },
            {
                id: 'sharpe',
                formulaNumber: 217,
                title: 'Sharpe Ratio',
                titleVi: 'Tỷ số Sharpe',
                equation: 'Sharpe = (Rp − Rf) / σp',
                narrative:
                    'Sharpe (1966): thưởng cho mỗi đơn vị độ lệch chuẩn. σp lấy từ ma trận hiệp phương sai danh mục (Markowitz).',
                linkFromPrior: 'Rp từ #207; σp tính từ Wi[] và ma trận cov (hoặc nhập trực tiếp).',
                inputDefs: [
                    {
                        id: 'rp_in',
                        label: 'Rp',
                        meaning: 'Output bước #207',
                        from: 'erp',
                    },
                    {
                        id: 'rf_s',
                        label: 'Rf',
                        meaning: 'Lãi suất phi rủi ro — mốc so sánh',
                        from: 'user',
                    },
                    {
                        id: 'sig_p',
                        label: 'σp',
                        meaning: 'Độ lệch chuẩn danh mục = √(w′Σw)',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'sharpeRatio',
                    label: 'Sharpe ratio',
                    meaning: 'Hiệu suất risk-adjusted; danh mục tangency có Sharpe cao nhất trên frontier',
                },
                literature: ['Sharpe (1966)', 'CFA LIII — Risk-adjusted performance'],
            },
        ],
    },
    {
        id: 'dcf-wacc',
        name: 'Định giá DCF bằng WACC',
        phase: 3,
        formulaNumbers: [88, 228],
        domain: 'Định giá doanh nghiệp (Enterprise DCF)',
        summary: 'Sau khi có WACC, chiết khấu dòng FCFF dự báo + giá trị terminal về hiện tại → Enterprise Value.',
        target: 'EV = PV(FCFF) + PV(Terminal Value)',
        targetMeaning:
            'Giá trị doanh nghiệp cho toàn bộ nhà đầu tư (cổ đông + chủ nợ) — Ross & Damodaran DCF chuẩn.',
        literature: [
            'Damodaran — Investment Valuation (DCF, FCFF)',
            'Ross Ch.18–19 — Valuation with WACC',
            'McKinsey Valuation — DCF practice',
        ],
        steps: [
            {
                id: 'wacc',
                formulaNumber: 88,
                title: 'WACC',
                titleVi: 'Chi phí vốn bình quân',
                equation: 'WACC = (E/V)·Ke + (D/V)·Kd·(1−T)',
                narrative: 'Discount rate phù hợp với FCFF (dòng tiền cho cả chủ sở hữu lẫn chủ nợ).',
                inputDefs: [
                    {id: 'wd2', label: 'D/V, Kd, T', meaning: 'Cấu trúc vốn & chi phí nợ', from: 'user'},
                    {id: 'ke2', label: 'Ke', meaning: 'Chi phí vốn cổ phần (CAPM)', from: 'user'},
                ],
                outputDef: {
                    key: 'wacc',
                    label: 'WACC',
                    meaning: 'Tỷ suất chiết khấu FCFF',
                },
                literature: ['Brealey Ch.19'],
            },
            {
                id: 'ev',
                formulaNumber: 228,
                title: 'Enterprise Value',
                titleVi: 'Giá trị doanh nghiệp',
                equation: 'EV = Σ FCFFt / (1+WACC)^t + TV / (1+WACC)^n',
                narrative:
                    'FCFF = EBIT(1−T) + Dep − CapEx − ΔNWC (Damodaran). Terminal value thường Gordon hoặc exit multiple.',
                linkFromPrior: 'WACC từ #88 chiết khấu mọi dòng FCFF dự báo.',
                inputDefs: [
                    {
                        id: 'fcff',
                        label: 'FCFF[]',
                        meaning: 'Dòng tiền tự do cho firm theo từng năm dự báo',
                        from: 'user',
                    },
                    {
                        id: 'wacc_in',
                        label: 'WACC',
                        meaning: 'Output bước #88',
                        from: 'wacc',
                    },
                    {
                        id: 'tv',
                        label: 'Terminal value',
                        meaning: 'Giá trị sau giai đoạn dự báo (Gordon: FCFFn+1/(WACC−g))',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'enterpriseValue',
                    label: 'Enterprise Value',
                    meaning: 'EV − Net Debt = Equity Value (Damodaran bridge)',
                },
                literature: ['Damodaran Ch.12 — FCFF & terminal value'],
            },
        ],
    },
    {
        id: 'apv-chain',
        name: 'Định giá APV (Adjusted Present Value)',
        phase: 3,
        formulaNumbers: [227, 226, 439],
        domain: 'Cấu trúc vốn & đòn bẩy',
        summary:
            'Myers APV: tách giá trị không đòn bẩy, cộng PV lá chắn thuế nợ, trừ chi phí distress — thay thế WACC khi cấu trúc vốn thay đổi.',
        target: 'APV = NPV_unlevered + PV(tax shields) − PV(distress)',
        targetMeaning:
            'Phù hợp M&A, tái cấu trúc nợ, hoặc khi WACC không ổn định theo thời gian (Myers 1974).',
        literature: [
            'Modigliani–Miller (1963) — tax shields',
            'Myers (1974) — Adjusted Present Value',
            'Damodaran — APV vs WACC',
            'Brealey Ch.19 — APV method',
        ],
        steps: [
            {
                id: 'npv-u',
                formulaNumber: 227,
                title: 'Unlevered Firm Value',
                titleVi: 'Giá trị firm không đòn bẩy',
                equation: 'NPV_u = Σ UFCF / (1+Ku)^t',
                narrative: 'Chiết khấu UFCF bằng Ku (cost of unlevered equity) — như doanh nghiệp 100% vốn chủ.',
                inputDefs: [
                    {
                        id: 'ufcf',
                        label: 'UFCF[]',
                        meaning: 'Dòng tiền tự do không đòn bẩy theo năm',
                        from: 'user',
                    },
                    {
                        id: 'ku',
                        label: 'Ku',
                        meaning: 'Chi phí vốn không đòn bẩy (unlevered cost of capital)',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'npvUnlevered',
                    label: 'NPV unlevered',
                    meaning: 'Giá trị hoạt động thuần, chưa tính hiệu ứng nợ',
                },
                literature: ['Myers (1974) — base case APV'],
            },
            {
                id: 'apv',
                formulaNumber: 226,
                title: 'APV (tổng hợp)',
                titleVi: 'APV cơ bản',
                equation: 'APV = NPV_u + PV(TS) − PV(Distress)',
                narrative: 'MM: PV lá chắn thuế = T × D × Kd (perpetuity đơn giản) hoặc lịch lãi chi tiết.',
                linkFromPrior: 'NPV_u từ #227; tax shields & distress nhập riêng hoặc tính từ lịch nợ.',
                inputDefs: [
                    {id: 'npv_in', label: 'NPV_u', meaning: 'Output #227', from: 'npv-u'},
                    {id: 'ts', label: 'PV tax shields', meaning: 'Giá trị hiện tại lợi ích thuế từ nợ', from: 'user'},
                    {id: 'dist', label: 'PV distress', meaning: 'Chi phí khủng hoảng tài chính kỳ vọng', from: 'user'},
                ],
                outputDef: {
                    key: 'apv',
                    label: 'APV',
                    meaning: 'Giá trị doanh nghiệp có tính cấu trúc vốn tách bạch',
                },
                literature: ['Modigliani–Miller (1963)'],
            },
            {
                id: 'apv-full',
                formulaNumber: 439,
                title: 'APV Full',
                titleVi: 'APV đầy đủ (lịch shield + distress)',
                equation: 'APV = PV(UFCF) + PV(tax shields) - PV(distress costs)',
                narrative: 'Mở rộng thực hành: lịch lãi từng kỳ, xác suất distress theo scenario.',
                linkFromPrior: 'Tổng quát hóa #226 với cash flow theo thời gian.',
                inputDefs: [
                    {id: 'ufcf2', label: 'UFCF[]', meaning: 'Dự báo dòng tiền', from: 'user'},
                    {
                        id: 'int',
                        label: 'Interest[]',
                        meaning: 'Lãi vay từng kỳ → lá chắn thuế T×Interest',
                        from: 'user'
                    },
                    {id: 'dist_cf', label: 'Distress CF', meaning: 'Chi phí distress theo scenario', from: 'user'},
                    {
                        id: 'tax_apv',
                        label: 'T, discountRate',
                        meaning: 'Thuế suất & tỷ chiết khấu shield',
                        from: 'user'
                    },
                ],
                outputDef: {
                    key: 'apvFull',
                    label: 'APV full',
                    meaning: 'APV scenario-ready — mirror Phase 5 overlay',
                },
                devNote: 'ApvFullFormulas — composite nội bộ',
                literature: ['Damodaran — APV with changing leverage'],
            },
        ],
    },
    {
        id: 'integrated-p5',
        name: 'Phân tích tích hợp (Scenario Phase 5)',
        phase: 5,
        formulaNumbers: [456, 491, 496, 506],
        domain: 'Mô phỏng kịch bản & tối ưu cấu trúc vốn',
        summary:
            'Gộp capital structure, APV overlay và portfolio vào một engine — so sánh max APV, min WACC, tangency Sharpe theo mức nợ.',
        target: '(D^*, w^*) = (APV(D^*), w^*_{tangency})',
        targetMeaning:
            'Công cụ quản trị tài chính doanh nghiệp: trade-off growth, tax shield, distress, và hiệu suất danh mục đầu tư.',
        literature: [
            'Brealey — Financial planning & capital structure',
            'Damodaran — Optimal debt ratio',
            'McKinsey — Integrated valuation & scenarios',
        ],
        steps: [
            {
                id: 'bundle-cap',
                formulaNumber: 456,
                title: 'Capital Structure Bundle',
                titleVi: 'Gói cấu trúc vốn',
                equation: 'WACC = Wd·Kd(1−T) + We·Ke',
                narrative: 'Từ EBIT, firm value, Rf, βu, Rm, T, Rd — tính chuỗi CAPM/WACC theo sweep nợ (Hamada).',
                inputDefs: [
                    {
                        id: 'cap_raw',
                        label: 'EBIT, V, Rf, βu, Rm, T, Rd…',
                        meaning: 'Biến macro & BCTC cho mô hình cấu trúc vốn',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'capitalBundle',
                    label: 'CapitalStructureScenarioInput',
                    meaning: 'Bundle Ke/WACC theo từng mức đòn bẩy',
                },
                literature: ['Hamada — levered beta', 'Ross Ch.16 — Financial leverage'],
            },
            {
                id: 'bundle-apv',
                formulaNumber: 491,
                title: 'APV Overlay',
                titleVi: 'Lớp APV theo kịch bản',
                equation: 'APV(D) = PV(UFCF) + PV(TS) - PV(FC)',
                narrative: 'Myers APV chạy song song nhiều mức nợ — tìm cấu trúc tối ưu.',
                linkFromPrior: 'Song song với capital bundle; cùng debtLevels[].',
                inputDefs: [
                    {id: 'apv_raw', label: 'UFCF[], Ku, distress', meaning: 'Dòng tiền & tham số APV', from: 'user'},
                ],
                outputDef: {
                    key: 'apvOverlay',
                    label: 'ApvScenarioOverlay',
                    meaning: 'APV theo từng mức nợ',
                },
                literature: ['Myers (1974)'],
            },
            {
                id: 'bundle-port',
                formulaNumber: 496,
                title: 'Portfolio Bundle',
                titleVi: 'Gói danh mục đầu tư',
                equation: 'Sharpe = (Rp − Rf) / σp',
                narrative: 'Markowitz frontier trên tập tài sản scenario — đánh giá hiệu suất risk-adjusted.',
                linkFromPrior: 'Độc lập với capital/APV nhưng cùng feed #506.',
                inputDefs: [
                    {id: 'port_raw', label: 'Wi[], Ri[], cov, Rf', meaning: 'Thông số danh mục', from: 'user'},
                ],
                outputDef: {
                    key: 'portfolioBundle',
                    label: 'PortfolioScenarioInput',
                    meaning: 'Sharpe & frontier metrics',
                },
                literature: ['Markowitz (1952)'],
            },
            {
                id: 'integrated',
                formulaNumber: 506,
                title: 'Integrated Analysis',
                titleVi: 'Phân tích tích hợp',
                equation: '(D^*, w^*) = (APV(D^*), w^*_{tangency})',
                narrative: 'Engine so sánh trade-off: nợ cao → shield tăng nhưng distress tăng; đồng thời xếp hạng danh mục.',
                linkFromPrior: '3 bundle + debtLevels[] → một bảng quyết định cho CFO.',
                inputDefs: [
                    {
                        id: 'bundles',
                        label: '3 bundle + debtLevels[]',
                        meaning: 'Output #456, #491, #496 và lịch mức nợ quét',
                        from: 'user',
                    },
                ],
                outputDef: {
                    key: 'integrated',
                    label: 'maxApv, minWacc, tangencySharpe…',
                    meaning: 'Điểm tối ưu cấu trúc vốn & hiệu suất danh mục',
                },
                devNote: 'FinanceScenarioEngine.integratedAnalysis',
                literature: ['McKinsey — scenario planning'],
            },
        ],
    },
];

const PHASE2_CORE_PATHS = CALCULATION_PATHS_RAW.filter((p) => p.phase === 2);
const CROSS_PHASE_PATHS = CALCULATION_PATHS_RAW.filter((p) => p.phase !== 2);

const CALCULATION_PATHS_RAW_MERGED: CalculationPathDef[] = [
    ...EXTENDED_CALCULATION_PATHS,
    ...PHASE2_CORE_PATHS,
    ...PHASE2_CALCULATION_PATHS,
    ...CROSS_PHASE_PATHS,
];

/** SSOT paths — auto-enrich metadata từ hints + regex khi thiếu */
export const CALCULATION_PATHS: CalculationPathDef[] =
    CALCULATION_PATHS_RAW_MERGED.map(enrichCalculationPath);

export const CALCULATION_PATH_GROUPS: CalculationPathGroup[] = [
    ...EXTENDED_PATH_GROUPS.filter((g) => g.phase === 1),
    ...PHASE2_PATH_GROUPS,
    ...EXTENDED_PATH_GROUPS.filter((g) => g.phase === 2),
    {
        id: 'p3-valuation',
        label: 'Phase 3 — Danh mục & định giá',
        phase: 3,
        pathIds: [
            'portfolio-sharpe',
            'dcf-wacc',
            'apv-chain',
            ...EXTENDED_PATH_GROUPS.find((g) => g.id === 'p3-valuation-ext')!.pathIds,
        ],
    },
    ...EXTENDED_PATH_GROUPS.filter((g) => g.phase === 4),
    {
        id: 'p5-scenario',
        label: 'Phase 5 — Scenario tích hợp',
        phase: 5,
        pathIds: [
            'integrated-p5',
            ...EXTENDED_PATH_GROUPS.find((g) => g.id === 'p5-structure-ext')!.pathIds,
        ],
    },
];

export function pathsForGroup(groupId: string): CalculationPathDef[] {
    const group = CALCULATION_PATH_GROUPS.find((g) => g.id === groupId);
    if (!group) return [];
    return group.pathIds
        .map((id) => CALCULATION_PATHS.find((p) => p.id === id))
        .filter((p): p is CalculationPathDef => p != null);
}

export function pathById(id: string): CalculationPathDef | undefined {
    return CALCULATION_PATHS.find((p) => p.id === id);
}

export const MASTER_FLOW_MERMAID = `flowchart TB
  subgraph P1["Phase 1 — BCTC"]
    STMT["EBIT, Dep, Tax → OCF"]
    NWC["ΔNWC"]
    STMT --> REINV["Reinvestment rate"]
    NWC --> REINV
  end
  subgraph P2["Phase 2 — CAPM/WACC"]
    COV["Cov(Ri,Rm)"] --> BETA["β"] --> CAPM["Ke = Rf+β(Rm−Rf)"] --> WACC["WACC"]
  end
  subgraph P3["Phase 3 — Portfolio & DCF"]
    W["Wi[], Ri[]"] --> Rp["Rp = ΣWi·Ri"]
    Rp --> SH["Sharpe"]
    WACC --> DCF["Enterprise Value"]
  end
  subgraph P5["Phase 5 — Scenario"]
    CAP["Capital"] --> INT["Integrated"]
    APV["APV overlay"] --> INT
    PORT["Portfolio"] --> INT
  end`;

export const DEV_IMPLEMENTATION_NOTES: string[] = [
    'API evaluate: 1 request = 1 formulaNumber — UI/FormulaPathEngine orchestrate chuỗi.',
    'Param key cashFlows đổi semantics theo phase — map qua SEMANTIC_PARAM_ALIASES.',
    'Output API = BigDecimal — cần outputDef.key để map step→step.',
];
