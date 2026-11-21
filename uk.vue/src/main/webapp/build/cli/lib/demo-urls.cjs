// @ts-check
/// <reference types="node" />
/** URL demo màn hình dev — gateway :8085 */
const { DEV_PROXY_PORT, devBaseUrl } = require('./paths.cjs');
const { WEB_APP_NAME } = require('../../paths/app-config.cjs');

/** Màn hình mặc định khi `npm run uk -- start-demo` */
const DEFAULT_DEMO_SCREENS = [
    { webAppId: 'fn', modulePath: 'home/001', screenId: 'a', label: 'Trung tâm điều hành (FN)' },
];

/**
 * @param {{ webAppId: string, modulePath: string, screenId?: string }} entry
 * @param {number} [gatewayPort]
 */
function demoScreenUrl(entry, gatewayPort = DEV_PROXY_PORT) {
    const appName = WEB_APP_NAME[entry.webAppId];
    if (!appName) {
        throw new Error(`Unknown webAppId: ${entry.webAppId}`);
    }
    const screenId = entry.screenId || 'a';
    const path = `/${appName}/view/${entry.modulePath}/${screenId}/`;
    return `${devBaseUrl(gatewayPort)}${path}`;
}

/** @param {number} [gatewayPort] */
function listDefaultDemoUrls(gatewayPort) {
    return DEFAULT_DEMO_SCREENS.map((entry) => ({
        ...entry,
        url: demoScreenUrl(entry, gatewayPort),
    }));
}

module.exports = {
    DEFAULT_DEMO_SCREENS,
    demoScreenUrl,
    listDefaultDemoUrls,
};
