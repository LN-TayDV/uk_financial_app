// @ts-check
/// <reference types="node" />
/**
 * Test ViewModel mÃ n hÃ¬nh (`view/**\/*.vm.test.ts`) â€” esbuild bundle + node --test.
 *
 * Song song vá»›i run-runtime-tests.cjs (runtime/test/) vÃ  run-ui-tests.cjs (vue-ui/src/) â€”
 * runner nÃ y quÃ©t *.vm.test.ts colocate cáº¡nh *.vm.ts trong tá»«ng product webapp
 * (`uk.fn/**\/view/**`, tÆ°Æ¡ng tá»± cho `uk.com`/`uk.at` khi cÃ³), dÃ¹ng pattern
 * `runScreenModelLifecycle` (runtime/src/mvvm/view-model/screen-model-test-harness.ts).
 *
 * *.vm.ts thÆ°á»ng import `@common/screen` (full barrel runtime/index.ts) â€” barrel nÃ y kÃ©o
 * theo mount-screen.ts/screen-model.ts cáº§n vÃ i export "ná»™i bá»™" cá»§a nts.uk.vue.web
 * (registerComponents, loadPrimitiveConstraints, resetModalErrorsScope) mÃ  index.ts cÃ´ng khai
 * KHÃ”NG re-export. Test cáº§n setDialogService/getDialogService (export cÃ´ng khai) Ä‘á»ƒ mock dialog.
 * â†’ alias nts.uk.vue.web trá» vÃ o 1 module áº£o (virtual bridge, xem `resolveVueWebBridgeContents`)
 * = toÃ n bá»™ index.ts cÃ´ng khai + 3 export ná»™i bá»™ cÃ²n thiáº¿u. Äá»“ng thá»i barrel cÃ²n kÃ©o theo
 * `*.vue`/`*.scss` (layout components, style side-effect) â€” khÃ´ng cáº§n cho test logic thuáº§n,
 * nÃªn stub thÃ nh module rá»—ng (khÃ´ng mount DOM, khÃ´ng máº¥t @common/screen name resolution).
 */
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const { resolveProjectNode } = require('./resolve-project-node.cjs');

const commonRoot = path.join(__dirname, '../..');
const MONOREPO_ROOT = path.resolve(commonRoot, '../../../..');
const BUNDLE_DIR = path.join(commonRoot, 'build/view-vm-test-dist');
/**
 * `@common/screen` barrel kÃ©o theo vue-ui/src/vue/directives (vSortableâ€¦) â€” cháº¡m `document` á»Ÿ
 * top-level module init (Ä‘Äƒng kÃ½ native listener), dÃ¹ *.vm.test.ts khÃ´ng mount DOM. Inject
 * happy-dom Ä‘á»ƒ import-time side effect khÃ´ng throw â€” khÃ´ng pháº£i Ä‘á»ƒ test DOM.
 */
const HAPPY_DOM_SETUP = path.join(commonRoot, 'vue-ui/src/test/happy-dom-setup.cjs');
const nodeExe = resolveProjectNode() || process.execPath;

/** Product webapp modules cÃ³ view/ â€” hiá»‡n táº¡i chá»‰ uk.fn (uk.com/uk.at Ä‘Ã£ gá»™p, xem AGENTS.md Â§Runtime SoT) */
const PRODUCT_MODULES = ['uk.fn', 'uk.com', 'uk.at'];

const SKIP_DIR_NAMES = new Set(['node_modules', '.git', '.gradle', 'build', 'target', 'out', 'test-dist']);

/** Äá»‡ quy tÃ¬m `*.vm.test.ts` trong Ä‘oáº¡n path cÃ³ chá»©a segment `view` */
function collectVmTests(dir, acc = []) {
    if (!fs.existsSync(dir)) {
        return acc;
    }
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        if (ent.isDirectory()) {
            if (SKIP_DIR_NAMES.has(ent.name)) {
                continue;
            }
            collectVmTests(path.join(dir, ent.name), acc);
            continue;
        }
        if (ent.name.endsWith('.vm.test.ts')) {
            acc.push(path.join(dir, ent.name));
        }
    }
    return acc;
}

function collectTests() {
    const acc = [];
    for (const mod of PRODUCT_MODULES) {
        const modRoot = path.join(MONOREPO_ROOT, mod);
        if (!fs.existsSync(modRoot)) {
            continue;
        }
        collectVmTests(modRoot, acc);
    }
    return acc
        .filter((f) => f.replace(/\\/g, '/').includes('/view/'))
        .sort();
}

function applyArgvFilter(tests) {
    const needles = process.argv.slice(2).filter((a) => a && !a.startsWith('-'));
    if (!needles.length) return tests;
    return tests.filter((f) => {
        const norm = f.replace(/\\/g, '/');
        return needles.some((n) => norm.includes(n.replace(/\\/g, '/')));
    });
}

/** Ná»™i dung module áº£o thay `nts.uk.vue.web` khi bundle test view-vm */
function resolveVueWebBridgeContents() {
    const realIndex = path.join(commonRoot, 'vue-ui/src/index.ts').replace(/\\/g, '/');
    const registerComponentsPath = path
        .join(commonRoot, 'vue-ui/src/vue/components/registry.ts')
        .replace(/\\/g, '/');
    const loadPrimitiveConstraintsPath = path
        .join(commonRoot, 'vue-ui/src/request/load-primitive-constraints.ts')
        .replace(/\\/g, '/');
    const resetModalErrorsScopePath = path
        .join(commonRoot, 'vue-ui/src/vue/errors/modal-error-scope.ts')
        .replace(/\\/g, '/');
    return [
        `export * from '${realIndex}';`,
        `export {registerComponents} from '${registerComponentsPath}';`,
        `export {loadPrimitiveConstraints} from '${loadPrimitiveConstraintsPath}';`,
        `export {resetModalErrorsScope} from '${resetModalErrorsScopePath}';`,
    ].join('\n');
}

