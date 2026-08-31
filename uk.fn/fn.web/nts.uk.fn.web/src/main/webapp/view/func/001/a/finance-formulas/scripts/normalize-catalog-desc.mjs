/** Chuẩn hóa desc EN trong finance-formula-full-catalog.ts (spacing ×, encoding). */
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(__dirname, '../data/finance-formula-full-catalog.ts');

const ENCODING_FIXES = [
    [/ρET/g, 'σ√T'],
    [/×(?=[A-Za-z(])/g, '× '],
    [/([A-Za-z0-9_])×/g, '$1 ×'],
    [/×(?=\s)/g, '×'],
    [/\s+×\s+/g, ' × '],
    [/PD ×LGD/g, 'PD × LGD'],
    [/PD ×EAD/g, 'PD × EAD'],
    [/z×ρ/g, 'z × ρ'],
    [/75% ×outflows/g, '75% × outflows'],
    [/w_i ×rate_i/g, 'w_i × rate_i'],
    [/w_i ×term_i/g, 'w_i × term_i'],
    [/Emissions ×Carbon/g, 'Emissions × Carbon'],
    [/tonnes ×Carbon/g, 'tonnes × Carbon'],
    [/Tax Rate/g, 'Tax Rate'],
    [/×Tax Rate/g, '× Tax Rate'],
    [/×Face Value/g, '× Face Value'],
    [/×Asset Turnover/g, '× Asset Turnover'],
    [/×Equity Multiplier/g, '× Equity Multiplier'],
    [/×Retention Ratio/g, '× Retention Ratio'],
    [/×Lead Time/g, '× Lead Time'],
    [/×Invested Capital/g, '× Invested Capital'],
    [/×Debt/g, '× Debt'],
    [/×Taxes/g, '× Taxes'],
    [/×Depreciation/g, '× Depreciation'],
    [/×Interest/g, '× Interest'],
    [/×Dividends/g, '× Dividends'],
    [/×Gain/g, '× Gain'],
    [/×Tcg/g, '× Tcg'],
    [/×T\b/g, '× T'],
    [/×b\b/g, '× b'],
    [/×portfolio value/g, '× portfolio value'],
    [/×duration/g, '× duration'],
    [/×market value/g, '× market value'],
    [/×additional haircut/g, '× additional haircut'],
    [/×shock_i/g, '× shock_i'],
    [/×sensitivity_i/g, '× sensitivity_i'],
    [/DOL ×DFL/g, 'DOL × DFL'],
    [/targetWd/g, 'target Wd'],
    [/—do not/g, '— do not'],
];

let text = fs.readFileSync(catalogPath, 'utf8');
let count = 0;
for (const [re, rep] of ENCODING_FIXES) {
    const next = text.replace(re, rep);
    if (next !== text) {
        count += (text.match(re) || []).length;
        text = next;
    }
}
fs.writeFileSync(catalogPath, text, 'utf8');
console.log(`normalize-catalog-desc: ~${count} replacements`);
