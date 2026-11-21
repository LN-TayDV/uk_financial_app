// @ts-check
/**
 * 3 層ビルド判定 — 純粋関数（unit test 用）
 */

/**
 * 1 層を再ビルドするか（mtime ベース）
 * @param {{
 *   force?: boolean,
 *   outputMtimes: number[],
 *   sourceMtime: number,
 * }} input
 */
function evaluateLayerBuildNeed(input) {
    const { force = false, outputMtimes, sourceMtime } = input;
    if (force) {
        return true;
    }
    if (!outputMtimes.length || outputMtimes.some((m) => m === 0)) {
        return true;
    }
    const distMtime = Math.max(...outputMtimes);
    return sourceMtime > distMtime;
}

/**
 * runtime 層 — UI 層の出力が新しければ再ビルド
 * @param {{
 *   force?: boolean,
 *   bundleMtimes: number[],
 *   uiSourceMtime: number,
 *   runtimeSourceMtime: number,
 *   uiDistMtime?: number,
 * }} input
 */
function evaluateRuntimeLayerBuildNeed(input) {
    const {
        force = false,
        bundleMtimes,
        uiSourceMtime,
        runtimeSourceMtime,
        uiDistMtime = 0,
    } = input;
    const sourceMtime = Math.max(uiSourceMtime, runtimeSourceMtime, uiDistMtime);
    return evaluateLayerBuildNeed({
        force,
        outputMtimes: bundleMtimes,
        sourceMtime,
    });
}

module.exports = {
    evaluateLayerBuildNeed,
    evaluateRuntimeLayerBuildNeed,
};
