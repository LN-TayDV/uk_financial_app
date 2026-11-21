// @ts-check
/// <reference types="node" />
/**
 * Build một module màn hình (ffr/001, demo/001, …).
 * Usage: node build-screen-module.cjs ffr/001
 * Env: UK_SCREEN_MODULE, FORCE_SCREEN_BUILD
 */
const path = require('path');
const { spawnSync } = require('child_process');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { findModuleRef } = require('./lib/modules.cjs');
const { normalizeModulePath } = require('../screen-discovery/discover-screen-modules.cjs');
const { line, fail } = require('./lib/build-log.cjs');

const raw = (process.argv[2] || process.env.UK_SCREEN_MODULE || '').trim();
if (!raw) {
    fail('module path required — e.g. ffr/001');
    process.exit(1);
}

const modulePath = normalizeModulePath(raw);
const ref = findModuleRef(COMMON_ROOT, modulePath);
if (!ref) {
    fail(`not a screen module: ${modulePath}`);
    fail('run: npm run uk -- list --app all');
    process.exit(1);
}

/** @type {string[]} */
const layerArgs = [];
if (process.argv.includes('--force')) {
    layerArgs.push('--force');
}

line(`build-screen-module [${ref.webAppId}] ${modulePath}`);

const script = path.join(COMMON_ROOT, 'build/cli/layers/layer-03-screens.cjs');
const env = {
    ...process.env,
    UK_WEBAPP: ref.webAppId,
    UK_SCREEN_MODULE: modulePath,
};

const result = spawnSync(process.execPath, [script, ...layerArgs], {
    stdio: 'inherit',
    cwd: COMMON_ROOT,
    env,
});
process.exit(result.status ?? 1);
