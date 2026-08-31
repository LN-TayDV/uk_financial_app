/**
 * Canonical equation supplement — formulas missing from generated SSOT.
 * Textbook notation: Ross / BKM / BMA / RWJ / Damodaran / Hull.
 * Merge priority: overrides ← supplement ← generated.
 */
export const FORMULA_EQUATION_CANONICAL_SUPPLEMENT: Readonly<Partial<Record<number, string>>> = {
    // Gordon growth (no book ref override)
    53: 'P_0 = D_1/(k-g)',

    // Bonds & capital budgeting
    48: 'Σ C_t/(1+YTM)^t + F/(1+YTM)^n = P',
    64: 'MIRR = [(FV(CF^+))/(|PV(CF^-)|)]^(1/n) - 1',
    66: 'Payback = min{t : Σ_{i=0}^{t} CF_i ≥ 0}',
    67: 'DPP = min{t : Σ_{i=0}^{t} CF_i/(1+r)^i ≥ 0}',
    69: 'EAC = NPV / PVIFA(r,n)',
    70: 'EAA = NPV / PVIFA(r,n)',

    // Options
    111: 'C = e^{-rΔt}[q C_u + (1-q) C_d]',
    112: 'C = S e^{-qT} N(d_1) - K e^{-rT} N(d_2)',
    368: 'P = K e^{-rT} N(-d_2) - S e^{-qT} N(-d_1)',
    373: 'Θ = -S e^{-qT} φ(d_1) σ/(2√T) - r K e^{-rT} N(d_2) + q S e^{-qT} N(d_1)',

    // Additional core & commodities
    160: 'R_net = R_gross - f_m - max(0, R_gross - f_m) × f_i',
    164: 'Roll yield = (Spot - Futures)/Spot',
    185: 'NWC Turnover = Sales / NWC',

    // Tax
    197: 'Cash tax = Tax expense - ΔDTL + ΔDTA',
    199: 'Miller factor = [(1-T_c) - (1-T_e) × T_c]/(1-T_d)',
    204: 'T_m = T(I)',

    // Portfolio management
    208: 'σ_p = √(σ_p^2)',
    211: 'w_1 = [(R_1-R_f)σ_2^2 - (R_2-R_f)Cov_{12}]/[(R_1-R_f)σ_2^2 + (R_2-R_f)σ_1^2 - (R_1+R_2-2R_f)Cov_{12}]',
    216: 'RC_i = w_i Cov(R_i,R_p)/σ_p',
    217: 'Sharpe_p = (R_p-R_f)/σ_p',
    218: 'w_E = (β_p-β_B)/(β_E-β_B)',
    220: 'Duration gap = D_A - w_L × D_L',
    221: 'VaR = V × max(0, -(μ - zσ))',
    223: 'σ_{down} = √[Σ min(R_i-MAR,0)²/n]',
    224: 'Sortino = (R_p-MAR)/σ_{down}',
    225: 'π = δ × Σ × w',

    // Valuation models
    228: 'EV = Σ FCFF_t/(1+WACC)^t + TV/(1+WACC)^n',
    230: 'EV = Σ FCFF_t/(1+WACC)^t + FCFF_n(1+g)/[(WACC-g)(1+WACC)^n]',
    232: 'β_L = β_U [1 + (1-T)(D/E)]',
    236: 'Z = 1.2(WC/TA) + 1.4(RE/TA) + 3.3(EBIT/TA) + 0.6(MVE/TL) + 1.0(S/TA)',
    237: 'Accretion = (EPS_{pf} - EPS_{solo})/EPS_{solo}',
    241: 'TV = D_H/(k-g)',
    242: 'Equity = Σ FCFE_t/(1+R_e)^t',
    243: 'R_u = R_f + β_u(R_m-R_f)',
    244: 'R_e = R_{pre}/(1-T_e)',
    245: 'Spread = YTM - R_f',

    // IFRS 16 leases
    246: 'L = PV(CF_{lease})',
    248: 'ROU = L + IDC + Prepaid - Incentives',
    247: 'PV = PMT × [(1-(1+r)^{-n})/r]',
    249: 'Exempt ⇔ lease term ≤ n_{threshold}',
    255: 'Total interest = Σ Interest_t',

    // Credit risk
    256: 'Z_{priv} = 0.717(WC/TA) + 0.847(RE/TA) + 3.107(EBIT/TA) + 0.420(BVE/TL) + 0.998(S/TA)',
    257: 'Z_{em} = 3.25(WC/TA) + 0.66(RE/TA) + 6.72(EBIT/TA) + 1.05(BVE/TL)',
    258: 'Z = 1.2(WC/TA) + 1.4(RE/TA) + 3.3(EBIT/TA) + 0.6(MVE/TL) + 1.0(S/TA)',
    260: 'DD = [ln(V/D) + (r-σ^2/2)T]/(σ√T)',
    265: 'PD_{PIT} = PD_{TTC} × w_{adj}',
    263: 'UL = EL + z × σ(EAD × LGD)',
    269: 'V_{stress} = V × (1 + shock)',
    275: 'MV_{haircut} = MV × (1 - h)',
    278: 'Efficiency = Operating costs / Operating income',
    280: 'LCR = HQLA / Net cash outflows_{30d}',
    289: 'OC = Collateral / Tranche notional',
    293: 'Yield = (Coupon + Amortization) / Price',
    303: 'EL_{adj} = EL × w_{climate}',
    319: 'TE = σ(R_p - R_b)',
    324: 'Sortino = (R_p - MAR)/σ_{down}',
    399: 'DSCR = (EBITDA - CapEx)/(Interest + Principal)',
    444: 'APV_{adj} = APV - PV(indirect distress costs)',
    449: 'p_u = f(r, q, σ, Δt)',
    453: 'E(R) = R_f + Σ β_k × RP_k',
    178: 'μ - z × σ',
    231: 'V_U + T_c × D',
    266: 'S_0 × exp((μ-σ²/2)T + ρ × √T × Z)',
    326: 'R_f + Sharpe × σ_m',
    328: 'μ - z × σ',
    367: 'S × e^{rT}',
    388: 'R_f + Σ β_i × RP_i',
    440: 'Σ T_c × Interest_t / (1+r)^t',
    461: 'W_d × K_d(1-T) + W_e × K_e',
    505: 'Turnover = N_{rebal}/(2V)',
    506: 'Scenario = APV sweep + tangency rebalance',
    507: 'Optimal = APV debt^* + tangency rebalance',

    // Simulation & stress
    267: 'VaR = -percentile(L, α)',
    268: 'ES = E[L | L ≥ VaR]',
    271: 'Reverse stress = Loss/Capital',
    272: 'Z = √[-2 ln U] cos(2πV)',
    273: 'z_{CF} = z + (z^2-1)S/6 + (2z^3-3z)K/24 - (z^2-1)^2 S^2/36',

    // Banking
    277: 'NII = Interest income - Interest expense',
    283: 'CET1 ratio = CET1/RWA',

    // Structured products
    291: 'First loss = min(Pool loss, First-loss tranche)',
    292: 'Senior loss = max(0, Pool loss - Subordinated tranche)',

    // ESG / carbon
    299: 'NPV = Σ [Emissions × Carbon price]/(1+r)^t',
    300: 'r_{adj} = r + ESG premium',
    305: 'NPV_{adj} = NPV - Lifetime emissions × Internal carbon price',
    304: 'Bonus = Base × (1 + k × KPI)',

    // Risk extended
    306: 'R̄_A = (1/n) Σ R_i',
    307: 'R_G = [∏(1+R_i)]^{1/n} - 1',
    308: 'H = n/Σ(1/x_i)',
    309: 'TWR = ∏(1+r_i) - 1',
    312: 'P(|X-μ| ≥ kσ) ≤ 1/k^2',
    313: 's^2 = Σ(x_i - x̄)^2 / (n-1)',
    314: 's = √s^2',
    315: 'SE = s / √n',
    316: 'β̂ = Cov(X,Y) / Var(X)',
    317: 'α̂ = Ȳ - β̂ X̄',
    318: 'R^2 = 1 - SS_{res} / SS_{tot}',
    320: 'σ_p^2 = w_1^2 σ_1^2 + w_2^2 σ_2^2 + 2 w_1 w_2 Cov_{12}',
    321: 'σ_p = √(w^T Σ w)',
    322: 'w_1^{GMV} = (σ_2^2 - Cov_{12})/(σ_1^2 + σ_2^2 - 2 Cov_{12})',
    329: 'ES = μ - σ φ(z)/(1-α)',
    331: 'IS = R_{paper} - R_{actual}',
    333: 'Up capture = R_{p,up}/R_{b,up}',
    334: 'Down capture = R_{p,down}/R_{b,down}',
    335: 'E(R_C) = R_f + [(R_p-R_f)/σ_p]σ_C',
    337: 'R_L = R_p + (R_p-R_f)(L-1)',
    338: 'Drift = |w_{current} - w_{target}|',

    // Bond extended
    341: 'PVBP = ModDur × Price × 0.0001',
    342: 'f_{1,2} = (1+S_2)^2/(1+S_1) - 1',

    // Stock extended
    344: 'P_0 = D_0(1+g_L) / (r-g_L) + D_0 H (g_S - g_L) / (r-g_L)',
    346: 'P/E = (1-b)(1+g)/(r-g)',
    348: 'RI = NI - R_e × B_0',
    349: 'V_0 = B_0 + Σ RI_t/(1+R_e)^t',

    // Ratio extended
    350: 'Z = 1.2(WC/TA) + 1.4(RE/TA) + 3.3(EBIT/TA) + 0.6(MVE/TL) + 1.0(S/TA)',
    352: 'CF/NI = CFO/Net Income',
    353: 'DIR = (Cash + Securities + AR)/Daily outflows',
    355: 'Common size = Line item/Base',
    358: 'ROE = Tax burden × Interest burden × EBIT margin × Asset turnover × Leverage',

    // TVM extended
    360: 'PMT = FV × r/[(1+r)^n - 1]',
    361: 'Withdrawal = Portfolio/PVIFA(r,n)',
    363: 'R_{after} = R_{pre}(1-T)',

    // International / macro extended
    380: 'E_y = %ΔQ/%ΔY',
    381: 'i* = i_n + π + 0.5(π-π*) + 0.5 × Output gap',
    382: 'u = Unemployed/Labor force',
    383: 'MPC = ΔC/ΔY',

    // Core extended (valuation / real estate)
    389: 'TV = RI_{n+1}/(R_e-g)',
    390: 'E = B_0 + Σ RI_t/(1+R_e)^t + TV/(1+R_e)^n',
    391: 'NOI = Revenue - Operating expenses',
    393: 'V = NOI/Cap rate',

    // Leverage extended
    397: 'D/EBITDA = Debt/EBITDA',
    398: 'Net D/EBITDA = (Debt - Cash)/EBITDA',
    404: 'EPS_{debt} = (EBIT-I)(1-T)/S',
    405: 'EPS_{nodebt} = EBIT(1-T)/S',

    // Efficient frontier (BKM Ch.7)
    436: 'μ_g = w_g^T μ',
    437: 'σ_g = √(w_g^T Σ w_g)',
    438: 'E(R) = R_f + [(μ_T-R_f)/σ_T]σ',

    // APV full & trinomial (BMA Ch.18 / Hull Ch.21)
    442: 'P_{dist} = f(EBIT/I)',
    443: 'Bankruptcy cost = f_D × V',
    444: 'APV_{adj} = APV - PV(indirect distress)',
    445: 'C = max_{tree} e^{-rΔt}[p_u V_u + p_m V_m + p_d V_d]',
    446: 'P = max_{tree} e^{-rΔt}[p_u V_u + p_m V_m + p_d V_d]',
    447: 'C_E = e^{-rΔt}[p_u V_u + p_m V_m + p_d V_d]',

    // Factor models
    454: 'Active return = Σ β_i × RP_i',
    455: 'E(R) = R_f + Σ β_i × RP_i',

    // Capital structure analysis (RWJ/BMA)
    456: 'D/E = D/E',
    457: 'E/D = E/D',
    462: 'WACC(D) = W_d K_d(1-T) + W_e [R_f + β_L(R_m-R_f)]',
    464: 'EPS = [(EBIT-I)(1-T) - Pref]/S',
    468: 'S_{post} = S - D_{proceeds}/P',
    470: 'D/EV = D/EV',
    471: 'Net D/EV = (D-Cash)/EV',
    475: 'DFL = EBIT/(EBIT-I)',
    476: '%ΔEPS = DFL × %ΔEBIT',
    478: 'R_e = R_f + β_L(R_m-R_f)',
    479: 'EBIT_{BE} = I + Pref/(1-T)',
    484: 'P_{dist} = f(EBIT/I)',
    485: 'DOL = CM/EBIT',

    // Capital structure scenarios
    487: 'Scenarios(D_i) = {WACC, EPS, ROE, ...} for each D_i',
    488: 'Scenarios(EBIT_j) = metrics at fixed D',
    489: 'D* = argmin WACC(D)',
    490: 'EBIT_{indiff} : EPS_A = EPS_B',

    // APV scenarios
    491: 'APV scenario = metrics(D) + APV components',
    492: 'APV sweep = {APV(D_i)}',
    493: 'D* = argmax APV(D)',
    494: 'APV = PV(UFCF) + PV(tax shields) - PV(distress)',
    495: 'Compare D*_{APV} vs D*_{WACC}',

    // Portfolio scenarios (BKM Ch.7)
    496: 'Metrics(w) = {E(R), σ, Sharpe, VaR, ...}',
    498: 'w* = Σ^{-1}(μ-R_f 1)/[1^T Σ^{-1}(μ-R_f 1)]',
    499: 'w* = argmin σ^2 s.t. E(R)=μ*',
    500: 'w* = Σ^{-1}1/[1^T Σ^{-1}1]',
    501: 'R_{stress} = R + shock',
    502: 'Σ_{stress} = λ^2 Σ',
    503: 'Frontier sweep = {w*(μ_i)}',

    // Integrated finance scenarios
    508: 'Snapshot = (Capital structure, Portfolio risk)',
    509: 'Combined stress = EBIT sweep × Return shock',
    510: 'Compare tangency vs GMVP rebalance',
};
