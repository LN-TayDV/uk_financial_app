// @ts-check
/// <reference types="node" />
/**
 * INFRA — khám phá cấu trúc thư mục view/ (modulePath, screenId, dev port).
 *
 * Quét folder: webapp/view/{module}/{screen}/index.vue + {moduleKey}.{screenId}.vm.ts
 * Khác với parse-screen-bean.cjs (parse metadata @Bean) — hai bước nên gộp một pass khi tối ưu sync.
 *
 * discoverHtmlScreens: có thể thay bằng ROUTING_GRAPH.filter(e => e.navigable) sau sync
 * thay vì re-parse từng *.vm.ts.
 */
const fs = require('fs');
const path = require('path');
const { WEB_APP_NAME, DEFAULT_WEB_APP_ID, webAppName, webApiBaseFor: webApiBaseFromAppConfig } = require('../paths/app-config.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const { listWebappRoots, resolveWebAppId } = require('../config/webapps.cjs');
const WEBAPP_VIEW_DIR = 'view';
const SCREEN_VIEW_FILE = 'index.vue';
const RESERVED_DIRS = new Set(['assets', 'node_modules', 'src']);
const DEFAULT_SCREEN_MODULE = 'ffr/001';

function webappViewRoot(webappRoot) {
    return path.join(webappRoot, WEBAPP_VIEW_DIR);
}

function moduleSourceRoot(webappRoot, modulePath) {
    const normalized = normalizeModulePath(modulePath);
    return path.join(webappViewRoot(webappRoot), normalized);
}

function moduleKeyFromPath(modulePath) {
    return modulePath.replace(/\\/g, '/').replace(/\//g, '');
}

function screenMainFile(modulePath, screenId) {
    return screenModelFile(modulePath, screenId);
}

function screenViewFile() {
    return SCREEN_VIEW_FILE;
}

function screenModelFile(modulePath, screenId) {
    return `${moduleKeyFromPath(modulePath)}.${screenId}.vm.ts`;
}

function screenStyleFile(modulePath, screenId) {
    return `${moduleKeyFromPath(modulePath)}.${screenId}.style.css`;
}

/** @deprecated tên cũ */
function screenVmFile(modulePath, screenId) {
    return `${moduleKeyFromPath(modulePath)}.${screenId}.vm.vue`;
}

function isValidScreenDir(moduleRoot, modulePath, screenId) {
    const screenDir = path.join(moduleRoot, screenId);
    const indexVue = path.join(screenDir, SCREEN_VIEW_FILE);
    const vmPath = path.join(screenDir, screenModelFile(modulePath, screenId));
    if (!fs.existsSync(indexVue)) return false;
    if (!fs.existsSync(vmPath)) return false;
    return true;
}

function discoverScreens(moduleRoot, modulePath) {
    if (!fs.existsSync(moduleRoot)) return [];
    return fs.readdirSync(moduleRoot, { withFileTypes: true })
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .filter((n) => !RESERVED_DIRS.has(n) && !n.startsWith('.'))
        .filter((screenId) => isValidScreenDir(moduleRoot, modulePath, screenId))
        .sort();
}

/** Màn có HTML entry — loại registerOnly (modal chỉ chunk JS) */
function discoverHtmlScreens(moduleRoot, modulePath) {
    const { parseBeanScreen } = require('../codegen/parse-screen-bean.cjs');
    return discoverScreens(moduleRoot, modulePath).filter((screenId) => {
        const vmPath = path.join(moduleRoot, screenId, screenModelFile(modulePath, screenId));
        const parsed = parseBeanScreen(fs.readFileSync(vmPath, 'utf8'));
        return !parsed?.registerOnly;
    });
}

function isModuleRoot(dirPath, modulePath) {
    if (!fs.existsSync(dirPath)) return false;
    return discoverScreens(dirPath, modulePath).length > 0;
}

function discoverModules(webappRoot) {
    const viewRoot = webappViewRoot(webappRoot);
    if (!fs.existsSync(viewRoot)) return [];

    const modules = [];
    const walk = (currentAbs, relParts) => {
        const rel = relParts.join('/');
        if (rel && isModuleRoot(currentAbs, rel)) {
            modules.push(rel);
            return;
        }
        for (const entry of fs.readdirSync(currentAbs, { withFileTypes: true })) {
            if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name === 'assets') continue;
            walk(path.join(currentAbs, entry.name), [...relParts, entry.name]);
        }
    };
    walk(viewRoot, []);
    return modules.sort();
}

function normalizeModulePath(modulePath) {
    return modulePath.replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
}

function assertModuleExists(webappRoot, modulePath) {
    const normalized = normalizeModulePath(modulePath);
    const moduleRoot = moduleSourceRoot(webappRoot, normalized);
    if (!isModuleRoot(moduleRoot, normalized)) {
        throw new Error(
            `Not a screen module: ${normalized} (expected webapp/view/${normalized}/{screenId}/index.vue + *.vm.ts)`,
        );
    }
    return normalized;
}

function defaultDevPortFor(modulePath, basePort = 5200) {
    let hash = 0;
    for (const char of modulePath) {
        hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    }
    return basePort + (hash % 800);
}

/** Dev stack — một Vite port / webapp (fn: ffr/001 + ffr/003 chung port) */
function defaultDevPortForWebApp(webAppId, basePort = 5200) {
    const id = (webAppId || 'fn').trim().toLowerCase();
    let hash = 0;
    for (const char of id) {
        hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    }
    return basePort + (hash % 800);
}

function getWebappRoot(commonRoot) {
    const root = commonRoot || COMMON_ROOT;
    const webAppId = resolveWebAppId(root);
    return webappRootForActiveApp(root, webAppId);
}

function webappRootForActiveApp(commonRoot, webAppId) {
    const { webappRootForApp } = require('../config/webapps.cjs');
    return webappRootForApp(commonRoot, webAppId);
}

/** UK_WEBAPP 明示時はそれ、否则 modulePath から webapp を解決 */
function resolveWebAppIdForModule(commonRoot, modulePath) {
    const root = commonRoot || COMMON_ROOT;
    const envId = (process.env.UK_WEBAPP || '').trim().toLowerCase();
    if (envId && envId !== 'all') {
        return resolveWebAppId(root, envId);
    }
    if (modulePath) {
        const normalized = normalizeModulePath(modulePath);
        const refs = discoverAllModuleRefs(root, { webAppId: 'all' });
        const match = refs.find((r) => r.modulePath === normalized);
        if (match) {
            return match.webAppId;
        }
    }
    return resolveWebAppId(root);
}

function getWebappRootForModule(commonRoot, modulePath) {
    const root = commonRoot || COMMON_ROOT;
    return webappRootForActiveApp(root, resolveWebAppIdForModule(root, modulePath));
}

/**
 * @param {string} [commonRoot]
 * @param {{ webAppId?: string }} [options]
 * @returns {Array<{ webAppId: string, modulePath: string, webappRoot: string }>}
 */
function discoverAllModuleRefs(commonRoot, options = {}) {
    const root = commonRoot || COMMON_ROOT;
    const filterId = options.webAppId || resolveWebAppId(root);
    const refs = [];
    for (const entry of listWebappRoots(root, { vueOnly: true, webAppId: filterId })) {
        for (const modulePath of discoverModules(entry.webappRoot)) {
            refs.push({
                webAppId: entry.webAppId,
                modulePath,
                webappRoot: entry.webappRoot,
            });
        }
    }
    return refs;
}

function viewBaseFor(modulePath, appId) {
    const normalized = normalizeModulePath(modulePath);
    return `/${webAppName(appId)}/view/${normalized}/`;
}

function webApiBaseFor() {
    return `${webApiBaseFromAppConfig()}/`;
}

module.exports = {
    WEB_APP_NAME,
    DEFAULT_WEB_APP_ID,
    webAppName,
    DEFAULT_SCREEN_MODULE,
    WEBAPP_VIEW_DIR,
    SCREEN_VIEW_FILE,
    webappViewRoot,
    moduleSourceRoot,
    moduleKeyFromPath,
    screenMainFile,
    screenViewFile,
    screenModelFile,
    screenStyleFile,
    screenVmFile,
    discoverScreens,
    discoverHtmlScreens,
    isModuleRoot,
    discoverModules,
    normalizeModulePath,
    assertModuleExists,
    defaultDevPortFor,
    defaultDevPortForWebApp,
    getWebappRoot,
    getWebappRootForModule,
    resolveWebAppIdForModule,
    discoverAllModuleRefs,
    webappRootForActiveApp,
    viewBaseFor,
    webApiBaseFor,
};
