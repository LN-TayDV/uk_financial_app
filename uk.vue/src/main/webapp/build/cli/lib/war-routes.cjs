// @ts-check
/// <reference types="node" />
/** WAR stack — routes cho dev-proxy (local profile, không Vite) */
const fs = require('fs');
const path = require('path');
const { viewBaseFor } = require('../../screen-discovery/discover-screen-modules.cjs');
const { springPortFor } = require('../../config/webapp-ports.cjs');

/**
 * @param {string} manifestPath
 * @returns {{ modulePath: string, webAppId: string, vitePort: number, viewBase: string }[]}
 */
function buildWarRoutesFromManifest(manifestPath) {
    const root = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    /** @type {{ modulePath: string, webAppId: string, vitePort: number, viewBase: string }[]} */
    const routes = [];
    for (const product of root.products || []) {
        const backendPort = springPortFor(product.webAppId, 'local');
        const screens = product.screenModules?.length ? product.screenModules : [''];
        for (const modulePath of screens) {
            routes.push({
                modulePath: modulePath || product.webAppId,
                webAppId: product.webAppId,
                vitePort: backendPort,
                viewBase: modulePath
                    ? viewBaseFor(modulePath, product.webAppId)
                    : `/${product.appName}/`,
            });
        }
    }
    return routes;
}

module.exports = {
    buildWarRoutesFromManifest,
};
