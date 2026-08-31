// @ts-check
/// <reference types="node" />
/** Hằng số path + port — SSOT: ports.json + uk.vue/webapps.manifest.json */
const fs = require('fs');
const path = require('path');

const TOOLS_DIR = path.join(__dirname, '..');
/** @deprecated use TOOLS_DIR */
const SCRIPTS_DIR = TOOLS_DIR;
const COMMON_ROOT = path.join(TOOLS_DIR, '../..');
const IS_WIN = process.platform === 'win32';

const {
    monorepoRootFromCommonRoot,
    resolveWebAppId,
    webappRootForApp,
} = require('../../config/webapps.cjs');

const MONOREPO_ROOT = monorepoRootFromCommonRoot(COMMON_ROOT);
/** FE hub module uk.vue */
const PROJECT_ROOT = path.resolve(COMMON_ROOT, '../../..');

const PORTS_JSON = path.join(COMMON_ROOT, 'build/config/ports.json');
/** @type {{ environments: Record<string, { springPort: number, gatewayPort?: number | null, viteBasePort?: number | null }> }} */
const PORTS = JSON.parse(fs.readFileSync(PORTS_JSON, 'utf8'));

const LOCAL_APP_PORT = PORTS.environments.local.springPort;
const DEV_API_PORT = PORTS.environments.dev.springPort;
const DEV_GATEWAY_PORT = PORTS.environments.dev.gatewayPort;
const PROD_APP_PORT = PORTS.environments.prod.springPort;
const VITE_DEV_BASE_PORT = PORTS.environments.dev.viteBasePort ?? 5200;

/**
 * IPv4 loopback — SSOT bind / probe / browser URL.
 * `localhost` trên Windows resolve `::1` trước (DNS ~2s) rồi hang nếu server chỉ listen IPv4.
 */
const DEV_HOST = process.env.UK_DEV_HOST || '127.0.0.1';

/** @param {number} port */
function devBaseUrl(port) {
    return `http://${DEV_HOST}:${port}`;
}

/**
 * http.get / http.request options — luôn IPv4, không DNS localhost.
 * @param {number} port
 * @param {string} [path]
 * @param {Record<string, unknown>} [extra]
 */
function loopbackHttpOptions(port, path = '/', extra = {}) {
    return {
        timeout: 3000,
        ...extra,
        host: DEV_HOST,
        port,
        path,
        family: 4,
    };
}

/** @deprecated use DEV_API_PORT */
const SPRING_PORT = DEV_API_PORT;
/** @deprecated use DEV_GATEWAY_PORT */
const DEV_PROXY_PORT = DEV_GATEWAY_PORT;
/** @deprecated Vite dùng defaultDevPortFor(module) — 5200+ */
const VITE_DEV_PORT = VITE_DEV_BASE_PORT;

const VITE_CONFIG = path.join(COMMON_ROOT, 'build/vite-config/vite-screen-config.ts');
const VITE_BIN = path.join(COMMON_ROOT, 'node_modules/vite/bin/vite.js');
/** tsconfig path alias (@/*) — cho require sau khi bundle Vite config */
const REGISTER_TSCONFIG_PATHS = path.join(TOOLS_DIR, 'register-tsconfig-paths.cjs');

function activeWebAppId() {
    return resolveWebAppId(COMMON_ROOT);
}

function activeWebappRoot() {
    return webappRootForApp(COMMON_ROOT, activeWebAppId());
}

module.exports = {
    COMMON_ROOT,
    PROJECT_ROOT,
    MONOREPO_ROOT,
    TOOLS_DIR,
    SCRIPTS_DIR,
    IS_WIN,
    PORTS_JSON,
    PORTS,
    LOCAL_APP_PORT,
    DEV_API_PORT,
    DEV_GATEWAY_PORT,
    PROD_APP_PORT,
    VITE_DEV_BASE_PORT,
    DEV_HOST,
    loopbackHttpOptions,
    devBaseUrl,
    SPRING_PORT,
    DEV_PROXY_PORT,
    VITE_DEV_PORT,
    VITE_CONFIG,
    VITE_BIN,
    REGISTER_TSCONFIG_PATHS,
    activeWebAppId,
    activeWebappRoot,
};
