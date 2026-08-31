/** UI rollout phases — 510 formulas; evaluate calculator ships per phase. */
export type FormulaPhaseDef = {
    id: number;
    tabId: string;
    start: number;
    end: number;
    /** Full label (internal / API) */
    label: string;
    /** Nhãn tab — tiếng Việt (không ghi số công thức) */
    navTitle: string;
    /** Short hint under nav title */
    navSubtitle: string;
    evaluateReady: boolean;
};

export const FORMULA_PHASES: FormulaPhaseDef[] = [
    {
        id: 1,
        tabId: 'phase-1',
        start: 1,
        end: 70,
        label: 'Phase 1 — Ross core (#1–70)',
        navTitle: 'Báo cáo & Ross cơ bản',
        navSubtitle: 'BCTC, tỷ số, TVM, trái phiếu, cổ phiếu, ngân sách vốn',
        evaluateReady: true,
    },
    {
        id: 2,
        tabId: 'phase-2',
        start: 71,
        end: 205,
        label: 'Phase 2 — Risk, capital, tax (#71–205)',
        navTitle: 'Rủi ro, vốn & thuế',
        navSubtitle: 'Lợi suất, CAPM, WACC, cơ cấu vốn, thuế doanh nghiệp',
        evaluateReady: true,
    },
    {
        id: 3,
        tabId: 'phase-3',
        start: 206,
        end: 405,
        label: 'Phase 3 — Portfolio, valuation, extensions (#206–405)',
        navTitle: 'Danh mục & định giá',
        navSubtitle: 'Portfolio, biên hiệu quả, DCF, APV, IFRS 16, tín dụng',
        evaluateReady: true,
    },
    {
        id: 4,
        tabId: 'phase-4',
        start: 406,
        end: 455,
        label: 'Phase 4 — Academic & quant (#406–455)',
        navTitle: 'Tài chính học thuật',
        navSubtitle: 'MM, Fisher, binomial, Fama-French, định lượng rủi ro',
        evaluateReady: true,
    },
    {
        id: 5,
        tabId: 'phase-5',
        start: 456,
        end: 510,
        label: 'Phase 5 — Capital structure & scenario (#456–510)',
        navTitle: 'Cơ cấu vốn & kịch bản',
        navSubtitle: 'EBIT-EPS, debt sweep, APV scenario, rebalance tích hợp',
        evaluateReady: true,
    },
];

export function phaseForFormula(num: number): FormulaPhaseDef | undefined {
    return FORMULA_PHASES.find((p) => num >= p.start && num <= p.end);
}
