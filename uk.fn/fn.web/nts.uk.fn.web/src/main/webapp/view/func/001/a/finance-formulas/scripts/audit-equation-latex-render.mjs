/**
 * Kiểm tra output LaTeX sau convert — bắt lỗi \\mathrm{sum}, Σ ma trận thành \\sum, v.v.
 * Golden cases mirror utils/formula-equation-latex.ts
 */
import {loadMergedCanonical} from './load-merged-canonical.mjs';
import {equationToLatex} from './lib/equation-latex-runtime.mjs';

const CANONICAL = loadMergedCanonical();

const GOLDEN = [
    {
        num: 223,
        mustInclude: ['\\sum', '\\min', '\\sqrt'],
        mustNot: ['\\mathrm{sum}', '\\mathrm{min}'],
    },
    {
        num: 225,
        mustInclude: ['\\Sigma', '\\delta'],
        mustNot: ['\\sum w'],
    },
    {
        num: 321,
        mustInclude: ['\\Sigma', '\\sqrt'],
        mustNot: ['\\sum w'],
    },
    {
        num: 434,
        mustInclude: ['\\Sigma'],
        mustNot: ['\\sum w', 'Sigma^{-1}'],
    },
    {
        num: 431,
        mustInclude: ['\\Sigma^{-1}'],
        mustNot: ['dfrac{Sigma', '\\mathrm{Sigma'],
    },
    {
        num: 228,
        mustInclude: ['\\sum', '\\dfrac{FCFF_t}', '(1+WACC)'],
        mustNot: ['\\dfrac{\\sum', '}\\^{t}'],
    },
    {
        num: 230,
        mustInclude: ['\\sum', '\\dfrac{FCFF_t}', 'FCFF_n'],
        mustNot: ['\\dfrac{\\sum', '}\\^{t}'],
    },
    {
        num: 256,
        mustInclude: ['\\dfrac{WC}{TA}', 'Z_{priv}'],
        mustNot: ['(WC/TA)'],
    },
    {
        num: 257,
        mustInclude: ['\\dfrac{WC}{TA}', 'Z_{em}'],
        mustNot: ['(WC/TA)'],
    },
    {
        num: 420,
        mustInclude: ['\\rho', '\\sigma_{', '\\times'],
        mustNot: ['\\P_i'],
    },
    {
        num: 424,
        mustInclude: ['\\Pi'],
        mustNot: ['\\P_i', '\\P '],
    },
    {
        num: 426,
        mustInclude: ['\\dfrac'],
        mustNot: ['/\\sigma'],
    },
    {
        num: 429,
        mustInclude: ['\\dfrac'],
        mustNot: ['\\dfrac{\\dfrac'],
    },
    {
        num: 502,
        mustInclude: ['\\Sigma_{stress}', '\\lambda^{2} \\Sigma'],
        mustNot: ['\\sum _{stress}', '\\lambda^{2} \\sum'],
    },
    {
        num: 506,
        mustInclude: ['w^{*}_{tangency}'],
        mustNot: ['w^*_{tangency}'],
    },
    {
        num: 508,
        mustInclude: ['\\sigma_{p}', '\\dfrac{D}{E}'],
        mustNot: [],
    },
    {
        num: 509,
        mustInclude: ['\\Pi_{stress}', '\\Delta'],
        mustNot: ['\\P_i'],
    },
    {
        num: 510,
        mustInclude: ['w^{*}_{GMVP}', '\\Delta'],
        mustNot: ['w^*_{GMVP}'],
    },
    {
        num: 484,
        mustInclude: ['f(EBIT/I)'],
        mustNot: ['\\dfrac{f(EBIT'],
    },
    {
        num: 464,
        mustInclude: ['\\dfrac{((EBIT-I)'],
        mustNot: ['\\left[(EBIT-I)'],
    },
    {
        num: 465,
        mustInclude: ['S_a', 'S_b', '\\dfrac'],
        mustNot: ['\\dfrac{(1-T)}{S_b}'],
    },
    {
        num: 480,
        mustInclude: ['CF_{cred}', '\\Delta D'],
        mustNot: ['\\mathrm{Interest}', 'borrowing'],
    },
    {
        num: 488,
        mustInclude: ['WACC_j', 'EPS_j'],
        mustNot: ['metrics'],
    },
    {
        num: 504,
        mustInclude: ['N_{rebal}', '\\sum'],
        mustNot: [],
    },
    {
        num: 64,
        mustInclude: ['CF^{+}', 'CF^{-}', '\\left|', '\\dfrac{FV(CF^{+})}'],
        mustNot: ['CF^+', 'CF^-', '/|PV'],
    },
    {
        num: 91,
        mustInclude: ['\\dfrac{\\%\\Delta\\mathrm{EBIT}}{\\%\\Delta\\mathrm{Sales}}'],
        mustNot: ['\\dfrac{\\Delta\\mathrm{EBIT}}{\\}'],
    },
    {
        num: 315,
        mustInclude: ['\\dfrac{s}{\\sqrt{n}}'],
        mustNot: ['\\sqrt}{n}'],
    },
    {
        num: 467,
        mustInclude: ['\\Delta S_{rep}'],
        mustNot: ['\\Delta_{S}_{rep}'],
    },
    {
        num: 66,
        mustInclude: ['\\min_{t}', '\\sum'],
        mustNot: ['min{t'],
    },
];

let failed = 0;

for (const g of GOLDEN) {
    const raw = CANONICAL[g.num];
    if (!raw) {
        console.error(`#${g.num}: thiếu canonical`);
        failed++;
        continue;
    }
    const latex = equationToLatex(raw);
    for (const inc of g.mustInclude) {
        if (!latex.includes(inc)) {
            console.error(`#${g.num} thiếu "${inc}" trong: ${latex}`);
            failed++;
        }
    }
    for (const bad of g.mustNot) {
        if (latex.includes(bad)) {
            console.error(`#${g.num} chứa lỗi "${bad}" trong: ${latex}`);
            failed++;
        }
    }
}

for (const [num, raw] of Object.entries(CANONICAL)) {
    const latex = equationToLatex(raw);
    if (/\\mathrm\{sum|\\mathrm\{min/i.test(latex)) {
        console.error(`#${num} mathrm sum/min: ${latex.slice(0, 100)}`);
        failed++;
    }
    if (/\\dfrac\{\\sum/i.test(latex)) {
        console.error(`#${num} dfrac wraps sum: ${latex.slice(0, 120)}`);
        failed++;
    }
    if (/\\P_i|\\dfrac\{\}{/.test(latex)) {
        console.error(`#${num} broken Pi/dfrac: ${latex.slice(0, 120)}`);
        failed++;
    }
}

console.log(failed ? `LaTeX render audit FAILED (${failed})` : 'LaTeX render audit OK');
process.exit(failed ? 2 : 0);
