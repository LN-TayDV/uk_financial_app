// @ts-check
/// <reference types="node" />
/**
 * 3 層ビルド — Vite orchestrator (log gọn)
 */
const path = require('path');
const { spawnSync } = require('child_process');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const {
    fail,
    isVerbose,
    parseLayerReports,
    printBuildSummary,
    detail,
} = require('./lib/build-log.cjs');
const { syncCodegen } = require('./lib/sync-codegen.cjs');
const { restoreVendorLibs, restoreNittsuLib } = require('./restore-vendor-libs.cjs');
const { ensurePlatformStaticLib } = require('./ensure-platform-static-lib.cjs');
const {
    BUILD_LAYER_MANIFEST,
    BUILD_LAYER_ORDER,
    parseLayerId,
} = require('../layers/manifest.cjs');

/** @type {Array<{ name: string, status: string, ms?: number, built?: number, skip?: number }>} */
const layerResults = [];

/**
 * @param {import('../layers/manifest.cjs').BuildLayerId} layerId
 * @param {string[]} extraArgs
 */
function runLayer(layerId, extraArgs = []) {
    const layer = BUILD_LAYER_MANIFEST[layerId];
    const args = process.argv.includes('--force') ? ['--force', ...extraArgs] : extraArgs;
    const result = spawnSync(process.execPath, [layer.script, ...args], {
        stdio: ['inherit', 'pipe', 'inherit'],
        cwd: COMMON_ROOT,
        env: { ...process.env, UK_BUILD_FROM_LAYERS: '1', UK_BUILD_SUBPROCESS: '1' },
    });

    const stdout = result.stdout?.toString('utf8') ?? '';
    for (const row of parseLayerReports(stdout)) {
        layerResults.push(row);
    }
    if (isVerbose()) {
        for (const raw of stdout.split('\n')) {
            const t = raw.trim();
            if (t && !t.startsWith('__UK_LAYER__')) {
                process.stdout.write(`${raw}\n`);
            }
        }
    }

    if ((result.status ?? 1) !== 0) {
        fail(`${layer.label} failed`);
        process.exit(result.status ?? 1);
    }
}

/** @param {string | null} onlyLayer */
function runBuildLayers(onlyLayer) {
    const started = Date.now();
    restoreVendorLibs();
    restoreNittsuLib();
    ensurePlatformStaticLib();
    syncCodegen();

    if (onlyLayer) {
        runLayer(/** @type {any} */ (onlyLayer));
        printBuildSummary(layerResults, Date.now() - started);
        return;
    }

    for (const layerId of BUILD_LAYER_ORDER) {
        runLayer(layerId);
    }
    printBuildSummary(layerResults, Date.now() - started);
}

const argLayer = process.argv.find((a) => a.startsWith('--layer='));
const layerFlag = process.argv.indexOf('--layer');
let onlyLayer = null;

if (argLayer) {
    onlyLayer = parseLayerId(argLayer.split('=')[1]);
} else if (layerFlag !== -1 && process.argv[layerFlag + 1]) {
    onlyLayer = parseLayerId(process.argv[layerFlag + 1]);
}

if (process.argv.includes('--layer') && onlyLayer === null && !argLayer) {
    const next = process.argv[process.argv.indexOf('--layer') + 1];
    if (next && !next.startsWith('--')) {
        onlyLayer = parseLayerId(next);
    }
}

detail('build started');
runBuildLayers(onlyLayer);

module.exports = { runBuildLayers, runLayer };
