// @ts-check
/// <reference types="node" />
/**
 * Test screen-runtime — esbuild bundle + node --test
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const { resolveProjectNode } = require('./resolve-project-node.cjs');

const commonRoot = path.join(__dirname, '../..');
const RUNTIME_ROOT = path.join(commonRoot, 'screen-runtime');
const RUNTIME_SRC = path.join(RUNTIME_ROOT, 'src');
const TEST_DIR = path.join(RUNTIME_ROOT, 'test');
const BUNDLE_DIR = path.join(RUNTIME_ROOT, 'test-dist');
const STUB_COMPONENT = path.join(TEST_DIR, 'mocks/stub-component.ts');
const HAPPY_DOM_SETUP = path.join(commonRoot, 'vue-ui/src/test/happy-dom-setup.cjs');
const nodeExe = resolveProjectNode() || process.execPath;

function collectTests() {
    if (!fs.existsSync(TEST_DIR)) {
        return [];
    }
    return fs
        .readdirSync(TEST_DIR)
        .filter((name) => name.endsWith('.test.ts'))
        .map((name) => path.join(TEST_DIR, name))
        .sort();
}

/** @param {string} entry */
async function bundleTest(entry) {
    if (!fs.existsSync(BUNDLE_DIR)) {
        fs.mkdirSync(BUNDLE_DIR, { recursive: true });
    }
    const base = path.basename(entry, '.test.ts');
    const outfile = path.join(BUNDLE_DIR, `${base}.test.cjs`);
    const isMountScreen = base === 'mount-screen';

    /** @type {Record<string, string>} */
    const alias = {
        vue: path.join(commonRoot, 'node_modules/vue/index.js'),
        '@common/screen': path.join(commonRoot, 'screen-runtime/index.ts'),
        'nts.uk.vue.web': isMountScreen
            ? path.join(TEST_DIR, 'mocks/vue-web.mock.ts')
            : path.join(commonRoot, 'vue-ui/src/index.ts'),
    };

    /** @type {import('esbuild').Plugin[]} */
    const plugins = [];
    if (isMountScreen) {
        const mockInit = path.join(TEST_DIR, 'mocks/init-common.mock.ts');
        plugins.push({
            name: 'runtime-test-mock-init-common',
            setup(build) {
                build.onResolve({ filter: /^\.\/init-common$/ }, (args) => {
                    const importer = args.importer.replace(/\\/g, '/');
                    if (importer.includes('/mvvm/shell/mount-screen')) {
                        return { path: mockInit };
                    }
                    return null;
                });
            },
        });
        plugins.push({
            name: 'runtime-test-vue-stub',
            setup(build) {
                build.onResolve({ filter: /\.vue$/ }, (args) => {
                    const vuePath = path.isAbsolute(args.path)
                        ? args.path
                        : path.join(args.resolveDir, args.path);
                    return {
                        path: vuePath,
                        namespace: 'runtime-vue-stub',
                        pluginData: { vuePath },
                    };
                });
                build.onLoad({ filter: /.*/, namespace: 'runtime-vue-stub' }, (args) => {
                    const base = path.basename(args.path, '.vue').replace(/[^a-zA-Z0-9_]/g, '_');
                    return {
                        contents: `import { defineComponent } from 'vue'; export default defineComponent({ name: 'Stub_${base}', render: () => null });`,
                        loader: 'js',
                    };
                });
            },
        });
    }

    /** @type {import('esbuild').BuildOptions} */
    const buildOptions = {
        entryPoints: [entry],
        bundle: true,
        platform: 'node',
        format: 'cjs',
        outfile,
        sourcemap: true,
        logLevel: 'silent',
        alias,
        loader: { '.ts': 'ts' },
        plugins,
    };
    if (isMountScreen) {
        buildOptions.inject = [HAPPY_DOM_SETUP];
    }

    await esbuild.build(buildOptions);
    return outfile;
}

async function main() {
    const tests = collectTests();
    if (!tests.length) {
        console.error('[runtime-test] No *.test.ts in', TEST_DIR);
        process.exit(1);
    }

    console.log(`[runtime-test] bundle + run: ${tests.length} file(s)`);
    let failed = false;
    for (const entry of tests) {
        try {
            const outfile = await bundleTest(entry);
            const r = spawnSync(nodeExe, ['--test', outfile], { stdio: 'inherit', cwd: commonRoot });
            if (r.status !== 0) {
                failed = true;
            }
        } catch (err) {
            console.error('[runtime-test] bundle failed:', entry, err);
            failed = true;
        }
    }
    process.exit(failed ? 1 : 0);
}

main();
