/**
 * KaTeX render audit — mọi # có canonical.
 */
import {createRequire} from 'module';
import path from 'path';
import {fileURLToPath} from 'url';
import {loadMergedCanonical} from './load-merged-canonical.mjs';
import {equationToLatex, isProseEquation} from './lib/equation-latex-runtime.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);
const katex = require('C:/Users/tay.dv_3si/Documents/vue-app/financial-app/uk.vue/src/main/webapp/node_modules/katex');

const c = loadMergedCanonical();
const fails = [];

for (let n = 1; n <= 510; n++) {
    const raw = c[n];
    if (!raw) continue;
    if (isProseEquation(raw)) {
        fails.push({n, reason: 'prose', raw, latex: ''});
        continue;
    }
    const latex = equationToLatex(raw);
    if (!latex) {
        fails.push({n, reason: 'empty-latex', raw, latex: ''});
        continue;
    }
    const html = katex.renderToString(latex, {throwOnError: false, displayMode: false, strict: 'ignore'});
    if (html.includes('katex-error')) {
        fails.push({n, reason: 'katex-error', raw, latex});
    }
}

console.log(JSON.stringify({total: fails.length, fails: fails.slice(0, 80)}, null, 2));
process.exit(fails.length ? 2 : 0);
