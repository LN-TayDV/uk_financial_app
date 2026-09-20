import {FORMULA_DESC_NOTE_VI} from '@view/demo/001/a/pages/finance-formulas/data/formula-desc-notes-vi';
import {FORMULA_MODULE_LABEL_VI} from '@view/demo/001/a/pages/finance-formulas/data/formula-module-vi';
import {FORMULA_TITLE_VI, TITLE_EN_VI} from '@view/demo/001/a/pages/finance-formulas/data/formula-vi-titles';
import {
    GENERATED_EN_TITLE_ABBREV
} from '@view/demo/001/a/pages/finance-formulas/data/formula-en-title-abbrev.generated';
import {FORMULA_IDENTITY_OVERRIDES} from '@view/demo/001/a/pages/finance-formulas/data/formula-identity-overrides';
import {parseFormulaDesc} from '@view/demo/001/a/pages/finance-formulas/utils/formula-desc-parser';
import {
    CASH_FLOW_VI,
    PARAM_KEY_VI,
    PARAM_LABEL_VI,
} from '@view/demo/001/a/pages/finance-formulas/data/formula-param-vi';
import type {DataSourceKind} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';
import {DATA_SOURCE_TAXONOMY} from '@view/demo/001/a/pages/finance-formulas/data/formula-data-source-taxonomy';

/**
 * Chuẩn nhãn UI — Finance Formula Calculator
 *
 * | Dòng | Nội dung                         |
 * |------|----------------------------------|
 * | 1    | Tên tiếng Anh (catalog SSOT)     |
 * | 2    | Ý nghĩa tiếng Việt                |
 * | 3    | Công thức LaTeX (FormulaMath)    |
 */
export type IdentityLabel = {
    abbrev: string | null;
    en: string;
    vi: string | null;
    /** Ghép abbrev : en — tooltip, mind map legacy */
    headline: string;
};

export type IdentityNodeFields = {
    label: string;
    labelVi: string | null;
};

/** Viết tắt tài chính phổ biến → tên tiếng Anh đầy đủ (catalog thường chỉ có abbrev). */
const FINANCE_ABBREV_EN: Readonly<Record<string, string>> = {
    APR: 'Annual Percentage Rate',
    APV: 'Adjusted Present Value',
    CA: 'Current Assets',
    CAGR: 'Compound Annual Growth Rate',
    CAPM: 'Capital Asset Pricing Model',
    CCC: 'Cash Conversion Cycle',
    CET1: 'Common Equity Tier 1',
    CFFA: 'Cash Flow from Assets',
    CL: 'Current Liabilities',
    DPO: 'Days Payables Outstanding',
    DSO: 'Days Sales Outstanding',
    EAR: 'Effective Annual Rate',
    EBIT: 'Earnings Before Interest and Taxes',
    EBITDA: 'Earnings Before Interest, Taxes, Depreciation and Amortization',
    EBT: 'Earnings Before Tax',
    EPS: 'Earnings Per Share',
    FCF: 'Free Cash Flow',
    FV: 'Future Value',
    IRR: 'Internal Rate of Return',
    MIRR: 'Modified Internal Rate of Return',
    NPV: 'Net Present Value',
    NWC: 'Net Working Capital',
    'Ending NWC': 'Ending Net Working Capital',
    'Beginning NWC': 'Beginning Net Working Capital',
    OCF: 'Operating Cash Flow',
    PI: 'Profitability Index',
    PV: 'Present Value',
    ROA: 'Return on Assets',
    ROE: 'Return on Equity',
    WACC: 'Weighted Average Cost of Capital',
    YTM: 'Yield to Maturity',
    HPR: 'Holding Period Return',
    DCF: 'Discounted Cash Flow',
    FCFF: 'Free Cash Flow to Firm',
    Ke: 'Cost of Equity',
    Kd: 'Cost of Debt',
    Kp: 'Cost of Preferred',
    Wd: 'Debt weight',
    We: 'Equity weight',
    Wp: 'Preferred weight',
    Rf: 'Risk-free rate',
    Rm: 'Market return',
    Re: 'Cost of Equity',
    Rd: 'Cost of Debt',
    Rp: 'Cost of Preferred',
    'ΔNWC': 'Change in Net Working Capital',
};

