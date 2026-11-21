// @ts-check
/// <reference types="node" />
/**
 * Build màn hình theo webapp — layer ③ (Vite/esbuild), tự đảm bảo layer ②.
 * Env: UK_WEBAPP=fn|com|at
 */
const path = require('path');
const { spawnSync } = require('child_process');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { screenModulesFor } = require('../config/webapps.cjs');
const { line, fail } = require('./lib/build-log.cjs');

const webAppId = (process.env.UK_WEBAPP || '').trim().toLowerCase();
if (!webAppId) {
    fail('UK_WEBAPP required (fn | com | at)');
    process.exit(1);
}

/** @type {NodeJS.ProcessEnv} */
const env = { ...process.env, UK_WEBAPP: webAppId };
if (!env.UK_SCREEN_MODULE && !env.UK_SCREEN_MODULES) {
    const modules = screenModulesFor(COMMON_ROOT, webAppId);
    if (modules.length > 0) {
        env.UK_SCREEN_MODULES = modules.join(',');
    }
}

/** @type {string[]} */
const layerArgs = [];
if (process.argv.includes('--force')) {
    layerArgs.push('--force');
}

line(`build-screens webapp=${webAppId} modules=${env.UK_SCREEN_MODULES || '(routing SSOT)'}`);

const script = path.join(COMMON_ROOT, 'build/cli/layers/layer-03-screens.cjs');
const result = spawnSync(process.execPath, [script, ...layerArgs], {
    stdio: 'inherit',
    cwd: COMMON_ROOT,
    env,
});
process.exit(result.status ?? 1);
