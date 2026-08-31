// @ts-check
/// <reference types="node" />
/**
 * Unit test module UI — mỗi module một file *.test.ts; artifact chỉ ở vue-ui/src/test-dist/
 *
 * 1. Node 22+ — --experimental-strip-types --test (không sinh file)
 * 2. esbuild bundle → test-dist/compiled/ + node --test
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const { resolveProjectNode } = require('./resolve-project-node.cjs');
const { bundleTestFiles } = require('./lib/bundle-test-files.cjs');

const commonRoot = path.join(__dirname, '../..');
const UI_SRC = path.join(commonRoot, 'vue-ui/src');
const TEST_DIST = path.join(UI_SRC, 'test-dist');
const nodeExe = resolveProjectNode() || process.execPath;

const SKIP_DIR_NAMES = new Set(['test-dist', 'node_modules', '.git']);

/** Test cần esbuild bundle (import chuỗi @/ hoặc ESM/CJS lẫn) */
const BUNDLED_UI_TEST_SUFFIXES = [
    'vue/datepicker/test/datepicker-validation.test.ts',
    'vue/datepicker/test/datepicker-config.test.ts',
];

/** @param {string} file */
function isBundledUiTest(file) {
    const norm = file.replace(/\\/g, '/');
    return BUNDLED_UI_TEST_SUFFIXES.some((suffix) => {
        if (norm.endsWith(suffix)) {
            return true;
        }
        return norm.endsWith(suffix.replace(/\.test\.ts$/, '.test.cjs'));
    });
}

/** Duyệt đệ quy *.test.ts / *.test.cjs — bỏ qua tgrid/test và test-dist */
function collectTestFiles(dir, acc = []) {
    if (!fs.existsSync(dir)) return acc;
    const normalized = dir.replace(/\\/g, '/');
    if (normalized.includes('/vue/tgrid/test')) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        if (ent.isDirectory()) {
            if (SKIP_DIR_NAMES.has(ent.name)) {
                continue;
            }
            collectTestFiles(path.join(dir, ent.name), acc);
            continue;
        }
        if (ent.name.endsWith('.test.ts') || ent.name.endsWith('.test.js') || ent.name.endsWith('.test.cjs')) {
            if (ent.name.endsWith('.component.test.ts') || ent.name.endsWith('.component.test.js')) {
                continue;
            }
            if (isBundledUiTest(path.join(dir, ent.name))) {
                continue;
            }
            acc.push(path.join(dir, ent.name));
        }
    }
    return acc.sort();
}

function listSourceTests() {
    return collectTestFiles(UI_SRC).filter((f) => !f.replace(/\\/g, '/').includes('/vue/tgrid/test/'));
}

function nodeSupportsTestRunner() {
    const r = spawnSync(nodeExe, ['--test', '--help'], { encoding: 'utf8' });
    return r.status === 0;
}

function nodeSupportsStripTypes() {
    const r = spawnSync(nodeExe, ['--experimental-strip-types', '-e', '0'], { encoding: 'utf8' });
    return r.status === 0;
}

function runNodeTest(files) {
    const registerPaths = path.join(__dirname, 'register-tsconfig-paths.cjs');
    let failed = false;
    for (const file of files) {
        const r = spawnSync(nodeExe, ['-r', registerPaths, '--test', file], { stdio: 'inherit', cwd: commonRoot });
        if (r.status !== 0) failed = true;
    }
    return failed;
}

function runStripTypesTests() {
    const files = listSourceTests();
    if (!files.length) {
        console.error('[ui-test] No *.test.ts under', UI_SRC, '(excluding tgrid)');
        return true;
    }
    console.log(`[ui-test] strip-types: ${files.length} file(s)`);
    let failed = false;
    for (const file of files) {
        const r = spawnSync(nodeExe, ['--experimental-strip-types', '--test', file], {
            stdio: 'inherit',
            cwd: commonRoot,
        });
        if (r.status !== 0) failed = true;
    }
    return failed;
}

