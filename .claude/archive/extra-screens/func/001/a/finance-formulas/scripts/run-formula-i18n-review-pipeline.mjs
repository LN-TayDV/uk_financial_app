/**
 * Chạy toàn bộ pipeline rà soát i18n 20 group.
 * Usage: node run-formula-i18n-review-pipeline.mjs
 */
import {execFileSync} from 'child_process';
import path from 'path';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const steps = [
    ['generate-formula-catalog.mjs', 'Regenerate catalog from Java'],
    ['normalize-catalog-desc.mjs', 'Normalize × spacing'],
    ['fix-encoding.mjs', 'Repair UTF-8 corruption'],
    ['fix-formula-vi-spelling.mjs', 'Fix Vi glued text'],
    ['fix-formula-vi-semantics.mjs', 'Fix Vi meaningless calques / mixed EN'],
    ['sync-en-title-abbrev.mjs', 'Sync EN abbrev map'],
    ['generate-formula-equation-canonical.mjs', 'Generate equation canonical SSOT'],
];

for (const [script, label] of steps) {
    console.log(`\n▶ ${label}`);
    execFileSync(process.execPath, [path.join(__dirname, script)], {stdio: 'inherit'});
}

console.log('\n▶ Academic accuracy audit');
execFileSync(process.execPath, [path.join(__dirname, 'audit-formula-academic-accuracy.mjs')], {stdio: 'inherit'});

console.log('\n▶ LaTeX equation audit (SSOT: utils/formula-equation-latex.ts)');
execFileSync(process.execPath, [path.join(__dirname, 'audit-equation-latex-render.mjs')], {stdio: 'inherit'});

console.log('\n▶ KaTeX equation audit');
execFileSync(process.execPath, [path.join(__dirname, 'audit-formula-katex-quality.mjs')], {stdio: 'inherit'});

console.log('\n▶ i18n group audit');
execFileSync(process.execPath, [path.join(__dirname, 'audit-formula-phase-review.mjs')], {stdio: 'inherit'});
