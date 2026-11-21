/**
 * Parse-check toàn bộ `prototype/src/views/ (moi .vm.ts)` bằng esbuild.
 *
 * Dùng sau khi script Python sửa `export const i18n = {...}` để chắc chắn
 * không phá cú pháp file.
 */
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const ROOT = path.resolve(__dirname, '..', '..', '..');
const VIEWS = path.join(ROOT, '.claude', 'screens', 'prototype', 'src', 'views');
const OUT = path.join(require('node:os').tmpdir(), 'esbuild-vm-check');

function walk(dir) {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) return walk(full);
        return e.name.endsWith('.vm.ts') ? [full] : [];
    });
}

const files = walk(VIEWS);
console.log(`files: ${files.length}`);

let failed = 0;
for (const file of files) {
    try {
        execFileSync(
            process.execPath,
            [
                path.join(
                    ROOT,
                    'uk.vue',
                    'src',
                    'main',
                    'webapp',
                    'node_modules',
                    'esbuild',
                    'bin',
                    'esbuild',
                ),
                file,
                `--outdir=${OUT}`,
                '--log-level=warning',
            ],
            {stdio: 'pipe'},
        );
    } catch (err) {
        failed++;
        const out = `${err.stdout || ''}${err.stderr || ''}`.trim();
        console.log(`FAIL ${path.relative(ROOT, file)}`);
        if (out) console.log(`     ${out.split('\n').slice(0, 3).join('\n     ')}`);
    }
}

console.log(failed === 0 ? `\nALL ${files.length} FILES PARSE OK` : `\n${failed} FILE(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);