function copyHappyDomSetup() {
    const srcTestDir = path.join(UI_SRC, 'test');
    const distTestDir = path.join(TEST_DIST, 'test');
    if (!fs.existsSync(srcTestDir)) {
        return;
    }
    fs.mkdirSync(distTestDir, { recursive: true });
    for (const name of fs.readdirSync(srcTestDir)) {
        if (name.endsWith('.cjs')) {
            fs.copyFileSync(path.join(srcTestDir, name), path.join(distTestDir, name));
        }
    }
}

async function compileTests() {
    if (fs.existsSync(TEST_DIST)) {
        fs.rmSync(TEST_DIST, { recursive: true, force: true });
    }
    fs.mkdirSync(TEST_DIST, { recursive: true });
    copyHappyDomSetup();

    const files = listSourceTests();
    if (!files.length) {
        console.error('[ui-test] No *.test.ts to bundle');
        return false;
    }

    try {
        await bundleTestFiles({
            commonRoot,
            uiSrc: UI_SRC,
            entries: files,
            outDir: path.join(TEST_DIST, 'compiled'),
        });
        fs.writeFileSync(
            path.join(TEST_DIST, 'package.json'),
            JSON.stringify({ type: 'commonjs', private: true }),
        );
        return true;
    } catch (err) {
        console.error('[ui-test] bundle failed:', err);
        return false;
    }
}

function runCompiledTests() {
    const compiledRoot = path.join(TEST_DIST, 'compiled');
    const files = collectTestFiles(compiledRoot).filter((f) => f.endsWith('.test.cjs'));
    if (!files.length) {
        console.error('[ui-test] compile ok but no *.test.cjs in', compiledRoot);
        return true;
    }
    console.log(`[ui-test] compiled: ${files.length} file(s)`);
    return runNodeTest(files);
}

async function runBundledUiTests() {
    const esbuild = require('esbuild');
    const entries = BUNDLED_UI_TEST_SUFFIXES.map((suffix) => path.join(UI_SRC, suffix)).filter((p) =>
        fs.existsSync(p),
    );
    if (!entries.length) {
        return false;
    }

    const bundleDir = path.join(TEST_DIST, 'bundled');
    if (!fs.existsSync(bundleDir)) {
        fs.mkdirSync(bundleDir, { recursive: true });
    }

    console.log(`[ui-test] bundled: ${entries.length} file(s)`);
    let failed = false;
    const registerPaths = path.join(__dirname, 'register-tsconfig-paths.cjs');

    for (const entry of entries) {
        const base = path.basename(entry, '.test.ts');
        const outfile = path.join(bundleDir, `${base}.test.cjs`);
        try {
            await esbuild.build({
                entryPoints: [entry],
                bundle: true,
                platform: 'node',
                format: 'cjs',
                outfile,
                sourcemap: true,
                logLevel: 'silent',
                alias: {
                    vue: path.join(commonRoot, 'node_modules/vue/index.js'),
                    '@': UI_SRC,
                },
                loader: { '.ts': 'ts' },
            });
            const r = spawnSync(nodeExe, ['-r', registerPaths, '--test', outfile], {
                stdio: 'inherit',
                cwd: commonRoot,
            });
            if (r.status !== 0) {
                failed = true;
            }
        } catch (err) {
            console.error('[ui-test] bundle failed:', entry, err);
            failed = true;
        }
    }
    return failed;
}

async function main() {
    let failed = false;
    if (nodeSupportsTestRunner() && nodeSupportsStripTypes()) {
        failed = runStripTypesTests();
        if (await runBundledUiTests()) {
            failed = true;
        }
    } else if (nodeSupportsTestRunner() && (await compileTests())) {
        failed = runCompiledTests();
        if (await runBundledUiTests()) {
            failed = true;
        }
    } else if (!nodeSupportsTestRunner()) {
        console.error('[ui-test] Node test runner không khả dụng');
        failed = true;
    } else {
        console.error('[ui-test] compile/bundle test thất bại');
        failed = true;
    }
    process.exit(failed ? 1 : 0);
}

main();
