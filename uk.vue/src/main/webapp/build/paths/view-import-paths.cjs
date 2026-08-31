// @ts-check
/**
 * SSOT alias @view/{modulePath}/{screenId}/ — product view (com, fn, at).
 * Vite alias + tsconfig paths + verify import.
 */
const fs = require('fs');
const path = require('path');
const { listWebappRoots } = require('../config/webapps.cjs');
const { discoverModules, discoverScreens } = require('../screen-discovery/discover-screen-modules.cjs');

/** @typedef {{ screenPath: string, screenRoot: string, webAppId: string }} ViewScreenEntry */

/**
 * @param {string} commonRoot
 * @returns {ViewScreenEntry[]}
 */
function discoverAllViewScreens(commonRoot) {
    /** @type {ViewScreenEntry[]} */
    const screens = [];

    for (const entry of listWebappRoots(commonRoot, { vueOnly: true, webAppId: 'all' })) {
        const viewRoot = path.join(entry.webappRoot, 'view');
        if (!fs.existsSync(viewRoot)) {
            continue;
        }
        for (const modulePath of discoverModules(entry.webappRoot)) {
            const moduleRoot = path.join(viewRoot, modulePath);
            for (const screenId of discoverScreens(moduleRoot, modulePath)) {
                screens.push({
                    screenPath: `${modulePath}/${screenId}`.replace(/\\/g, '/'),
                    screenRoot: path.join(moduleRoot, screenId),
                    webAppId: entry.webAppId,
                });
            }
        }
    }

    return screens.sort((a, b) => a.screenPath.localeCompare(b.screenPath));
}

/**
 * @param {string} commonRoot
 * @returns {Record<string, string[]>}
 */
function createViewScreenTsPaths(commonRoot) {
    /** @type {Record<string, string[]>} */
    const paths = {};

    for (const screen of discoverAllViewScreens(commonRoot)) {
        const rel = path.relative(commonRoot, screen.screenRoot).replace(/\\/g, '/');
        paths[`@view/${screen.screenPath}/*`] = [`${rel}/*`];
        paths[`@view/${screen.screenPath}`] = [rel];
    }

    return paths;
}

/**
 * @param {string} commonRoot
 * @returns {{ find: string, replacement: string }[]}
 */
function createViewScreenViteAliases(commonRoot) {
    return discoverAllViewScreens(commonRoot)
        .sort((a, b) => b.screenPath.length - a.screenPath.length)
        .map((screen) => ({
            find: `@view/${screen.screenPath}`,
            replacement: `${screen.screenRoot.replace(/\\/g, '/')}/`,
        }));
}

/** @param {string} dir */
function isScreenRootDir(dir) {
    if (!fs.existsSync(dir)) {
        return false;
    }
    const entries = fs.readdirSync(dir);
    return entries.includes('index.vue') && entries.some((name) => name.endsWith('.vm.ts'));
}

/**
 * @param {string} absDir
 * @returns {{ screenPath: string, screenRoot: string } | null}
 */
function findScreenRootFromDir(absDir) {
    let current = path.normalize(absDir);
    const viewSep = `${path.sep}view${path.sep}`;

    while (current.includes(viewSep)) {
        if (isScreenRootDir(current)) {
            const viewIdx = current.indexOf(viewSep);
            const screenPath = current.slice(viewIdx + viewSep.length).replace(/\\/g, '/');
            return { screenPath, screenRoot: current };
        }
        const parent = path.dirname(current);
        if (parent === current) {
            break;
        }
        current = parent;
    }

    return null;
}

/**
 * @param {string} importSpec
 * @returns {boolean}
 */
function isSameDirImport(importSpec) {
    return /^\.\/[^/]+$/.test(importSpec);
}

/**
 * @param {string} fromFile
 * @param {string} importSpec
 * @returns {string}
 */
function toViewImport(fromFile, importSpec) {
    if (!importSpec.startsWith('.')) {
        return importSpec;
    }
    if (isSameDirImport(importSpec)) {
        return importSpec;
    }

    const absTarget = path.normalize(path.join(path.dirname(fromFile), importSpec));
    const probeDir = fs.existsSync(absTarget) && fs.statSync(absTarget).isFile()
        ? path.dirname(absTarget)
        : absTarget;
    const screen = findScreenRootFromDir(probeDir);
    if (!screen) {
        throw new Error(`Cannot resolve @view import from ${fromFile}: ${importSpec}`);
    }

    const relWithinScreen = path.relative(screen.screenRoot, absTarget).replace(/\\/g, '/');
    return `@view/${screen.screenPath}/${relWithinScreen}`;
}

/** Platform imports — product view chỉ dùng các bare module này + @view/ */
const PLATFORM_IMPORTS = new Set(['vue', '@common/screen', 'nts.uk.vue.web']);

/**
 * @param {string} spec
 * @returns {boolean}
 */
function isAllowedProductImport(spec) {
    if (PLATFORM_IMPORTS.has(spec)) {
        return true;
    }
    if (spec.startsWith('@view/')) {
        return true;
    }
    if (isSameDirImport(spec)) {
        return true;
    }
    if (spec.startsWith('vue/')) {
        return true;
    }
    return false;
}

const IMPORT_FROM_RE = /(?:import\s+(?:type\s+)?(?:[^'"]+\s+from\s+)?|export\s+(?:type\s+)?(?:\*|\{[^}]+\})\s+from\s+)['"]([^'"]+)['"]/g;
const STYLE_SRC_RE = /(<style\s+[^>]*\ssrc=["'])([^"']+)(["'])/g;

module.exports = {
    discoverAllViewScreens,
    createViewScreenTsPaths,
    createViewScreenViteAliases,
    findScreenRootFromDir,
    isSameDirImport,
    toViewImport,
    isAllowedProductImport,
    PLATFORM_IMPORTS,
    IMPORT_FROM_RE,
    STYLE_SRC_RE,
};
