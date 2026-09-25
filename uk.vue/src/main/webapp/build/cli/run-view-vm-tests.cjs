// @ts-check
/// <reference types="node" />
/**
 * Test ViewModel màn hình (`view/**\/*.vm.test.ts`) — esbuild bundle + node --test.
 *
 * Song song với run-runtime-tests.cjs (screen-runtime/test/) và run-ui-tests.cjs (vue-ui/src/) —
 * runner này quét *.vm.test.ts colocate cạnh *.vm.ts trong từng product webapp
 * (`uk.fn/**\/view/**`, tương tự cho `uk.com`/`uk.at` khi có), dùng pattern
 * `runScreenModelLifecycle` (screen-runtime/src/mvvm/view-model/screen-model-test-harness.ts).
 *
 * *.vm.ts thường import `@common/screen` (full barrel screen-runtime/index.ts) — barrel này kéo
 * theo mount-screen.ts/screen-model.ts cần vài export "nội bộ" của nts.uk.vue.web
 * (registerComponents, loadPrimitiveConstraints, resetModalErrorsScope) mà index.ts công khai
 * KHÔNG re-export. Test cần setDialogService/getDialogService (export công khai) để mock dialog.
 * → alias nts.uk.vue.web trỏ vào 1 module ảo (virtual bridge, xem `resolveVueWebBridgeContents`)
 * = toàn bộ index.ts công khai + 3 export nội bộ còn thiếu. Đồng thời barrel còn kéo theo
 * `*.vue`/`*.scss` (layout components, style side-effect) — không cần cho test logic thuần,
 * nên stub thành module rỗng (không mount DOM, không mất @common/screen name resolution).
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
 * `@common/screen` barrel kéo theo vue-ui/src/vue/directives (vSortable…) — chạm `document` ở
 * top-level module init (đăng ký native listener), dù *.vm.test.ts không mount DOM. Inject
 * happy-dom để import-time side effect không throw — không phải để test DOM.
 */
const HAPPY_DOM_SETUP = path.join(commonRoot, 'vue-ui/src/test/happy-dom-setup.cjs');
const nodeExe = resolveProjectNode() || process.execPath;

/** Product webapp modules có view/ — hiện tại chỉ uk.fn (uk.com/uk.at đã gộp, xem AGENTS.md §Runtime SoT) */
const PRODUCT_MODULES = ['uk.fn', 'uk.com', 'uk.at'];

const SKIP_DIR_NAMES = new Set(['node_modules', '.git', '.gradle', 'build', 'target', 'out', 'test-dist']);

/** Đệ quy tìm `*.vm.test.ts` trong đoạn path có chứa segment `view` */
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

/** Nội dung module ảo thay `nts.uk.vue.web` khi bundle test view-vm */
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
    // Tránh trùng tên file giữa các screen khác nhau (vd 001/a vs 002/a cùng basename 'a.vm')
    const uniqueSuffix = Buffer.from(path.dirname(entry)).toString('base64url').slice(-10);
    const outfile = path.join(BUNDLE_DIR, `${base}.${uniqueSuffix}.test.cjs`);

    /** @type {Record<string, string>} */
    const alias = {
        vue: path.join(commonRoot, 'node_modules/vue/index.js'),
        '@common/screen': path.join(commonRoot, 'screen-runtime/index.ts'),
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
        // Chỉ dùng cho name resolution phụ (@/*, @view/*) — path.ts luôn ưu tiên `alias` ở trên.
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
            // --test-force-exit: happy-dom (inject cho barrel @common/screen chạm `document` lúc
            // import) để lại handle/timer sống mãi — node --test không tự thoát dù test đã xong.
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

    console.log('\n[view-vm-test] Kết quả theo file:');
    for (const { file, ok } of results) {
        console.log(`  ${ok ? 'PASS' : 'FAIL'} — ${file}`);
    }
    console.log(
        `[view-vm-test] ${results.length - failedCount}/${results.length} file PASS` +
            (failedCount ? `, ${failedCount} FAIL` : ''),
    );

    process.exit(failedCount ? 1 : 0);
}

main();
