/**
 * Phân biệt viết tắt **biến toán** (Wd, Kd, Rf, β, D/E) vs acronym UI (EBIT, WACC, AP).
 * Chỉ biến toán mới render LaTeX trên dòng identity.
 */

const PLAIN_ACRONYMS = new Set([
    'AP', 'AR', 'CA', 'CL', 'CAPM', 'WACC', 'APV', 'DCF', 'FCF', 'FCFF', 'FCFE',
    'OCF', 'CFFA', 'NWC', 'NCS', 'CFTS', 'TS', 'EBIT', 'EBITDA', 'EBT', 'EPS',
    'ROE', 'ROA', 'IRR', 'NPV', 'MIRR', 'PI', 'PV', 'FV', 'PMT', 'YTM', 'HPR',
    'DSO', 'DPO', 'CCC', 'APR', 'EAR', 'CAGR', 'EV', 'NOPAT', 'UFCF', 'UB', 'LB',
    'FCC', 'LR', 'VAR', 'LGD', 'EAD', 'PD', 'IFRS', 'HQLA', 'CET1', 'CF', 'CF2', 'CF3',
]);

const PLAIN_WORDS = new Set([
    'Depreciation', 'Dividends', 'Interest', 'Inventory', 'Coupon', 'Price', 'Sales',
    'Cash', 'Equity', 'Shares', 'Taxes', 'Beta', 'Coupon',
    'Net Income', 'Ending NWC', 'Beginning NWC',
]);

/** Token có phải ký hiệu biến trong công thức tài chính (→ LaTeX). */
export function isMathSymbol(token: string): boolean {
    const t = token.trim();
    if (!t || t.length > 10 || /\s/.test(t)) return false;
    if (PLAIN_WORDS.has(t)) return false;
    if (PLAIN_ACRONYMS.has(t.toUpperCase()) && t === t.toUpperCase()) return false;

    if (/^[A-Za-z]\/[A-Za-z]$/.test(t)) return true;
    if (/^[βσμαΔπρμ]/.test(t) || t.includes('β')) return true;
    if (/^Δ/.test(t)) return true;
    if (/^[A-Z]\d+$/.test(t)) return true;
    if (/^[A-Z][a-z0-9]$/.test(t)) return true;
    if (/^[Tgnr]$/.test(t)) return true;
    if (/^[VDES]$/.test(t)) return true;

    return false;
}
