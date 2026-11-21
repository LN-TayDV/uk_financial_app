// @ts-check
/// <reference types="node" />
/**
 * 層 ③ — 画面モジュール（esbuild / Vite）— UK_WEBAPP / UK_SCREEN_MODULE(S) で絞り込み
 */
const os = require('os');
const path = require('path');
const { spawnSync, spawn } = require('child_process');
const { discoverAllModuleRefs } = require('../../screen-discovery/discover-screen-modules.cjs');
const {
    parseScreenModuleFilterEnv,
    filterModuleRefs,
} = require('../lib/screen-module-filter.cjs');
const { resolveRoutingBuildModuleRefs } = require('../lib/resolve-routing-modules.cjs');
const { resolveActiveWebAppIds } = require('../lib/spring-dev-modules.cjs');
const {
    COMMON_ROOT,
    SCRIPTS_DIR,
    REGISTER_TSCONFIG_PATHS,
    VITE_BIN,
    VITE_CONFIG,
} = require('../lib/paths.cjs');
const {
    getCommonBundleMtime,
    partitionModules,
    saveBuildManifest,
} = require('../lib/screen-build-incremental.cjs');
const { syncCodegen } = require('../lib/sync-codegen.cjs');
const { buildModuleFast, moduleNeedsFullVite, recordModuleBuildEngine } = require('../lib/screen-prod-esbuild.cjs');
const { resolveProjectNode } = require('../resolve-project-node.cjs');
const { resolveScreenBuildConcurrency } = require('../lib/build-concurrency.cjs');
const { runWorkPool } = require('../lib/work-pool.cjs');
const { generateScreenAssetManifest } = require('../../codegen/generate-screen-asset-manifest.cjs');
const { reportLayer, detail, fail, formatSec, viteLogLevel } = require('../lib/build-log.cjs');

/** @param {Buffer | null | undefined} buf */
function forwardLayerReports(buf) {
    if (!buf) {
        return;
    }
    for (const raw of buf.toString('utf8').split('\n')) {
        if (raw.startsWith('__UK_LAYER__')) {
            process.stdout.write(`${raw}\n`);
        }
    }
}

const USE_VITE_ONLY = process.env.SCREEN_BUILD_ENGINE === 'vite';
process.env.UK_DEFER_MANIFEST = '1';
const filterWebAppId = process.env.UK_WEBAPP || 'all';
const moduleFilter = parseScreenModuleFilterEnv();
let moduleRefs = moduleFilter
    ? discoverAllModuleRefs(COMMON_ROOT, { webAppId: filterWebAppId })
    : resolveRoutingBuildModuleRefs(COMMON_ROOT);
moduleRefs = filterModuleRefs(moduleRefs, moduleFilter);
if (!moduleFilter && (process.env.UK_WEBAPP || 'all') === 'all') {
    const activeIds = new Set(resolveActiveWebAppIds());
    moduleRefs = moduleRefs.filter((ref) => activeIds.has(ref.webAppId));
}
const startedAll = Date.now();

if (moduleRefs.length === 0) {
    reportLayer('screens', 'skip');
    process.exit(0);
}

// 層 ② — build-layers 済みなら省略
if (process.env.UK_BUILD_FROM_LAYERS !== '1') {
    const libScript = path.join(COMMON_ROOT, 'build/cli/layers/layer-02-runtime.cjs');
    const libArgs = process.argv.includes('--force') ? ['--force'] : [];
    const lib = spawnSync(process.execPath, [libScript, ...libArgs], {
        stdio: ['inherit', 'pipe', 'inherit'],
        cwd: COMMON_ROOT,
        env: { ...process.env, UK_BUILD_SUBPROCESS: '1' },
    });
    if (lib.status !== 0) {
        process.exit(lib.status ?? 1);
    }
    forwardLayerReports(lib.stdout);
}

const commonMtime = getCommonBundleMtime();

/** @type {Map<string, { refs: typeof moduleRefs, modulePaths: string[] }>} */
const refsByWebapp = new Map();
for (const ref of moduleRefs) {
    const group = refsByWebapp.get(ref.webappRoot) ?? { refs: [], modulePaths: [] };
    group.refs.push(ref);
    group.modulePaths.push(ref.modulePath);
    refsByWebapp.set(ref.webappRoot, group);
}

/** @type {Array<{ webAppId: string, modulePath: string, webappRoot: string }>} */
const toBuildRefs = [];
/** @type {string[]} */
const skippedLabels = [];

for (const [webappRoot, { refs, modulePaths }] of refsByWebapp.entries()) {
    const { toBuild, skipped } = partitionModules(webappRoot, modulePaths, {
        commonMtime,
    });
    for (const modulePath of toBuild) {
        const ref = refs.find((r) => r.modulePath === modulePath);
        if (ref) {
            toBuildRefs.push(ref);
        }
    }
    for (const modulePath of skipped) {
        const ref = refs.find((r) => r.modulePath === modulePath);
        skippedLabels.push(`${ref?.webAppId ?? '?'}/${modulePath}`);
    }
}

