// @ts-check
/// <reference types="node" />
/**
 * Kiểm tra single-source tooling MPA 4 tầng tinh gọn.
 *
 * Entity scan (Screen Bean): chỉ build/screen-discovery + build/codegen.
 * screen-runtime/src không được import.meta.glob.
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { listWebappRoots } = require('../config/webapps.cjs');
const { isAllowedProductImport, IMPORT_FROM_RE } = require('../paths/view-import-paths.cjs');

const SCREEN_BUILD = path.join(COMMON_ROOT, 'build/screen-discovery');
const errors = [];
const warnings = [];

function read(file) {
    return fs.readFileSync(file, 'utf8');
}

function walk(dir, acc = []) {
    if (!fs.existsSync(dir)) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            if (ent.name === 'node_modules' || ent.name === 'dist' || ent.name === '.tools') continue;
            walk(full, acc);
        } else if (/\.(ts|cjs|js)$/.test(ent.name)) {
            acc.push(full);
        }
    }
    return acc;
}

const forbidden = [
    {
        path: path.join(COMMON_ROOT, 'packages'),
        label: 'packages/ (renamed to vue-ui/ + screen-runtime/)',
    },
    {
        path: path.join(COMMON_ROOT, 'tooling'),
        label: 'tooling/ (renamed to build/)',
    },
    {
        path: path.join(COMMON_ROOT, 'screen-runtime/src/build'),
        label: 'screen-runtime/src/build/ (moved to build/screen-discovery/)',
    },
    {
        path: path.join(COMMON_ROOT, 'build/scripts'),
        label: 'build/scripts/ (renamed to build/cli/)',
    },
    {
        path: path.join(COMMON_ROOT, 'build/vite-config/vite-screen-runtime-config.ts'),
        label: 'vite-screen-runtime-config.ts (orphan)',
    },
];

for (const item of forbidden) {
    if (fs.existsSync(item.path)) {
        errors.push(`Must not exist: ${item.label}`);
    }
}

const discoverCjs = read(path.join(SCREEN_BUILD, 'discover-screen-modules.cjs'));
for (const sym of ['webAppName', 'viewBaseFor', 'webApiBaseFor', 'defaultDevPortFor']) {
    if (!discoverCjs.includes(sym)) {
        errors.push(`discover-screen-modules.cjs missing export: ${sym}`);
    }
}

const viteBase = read(path.join(COMMON_ROOT, 'build/vite-config/screen-vite-base.ts'));
if (viteBase.includes('screen-runtime/src/build')) {
    errors.push('screen-vite-base.ts must import from build/screen-discovery/');
}

const pluginsDir = path.join(COMMON_ROOT, 'build/plugins');
for (const name of [
    'screen-bean-vm-plugin.ts',
    'vm-i18n-template-plugin.ts',
    'screen-bean-vm-transform.cjs',
    'screen-view-import.cjs',
    'screen-view-import-plugin.ts',
]) {
    if (!fs.existsSync(path.join(pluginsDir, name))) {
        errors.push(`Missing build/plugins/${name}`);
    }
}

const viteRun = read(path.join(COMMON_ROOT, 'build/cli/lib/vite-run.cjs'));
if (viteRun.includes('VITE_DEV_PORT')) {
    errors.push('vite-run.cjs must use defaultDevPortFor(modulePath), not fixed VITE_DEV_PORT');
}
if (!viteRun.includes('defaultDevPortFor')) {
    errors.push('vite-run.cjs must use defaultDevPortFor');
}

for (const file of walk(path.join(COMMON_ROOT, 'build'))) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (rel === 'build/cli/verify-architecture.cjs') continue;
    const src = read(file);
    if (/screen-runtime\/src\/build/.test(src) && !/Must not exist/.test(src)) {
        errors.push(`${rel} imports deprecated screen-runtime/src/build`);
    }
}

const required = [
    'discover-screen-modules.cjs',
    'discover-modules.ts',
    'discover-screens.ts',
    'screen-naming.ts',
    'screen-modules.ts',
];
for (const name of required) {
    if (!fs.existsSync(path.join(SCREEN_BUILD, name))) {
        errors.push(`Missing build/screen-discovery/${name}`);
    }
}

const VIEW_ROOT = path.join(COMMON_ROOT, '../view');
const { programsRegistryJavaPaths } = require('../config/webapps.cjs');
const PROGRAMS_REGISTRY = programsRegistryJavaPaths(COMMON_ROOT).programsManagerPath;
/** @deprecated alias — registry is programs.json after Wave 5 */
const PROGRAMS_MANAGER = PROGRAMS_REGISTRY;
const VIEW_TYPES_DIR = path.join(VIEW_ROOT, 'types');
const RUNTIME_TYPES = path.join(COMMON_ROOT, 'screen-runtime/types');
const ARCHITECTURE_DOC = path.join(COMMON_ROOT, 'screen-runtime/docs/ARCHITECTURE.md');
if (!fs.existsSync(ARCHITECTURE_DOC)) {
    errors.push('screen-runtime/docs/ARCHITECTURE.md missing — R0 architecture spec');
}
const REQUIRED_GENERATED = [
    'screen-bean-ids.d.ts',
    'routing-graph.generated.ts',
    'screen-dev-loaders.generated.ts',
];
for (const name of REQUIRED_GENERATED) {
    if (!fs.existsSync(path.join(RUNTIME_TYPES, name))) {
        errors.push(`screen-runtime/types/${name} missing — run uk sync`);
    }
}
const beanIdsPath = path.join(RUNTIME_TYPES, 'screen-bean-ids.d.ts');
if (fs.existsSync(beanIdsPath) && /interface\s+UkScreenBeanPathMap/.test(read(beanIdsPath))) {
    errors.push('screen-bean-ids.d.ts must not define UkScreenBeanPathMap — derive from ROUTING_GRAPH in ambient.d.ts');
}
if (fs.existsSync(path.join(RUNTIME_TYPES, 'routing-modules.generated.json'))) {
    errors.push('screen-runtime/types/routing-modules.generated.json must not exist — use ROUTING_BUILD_MODULES in routing-graph.generated.ts');
}
if (fs.existsSync(path.join(RUNTIME_TYPES, 'program-registry.generated.ts'))) {
    errors.push('screen-runtime/types/program-registry.generated.ts must not exist — use screenRoutingCatalog');
}
if (fs.existsSync(path.join(RUNTIME_TYPES, 'screen-path-registry.generated.ts'))) {
    errors.push('screen-runtime/types/screen-path-registry.generated.ts must not exist — use screenRoutingCatalog');
}
if (fs.existsSync(VIEW_TYPES_DIR)) {
    errors.push('view/types/ must not exist — routing SSOT is programs.json → screen-runtime/types/');
}
const ROUTING_GRAPH_DIRECT_IMPORT_RE = /from\s*['"][^'"]*\/routing-graph['"]/;
for (const file of walk(path.join(COMMON_ROOT, 'screen-runtime/src'))) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (!/\.ts$/.test(file)) continue;
    if (rel === 'screen-runtime/src/url/routing-graph.ts' || rel === 'screen-runtime/src/url/screen-routing-catalog.ts') {
        continue;
    }
    if (ROUTING_GRAPH_DIRECT_IMPORT_RE.test(read(file))) {
        errors.push(`${rel} must use screenRoutingCatalog — no direct import from routing-graph`);
    }
}

