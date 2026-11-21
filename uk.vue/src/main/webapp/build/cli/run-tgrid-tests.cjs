// @ts-check
/// <reference types="node" />
/**
 * tgrid unit-test — vue-ui/src/vue/tgrid/test/*.test.ts
 * Artifact: vue-ui/src/test-dist/tgrid/ (không tạo test-dist trong tgrid/)
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const { resolveProjectNode } = require('./resolve-project-node.cjs');
const { bundleTestFiles } = require('./lib/bundle-test-files.cjs');

const commonRoot = path.join(__dirname, '../..');
const UI_SRC = path.join(commonRoot, 'vue-ui/src');
const TEST_DIR = path.join(UI_SRC, 'vue/tgrid/test');
const TEST_DIST = path.join(UI_SRC, 'test-dist/tgrid');
const DOM_PRELOAD_SRC = path.join(TEST_DIR, 'dom-preload.ts');
const DOM_PRELOAD_OUT = path.join(TEST_DIST, 'dom-preload.cjs');
const nodeExe = resolveProjectNode() || process.execPath;

function listTestFiles(dir) {
    if (!fs.existsSync(dir)) return [];
    return fs
        .readdirSync(dir)
        .filter(
            (f) =>
                (f.endsWith('.test.ts') || f.endsWith('.test.js') || f.endsWith('.test.cjs')) &&
                !f.endsWith('.component.test.ts') &&
                !f.endsWith('.component.test.js'),
        )
        .sort()
        .map((f) => path.join(dir, f));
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
        const args = ['-r', registerPaths, '--test'];
        if (file.includes('.dom.test.') && fs.existsSync(DOM_PRELOAD_OUT)) {
            args.splice(2, 0, '--require', path.resolve(DOM_PRELOAD_OUT));
        }
        args.push(file);
        const r = spawnSync(nodeExe, args, { stdio: 'inherit', cwd: commonRoot });
        if (r.status !== 0) failed = true;
    }
    return failed;
}

function runStripTypesTests() {
    const files = listTestFiles(TEST_DIR);
    if (!files.length) {
        console.error('[tgrid-test] No *.test.ts in', TEST_DIR);
        return true;
    }
    console.log(`[tgrid-test] strip-types: ${files.length} file(s)`);
    let failed = false;
    for (const file of files) {
        const args = ['--experimental-strip-types', '--test'];
        if (file.includes('.dom.test.') && fs.existsSync(DOM_PRELOAD_SRC)) {
            args.splice(1, 0, '--require', path.resolve(DOM_PRELOAD_SRC));
        }
        args.push(file);
        const r = spawnSync(nodeExe, args, { stdio: 'inherit', cwd: commonRoot });
        if (r.status !== 0) failed = true;
    }
    return failed;
}

async function compileTests() {
    if (fs.existsSync(TEST_DIST)) {
        fs.rmSync(TEST_DIST, { recursive: true, force: true });
    }
    fs.mkdirSync(TEST_DIST, { recursive: true });

    const files = listTestFiles(TEST_DIR);
    if (!files.length) {
        console.error('[tgrid-test] No *.test.ts to bundle');
        return false;
    }

    try {
        if (fs.existsSync(DOM_PRELOAD_SRC)) {
            const esbuild = require('esbuild');
            await esbuild.build({
                entryPoints: [DOM_PRELOAD_SRC],
                bundle: true,
                platform: 'node',
                format: 'cjs',
                outfile: DOM_PRELOAD_OUT,
                logLevel: 'silent',
                alias: { '@': UI_SRC },
                loader: { '.ts': 'ts' },
            });
        }
        await bundleTestFiles({
            commonRoot,
            uiSrc: UI_SRC,
            entries: files,
            outDir: TEST_DIST,
        });
        fs.writeFileSync(
            path.join(TEST_DIST, 'package.json'),
            JSON.stringify({ type: 'commonjs', private: true }),
        );
        return true;
    } catch (err) {
        console.error('[tgrid-test] bundle failed:', err);
        return false;
    }
}

function collectCjsTests(dir, acc = []) {
    if (!fs.existsSync(dir)) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            collectCjsTests(full, acc);
            continue;
        }
        if (ent.name.endsWith('.test.cjs') && ent.name !== 'dom-preload.cjs') {
            acc.push(full);
        }
    }
    return acc.sort();
}

function runCompiledTests() {
    const files = collectCjsTests(TEST_DIST);
    if (!files.length) {
        console.error('[tgrid-test] compile ok but no *.test.cjs in', TEST_DIST);
        return true;
    }
    console.log(`[tgrid-test] compiled: ${files.length} file(s)`);
    return runNodeTest(files);
}

function runLegacyTests() {
    const r = spawnSync(nodeExe, [path.join(__dirname, 'tgrid-unit-tests.cjs')], {
        stdio: 'inherit',
        cwd: commonRoot,
    });
    return r.status !== 0;
}

async function main() {
    let failed = false;
    if (nodeSupportsTestRunner() && nodeSupportsStripTypes()) {
        failed = runStripTypesTests();
    } else if (nodeSupportsTestRunner() && (await compileTests())) {
        failed = runCompiledTests();
    } else {
        console.log('[tgrid-test] fallback — tgrid-unit-tests.cjs');
        failed = runLegacyTests();
    }
    process.exit(failed ? 1 : 0);
}

main();
