/// <reference types="node" />
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Alias } from 'vite';

/**
 * ??nh ngh?a ???ng d?n t?p trung cho monorepo `common/`.
 * Single source of truth cho Vite aliases, TypeScript paths vï¿½ build output.
 */
const configDir = dirname(fileURLToPath(import.meta.url));
const commonRoot = resolve(configDir, '../..');

/**
 * C?u trï¿½c `common/`:
 * - vue-ui ? component Vue (`nts.uk.vue.web`)
 * - screen-runtime ? runtime mï¿½n hï¿½nh (`@common/screen`)
 * - build/ ? plugins, build, engine, tools
 */
export const COMMON_PATHS = {
    commonRoot,
    buildDir: resolve(commonRoot, 'build'),
    uiPackageRoot: resolve(commonRoot, 'vue-ui'),
    uiSrcRoot: resolve(commonRoot, 'vue-ui/src'),
    uiPublicDir: resolve(commonRoot, 'vue-ui/public'),
    uiEntry: resolve(commonRoot, 'vue-ui/src/index.ts'),
    uiDistJs: resolve(commonRoot, 'vue-ui/dist/nts.uk.vue.web.js'),
    uiDistCss: resolve(commonRoot, 'vue-ui/dist/style.css'),
    commonBundleJs: resolve(commonRoot, 'screen-runtime/dist-runtime/common.bundle.js'),
    commonBundleCss: resolve(commonRoot, 'screen-runtime/dist-runtime/common.bundle.css'),
    screenPackageRoot: resolve(commonRoot, 'screen-runtime'),
    screenRuntimeDistDir: resolve(commonRoot, 'screen-runtime/dist-runtime'),
    webappRoot: commonRoot,
    webappConfigDir: resolve(commonRoot, 'config'),
    screenDistWebPrefix: '/common/screen-runtime/dist',
    vueRuntimePath: resolve(commonRoot, 'node_modules/vue/dist/vue.runtime.esm-bundler.js'),
    vueRuntimeUrl: '/common/node_modules/vue/dist/vue.runtime.esm-bundler.js',
    vueNodeModulesUrl: '/common/node_modules',
    commonNodeModules: resolve(commonRoot, 'node_modules'),
    viteCacheDir: resolve(commonRoot, 'node_modules/.vite'),
} as const;

export type ViteAliasMap = Record<string, string>;

/** Vite resolve â€” Æ°u tiÃªn .ts trÆ°á»›c .js (trÃ¡nh file CJS cÅ© trong vue-ui/src che source TS) */
export const VITE_RESOLVE_EXTENSIONS = [
    '.ts',
    '.tsx',
    '.mts',
    '.mjs',
    '.js',
    '.jsx',
    '.json',
] as const;

/** import map ? bare `@vue/*` */
export function createScreenImportMapImports(): Record<string, string> {
    const { vueRuntimeUrl, vueNodeModulesUrl } = COMMON_PATHS;
    const vuePkg = `${vueNodeModulesUrl}/@vue`;
    return {
        '@common/screen': '/common/screen-runtime/dist-runtime/common.bundle.js',
        'nts.uk.vue.web': '/common/screen-runtime/dist-runtime/common.bundle.js',
        vue: vueRuntimeUrl,
        '@vue/runtime-dom': `${vuePkg}/runtime-dom/dist/runtime-dom.esm-bundler.js`,
        '@vue/runtime-core': `${vuePkg}/runtime-core/dist/runtime-core.esm-bundler.js`,
        '@vue/reactivity': `${vuePkg}/reactivity/dist/reactivity.esm-bundler.js`,
        '@vue/shared': `${vuePkg}/shared/dist/shared.esm-bundler.js`,
    };
}