for (const file of walk(path.join(COMMON_ROOT, 'screen-runtime'))) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (!/\.(ts|d\.ts)$/.test(file)) continue;
    if (rel.startsWith('screen-runtime/types/') && /\.(d\.ts|generated\.ts)$/.test(rel)) {
        continue;
    }
    const src = read(file);
    if (/import\s*\(\s*['"][^'"]*\/view\//.test(src) || /from\s*['"][^'"]*\/view\//.test(src)) {
        errors.push(`${rel} must not import view/ paths — use @common/screen screenRoutingCatalog`);
    }
    if (/@view\/types/.test(src)) {
        errors.push(`${rel} must not import @view/types — removed; use @common/screen`);
    }
    if (/import\.meta\.glob/.test(src)) {
        errors.push(`${rel} must not use import.meta.glob — entity scan belongs in build/ (infra)`);
    }
}

if (fs.existsSync(path.join(COMMON_ROOT, 'screen-runtime/src/runtime'))) {
    errors.push('screen-runtime/src/runtime/ must not exist — use src/mvvm/ only');
}
if (fs.existsSync(path.join(COMMON_ROOT, 'screen-runtime/src/url/program-routing.ts'))) {
    errors.push('screen-runtime/src/url/program-routing.ts must not exist — use screenRoutingCatalog + routing-navigate');
}
const PROGRAM_ROUTING_IMPORT_RE = /from\s*['"][^'"]*program-routing[^'"]*['"]/;
const DEPRECATED_TAG_RE = /@deprecated/;
for (const file of walk(path.join(COMMON_ROOT, 'screen-runtime/src'))) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (!/\.ts$/.test(file)) continue;
    const src = read(file);
    if (DEPRECATED_TAG_RE.test(src)) {
        errors.push(`${rel} must not contain @deprecated — migrate callers then delete shim`);
    }
    if (PROGRAM_ROUTING_IMPORT_RE.test(src)) {
        errors.push(`${rel} must not import program-routing — use screenRoutingCatalog + routing-navigate`);
    }
    if (/\bfunction registerBean\b/.test(src)) {
        errors.push(`${rel} must not define registerBean — @Bean attachBeanMetadata already registers lifecycle`);
    }
    if (/\bfunction getBeanVm\b/.test(src)) {
        errors.push(`${rel} must not define getBeanVm — use getModel(screenId) in View`);
    }
}
const RUNTIME_INDEX = read(path.join(COMMON_ROOT, 'screen-runtime/index.ts'));
if (/\bregisterBean\b/.test(RUNTIME_INDEX)) {
    errors.push('screen-runtime/index.ts must not export registerBean');
}
if (/\bgetBeanVm\b/.test(RUNTIME_INDEX)) {
    errors.push('screen-runtime/index.ts must not export getBeanVm');
}
if (/\bexport\s*\{[^}]*\bgetBean\b[^}]*\}/.test(RUNTIME_INDEX)) {
    errors.push('screen-runtime/index.ts must not export getBean — use getModel only');
}

