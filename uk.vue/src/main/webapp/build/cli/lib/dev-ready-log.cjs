// @ts-check
/// <reference types="node" />
/** Log dev stack ready — URL theo từng webapp */
const { listDefaultDemoUrls } = require('./demo-urls.cjs');
const { DEV_PROXY_PORT } = require('./paths.cjs');
const { formatSec, sessionElapsedMs } = require('./dev-timer.cjs');
const { resolveActiveSpringIds } = require('./spring-dev-modules.cjs');

/** @param {number} ms */
function formatElapsed(ms) {
    return formatSec(ms);
}

/** @param {number} [gatewayPort] */
function primaryDemoUrl(gatewayPort = DEV_PROXY_PORT) {
    const active = resolveActiveSpringIds();
    const demos = listDefaultDemoUrls(gatewayPort).filter((d) => active.includes(d.webAppId));
    return (demos[0] ?? listDefaultDemoUrls(gatewayPort)[0]).url;
}

/**
 * @param {number} gatewayPort
 * @param {number} [elapsedMs]
 */
function printDevReadySummary(gatewayPort, elapsedMs = 0) {
    void gatewayPort;
    void elapsedMs;
}

module.exports = {
    printDevReadySummary,
    primaryDemoUrl,
    formatElapsed,
    sessionElapsedMs,
};
