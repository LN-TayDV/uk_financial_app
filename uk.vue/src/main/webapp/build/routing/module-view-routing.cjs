// @ts-check
/// <reference types="node" />
/**
 * Cross-routing theo modulePath â€” gateway / Vite / legacy /view/...
 */
const { WEB_APP_NAME } = require('../paths/app-config.cjs');
const { viewBaseFor } = require('../screen-discovery/discover-screen-modules.cjs');

/**
 * @typedef {{
 *   webAppId: string | null,
 *   appName: string | null,
 *   modulePath: string,
 *   screenId: string | null,
 *   viewBase: string,
 * }} ModuleViewPath
 */

/** @param {string} rest @param {string | null} webAppId @param {string | null} appName */
function parseViewSegments(rest, webAppId, appName) {
    const segments = rest.split('/').filter(Boolean);
    if (segments.length < 2) {
        return null;
    }
    const modulePath = `${segments[0]}/${segments[1]}`;
    const screenId = segments[2] || null;
    const viewBase = appName
        ? viewBaseFor(modulePath, webAppId || undefined)
        : `/view/${modulePath}/`;
    return {
        webAppId,
        appName,
        modulePath,
        screenId,
        viewBase,
    };
}

/**
 * @param {string} pathOnly
 * @returns {ModuleViewPath | null}
 */
function parseModuleViewPath(pathOnly) {
    const norm = pathOnly.split('?')[0].split('#')[0];

    for (const [webAppId, appName] of Object.entries(WEB_APP_NAME)) {
        const prefix = `/${appName}/view/`;
        if (norm.startsWith(prefix)) {
            return parseViewSegments(norm.slice(prefix.length), webAppId, appName);
        }
    }

    if (norm.startsWith('/view/')) {
        return parseViewSegments(norm.slice('/view/'.length), null, null);
    }

    return null;
}

/**
 * @param {string} pathOnly
 * @param {Array<{ modulePath: string, webAppId?: string, vitePort: number, viewBase: string }>} routes
 */
function findRouteForPath(pathOnly, routes) {
    const parsed = parseModuleViewPath(pathOnly);
    if (!parsed) {
        return null;
    }

    const exact = routes.find((route) => {
        if (route.modulePath !== parsed.modulePath) {
            return false;
        }
        if (parsed.webAppId && route.webAppId && route.webAppId !== parsed.webAppId) {
            return false;
        }
        return true;
    });
    if (exact) {
        return { route: exact, parsed };
    }

    const byModule = routes.find((route) => route.modulePath === parsed.modulePath);
    return byModule ? { route: byModule, parsed } : null;
}

/**
 * @param {string} pathOnly
 * @param {Array<{ modulePath: string, webAppId?: string, vitePort: number, viewBase: string }>} routes
 */
function resolveVitePortForModulePath(pathOnly, routes) {
    const match = findRouteForPath(pathOnly, routes);
    return match?.route.vitePort ?? null;
}

/** modulePath key â€” ffr/001 â†’ ffr-001 */
function modulePathKey(modulePath) {
    return modulePath.replace(/\\/g, '/').replace(/\//g, '-');
}

/** dev HTML URL path (hub plugin phá»¥c vá»¥) */
function generatedHtmlWebPath(modulePath, screenId) {
    const key = modulePathKey(modulePath);
    return `/common/runtime/.generated/${key}/${screenId}/index.html`;
}

module.exports = {
    parseModuleViewPath,
    findRouteForPath,
    resolveVitePortForModulePath,
    modulePathKey,
    generatedHtmlWebPath,
    viewBaseFor,
};

