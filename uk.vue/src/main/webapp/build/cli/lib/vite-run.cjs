// @ts-check
/// <reference types="node" />
/**
 * Khởi chạy Vite dev — build một lần (sync) hoặc server HMR (spawn).
 * Ý nghĩa: mỗi webapp có Vite riêng; gateway :8085 gom URL cho browser.
 */
const fs = require('fs');
const { spawnHidden, spawnSyncHidden } = require('./spawn-hidden.cjs');
const { resolveProjectNode } = require('../resolve-project-node.cjs');
const { defaultDevPortFor, defaultDevPortForWebApp } = require('../../screen-discovery/discover-screen-modules.cjs');
const {
    COMMON_ROOT,
    DEV_PROXY_PORT,
    SPRING_PORT,
    VITE_BIN,
    VITE_CONFIG,
    REGISTER_TSCONFIG_PATHS,
} = require('./paths.cjs');
const { resolveDevChildSpawnOptions } = require('./fe-stack-stdio.cjs');

function requireNode() {
    const nodeExe = resolveProjectNode();
    if (!nodeExe) {
        console.error('[uk.fn] Cần Node 18+. Chạy: npm run node:install');
        process.exit(1);
    }
    if (!fs.existsSync(VITE_BIN)) {
        console.error('[uk.fn] Thiếu dependencies. Chạy npm install trong common/.');
        process.exit(1);
    }
    return nodeExe;
}

/**
 * @param {string} modulePath
 * @param {string[]} [viteArgs]
 * @param {NodeJS.ProcessEnv} [extraEnv]
 */
function runViteSync(modulePath, viteArgs = [], extraEnv = {}) {
    const nodeExe = requireNode();
    return spawnSyncHidden(nodeExe, ['-r', REGISTER_TSCONFIG_PATHS, VITE_BIN, '--config', VITE_CONFIG, ...viteArgs], {
        stdio: 'inherit',
        cwd: COMMON_ROOT,
        env: {
            ...process.env,
            SCREEN_MODULE: modulePath,
            SPRING_DEV_PORT: String(SPRING_PORT),
            DEV_PROXY_PORT: String(DEV_PROXY_PORT),
            ...extraEnv,
        },
    });
}

/** Vite dev — giảm noise log khi Gradle/CI đã bật UK_QUIET_STARTUP. */
function viteDevCliArgs() {
    if (process.env.UK_QUIET_STARTUP === '1' && process.env.UK_BUILD_VERBOSE !== '1') {
        return ['--logLevel', 'error'];
    }
    return [];
}

/**
 * [Module] Vite theo đường dẫn màn — dùng npm start một module đơn lẻ.
 */
function spawnViteDev(modulePath, extraEnv = {}) {
    const nodeExe = requireNode();
    return spawnHidden(nodeExe, ['-r', REGISTER_TSCONFIG_PATHS, VITE_BIN, '--config', VITE_CONFIG, ...viteDevCliArgs()], {
        cwd: COMMON_ROOT,
        ...resolveDevChildSpawnOptions(`vite-${modulePath.replace(/[/\\]/g, '-')}`),
        env: {
            ...process.env,
            SCREEN_MODULE: modulePath,
            SCREEN_VITE_PORT: String(defaultDevPortFor(modulePath)),
            SPRING_DEV_PORT: String(SPRING_PORT),
            DEV_PROXY_PORT: String(DEV_PROXY_PORT),
            ...extraEnv,
        },
    });
}

/**
 * [Webapp] Vite theo fn/com/at — start-with-be gọi hàm này cho dev stack đa webapp.
 */
function spawnViteDevForWebApp(webAppId, extraEnv = {}) {
    const nodeExe = requireNode();
    return spawnHidden(nodeExe, ['-r', REGISTER_TSCONFIG_PATHS, VITE_BIN, '--config', VITE_CONFIG, ...viteDevCliArgs()], {
        cwd: COMMON_ROOT,
        ...resolveDevChildSpawnOptions(`vite-${webAppId}`),
        env: {
            ...process.env,
            UK_WEBAPP: webAppId,
            UK_VITE_WEBAPP: '1',
            SCREEN_VITE_PORT: String(defaultDevPortForWebApp(webAppId)),
            SPRING_DEV_PORT: String(SPRING_PORT),
            DEV_PROXY_PORT: String(DEV_PROXY_PORT),
            ...extraEnv,
        },
    });
}

module.exports = { runViteSync, spawnViteDev, spawnViteDevForWebApp };