const VUE_UI_ROOT = path.join(COMMON_ROOT, 'vue-ui/src');
const VUE_UI_FORBIDDEN_SHIMS = [
    'vue/composables/useAjax.ts',
    'vue/controls/tree/tree-shell-size.ts',
    'vue/style/scrollbar-override-css.ts',
    'vue/style/uk-app-shell-l4.ts',
    'vue/ntsgrid/index.ts',
    'vue/ntsgrid/actions.ts',
    'vue/ntsgrid/types.ts',
    'vue/ntsgrid/constants.ts',
];
for (const rel of VUE_UI_FORBIDDEN_SHIMS) {
    if (fs.existsSync(path.join(VUE_UI_ROOT, rel))) {
        errors.push(`vue-ui/src/${rel} must not exist — migrate to canonical module`);
    }
}
for (const file of walk(path.join(VUE_UI_ROOT, 'request'))) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (!/\.js$/.test(file)) continue;
    const tsPath = file.replace(/\.js$/, '.ts');
    if (fs.existsSync(tsPath)) {
        errors.push(`${rel} stale tsc emit — delete .js, keep .ts only`);
    }
}
const VUE_UI_INDEX = path.join(VUE_UI_ROOT, 'index.ts');
if (fs.existsSync(VUE_UI_INDEX) && /from\s*['"]@\/vue\/ntsgrid['"]/.test(read(VUE_UI_INDEX))) {
    errors.push('vue-ui/src/index.ts must export tgrid/adapter — not vue/ntsgrid shim');
}

const PATH_SHIM_RE = /from\s*['"][^'"]*dialog\/parse-screen-view-path[^'"]*['"]/;
const RUNTIME_LAYER_DIRS = [
    'screen-runtime/src/mvvm/lifecycle',
    'screen-runtime/src/mvvm/assets',
    'screen-runtime/src/mvvm/view/loaders',
    'screen-runtime/src/navigation',
];
for (const layerDir of RUNTIME_LAYER_DIRS) {
    const abs = path.join(COMMON_ROOT, layerDir);
    if (!fs.existsSync(abs)) continue;
    for (const file of walk(abs)) {
        const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
        if (!/\.ts$/.test(file)) continue;
        if (PATH_SHIM_RE.test(read(file))) {
            errors.push(`${rel} must import path SSOT from url/screen-paths — not dialog/parse-screen-view-path`);
        }
    }
}

const FORBIDDEN_LEGACY_ROUTING_RE =
    /resolveScreenPathEntryByPath[\s\S]{0,120}replace\s*\(\s*\/_\\(\[A-Z\]\\)\$/;
for (const file of walk(path.join(COMMON_ROOT, 'screen-runtime/src'))) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (!/\.ts$/.test(file)) continue;
    const src = read(file);
    if (FORBIDDEN_LEGACY_ROUTING_RE.test(src)) {
        errors.push(`${rel} must resolve programId via routing graph — no screenId regex hack`);
    }
}
const FORBIDDEN_SCREEN_CACHE_SYMBOLS = [
    'getCachedScreenVm',
    'cacheScreenVm',
    'ensureScreenStylesOnce',
    'getOrLoadScreenScript',
    'clearScreenCache',
    'getScreenCacheStats',
    'markScreenBeanLoaded',
    'markScreenScriptLoaded',
    'isScreenBeanLoaded',
    'isScreenScriptLoaded',
    'normalizeScreenAssetUrl',
    'loadScreenVm',
    'prepareStylesWhenPlatformBundlePresent',
];
const importFromRe = /import\s*(?:type\s*)?\{([^}]+)\}\s*from\s*['"][^'"]+['"]/g;
const screenCachePathRe = /from\s*['"][^'"]*screen-cache[^'"]*['"]/;

function walkView(dir, acc = []) {
    if (!fs.existsSync(dir)) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            if (ent.name === 'node_modules' || ent.name === 'dist') continue;
            walkView(full, acc);
        } else if (/\.(ts|vue)$/.test(ent.name)) {
            acc.push(full);
        }
    }
    return acc;
}