/** Tiêu đề catalog tiếng Anh → viết tắt (khi FORMULA_TITLE_VI chưa có ngoặc) */
const EN_TITLE_ABBREV: Readonly<Record<string, string>> = {
    'Holding Period Return': 'HPR',
    'Log return': 'LR',
    'Expected Return': 'E(R)',
    Variance: 'Var',
    'Std Dev': 'σ',
    'Continuous compounding PV': 'PV',
    'Fixed charge coverage': 'FCC',
    CAPM: 'CAPM',
    WACC: 'WACC',
    NPV: 'NPV',
    IRR: 'IRR',
    ROE: 'ROE',
    ROA: 'ROA',
    EPS: 'EPS',
    EBIT: 'EBIT',
    EBITDA: 'EBITDA',
    OCF: 'OCF',
    FCF: 'FCF',
    NWC: 'NWC',
    'Cash Flow to Stockholders': 'CFTS',
    'Net Capital Spending': 'NCS',
    'Tax Shield': 'TS',
    'Net Working Capital': 'NWC',
    'Operating Cash Flow': 'OCF',
    'Free Cash Flow': 'FCF',
    'Monte Carlo dollar VaR (positive loss) from simulated terminal wealth': 'MC-VaR',
    'Expected shortfall (CVaR) dollar loss from simulated distribution': 'ES',
    'Stress scenario P&L': 'SSP',
    'Multi-factor stress': 'MFS',
    'Reverse stress': 'RS',
    'Box-Muller standard normal draw from uniform [0,1)': 'BM',
    'Cornish-Fisher adjusted VaR quantile (skew/kurtosis adjustment)': 'CF-VaR',
    'Gap risk stress': 'GRS',
    'Liquidity stress haircut loss': 'LSHL',
    'Standard error of the mean': 'SE',
    'OLS regression slope': 'β̂',
    'OLS intercept': 'α̂',
    'R-squared': 'R²',
    'Sample variance (n-1)': 's²',
    'Sample standard deviation': 's',
    'Tracking error = σactive returns)': 'TE',
};

const PARAM_KEY_EN: Readonly<Record<string, string>> = {
    portfolioValue: 'Portfolio Value',
    scenarioReturnShock: 'Scenario return shock',
};

const PARAM_KEY_ABBREV: Readonly<Record<string, string>> = {
    accountsPayable: 'AP',
    accountsReceivable: 'AR',
    annualCoupon: 'Coupon',
    apr: 'APR',
    beta: 'Beta',
    bondPrice: 'Price',
    capex: 'Capex',
    cash: 'Cash',
    cashFlowFromOperations: 'OCF',
    currentAssets: 'CA',
    currentLiabilities: 'CL',
    depreciation: 'Depreciation',
    dividends: 'Dividends',
    ebit: 'EBIT',
    ebitda: 'EBITDA',
    equity: 'Equity',
    faceValue: 'FV',
    interest: 'Interest',
    inventory: 'Inventory',
    netIncome: 'Net Income',
    endingNwc: 'Ending NWC',
    beginningNwc: 'Beginning NWC',
    price: 'Price',
    sales: 'Sales',
    sharesOutstanding: 'Shares',
    taxRate: 'T',
    taxes: 'Taxes',
    portfolioValue: 'V',
    scenarioReturnShock: 'Δr',
    weightDebt: 'Wd',
    costDebt: 'Kd',
    weightPreferred: 'Wp',
    costPreferred: 'Kp',
    weightEquity: 'We',
    costEquity: 'Ke',
    riskFree: 'Rf',
    marketReturn: 'Rm',
    beta: 'β',
    leveredBeta: 'βL',
    unleveredBeta: 'βU',
    debtToEquity: 'D/E',
};

/** "English · Tiếng Việt" or English only when no VI. */
export function bilingual(en: string, vi: string | null | undefined): string {
    const v = vi?.trim();
    if (!v || v === en) return en;
    return `${en} · ${v}`;
}

export function formulaTitleVi(num: number, enTitle: string): string | null {
    return FORMULA_TITLE_VI[num] ?? TITLE_EN_VI[enTitle] ?? null;
}

