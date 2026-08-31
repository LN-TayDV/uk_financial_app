/**
 * SSOT — công thức LaTeX theo #num (Ross / BKM / BMA / RWJ / Damodaran).
 * Merge: generated (Java + catalog) ← manual overrides (G1, G17, textbook fixes).
 */
import {
    FORMULA_EQUATION_CANONICAL_GENERATED
} from '@view/demo/001/a/pages/finance-formulas/data/formula-equation-canonical.generated';
import {
    FORMULA_EQUATION_CANONICAL_SUPPLEMENT
} from '@view/demo/001/a/pages/finance-formulas/data/formula-equation-canonical.supplement';

/** Manual overrides — luôn thắng generated. Chỉnh tay cho chuẩn sách. */
export const FORMULA_EQUATION_CANONICAL_OVERRIDES: Readonly<Partial<Record<number, string>>> = {
    // G1 — Ross BCTC (#1–26) — đã chuẩn hóa
    1: 'NWC = CA - CL',
    2: 'ΔNWC = NWC_{end} - NWC_{beg}',
    3: 'OCF = EBIT + Depreciation - Taxes',
    4: 'OCF = EBIT(1-T) + Depreciation',
    5: 'CFFA = OCF - NCS - ΔNWC',
    6: 'CF_{cred} = Interest - Net new borrowing',
    7: 'CF_s = Dividends - Net new equity',
    8: 'NCS = NFA_{end} - NFA_{beg} + Depreciation',
    9: 'Tax Shield = Depreciation × T',
    10: 'FCF = OCF - CapEx - ΔNWC',
    11: 'Current Ratio = CA / CL',
    12: 'Quick Ratio = (CA - Inventory) / CL',
    13: 'Cash Ratio = Cash / CL',
    14: 'Inventory Turnover = COGS / Inventory',
    15: 'Days Inventory = 365 / Inventory Turnover',
    16: 'Receivable Turnover = Sales / AR',
    17: 'DSO = 365 / Receivable Turnover',
    18: 'Payable Turnover = COGS / AP',
    19: 'DPO = 365 / Payable Turnover',
    20: 'Asset Turnover = Sales / Total Assets',
    21: 'Fixed Asset Turnover = Sales / Net Fixed Assets',
    22: 'Profit Margin = NI / Sales',
    23: 'Operating Margin = EBIT / Sales',
    24: 'ROA = NI / Total Assets',
    25: 'ROE = NI / Equity',
    26: 'EPS = NI / Shares',

    // Stock valuation
    56: 'g = (P_1/P_0) - 1',

    // G3 — Capital budgeting
    62: 'NPV = Σ CF_t/(1+r)^t + CF_0',
    63: 'NPV = 0',
    65: 'PI = PV(Inflows) / |CF_0|',
    68: 'ΔCF = CF_{with} - CF_{without}',

    // G4 — Risk-return (BKM notation)
    71: 'HPR = (P_1 - P_0 + D) / P_0',
    72: 'E(R) = Σ P_i R_i',
    73: 'Var(R) = Σ P_i (R_i - E(R))^2',
    74: 'σ = √Var(R)',
    75: 'CV = σ / E(R)',
    76: 'Cov = Σ P_i (R_i - E(R_i))(R_m - E(R_m))',
    77: 'ρ = Cov/(σ_i σ_m)',
    78: 'R_p = Σ W_i R_i',
    79: 'σ_p² = Σ W_i² σ_i² + Σ Σ W_i W_j Cov_{ij}',
    80: 'β = Cov(R_i,R_m)/Var(R_m)',
    81: 'E(R) = R_f + β(R_m - R_f)',
    82: 'Sharpe = (R_p - R_f)/σ_p',
    87: 'R_e = R_f + β(R_m - R_f)',

    // G9 — CML / SML
    209: 'E(R) = R_f + [(R_m-R_f)/σ_m] × σ_p',
    210: 'E(R) = R_f + β(R_m-R_f)',

    // G13 — Portfolio statistics & regression (BKM Ch.5–7)
    306: 'R̄_A = (1/n) Σ R_i',
    307: 'R_G = [∏(1+R_i)]^{1/n} - 1',
    308: 'H = n / Σ(1/x_i)',
    312: 'P(|X-μ| ≥ kσ) ≤ 1/k^2',
    313: 's^2 = Σ(x_i - x̄)^2 / (n-1)',
    314: 's = √s^2',
    315: 'SE = s / √n',
    316: 'β̂ = Cov(X,Y) / Var(X)',
    317: 'α̂ = Ȳ - β̂ X̄',
    318: 'R^2 = 1 - SS_{res} / SS_{tot}',
    319: 'TE = σ(R_p - R_b)',
    323: 'Treynor = (R_p-R_f)/β',

    // G18 — Fama-French 5-factor (BKM Ch.10)
    451: 'E(R) = R_f + β_m(R_m-R_f) + β_s(SMB) + β_h(HML) + β_r(RMW) + β_c(CMA)',

    // G5 — Options
    110: 'C + PV(K) - P - S ≈ 0',

    // G6 — Break-even (BMA) & growth
    132: 'g = (A_{end} - A_{beg})/A_{beg}',
    139: 'FC / (Price - VC - (D&A)/Q)',

    // G7 — Miller-Orr (Ross)
    180: 'h = 3 × ∛(3Fσ²/(4i))',
    134: 'g = (Ending/Beginning)^{1/n} - 1',
    135: 'r_{real} = (1+r_{nom})/(1+π) - 1',
    136: '(1+r_{real})(1+π) = 1+r_{nom}',

    // G7 — Cash flow
    161: 'DPI = Cumulative distributions / Paid-in capital',
    162: 'TVPI = NAV / Paid-in capital',

    // G8 — Tax
    195: 'Tax = max(Taxable Income × T, 0)',

    // G9 — Portfolio
    215: 'Turnover = |w_{target} - w| × V',
    221: 'VaR = V × max(0, -(μ - zσ))',
    223: 'σ_{down} = √[Σ min(R_i-MAR,0)²/n]',
    259: 'Z < 1.81',

    // G10 — Valuation
    226: 'APV = NPV(UFCF) + PV(tax shields) - PV(distress)',
    227: 'EV = Σ UFCF_t/(1+R_u)^t',
    228: 'EV = Σ FCFF_t/(1+WACC)^t + TV/(1+WACC)^n',
    230: 'EV = Σ FCFF_t/(1+WACC)^t + FCFF_n(1+g)/[(WACC-g)(1+WACC)^n]',
    385: 'EV = Σ FCFF_t/(1+WACC)^t + PV(TV)',
    386: 'Equity = Σ FCFE_t/(1+R_e)^t',

    // G14 — Stock H-model (Damodaran two-stage DDM)
    344: 'P_0 = D_0(1+g_L) / (r-g_L) + D_0 H (g_S - g_L) / (r-g_L)',

    // G14 — Bond duration
    339: 'ΔP/P ≈ -ModDur × Δy + ½C × (Δy)²',
    340: 'D_{money} = ModDur × Price',

    // G15 — International / macro
    378: 'm = 1 / RRR',
    379: 'π = (CPI_1 - CPI_0) / CPI_0',
    359: 'r = (FV/PV)^(1/n) - 1',

    // G16 — Academic preamble
    406: 'r = ln(P_1/P_0)',
    407: 'PV = FV × e^{-rT}',
    408: '(1+r_{real}) = (1+r_{nom})/(1+π)',
    409: 'r_{nom} ≈ r_{real} + π',
    410: 'V_L = V_U',

    // G17 — Academic & efficient frontier (#411–435)
    411: 'R_e = R_0 + (R_0 - R_d) × D/E',
    412: 'E(R) = R_f + b_m(R_m-R_f) + b_s × SMB + b_v × HML',
    413: 'C = CRR_n(S, K, r, σ, T)',
    414: 'WACC = W_d K_d(1-T) + W_p K_p + W_e K_e',
    415: 'E(R_p) = w_1 R_1 + w_2 R_2',
    416: 'w_a = D_l / D_a',
    417: 'r_t = (1/P_t)^{1/t} - 1',
    418: 'NPV = 0',
    419: 'SR_{ann} = SR_{period} × √(N)',
    420: 'Cov = ρ × σ_1 × σ_2',
    421: 'E(R_p) = w_1^* R_1 + w_2^* R_2',
    422: 'R_e = R_f + β(R_m-R_f)',
    423: 'F = S × e^{(r_d-r_f)T}',
    424: 'Π = F - S × e^{(r_d-r_f)T}',
    425: 'ΔP/P ≈ -ModDur × Δy + ½C × (Δy)²',
    426: 'Sharpe = (R_p-R_f)/σ_p',
    427: 'C_{defer} = BS(V, I, r, σ, T)',
    428: 'TV = FCFF_1 × (1+g)/(WACC-g)',
    429: 'EBIT_{BE} = FC × S / CM',
    430: 'EBIT = Interest',
    431: 'w = Σ^{-1}1 / (1^T Σ^{-1}1)',
    432: 'w = Σ^{-1}(μ - r_f 1) / [1^T Σ^{-1}(μ - r_f 1)]',
    433: 'w = λ_1 Σ^{-1}1 + λ_2 Σ^{-1}μ',
    434: 'σ_p^2 = w^T Σ w',
    435: 'σ_p = √(w^T Σ w)',

    // G18 — Capital structure scenarios
    439: 'APV = PV(UFCF) + PV(tax shields) - PV(distress costs)',
    460: 'R_e = R_u + (D/E)(R_u - R_d)(1-T)',
    472: 'E = V - D',
    477: 'V_L = V_U + T_c × D',
    482: 'EM = 1 + D/E',
    483: 'D = W_d × V',

    // G19 — Capital structure analysis (#456–485) RWJ Ch.16–17 / BMA Ch.17–18
    456: 'D/E = D/E',
    457: 'E/D = E/D',
    458: 'W_d = D/(D+E)',
    459: 'W_e = E/(D+E)',
    461: 'WACC = W_d × K_d(1-T) + W_e × K_e',
    462: 'WACC(D) = W_d × K_d(1-T) + W_e × [R_f + β_L(R_m-R_f)]',
    463: 'NI = (EBIT - I)(1-T) - D_p',
    464: 'EPS = ((EBIT-I)(1-T) - D_p)/S',
    465: '((EBIT-I_a)(1-T))/S_a = ((EBIT-I_b)(1-T))/S_b',
    466: 'I = K_d × D',
    467: 'ΔS_{rep} = D_{proceeds}/P',
    468: 'S_1 = S_0 - D_{proceeds}/P',
    469: '%ΔEPS = (EPS_1 - EPS_0)/EPS_0',
    470: 'D/EV = D/V',
    471: 'D_{net}/EV = (D-C)/V',
    473: 'V = D + E',
    474: 'ROE = NI/E',
    475: 'DFL = EBIT/(EBIT-I)',
    476: '%ΔEPS = DFL × %ΔEBIT',
    478: 'R_e = R_f + β_L(R_m-R_f)',
    479: 'EBIT_{BE} = I + D_p/(1-T)',
    480: 'CF_{cred} = I - ΔD',
    481: 'CF_s = Div - ΔE',
    485: 'DOL = CM/EBIT',

    // G19 — Capital structure analysis (already set above; keep MM/APV aliases)
    486: 'E = V - D',
    487: 'S(D_i) = (WACC_i, EPS_i, ROE_i)',
    488: 'S(EBIT_j) = (WACC_j, EPS_j, ROE_j)',
    489: 'D^* = argmin WACC(D)',
    490: 'EBIT^* : EPS_A(EBIT) = EPS_B(EBIT)',
    491: 'APV(D) = PV(UFCF) + PV(TS) - PV(FC)',
    492: 'APV_i = APV(D_i)',
    493: 'D^* = argmax APV(D)',
    494: 'APV = PV(UFCF) + PV(TS) - PV(FC)',
    495: 'D^*_{APV} = D^*_{WACC}',
    496: '(E(R), σ_p, Sharpe) = f(w)',
    497: 'Turnover_{notional} = Σ |w_{target,i} - w_{current,i}| × V',
    498: 'w^* = Σ^{-1}(μ-R_f 1)/[1^T Σ^{-1}(μ-R_f 1)]',
    499: 'w^* : E(R)=μ^*, Σ w=1',
    500: 'w^* = Σ^{-1}1/[1^T Σ^{-1}1]',
    501: 'R_{stress} = R + ΔR',
    502: 'Σ_{stress} = λ^2 Σ',
    503: 'w^*(μ_i) ∈ EF',
    504: 'N_{rebal} = Σ |trade_i|',
    506: '(D^*, w^*) = (APV(D^*), w^*_{tangency})',
    507: 'Turnover = Notional/(2V)',
    508: '(D/E, σ_p, WACC) = f(EBIT, V, D, w)',
    509: 'Π_{stress} = f(ΔEBIT) × g(w^T ΔR)',
    510: '(ΔE(R), Δσ) = w^*_{GMVP} - w^*_{tangency}',
};