/** @type {import('esbuild').Plugin} */
const vueStubPlugin = {
    name: 'view-vm-test-vue-stub',
    setup(build) {
        build.onResolve({ filter: /\.vue$/ }, (args) => {
            const vuePath = path.isAbsolute(args.path)
                ? args.path
                : path.join(args.resolveDir, args.path);
            return { path: vuePath, namespace: 'view-vm-vue-stub' };
        });
        build.onLoad({ filter: /.*/, namespace: 'view-vm-vue-stub' }, (args) => {
            const base = path.basename(args.path, '.vue').replace(/[^a-zA-Z0-9_]/g, '_');
            return {
                contents: `import { defineComponent } from 'vue'; export default defineComponent({ name: 'Stub_${base}', render: () => null });`,
                loader: 'js',
            };
        });
    },
};

/** @type {import('esbuild').Plugin} */
const vueWebBridgePlugin = {
    name: 'view-vm-test-vue-web-bridge',
    setup(build) {
        build.onResolve({ filter: /^nts\.uk\.vue\.web$/ }, () => ({
            path: 'nts.uk.vue.web',
            namespace: 'view-vm-vue-web-bridge',
        }));
        build.onLoad({ filter: /.*/, namespace: 'view-vm-vue-web-bridge' }, () => ({
            contents: resolveVueWebBridgeContents(),
            loader: 'ts',
            resolveDir: commonRoot,
        }));
    },
};

/** @param {string} entry */
async function bundleTest(entry) {
    if (!fs.existsSync(BUNDLE_DIR)) {
        fs.mkdirSync(BUNDLE_DIR, { recursive: true });
    }
    const base = path.basename(entry, '.test.ts');
    // TrÃ¡nh trÃ¹ng tÃªn file giá»¯a cÃ¡c screen khÃ¡c nhau (vd 001/a vs 002/a cÃ¹ng basename 'a.vm')
    const uniqueSuffix = Buffer.from(path.dirname(entry)).toString('base64url').slice(-10);
    const outfile = path.join(BUNDLE_DIR, `${base}.${uniqueSuffix}.test.cjs`);

    /** @type {Record<string, string>} */
    const alias = {
        vue: path.join(commonRoot, 'node_modules/vue/index.js'),
        '@common/screen': path.join(commonRoot, 'runtime/index.ts'),
    };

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
        // Chá»‰ dÃ¹ng cho name resolution phá»¥ (@/*, @view/*) â€” path.ts luÃ´n Æ°u tiÃªn `alias` á»Ÿ trÃªn.
        tsconfig: path.join(commonRoot, 'build/typescript/ts-config-product-views.generated.json'),
        loader: {
            '.ts': 'ts',
            '.scss': 'empty',
            '.css': 'empty',
            '.svg': 'empty',
            '.png': 'empty',
        },
        plugins: [vueWebBridgePlugin, vueStubPlugin],
        inject: [HAPPY_DOM_SETUP],
    };

    await esbuild.build(buildOptions);
    return outfile;
}

async function main() {
    const tests = applyArgvFilter(collectTests());
    if (!tests.length) {
        console.error('[view-vm-test] No *.vm.test.ts under view/ in', PRODUCT_MODULES.join(', '));
        process.exit(1);
    }

    console.log(`[view-vm-test] bundle + run: ${tests.length} file(s)`);
    let failedCount = 0;
    /** @type {{file: string, ok: boolean}[]} */
    const results = [];

    for (const entry of tests) {
        const rel = path.relative(MONOREPO_ROOT, entry);
        console.log(`\n--- ${rel} ---`);
        try {
            const outfile = await bundleTest(entry);
            // --test-force-exit: happy-dom (inject cho barrel @common/screen cháº¡m `document` lÃºc
            // import) Ä‘á»ƒ láº¡i handle/timer sá»‘ng mÃ£i â€” node --test khÃ´ng tá»± thoÃ¡t dÃ¹ test Ä‘Ã£ xong.
            const r = spawnSync(nodeExe, ['--test', '--test-force-exit', outfile], {
                stdio: 'inherit',
                cwd: commonRoot,
                timeout: 30_000,
            });
            const ok = r.status === 0;
            if (!ok) {
                failedCount += 1;
            }
            results.push({ file: rel, ok });
        } catch (err) {
            console.error('[view-vm-test] bundle failed:', rel, err);
            failedCount += 1;
            results.push({ file: rel, ok: false });
        }
    }

    console.log('\n[view-vm-test] Káº¿t quáº£ theo file:');
    for (const { file, ok } of results) {
        console.log(`  ${ok ? 'PASS' : 'FAIL'} â€” ${file}`);
    }
    console.log(
        `[view-vm-test] ${results.length - failedCount}/${results.length} file PASS` +
            (failedCount ? `, ${failedCount} FAIL` : ''),
    );

    process.exit(failedCount ? 1 : 0);
}

main();