if (toBuildRefs.length === 0) {
    if (!process.env.UK_BUILD_FROM_LAYERS) {
        syncCodegen();
    }
    for (const [webappRoot, { modulePaths }] of refsByWebapp.entries()) {
        saveBuildManifest(webappRoot, modulePaths, commonMtime);
    }
    // Still restore/assert hub HTML — prior prod builds may have left stubs without importmap
    {
        const { syncDevEntryHtmlForModules } = require('../lib/sync-dev-entry-html.cjs');
        const { assertGeneratedHtmlHasVueImportMap } = require('../lib/assert-generated-importmap.cjs');
        syncDevEntryHtmlForModules(moduleRefs);
        assertGeneratedHtmlHasVueImportMap({ fail: true });
    }
    reportLayer('screens', 'skip', Date.now() - startedAll, {
        built: 0,
        skip: moduleRefs.length,
    });
    process.exit(0);
}

const concurrency = resolveScreenBuildConcurrency();
const nodeExe = resolveProjectNode();
if (!nodeExe) {
    fail('Node 18+ required');
    process.exit(1);
}

detail(`layer-3 build ${toBuildRefs.length} module(s), skip ${skippedLabels.length}, concurrency ${concurrency}`);

/**
 * @param {{ webAppId: string, modulePath: string, webappRoot: string }} ref
 * @returns {Promise<{ ref: typeof ref, status: number }>}
 */
async function buildModuleAsync(ref) {
    const { modulePath, webappRoot, webAppId } = ref;
    const started = Date.now();
    const useVite = USE_VITE_ONLY || moduleNeedsFullVite(webappRoot, modulePath);
    recordModuleBuildEngine(modulePath, useVite ? 'vite' : 'esbuild');
    const buildEnv = {
        ...process.env,
        SCREEN_MODULE: modulePath,
        UK_WEBAPP: webAppId,
    };

    try {
        if (useVite) {
            const child = spawn(
                nodeExe,
                [
                    '-r', REGISTER_TSCONFIG_PATHS, VITE_BIN, 'build',
                    '--config', VITE_CONFIG,
                    '--logLevel', viteLogLevel(),
                ],
                {
                    cwd: COMMON_ROOT,
                    env: buildEnv,
                    stdio: 'inherit',
                },
            );
            const code = await new Promise((resolve) => {
                child.on('close', (status) => resolve(status ?? 1));
            });
            const label = code === 0 ? 'ok' : 'fail';
            detail(`[${webAppId}] ${modulePath} ${label} ${formatSec(Date.now() - started)}`);
            return { ref, status: code };
        }

        await buildModuleFast(webappRoot, modulePath);
        detail(`[${webAppId}] ${modulePath} ok ${formatSec(Date.now() - started)}`);
        return { ref, status: 0 };
    } catch (err) {
        fail(`[${webAppId}] ${modulePath} fail ${formatSec(Date.now() - started)}`, err);
        return { ref, status: 1 };
    }
}

/**
 * @param {typeof toBuildRefs} queue
 * @param {number} limit
 */
async function runPool(queue, limit) {
    return runWorkPool(queue, limit, buildModuleAsync);
}

runPool(toBuildRefs, concurrency)
    .then((results) => {
        const failed = results.filter((r) => r.status !== 0);
        if (failed.length > 0) {
            fail(`layer-3 done — ${failed.length} failed (${failed.map((r) => `[${r.ref.webAppId}] ${r.ref.modulePath}`).join(', ')})`);
            process.exit(1);
        }
        for (const [webappRoot, { modulePaths }] of refsByWebapp.entries()) {
            saveBuildManifest(webappRoot, modulePaths, commonMtime);
        }
        generateScreenAssetManifest();
        syncCodegen();
        // Hub `.generated` is for `uk run` — always restore vue importmap after prod Vite stubs
        {
            const { syncDevEntryHtmlForModules } = require('../lib/sync-dev-entry-html.cjs');
            const { assertGeneratedHtmlHasVueImportMap } = require('../lib/assert-generated-importmap.cjs');
            const { discoverAllModuleRefs } = require('../../screen-discovery/discover-screen-modules.cjs');
            syncDevEntryHtmlForModules(discoverAllModuleRefs(COMMON_ROOT, { webAppId: 'all' }));
            assertGeneratedHtmlHasVueImportMap({ fail: true });
        }
        reportLayer('screens', 'ok', Date.now() - startedAll, {
            built: toBuildRefs.length,
            skip: skippedLabels.length,
        });
    })
    .catch((err) => {
        fail('layer-3 screens error', err);
        process.exit(1);
    });
