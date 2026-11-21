// @ts-check
/// <reference types="node" />
/** Artefact kiểm tra S6 — base-lite.css + common.bundle (L3 lite) */
const { spawnSync } = require('child_process');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');

const scriptsDir = path.join(COMMON_ROOT, 'build/cli');

function run(script, extraEnv = {}) {
    const result = spawnSync(process.execPath, [path.join(scriptsDir, script)], {
        stdio: 'inherit',
        cwd: COMMON_ROOT,
        env: { ...process.env, ...extraEnv },
    });
    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}

run('build-base-lite.cjs');
run('layers/layer-02-runtime.cjs', { HR_L3_LITE: '1', FORCE_BUILD_LIB: '1' });
console.log('[build-s6] OK — base-lite.css + common.bundle (L3 lite)');
