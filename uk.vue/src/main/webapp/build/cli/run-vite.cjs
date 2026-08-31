// @ts-check
/// <reference types="node" />
/**
 * Vite runner ? 1 module (dev / prod)
 *
 *   npm run uk -- list
 *   npm run dev -- ffr/001
 *   npm run build -- ffr/001
 */
const { spawnSync } = require('child_process');
const path = require('path');
const { discoverModules, isModuleRoot, moduleSourceRoot } = require('../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { resolveBuildTarget } = require('./lib/resolve-routing-modules.cjs');
const { runViteSync } = require('./lib/vite-run.cjs');
const { syncCodegen } = require('./lib/sync-codegen.cjs');
const { line, detail, fail, formatSec } = require('./lib/build-log.cjs');

const rawArgs = process.argv.slice(2);
const firstArg = rawArgs[0];
/** npm run build -- ffr/001 ? lifecycle=build, argv khong co "build" */
const BUILD_LIFECYCLES = new Set(['build', 'screen:build', 'demo:build']);
const isBuildMode = rawArgs.includes('build') || BUILD_LIFECYCLES.has(process.env.npm_lifecycle_event);

if (!firstArg || firstArg === '--list' || firstArg === '-l') {
    const { discoverAllModuleRefs } = require('../screen-discovery/discover-screen-modules.cjs');
    const refs = discoverAllModuleRefs(COMMON_ROOT, {
        webAppId: process.env.UK_WEBAPP || 'all',
    });
    if (refs.length === 0) {
        line('no screen modules');
        process.exit(0);
    }
    line('modules:');
    for (const ref of refs) {
        console.log(`  [${ref.webAppId}] ${ref.modulePath}`);
    }
    process.exit(0);
}

const modulePath = firstArg.replace(/\\/g, '/');
let ref;
try {
    ref = resolveBuildTarget(COMMON_ROOT, modulePath);
} catch (error) {
    fail(error instanceof Error ? error.message : String(error));
    fail('run: npm run uk -- list --app all');
    process.exit(1);
}

const webappRoot = ref.webappRoot;
const viteEnv = { UK_WEBAPP: ref.webAppId };
const buildModulePath = ref.modulePath;

syncCodegen({ refreshManifest: isBuildMode, webappRoot });
const viteArgs = isBuildMode ? ['build'] : rawArgs.slice(1).filter((a) => a !== 'build');
const moduleRoot = moduleSourceRoot(webappRoot, buildModulePath);

if (isBuildMode && !rawArgs.includes('--force')) {
    const { getCommonBundleMtime, getModuleDistMtime, needsModuleBuild } = require('./lib/screen-build-incremental.cjs');
    const commonMtime = getCommonBundleMtime();
    const distMtime = getModuleDistMtime(buildModulePath);
    if (!needsModuleBuild(webappRoot, buildModulePath, {
        commonMtime,
        commonChanged: distMtime > 0 && commonMtime > distMtime,
    })) {
        detail(`${buildModulePath} skip`);
        process.exit(0);
    }
}

if (!isModuleRoot(moduleRoot, buildModulePath)) {
    fail(`not a screen module: ${buildModulePath}`);
    fail('run: npm run uk -- list');
    process.exit(1);
}

/** Phase 1 ? build ???? common.bundle ???? */
if (isBuildMode) {
    const libResult = spawnSync(process.execPath, [path.join(COMMON_ROOT, 'build/cli/layers/layer-02-runtime.cjs')], {
        stdio: 'inherit',
        cwd: COMMON_ROOT,
    });
    if (libResult.status !== 0) {
        process.exit(libResult.status ?? 1);
    }
}

if (isBuildMode && process.env.SCREEN_BUILD_ENGINE !== 'vite') {
    const { buildModuleFast, moduleNeedsFullVite } = require('./lib/screen-prod-esbuild.cjs');
    if (!moduleNeedsFullVite(webappRoot, buildModulePath)) {
        const started = Date.now();
        buildModuleFast(webappRoot, buildModulePath)
            .then(() => {
                line(`${buildModulePath} ok ${formatSec(Date.now() - started)}`);
                process.exit(0);
            })
            .catch((err) => {
                fail(`${buildModulePath} fail`, err);
                process.exit(1);
            });
    } else {
        const result = runViteSync(buildModulePath, viteArgs, viteEnv);
        process.exit(result.status ?? 1);
    }
} else {
    const result = runViteSync(buildModulePath, viteArgs, viteEnv);
    process.exit(result.status ?? 1);
}