const BUILD_ROOT = path.join(COMMON_ROOT, 'build');
for (const file of walk(BUILD_ROOT)) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    if (rel.endsWith('app-config.cjs') || rel.endsWith('locator.ts')) continue;
    if (rel.includes('start-with-be.cjs') || rel.includes('verify-architecture.cjs')) continue;
    const src = read(file);
    if (/['"]nts\.uk\.fn\.web['"]/.test(src)) {
        errors.push(`${rel} hardcodes nts.uk.fn.web — use app-config.cjs / locator.ts`);
    }
}

for (const file of walkView(VIEW_ROOT)) {
    const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
    const src = read(file);
    if (rel.includes('catalog-nav-routing')) {
        errors.push(`${rel} — removed; use @common/screen routing API only`);
    }
    if (/viewScreenUrl\s*\(\s*['"][a-z]+\/\d+/i.test(src)) {
        errors.push(`${rel} must use viewScreenUrlForScreenId() — no hardcoded view path`);
    }
    if (/import\s*\{[^}]*viewScreenUrlForScreenId[^}]*\}\s*from\s*['"]@view\/types['"]/.test(src)) {
        errors.push(`${rel} must import viewScreenUrlForScreenId from @common/screen`);
    }
    if (screenCachePathRe.test(src)) {
        errors.push(`${rel} must not import screen-cache (runtime internal only)`);
    }
    let m;
    importFromRe.lastIndex = 0;
    while ((m = importFromRe.exec(src)) !== null) {
        const names = m[1]
            .split(',')
            .map((part) => part.trim().split(/\s+as\s+/)[0].trim())
            .filter(Boolean);
        for (const name of names) {
            if (FORBIDDEN_SCREEN_CACHE_SYMBOLS.includes(name)) {
                errors.push(`${rel} must not import ${name} — cache is runtime-only`);
            }
        }
    }
}

/** Product view (com / fn / at) — import SSOT: vue | @common/screen | nts.uk.vue.web | @view/{path}/ | ./same-dir */
function walkProductView(dir, acc = []) {
    if (!fs.existsSync(dir)) return acc;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) {
            if (ent.name === 'node_modules' || ent.name === 'dist') continue;
            walkProductView(full, acc);
        } else if (/\.(ts|vue)$/.test(ent.name)) {
            acc.push(full);
        }
    }
    return acc;
}

