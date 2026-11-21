// @ts-check
/// <reference types="node" />
/**
 * å±¤ â‘¡ â€” common.bundleï¼ˆUI + runtime â†’ dist-runtime/ï¼‰
 *
 * KHÃ”NG quÃ©t entity / view/ táº¡i Ä‘Ã¢y â€” chá»‰ bundle entry cá»‘ Ä‘á»‹nh runtime/index.ts.
 * Má»i discovery Screen Bean (@Bean trong *.vm.ts) thuá»™c build/codegen + build/screen-discovery (Phase 0 sync).
 * Output: dist-runtime/common.bundle.{js,css} â€” dÃ¹ng chung má»i webapp qua import map.
 *
 * Skip rebuild khi mtime ui + runtime src á»•n Ä‘á»‹nh (evaluateRuntimeLayerBuildNeed).
 * å±¤ â‘  ã® dist ãŒã‚ã‚Œã° mtime ã‚‚å‚ç…§ï¼ˆå°†æ¥ã®åˆ†å‰² import map ç”¨ï¼‰
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { resolveProjectNode } = require('../resolve-project-node.cjs');
const { COMMON_ROOT, VITE_BIN, REGISTER_TSCONFIG_PATHS } = require('../lib/paths.cjs');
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
const { evaluateRuntimeLayerBuildNeed } = require('../lib/build-layer-eval.cjs');
const { latestSourceMtime, maxFileMtime, fileMtime } = require('../lib/source-mtime.cjs');
const { BUILD_LAYER_MANIFEST } = require('../../layers/manifest.cjs');
const {
    pruneStaleRuntimeBundleChunks,
    assertCommonBundleNoPdfjsImport,
    assertCommonBundleNamedExports,
} = require('../lib/prune-runtime-dist.cjs');
const { assertCommonScreenExports } = require('../lib/assert-common-screen-exports.cjs');

const uiLayer = BUILD_LAYER_MANIFEST.ui;
const layer = BUILD_LAYER_MANIFEST.runtime;
const UI_SRC = uiLayer.sourceRoot;
const SCREEN_ENTRY = path.join(COMMON_ROOT, 'runtime/index.ts');
const SCREEN_SRC = path.join(COMMON_ROOT, 'runtime/src');
const BUNDLE_JS = layer.outputs[0];
const BUNDLE_CSS = layer.outputs[1];
const DIST_RUNTIME = path.dirname(BUNDLE_JS);
const VITE_BUNDLE_CONFIG = path.join(COMMON_ROOT, 'build/vite-config/vite-common-bundle-config.ts');

const force = process.env[layer.envForce] === '1' || process.argv.includes('--force');
const needsBuild = evaluateRuntimeLayerBuildNeed({
    force,
    bundleMtimes: [maxFileMtime([BUNDLE_JS]), maxFileMtime([BUNDLE_CSS])],
    uiSourceMtime: latestSourceMtime(UI_SRC),
    runtimeSourceMtime: Math.max(
        fileMtime(SCREEN_ENTRY),
        latestSourceMtime(SCREEN_SRC),
    ),
    uiDistMtime: maxFileMtime(uiLayer.outputs),
});

if (!needsBuild) {
    try {
        assertCommonScreenExports({ quiet: true });
        assertCommonBundleNoPdfjsImport(BUNDLE_JS);
        assertCommonBundleNamedExports(BUNDLE_JS);
        reportLayer('runtime', 'skip');
        process.exit(0);
    } catch (err) {
        detail(`layer-2 runtime skip aborted â€” ${err instanceof Error ? err.message : err}`);
    }
}

if (force) {
    detail('layer-2 runtime force rebuild');
}

// å±¤ â‘  â€” ç‹¬ç«‹ãƒ“ãƒ«ãƒ‰ï¼ˆè‡ªèº«ã§ skip åˆ¤å®šï¼‰
const uiScript = path.join(COMMON_ROOT, 'build/cli/layers/layer-01-ui.cjs');
const uiArgs = force ? ['--force'] : [];
const uiResult = spawnSync(process.execPath, [uiScript, ...uiArgs], {
    stdio: ['inherit', 'pipe', 'inherit'],
    cwd: COMMON_ROOT,
    env: { ...process.env, UK_BUILD_SUBPROCESS: '1' },
});
if ((uiResult.status ?? 1) !== 0) {
    process.exit(uiResult.status ?? 1);
}
forwardLayerReports(uiResult.stdout);

const started = Date.now();
const nodeExe = resolveProjectNode();
if (!nodeExe) {
    fail('Node 18+ required');
    process.exit(1);
}
if (!fs.existsSync(VITE_BIN)) {
    fail('Vite not found â€” run npm install in common/');
    process.exit(1);
}

const result = spawnSync(
    nodeExe,
    [
        '-r', REGISTER_TSCONFIG_PATHS, VITE_BIN, 'build',
        '--config', VITE_BUNDLE_CONFIG,
        '--logLevel', viteLogLevel(),
    ],
    { stdio: 'inherit', cwd: COMMON_ROOT },
);
const exitCode = result.status ?? 1;
if (exitCode === 0) {
    pruneStaleRuntimeBundleChunks(DIST_RUNTIME);
    assertCommonScreenExports({ quiet: true });
    assertCommonBundleNoPdfjsImport(BUNDLE_JS);
    assertCommonBundleNamedExports(BUNDLE_JS);
    reportLayer('runtime', 'ok', Date.now() - started);
} else {
    fail('layer-2 runtime build failed');
}
process.exit(exitCode);

