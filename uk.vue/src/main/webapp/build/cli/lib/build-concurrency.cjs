// @ts-check
/// <reference types="node" />
/**
 * Song song build layer-③ — SCREEN_BUILD_CONCURRENCY (Gradle feBuildConcurrency) hoặc mặc định 2
 */
const os = require('os');

const DEFAULT = 2;
const DEFAULT_MAX = 8;

/**
 * @returns {number}
 */
function resolveScreenBuildConcurrency() {
    const raw = Number(process.env.SCREEN_BUILD_CONCURRENCY);
    if (Number.isFinite(raw) && raw > 0) {
        return Math.min(DEFAULT_MAX, Math.floor(raw));
    }
    const cpus = os.cpus()?.length ?? 4;
    return Math.min(DEFAULT_MAX, Math.max(1, Math.min(DEFAULT, cpus - 1)));
}

module.exports = { resolveScreenBuildConcurrency };