for (const entry of listWebappRoots(COMMON_ROOT, { vueOnly: true, webAppId: 'all' })) {
    const viewDir = path.join(entry.webappRoot, 'view');
    for (const file of walkProductView(viewDir)) {
        const rel = path.relative(COMMON_ROOT, file).replace(/\\/g, '/');
        const src = read(file);
        let im;
        IMPORT_FROM_RE.lastIndex = 0;
        while ((im = IMPORT_FROM_RE.exec(src)) !== null) {
            const spec = im[1];
            if (spec.startsWith('@/')) {
                errors.push(`${rel} must not import @/ (vue-ui internal) — use nts.uk.vue.web or @view/{screenPath}/`);
            }
            if (spec.startsWith('@view-catalog')) {
                errors.push(`${rel} must not import @view-catalog — use @view/{screenPath}/`);
            }
            if (spec.startsWith('../')) {
                errors.push(`${rel} must not use ../ imports — use @view/{screenPath}/`);
            }
            if (/^\.\/[^'"]+\//.test(spec)) {
                errors.push(`${rel} must not use ./subdir/ imports — use @view/{screenPath}/`);
            }
            if (!isAllowedProductImport(spec)) {
                errors.push(`${rel} disallowed import "${spec}" — use vue | @common/screen | nts.uk.vue.web | @view/{path}/ | ./same-file`);
            }
        }
    }
}

try {
    const { loadProgramsFromJava } = require('../codegen/parse-programs-manager.cjs');
    const graphPath = path.join(RUNTIME_TYPES, 'routing-graph.generated.ts');
    if (fs.existsSync(PROGRAMS_MANAGER)) {
        const programs = loadProgramsFromJava({ programsManagerPath: PROGRAMS_MANAGER });
        if (fs.existsSync(graphPath)) {
            const graphSrc = read(graphPath);
            for (const [programId, program] of programs) {
                const entryRe = new RegExp(
                    `programId:\\s*'${programId}'[^}]*programPath:\\s*'${program.pPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'[^}]*path:\\s*'${program.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'[^}]*webAppId:\\s*'${program.webAppId}'`,
                );
                if (!entryRe.test(graphSrc)) {
                    errors.push(
                        `routing-graph.generated: ${programId} must match ProgramsManager pPath ${program.pPath}`,
                    );
                }
            }
        }
    }
} catch (e) {
    errors.push(`ProgramsManager registry verify failed: ${e instanceof Error ? e.message : e}`);
}

try {
    const manifestPath = path.join(COMMON_ROOT, 'screen-runtime/dist/screen-asset-manifest.json');
    const devLoadersPath = path.join(RUNTIME_TYPES, 'screen-dev-loaders.generated.ts');
    if (fs.existsSync(manifestPath) && fs.existsSync(devLoadersPath)) {
        const manifest = JSON.parse(read(manifestPath));
        const devSrc = read(devLoadersPath);
        if (/SCREEN_DEV_LOADER_PATHS/.test(devSrc)) {
            errors.push('screen-dev-loaders.generated.ts must not define SCREEN_DEV_LOADER_PATHS — use ROUTING_GRAPH[].path');
        }
        const devPaths = [...devSrc.matchAll(/'([^']+)':\s*\{\s*\n\s*screenId:/g)].map((m) => m[1]);
        const manifestKeys = Object.keys(manifest).sort();
        const devSorted = [...new Set(devPaths)].sort();
        if (manifestKeys.join('|') !== devSorted.join('|')) {
            errors.push(
                'screen-asset-manifest keys must match SCREEN_DEV_LOADERS keys — run npm run uk -- sync',
            );
        }
        for (const key of manifestKeys) {
            const entry = manifest[key];
            const folder = key.split('/').pop();
            if (entry.folderScreenId && entry.folderScreenId !== folder) {
                errors.push(`manifest ${key}: folderScreenId must match path suffix`);
            }
            if (entry.js && folder && !entry.js.endsWith(`/assets/${folder}.js`)) {
                errors.push(`manifest ${key}: js must use folder id ${folder}.js (esbuild entryNames)`);
            }
        }
    }
} catch (e) {
    errors.push(`Bean manifest alignment verify failed: ${e instanceof Error ? e.message : e}`);
}

try {
    require('./verify-tsconfig.cjs');
} catch (e) {
    if (e && typeof e === 'object' && 'status' in e) {
        process.exit(e.status);
    }
    throw e;
}

try {
    require('./verify-ports.cjs');
} catch (e) {
    if (e && typeof e === 'object' && 'status' in e) {
        process.exit(e.status);
    }
    throw e;
}

try {
    require('./verify-navigation-tree.cjs');
} catch (e) {
    if (e && typeof e === 'object' && 'status' in e) {
        process.exit(e.status);
    }
    throw e;
}

if (errors.length) {
    console.error('[verify-architecture] FAILED');
    errors.forEach((e) => console.error(`  ✗ ${e}`));
    process.exit(1);
}

console.log('[verify-architecture] OK');
console.log('  screen-discovery: single discovery + URL/port source (infra entity scan)');
console.log('  screen-runtime: runtime only — no src/build/, no import.meta.glob');
console.log('  routing: screenRoutingCatalog (@Bean + ProgramsManager) — routing-navigate.ts');
console.log('  mvvm: registration → view-model → view/loaders → shell → lifecycle (src/mvvm/)');
console.log('  path SSOT: url/screen-paths.ts');
console.log('  routing SSOT: ProgramsManager + @Bean → routing-graph.generated.ts → screenRoutingCatalog');
console.log('  view/: no direct screen-cache API imports');
console.log('  product view: import SSOT vue | @common/screen | nts.uk.vue.web | @view/{path}/ | ./same-dir');
console.log('  ports: ports.json ↔ application-{local,dev,prod}.properties');
if (warnings.length) {
    console.warn('[verify-architecture] warnings (optimization debt):');
    warnings.forEach((w) => console.warn(`  ⚠ ${w}`));
}
