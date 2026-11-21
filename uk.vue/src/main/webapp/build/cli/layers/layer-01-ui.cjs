// @ts-check
/// <reference types="node" />
/**
 * 層 ① — vue-ui ライブラリ（独立ビルド・検証可能）
 */
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { resolveProjectNode } = require('../resolve-project-node.cjs');
const { COMMON_ROOT, VITE_BIN, REGISTER_TSCONFIG_PATHS } = require('../lib/paths.cjs');
const { reportLayer, detail, fail, formatSec, viteLogLevel } = require('../lib/build-log.cjs');
const { evaluateLayerBuildNeed } = require('../lib/build-layer-eval.cjs');
const { latestSourceMtime, maxFileMtime } = require('../lib/source-mtime.cjs');
const { BUILD_LAYER_MANIFEST } = require('../../layers/manifest.cjs');

const layer = BUILD_LAYER_MANIFEST.ui;
const UI_SRC = layer.sourceRoot;
const UI_DIST_JS = layer.outputs[0];
const UI_DIST_CSS = layer.outputs[1];
const VITE_UI_CONFIG = path.join(COMMON_ROOT, 'build/vite-config/vite-vue-ui-lib-config.ts');

const force = process.env[layer.envForce] === '1' || process.argv.includes('--force');
const sourceMtime = latestSourceMtime(UI_SRC);
const needsBuild = evaluateLayerBuildNeed({
    force,
    outputMtimes: [maxFileMtime([UI_DIST_JS]), maxFileMtime([UI_DIST_CSS])],
    sourceMtime,
});

if (!needsBuild) {
    reportLayer('ui', 'skip');
    process.exit(0);
}

if (force) {
    detail('layer-1 ui force rebuild');
}

const started = Date.now();
const nodeExe = resolveProjectNode();
if (!nodeExe) {
    fail('Node 18+ required');
    process.exit(1);
}
if (!fs.existsSync(VITE_BIN)) {
    fail('Vite not found — run npm install in common/');
    process.exit(1);
}

const result = spawnSync(
    nodeExe,
    [
        '-r', REGISTER_TSCONFIG_PATHS, VITE_BIN, 'build',
        '--config', VITE_UI_CONFIG,
        '--logLevel', viteLogLevel(),
    ],
    { stdio: 'inherit', cwd: COMMON_ROOT },
);
const exitCode = result.status ?? 1;
if (exitCode === 0) {
    reportLayer('ui', 'ok', Date.now() - started);
} else {
    fail('layer-1 ui build failed');
}
process.exit(exitCode);
