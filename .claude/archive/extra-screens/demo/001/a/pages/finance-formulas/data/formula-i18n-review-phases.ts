/**
 * SSOT — rà soát i18n / EN / LaTeX: 510 entries chia **20 group** (G1–G10 = 26, G11–G20 = 25).
 * Không trùng UI rollout `FORMULA_PHASES` — chỉ dùng cho QA nội dung.
 */
export type FormulaI18nReviewStatus = 'pending' | 'in_progress' | 'done';

export type FormulaI18nReviewGroup = {
    id: number;
    start: number;
    end: number;
    count: number;
    label: string;
    focus: string;
    status: FormulaI18nReviewStatus;
};

/** @deprecated alias — dùng `FormulaI18nReviewGroup` */
export type FormulaI18nReviewPhase = FormulaI18nReviewGroup;

export const FORMULA_I18N_REVIEW_GROUP_COUNT = 20;
export const FORMULA_I18N_REVIEW_TOTAL = 510;

const GROUP_COUNT = FORMULA_I18N_REVIEW_GROUP_COUNT;
const REVIEW_TOTAL = FORMULA_I18N_REVIEW_TOTAL;

function buildGroups(): FormulaI18nReviewGroup[] {
    const base = Math.floor(REVIEW_TOTAL / GROUP_COUNT);
    const remainder = REVIEW_TOTAL % GROUP_COUNT;
    const groups: FormulaI18nReviewGroup[] = [];
    let start = 1;
    for (let id = 1; id <= GROUP_COUNT; id++) {
        const count = base + (id <= remainder ? 1 : 0);
        const end = start + count - 1;
        groups.push({
            id,
            start,
            end,
            count,
            label: REVIEW_GROUP_EN_LABEL[id] ?? `Group ${id} (#${start}–${end})`,
            focus: REVIEW_GROUP_FOCUS[id] ?? 'Catalog QA',
            status: 'done',
        });
        start = end + 1;
    }
    return groups;
}

/** English group labels (G1–G20). */
const REVIEW_GROUP_EN_LABEL: Readonly<Record<number, string>> = {
    1: 'Financial Statements & Liquidity Ratios',
    2: 'Activity, Profitability & TVM',
    3: 'Stock Valuation & Capital Budgeting',
    4: 'Risk-Return, Variance & CAPM',
    5: 'Leverage, Working Capital & Options',
    6: 'Additional Core Corporate Finance',
    7: 'Corporate Tax & Cash Flow',
    8: 'Portfolio Management Basics',
    9: 'Valuation, DCF & Credit',
    10: 'FX, Commodities & IFRS 16',
    11: 'Portfolio Management & Rebalance',
    12: 'APV Full & Lease Accounting',
    13: 'Credit Risk & ESG',
    14: 'Bond Duration & Convexity',
    15: 'Monte Carlo Simulation',
    16: 'Banking Metrics',
    17: 'Academic MM, Fisher & Fama-French',
    18: 'Quant Extensions & Factor Models',
    19: 'Capital Structure Analysis',
    20: 'Scenario Engine & Integrated REST',
};

/** Business scope hint per group (English). */
const REVIEW_GROUP_FOCUS: Readonly<Record<number, string>> = {
    1: 'Ross financial statements (#1–10), liquidity ratios (#11–26)',
    2: 'Activity & profitability ratios (#27–52), TVM start (#31+)',
    3: 'TVM, bonds (#45–52), Gordon stock (#53–61), capital budgeting (#62–70)',
    4: 'Risk-return, variance, CAPM (#71–82), cost of capital (#83–90)',
    5: 'Leverage DOL/DFL (#91–96), working capital (#97–100), options (#101–130)',
    6: 'Additional core (#131–156), reserved #151–159',
    7: 'Corporate tax & cash flow (#160–182), Miller-Orr',
    8: 'Basic portfolio (#183–208), efficient frontier start',
    9: 'Valuation DCF/APV (#209–234), credit & structured',
    10: 'FX, commodities, IFRS 16 (#235–260), reserved #250–254',
    11: 'Portfolio management (#261–285), rebalance',
    12: 'APV full, lease (#286–310)',
    13: 'Credit risk, ESG (#311–335)',
    14: 'Bond duration/convexity (#336–360), #339–340',
    15: 'Monte Carlo (#361–385)',
    16: 'Banking metrics (#386–410)',
    17: 'Academic MM/Fisher/FF (#411–435), #412',
    18: 'Quant extensions (#436–460), factor models',
    19: 'Capital structure analysis (#461–485)',
    20: 'Scenario engine (#486–510), REST sweep & integration',
};

export const FORMULA_I18N_REVIEW_GROUPS: FormulaI18nReviewGroup[] = buildGroups();

/** @deprecated alias — dùng `FORMULA_I18N_REVIEW_GROUPS` */
export const FORMULA_I18N_REVIEW_PHASES = FORMULA_I18N_REVIEW_GROUPS;

export function reviewGroupForFormula(num: number): FormulaI18nReviewGroup | undefined {
    return FORMULA_I18N_REVIEW_GROUPS.find((g) => num >= g.start && num <= g.end);
}

/** @deprecated alias */
export const reviewPhaseForFormula = reviewGroupForFormula;

export function assertReviewGroupCoverage(): void {
    const seen = new Set<number>();
    for (const g of FORMULA_I18N_REVIEW_GROUPS) {
        for (let n = g.start; n <= g.end; n++) {
            if (seen.has(n)) {
                throw new Error(`Review group overlap at #${n}`);
            }
            seen.add(n);
        }
    }
    if (seen.size !== REVIEW_TOTAL) {
        throw new Error(`Review coverage ${seen.size}/${REVIEW_TOTAL}`);
    }
    for (let n = 1; n <= REVIEW_TOTAL; n++) {
        if (!seen.has(n)) throw new Error(`Missing review coverage #${n}`);
    }
    if (FORMULA_I18N_REVIEW_GROUPS.length !== GROUP_COUNT) {
        throw new Error(`Expected ${GROUP_COUNT} groups, got ${FORMULA_I18N_REVIEW_GROUPS.length}`);
    }
}

assertReviewGroupCoverage();
