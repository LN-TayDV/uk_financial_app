/**
 * Sinh EN_TITLE_ABBREV bổ sung từ catalog (title dài > 36 ký tự).
 * Ghi vào data/formula-en-title-abbrev.generated.ts — import trong formula-i18n-vi.ts
 */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catPath = path.join(__dirname, '../data/finance-formula-full-catalog.ts');
const outPath = path.join(__dirname, '../data/formula-en-title-abbrev.generated.ts');

const MANUAL = {
    'Monte Carlo dollar VaR (positive loss) from simulated terminal wealth': 'MC-VaR',
    'Expected shortfall (CVaR) dollar loss from simulated distribution': 'ES',
    'Stress scenario P&L': 'SSP',
    'Multi-factor stress': 'MFS',
    'Reverse stress': 'RS',
    'Box-Muller standard normal draw from uniform [0,1)': 'BM',
    'Cornish-Fisher adjusted VaR quantile (skew/kurtosis adjustment)': 'CF-VaR',
    'Gap risk stress': 'GRS',
    'Liquidity stress haircut loss': 'LSHL',
    'Single-asset GBM terminal price': 'GBM-ST',
    'Cash flow at risk (parametric)': 'CFaR',
    'Dollar VaR (parametric, positive loss)': 'D-VaR',
    'Parametric VaR return quantile': 'P-VaR',
    'Credit VaR (parametric)': 'C-VaR',
    'Expected shortfall (normal approximation)': 'ES-N',
    'Break-even credit spread ≈(Interest coverage target ×Debt) risk premium proxy': 'BE-CS',
    'Fisher approximation: r_nom ≈r_real + π': 'Fisher',
    'Extended DuPont ROE (5-factor)': 'DuPont5',
    'Personal tax WACC adjustment factor (Miller 1977 simplified)': 'Miller77',
    'WACC with target market-value weights': 'WACC-TW',
    'Direct bankruptcy cost as fraction of firm value (BMA).': 'BK-COST',
    'Compare optimal debt by APV vs by WACC.': 'APV-WACC',
    'Debt level that minimizes WACC in the sweep.': 'MIN-WACC',
    'WACC from capital structure with relevered beta (Hamada + CAPM)': 'WACC',
    'Net income = (EBIT − Interest)(1 − T) − Preferred dividends.': null,
    'EPS with debt, tax, preferred dividends.': 'EPS',
    'EBIT-EPS indifference: (EBIT − I_a)(1−T)/S_a = (EBIT − I_b)(1−T)/S_b': 'EBIT-EPS',
    'Interest expense = Kd × Debt.': 'I',
    'Full capital & portfolio plan: optimal APV debt + tangency rebalance trades.': 'FCPP',
    'Leverage + portfolio risk snapshot at current state.': null,
    'Stress both EBIT (leverage) and portfolio returns simultaneously.': null,
    'Compare GMVP vs tangency rebalance (risk reduction vs return enhancement).': 'GMVP-T',
    'Debt capital structure sweep across target debt levels.': 'CS-SW',
    'EBIT stress scenarios at fixed debt.': 'EBIT-ST',
    'Compare two financing plans at given EBIT.': 'CMP-FP',
    'Standard error of the mean': 'SE',
    'OLS regression slope': 'β̂',
    'OLS intercept': 'α̂',
    'R-squared': 'R²',
    'Sample variance (n-1)': 's²',
    'Sample standard deviation': 's',
    'Tracking error = σactive returns)': 'TE',
    'Chebyshev min % within kσ= 1 - 1/k²': null,
};

function suggestAbbrev(title) {
    if (Object.prototype.hasOwnProperty.call(MANUAL, title)) return MANUAL[title];
    const t = title.trim();
    if (t.length <= 6 && /^[A-Z0-9/βΔ-]+$/i.test(t)) return t.toUpperCase();
    const words = t.split(/\s+/).filter((w) => w.length > 1 && !/^(from|with|over|the|and|for|via|per|by|to|of|in|on|at|a|an|that|as|is)$/i.test(w));
    if (words.length < 2) return null;
    const ac = words.map((w) => w[0].toUpperCase()).join('');
    if (ac.length <= 6) return ac;
    return `${words[0].slice(0, 3).toUpperCase()}-${words[1][0].toUpperCase()}${words[2]?.[0]?.toUpperCase() ?? ''}`;
}

const cat = fs.readFileSync(catPath, 'utf8');
const entries = [...cat.matchAll(/num:\s*(\d+),\s*desc:\s*'([^']*)'/g)].map((m) => {
    const desc = m[2];
    if (desc.startsWith('(reserved')) return null;
    const eq = desc.indexOf(' = ');
    const title = (eq >= 0 ? desc.slice(0, eq) : desc.split(';')[0]).trim();
    return {num: +m[1], title};
}).filter(Boolean);

const map = {};
for (const e of entries) {
    if (e.title.length < 36) continue;
    const ab = suggestAbbrev(e.title);
    if (ab != null) map[e.title] = ab;
}

const lines = [
    '/** AUTO — EN title dài → viết tắt UI. Regenerate: node scripts/sync-en-title-abbrev.mjs */',
    'export const GENERATED_EN_TITLE_ABBREV: Readonly<Record<string, string>> = {',
];
for (const [k, v] of Object.entries(map).sort(([a], [b]) => a.localeCompare(b))) {
    lines.push(`    ${JSON.stringify(k)}: ${JSON.stringify(v)},`);
}
lines.push('};', '');

fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.log(`Wrote ${Object.keys(map).length} abbrevs → ${outPath}`);
