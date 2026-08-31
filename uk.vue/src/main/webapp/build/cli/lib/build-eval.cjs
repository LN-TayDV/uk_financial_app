// @ts-check
/**
 * Build 判定 — 純粋関数（unit test 用）
 */

/**
 * 1 モジュールを再ビルドするか
 * @param {{
 *   force?: boolean,
 *   distMtime: number,
 *   sourceMtime: number,
 *   commonMtime: number,
 *   commonChanged?: boolean,
 * }} input
 */
function evaluateModuleBuildNeed(input) {
    const {
        force = false,
        distMtime,
        sourceMtime,
        commonMtime,
        commonChanged,
    } = input;
    const resolvedCommonChanged = commonChanged ?? (distMtime > 0 && commonMtime > distMtime);
    if (force) {
        return true;
    }
    if (distMtime === 0) {
        return true;
    }
    if (sourceMtime > distMtime) {
        return true;
    }
    if (resolvedCommonChanged && commonMtime > distMtime) {
        return true;
    }
    return false;
}

/**
 * manifest 一致時に全モジュール skip 可能か
 * @param {{
 *   force?: boolean,
 *   manifest: { version?: number, commonMtime?: number, viewMtime?: number, uiMtime?: number } | null,
 *   commonMtime: number,
 *   viewMtime: number,
 *   uiMtime: number,
 *   modulesDistReady: boolean,
 * }} input
 */
function evaluateFastSkipAll(input) {
    const {
        force = false,
        manifest,
        commonMtime,
        viewMtime,
        uiMtime,
        modulesDistReady,
    } = input;
    if (force) {
        return false;
    }
    if (!manifest || manifest.version !== 1) {
        return false;
    }
    if (manifest.commonMtime !== commonMtime) {
        return false;
    }
    if (manifest.viewMtime !== viewMtime || manifest.uiMtime !== uiMtime) {
        return false;
    }
    if (!modulesDistReady) {
        return false;
    }
    return true;
}

module.exports = { evaluateModuleBuildNeed, evaluateFastSkipAll };
