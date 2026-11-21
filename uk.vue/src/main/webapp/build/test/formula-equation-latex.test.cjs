'use strict';
/** LaTeX smoke test — SSOT via equation-latex-runtime.mjs (no KaTeX). */
const fs = require('fs');
const path = require('path');
const {pathToFileURL} = require('url');

const repoRoot = path.resolve(__dirname, '../../../../../..');
const scriptsDir = path.join(
    repoRoot,
    'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/func/001/a/finance-formulas/scripts',
);

async function main() {
    const {equationToLatex} = await import(
        pathToFileURL(path.join(scriptsDir, 'lib/equation-latex-runtime.mjs')).href
    );

    const catalogPath = path.join(
        repoRoot,
        'uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/func/001/a/finance-formulas/data/finance-formula-full-catalog.ts',
    );
    const catalogSrc = fs.readFileSync(catalogPath, 'utf8');
    const equations = [];
    for (const m of catalogSrc.matchAll(/desc: '([^']*(?:''[^']*)*)'/g)) {
        const desc = m[1].replace(/''/g, "'");
        const eqIdx = desc.indexOf(' = ');
        if (eqIdx < 0 || desc.startsWith('(reserved')) continue;
        const eq = desc.slice(eqIdx + 3).split(/[;@]/)[0].trim();
        if (eq) equations.push(eq);
    }

    const mustPass = [
        'βU [1 + (1-T)(D/E)]',
        '%ΔEBIT / %ΔSales',
        '%ΔEPS / %ΔEBIT',
        'Levered Beta / [1 + (1-T)(D/E)]',
        'Rf + β(Rm - Rf)',
        'DOL × DFL',
        'ΔNWC',
        'FV = PV(1+r)^n',
        'n = ln(FV/PV)/ln(1+r)',
        'Portfolio Variance = Σ Wi² σi² + Σ Σ Wi Wj Covij',
    ];

    const BAD_LATEX = [/\\dfrac\{\}{/, /\\mathrm\{sum/i, /\\P_i\b/];

    let failed = 0;
    const check = (eq) => {
        const latex = equationToLatex(eq);
        const ok =
            typeof latex === 'string' &&
            latex.trim().length > 0 &&
            !BAD_LATEX.some((re) => re.test(latex));
        if (!ok) {
            failed += 1;
            console.error('FAIL:', eq);
            console.error('  latex:', latex);
        }
        return ok;
    };

    for (const eq of mustPass) check(eq);

    let catalogFailed = 0;
    for (const eq of equations) {
        if (!check(eq)) catalogFailed += 1;
    }

    console.log(`catalog equations: ${equations.length}, failed: ${catalogFailed}`);
    if (failed > 0 || catalogFailed > 0) process.exit(1);
    console.log('all ok');
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