function isPlaceholderVi(vi: string | null | undefined): boolean {
    if (!vi?.trim()) return true;
    return /slot dự phòng|reserved|^\(reserved/i.test(vi.trim());
}

function acronymFromTitle(enTitle: string): string | null {
    const t = enTitle.trim();
    if (!t) return null;
    if (EN_TITLE_ABBREV[t]) return EN_TITLE_ABBREV[t];
    if (GENERATED_EN_TITLE_ABBREV[t]) return GENERATED_EN_TITLE_ABBREV[t];
    const words = t.split(/\s+/).filter((w) => w.length > 1 && /^[A-Za-z]/.test(w));
    if (words.length < 2) return null;
    if (words.length === 2 && words[0].length <= 4) {
        return words.map((w) => w[0]!.toUpperCase()).join('');
    }
    const ac = words.map((w) => w[0]!.toUpperCase()).join('');
    return ac.length > 6 ? ac.slice(0, 6) : ac;
}

function resolveViClean(
    num: number,
    enCatalogTitle: string,
    viRaw: string | null,
): string | null {
    let raw = viRaw?.trim() ?? null;
    if (isPlaceholderVi(raw)) {
        raw = TITLE_EN_VI[enCatalogTitle.trim()] ?? null;
    }
    if (isPlaceholderVi(raw)) {
        if (/^\(reserved/i.test(enCatalogTitle.trim())) {
            return `Công thức #${num} (đang dành chỗ trong catalog)`;
        }
        return null;
    }
    if (!raw) return null;
    const {viClean} = parseViWithAbbrev(raw);
    return viClean || null;
}

function parseViWithAbbrev(viRaw: string): { viClean: string; abbrev: string | null } {
    const m = viRaw.trim().match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (m) {
        return {viClean: m[1].trim(), abbrev: m[2].trim()};
    }
    return {viClean: viRaw.trim(), abbrev: null};
}

function isAbbrevToken(s: string): boolean {
    const t = s.trim();
    if (!t || t.length > 12) return false;
    // camelCase param keys (endingNwc) — không phải viết tắt tài chính
    if (/[a-z]/.test(t) && /[A-Z]/.test(t.slice(1))) return false;
    return /^[A-ZΔ][A-Z0-9Δ/+\-*'β]*$/i.test(t) && /[A-ZΔ]/.test(t);
}

function expandAbbrev(abbrev: string, fallback: string): string {
    const key = abbrev.trim();
    return FINANCE_ABBREV_EN[key] ?? FINANCE_ABBREV_EN[key.toUpperCase()] ?? fallback;
}

export function buildHeadline(abbrev: string | null, enName: string): string {
    const en = enName.trim();
    if (!en) return abbrev?.trim().toUpperCase() ?? '';
    if (!abbrev) return en;

    const ab = abbrev.trim();
    const abUpper = ab.toUpperCase();
    if (abUpper === en.toUpperCase()) {
        const expanded = expandAbbrev(ab, en);
        return expanded.toUpperCase() === abUpper ? abUpper : `${abUpper} : ${expanded}`;
    }
    return `${abUpper} : ${en}`;
}

function toIdentityLabel(abbrev: string | null, enName: string, vi: string | null): IdentityLabel {
    const en = enName.trim();
    return {
        abbrev: abbrev?.trim() || null,
        en,
        vi,
        headline: buildHeadline(abbrev, en),
    };
}

function resolveEnglishName(enCatalogTitle: string, abbrev: string | null): string {
    const en = enCatalogTitle.trim();
    if (!en) return abbrev ? expandAbbrev(abbrev, abbrev) : '';
    if (isAbbrevToken(en)) {
        return expandAbbrev(en, en);
    }
    return en;
}

function resolveFormulaAbbrev(enCatalogTitle: string, viRaw: string | null): string | null {
    const fromVi = viRaw ? parseViWithAbbrev(viRaw).abbrev : null;
    if (fromVi && isAbbrevToken(fromVi)) return fromVi;

    const en = enCatalogTitle.trim();
    if (EN_TITLE_ABBREV[en]) return EN_TITLE_ABBREV[en];
    if (GENERATED_EN_TITLE_ABBREV[en]) return GENERATED_EN_TITLE_ABBREV[en];
    if (isAbbrevToken(en)) return en;

    return acronymFromTitle(en);
}

/**
 * English display title — SSOT catalog `desc` (Java), optional override.en.
 */
export function resolveFormulaEnglishDisplay(num: number, catalogDesc: string): string {
    const overrideEn = FORMULA_IDENTITY_OVERRIDES[num]?.en?.trim();
    if (overrideEn) return overrideEn;

    const parsed = parseFormulaDesc(catalogDesc);
    if (parsed.reserved) return parsed.title;

    const main = catalogDesc.split(/[;@]/)[0]?.trim() ?? catalogDesc;
    const {title, equation, note} = parseFormulaDesc(main);
    const cleanTitle = title.replace(/\.\s*$/, '');

    if (!equation && cleanTitle) return cleanTitle;

    const wordCount = cleanTitle.split(/\s+/).filter(Boolean).length;
    if (wordCount >= 2 && cleanTitle.length >= 10) return cleanTitle;

    if (note?.trim()) return `${cleanTitle} — ${note.trim()}`;

    return cleanTitle;
}

/** Công thức — dòng 1 EN, dòng 2 Vi (dòng 3 LaTeX ở FormulaEquation). */
export function formulaIdentityLabel(
    num: number,
    enCatalogTitle: string,
    catalogDesc?: string,
): IdentityLabel {
    const desc = catalogDesc?.trim() || enCatalogTitle.trim();
    const enName = resolveFormulaEnglishDisplay(num, desc);
    const viRaw = formulaTitleVi(num, enCatalogTitle);
    const viClean = resolveViClean(num, enName, viRaw);
    return {
        abbrev: null,
        en: enName,
        vi: viClean,
        headline: enName,
    };
}

function resolveParamAbbrev(key: string, enLabel: string, viRaw: string | null): string | null {
    const fromVi = viRaw ? parseViWithAbbrev(viRaw).abbrev : null;
    if (fromVi && isAbbrevToken(fromVi)) return fromVi;

    const en = enLabel.trim();
    if (PARAM_KEY_ABBREV[key]) return PARAM_KEY_ABBREV[key];
    if (isAbbrevToken(en)) return en;

    for (const abbr of Object.keys(PARAM_LABEL_VI)) {
        if (abbr.length <= 6 && en.toLowerCase().startsWith(abbr.toLowerCase())) {
            return abbr;
        }
    }
    return null;
}

function resolveParamVi(key: string, enLabel: string): string | null {
    const fromKey = PARAM_KEY_VI[key]?.trim();
    if (fromKey && fromKey !== key) return fromKey;

    const fromLabel = PARAM_LABEL_VI[enLabel]?.trim();
    if (fromLabel && fromLabel !== enLabel) return fromLabel;

    return null;
}

/** Tham số form — dòng 1 EN, dòng 2 Vi (tách bạch). */
export function paramIdentityLabel(key: string, enLabel: string): IdentityLabel {
    const viRaw = resolveParamVi(key, enLabel);
    const viClean = viRaw ? parseViWithAbbrev(viRaw).viClean : null;
    const enFromKey = PARAM_KEY_EN[key]?.trim();
    const enResolved =
        enFromKey ??
        (PARAM_LABEL_VI[enLabel.trim()] != null || !/^[a-z][a-zA-Z0-9]*$/.test(enLabel.trim())
            ? enLabel.trim()
            : (PARAM_KEY_ABBREV[key] ?? enLabel.trim()));
    const abbrev = resolveParamAbbrev(key, enResolved, viRaw);
    const enName = resolveEnglishName(enResolved, abbrev);
    return toIdentityLabel(abbrev, enName, viClean);
}

export function paramIdentityLabelCashFlow(field: 'cashFlows' | 'cashFlows2' | 'cashFlows3'): IdentityLabel {
    const vi = CASH_FLOW_VI[field];
    const cfg = {
        cashFlows: {abbrev: 'CF', en: 'Cash Flows'},
        cashFlows2: {abbrev: 'CF2', en: 'Cash Flows (Series 2)'},
        cashFlows3: {abbrev: 'CF3', en: 'Cash Flows (Series 3)'},
    } as const;
    return toIdentityLabel(cfg[field].abbrev, cfg[field].en, parseViWithAbbrev(vi).viClean);
}

/** @deprecated Dùng {@link formulaIdentityLabel}.headline */
export function formulaDisplayPrimary(num: number, enCatalogTitle: string): string {
    return formulaIdentityLabel(num, enCatalogTitle).headline;
}

/** @deprecated Dùng {@link formulaIdentityLabel}.vi */
export function formulaDisplaySecondary(num: number, enCatalogTitle: string): string | null {
    return formulaIdentityLabel(num, enCatalogTitle).vi;
}

export function bilingualFormulaTitle(num: number, enTitle: string): string {
    const {headline, vi} = formulaIdentityLabel(num, enTitle);
    return vi ? `${headline} — ${vi}` : headline;
}

/** @deprecated Dùng {@link paramIdentityLabel} */
export function paramFormLabel(key: string, enLabel: string): { primary: string; hint: string | null } {
    const lbl = paramIdentityLabel(key, enLabel);
    return {primary: lbl.headline, hint: lbl.vi};
}

/** @deprecated Dùng {@link paramIdentityLabelCashFlow} */
export function paramFormLabelCashFlow(field: 'cashFlows' | 'cashFlows2' | 'cashFlows3'): {
    primary: string;
    hint: string;
} {
    const lbl = paramIdentityLabelCashFlow(field);
    return {primary: lbl.headline, hint: lbl.vi ?? ''};
}

/** Param field (legacy —một dòng). */
export function bilingualParamLabel(key: string, enLabel: string): string {
    const {headline, vi} = paramIdentityLabel(key, enLabel);
    return vi ? `${headline} — ${vi}` : headline;
}

export function cashFlowLabel(field: 'cashFlows' | 'cashFlows2' | 'cashFlows3'): string {
    return CASH_FLOW_VI[field];
}

export function cashFlowFieldHint(field: 'cashFlows' | 'cashFlows2' | 'cashFlows3'): string {
    return field;
}

export function cashFlowHint(field: 'cashFlows' | 'cashFlows2' | 'cashFlows3'): string {
    switch (field) {
        case 'cashFlows':
            return 'Chuỗi dòng tiền theo kỳ, phân tách bằng dấu phẩy';
        case 'cashFlows2':
            return 'Chuỗi giá trị thứ hai (vd. lợi suất kỳ vọng), CSV';
        case 'cashFlows3':
            return 'Chuỗi giá trị thứ ba (vd. mức stress), CSV';
    }
}

/** Một dòng — modal, tooltip, export */
export function formatIdentityOneLine(label: IdentityLabel, opts?: { prefixNum?: number }): string {
    const parts = [label.abbrev, label.en, label.vi].filter(Boolean) as string[];
    const core = parts.join(' — ');
    if (opts?.prefixNum != null) {
        return `${opts.prefixNum} · ${core}`;
    }
    return core;
}

/** Mind map — EN dòng 1, Vi dòng 2 */
export function identityNodeFields(label: IdentityLabel, opts?: { prefixNum?: number }): IdentityNodeFields {
    const prefix = opts?.prefixNum != null ? `${opts.prefixNum} · ` : '';
    return {
        label: `${prefix}${label.en || label.headline}`,
        labelVi: label.vi,
    };
}

/** Công thức trên lưu đồ lộ trình */
export function formulaStepNodeFields(formulaNumber: number, enTitle: string): IdentityNodeFields {
    return identityNodeFields(formulaIdentityLabel(formulaNumber, enTitle), {prefixNum: formulaNumber});
}

/** Param / input trên lưu đồ */
export function paramInputNodeFields(
    paramKey: string,
    enLabel: string,
    meaning?: string | null,
): IdentityNodeFields {
    const id = paramIdentityLabel(paramKey, enLabel);
    if (!id.vi && meaning?.trim()) {
        return {label: id.headline, labelVi: meaning.trim()};
    }
    return {label: id.headline, labelVi: id.vi};
}

/** Tiêu đề modal chi tiết bước */
export function formatIdentityModalTitle(formulaNumber: number, enTitle: string): string {
    return formatIdentityOneLine(formulaIdentityLabel(formulaNumber, enTitle), {prefixNum: formulaNumber});
}

/** Chip chú thích mind map — VIẾT_TẮT · nhóm nguồn */
export function sourceKindChipLabel(kind: DataSourceKind): string {
    const m = DATA_SOURCE_TAXONOMY[kind];
    return `${m.short} · ${m.label}`;
}

/** Tooltip badge / chip nguồn dữ liệu */
export function sourceKindTooltip(kind: DataSourceKind): string {
    const m = DATA_SOURCE_TAXONOMY[kind];
    return `${m.short} : ${m.label} — ${m.scenario}`;
}

/** Ghi chú catalog (desc phần `;` / @param) — ưu tiên bản Vi theo # */
export function formulaCatalogNoteVi(num: number, enNote: string | null | undefined): string | null {
    const mapped = FORMULA_DESC_NOTE_VI[num]?.trim();
    if (mapped) return mapped;
    const raw = enNote?.trim();
    return raw || null;
}

/** Nhãn module enum (filter catalog) */
export function formulaModuleLabelVi(moduleCode: string): string {
    return FORMULA_MODULE_LABEL_VI[moduleCode] ?? moduleCode;
}