export const FORMULA_EQUATION_CANONICAL: Readonly<Partial<Record<number, string>>> = {
    ...FORMULA_EQUATION_CANONICAL_GENERATED,
    ...FORMULA_EQUATION_CANONICAL_SUPPLEMENT,
    ...FORMULA_EQUATION_CANONICAL_OVERRIDES,
};

export const FORMULA_EQUATION_G1_RANGE = {start: 1, end: 26} as const;
export const FORMULA_EQUATION_G17_RANGE = {start: 411, end: 435} as const;
export const FORMULA_EQUATION_G20_RANGE = {start: 456, end: 510} as const;

export function canonicalEquationFor(num: number): string | undefined {
    return FORMULA_EQUATION_CANONICAL[num];
}

export function assertCanonicalGroupCoverage(start: number, end: number, reserved: ReadonlySet<number> = new Set()): void {
    const missing: number[] = [];
    for (let n = start; n <= end; n++) {
        if (reserved.has(n)) continue;
        if (!FORMULA_EQUATION_CANONICAL[n]) missing.push(n);
    }
    if (missing.length) {
        throw new Error(`Canonical missing #${missing.join(', #')}`);
    }
}

assertCanonicalGroupCoverage(FORMULA_EQUATION_G1_RANGE.start, FORMULA_EQUATION_G1_RANGE.end);
assertCanonicalGroupCoverage(FORMULA_EQUATION_G17_RANGE.start, FORMULA_EQUATION_G17_RANGE.end);
assertCanonicalGroupCoverage(FORMULA_EQUATION_G20_RANGE.start, FORMULA_EQUATION_G20_RANGE.end);
