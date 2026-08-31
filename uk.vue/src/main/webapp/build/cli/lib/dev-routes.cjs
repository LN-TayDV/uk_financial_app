// @ts-check
/// <reference types="node" />
/** dev URL / port — webAppId-aware (demo→com, ffr→fn) */
const { defaultDevPortFor, defaultDevPortForWebApp, viewBaseFor } = require('../../screen-discovery/discover-screen-modules.cjs');
const { webApiBaseFor } = require('../../screen-discovery/discover-screen-modules.cjs');

/**
 * @param {string} webappRoot @deprecated — dùng moduleRefs
 * @param {string[]} modulePaths
 * @param {number} [fixedVitePort]
 */
function buildDevRoutes(webappRoot, modulePaths, fixedVitePort) {
    void webappRoot;
    return modulePaths.map((modulePath) => ({
        modulePath,
        webAppId: 'fn',
        vitePort: fixedVitePort ?? defaultDevPortFor(modulePath),
        viewBase: viewBaseFor(modulePath, 'fn'),
    }));
}

/**
 * @param {Array<{ webAppId: string, modulePath: string }>} moduleRefs
 * @param {number} [fixedVitePort]
 */
function buildDevRoutesFromRefs(moduleRefs, fixedVitePort) {
    return moduleRefs.map((ref) => ({
        modulePath: ref.modulePath,
        webAppId: ref.webAppId,
        vitePort: fixedVitePort ?? defaultDevPortForWebApp(ref.webAppId),
        viewBase: viewBaseFor(ref.modulePath, ref.webAppId),
    }));
}

module.exports = {
    defaultDevPortFor,
    defaultDevPortForWebApp,
    viewBaseFor,
    webApiBaseFor,
    buildDevRoutes,
    buildDevRoutesFromRefs,
};