/** @/* + vue + dayjs + katex + @view/{screenPath} (product view SSOT) */
function viteCoreAliases(viewScreenAliases: Alias[] = []): Alias[] {
    const { uiSrcRoot, vueRuntimePath, commonNodeModules, screenPackageRoot } = COMMON_PATHS;
    const katexRoot = resolve(commonNodeModules, 'katex');
    return [
        ...viewScreenAliases,
        { find: '@', replacement: `${uiSrcRoot}/` },
        { find: '@screen', replacement: `${screenPackageRoot}/src` },
        { find: /^vue$/, replacement: vueRuntimePath },
        { find: /^dayjs$/, replacement: resolve(commonNodeModules, 'dayjs') },
        { find: /^katex$/, replacement: resolve(katexRoot, 'dist/katex.mjs') },
        { find: /^katex\/(.*)$/, replacement: `${katexRoot}/$1` },
    ];
}

/** Output build: `screen-runtime/dist/{modulePath}` */
export function moduleDistDir(modulePath: string): string {
    return resolve(COMMON_PATHS.screenPackageRoot, 'dist', modulePath.replace(/\\/g, '/'));
}

/** HTML entry táº¡m Vite: `screen-runtime/.generated/{module-key}` */
export function moduleGeneratedDir(modulePath: string): string {
    const key = modulePath.replace(/\\/g, '/').replace(/\//g, '-');
    return resolve(COMMON_PATHS.screenPackageRoot, '.generated', key);
}

/** HTML entry trÃªn hub (khÃ´ng qua webapp/common junction) */
export function generatedHtmlEntry(modulePath: string, screenId: string): string {
    return resolve(moduleGeneratedDir(modulePath), screenId, 'index.html');
}

export function createViteAliasesForProdBuild(viewScreenAliases: Alias[] = []): Alias[] {
    return viteCoreAliases(viewScreenAliases);
}

/**
 * Dev aliases.
 * Máº·c Ä‘á»‹nh: JS â†’ common.bundle.js (RAW qua serve-prebuilt-common-plugin).
 * UK_VITE_SOURCE_PLATFORM=1: map source Ä‘á»ƒ HMR platform (cold load cháº­m â€” cháº¥p nháº­n).
 */
export function createViteAliasesForDev(viewScreenAliases: Alias[] = []): Alias[] {
    const { screenPackageRoot, uiEntry, commonBundleCss } = COMMON_PATHS;
    const useSource = process.env.UK_VITE_SOURCE_PLATFORM === '1';
    if (useSource) {
        return [
            { find: 'nts.uk.vue.web/style.css', replacement: commonBundleCss },
            { find: 'nts.uk.vue.web', replacement: uiEntry },
            { find: '@common/screen', replacement: resolve(screenPackageRoot, 'index.ts') },
            ...viteCoreAliases(viewScreenAliases),
        ];
    }
    // RAW qua serve-prebuilt-common-plugin â€” alias pháº£i trá» ÄÃšNG public URL (khÃ´ng pháº£i path
    // tuyá»‡t Ä‘á»‘i trÃªn Ä‘Ä©a), náº¿u khÃ´ng Vite sáº½ tá»± rewrite sang /@fs/<path> cho cÃ¡c module nÃ³ tá»±
    // transform (.vue/.ts), khÃ¡c URL mÃ  <script src="/common/...">/import map trÃ¬nh duyá»‡t dÃ¹ng
    // â†’ 2 URL khÃ¡c nhau = 2 instance ES module riÃªng biá»‡t = 2 báº£n screenBeanRegistry tÃ¡ch rá»i
    // (bean Ä‘Äƒng kÃ½ á»Ÿ báº£n nÃ y, lookup á»Ÿ báº£n kia â†’ "Bean screenId ... is not registered").
    return [
        { find: 'nts.uk.vue.web/style.css', replacement: '/common/screen-runtime/dist-runtime/common.bundle.css' },
        { find: 'nts.uk.vue.web', replacement: '/common/screen-runtime/dist-runtime/common.bundle.js' },
        { find: '@common/screen', replacement: '/common/screen-runtime/dist-runtime/common.bundle.js' },
        ...viteCoreAliases(viewScreenAliases),
    ];
}
