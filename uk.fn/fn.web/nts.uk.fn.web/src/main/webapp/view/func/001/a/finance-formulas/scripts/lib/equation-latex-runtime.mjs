/**
 * Load equationToLatex trực tiếp từ utils/formula-equation-latex.ts (SSOT).
 * Không ghi bản copy .mjs — tránh lệch với TS khi agent đọc lại.
 */
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import {fileURLToPath} from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const tsPath = path.join(__dirname, '../../utils/formula-equation-latex.ts');

function stripTypes(src) {
    let s = src;
    s = s.replace(/: Record<string, string>/g, '');
    s = s.replace(/: string\[\]/g, '');
    s = s.replace(/\]!/g, ']');
    s = s.replace(/, side: 'left' \| 'right'/g, ', side');
    s = s.replace(/: RegExp/g, '');
    s = s.replace(/, build: \([^)]*\) => string/g, ', build');
    s = s.replace(/ as number/g, '');
    s = s.replace(/ as string\[\]/g, '');
    s = s.replace(/(\w+): string/g, '$1');
    s = s.replace(/(\w+): number/g, '$1');
    s = s.replace(/(\w+): boolean/g, '$1');
    s = s.replace(/\): string \{/g, ') {');
    s = s.replace(/\): number \{/g, ') {');
    s = s.replace(/\): boolean \{/g, ') {');
    return s;
}

let cachedExports = null;

function loadExports() {
    if (cachedExports) return cachedExports;
    const src = stripTypes(fs.readFileSync(tsPath, 'utf8')).replace(/export function /g, 'function ');
    const sandbox = {exports: {}};
    vm.runInNewContext(
        `${src}; exports.equationToLatex = equationToLatex; exports.isProseEquation = isProseEquation; exports.extractRenderableEquation = extractRenderableEquation;`,
        sandbox,
    );
    if (typeof sandbox.exports.equationToLatex !== 'function') {
        throw new Error('Failed to load equationToLatex from formula-equation-latex.ts');
    }
    cachedExports = sandbox.exports;
    return cachedExports;
}

export function equationToLatex(raw) {
    return loadExports().equationToLatex(raw);
}

export function isProseEquation(raw) {
    return loadExports().isProseEquation(raw);
}

export function extractRenderableEquation(raw) {
    return loadExports().extractRenderableEquation(raw);
}
