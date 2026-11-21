'use strict';

/**
 * Monorepo webapp registry — đọc uk.vue/webapps.manifest.json (FE hub).
 */
const fs = require('fs');
const path = require('path');

const MANIFEST_NAME = 'webapps.manifest.json';

/** @typedef {{ ownerWebAppId: string, module: string, javaRelativePath?: string, programsJsonRelativePath?: string, programsManagerRelativePath?: string, programIdConstsRelativePath?: string }} ProgramsRegistryDef */
/** @typedef {{ id: string, module: string, gradleModule?: string, appName: string, viewRelativePath: string, javaRelativePath?: string, vuePipeline?: boolean, default?: boolean, contexts?: string[] }} WebAppDef */

/** @type {{ hubModule: string, hubGradleModule?: string, platform: { module: string, arcGradleModule?: string | null, backend?: string, feRelativePath: string, commonRelativePath?: string }, webapps: WebAppDef[], programsRegistry?: ProgramsRegistryDef } | null} */
let cachedManifest = null;

function monorepoRootFromCommonRoot(commonRoot) {
    return path.resolve(commonRoot, '../../../..');
}

function manifestPathFromCommonRoot(commonRoot) {
    return path.join(monorepoRootFromCommonRoot(commonRoot), 'uk.vue', MANIFEST_NAME);
}

function loadManifest(commonRoot) {
    if (cachedManifest) {
        return cachedManifest;
    }
    const manifestPath = manifestPathFromCommonRoot(commonRoot);
    if (!fs.existsSync(manifestPath)) {
        throw new Error(`[webapps] manifest not found: ${manifestPath}`);
    }
    cachedManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    return cachedManifest;
}

function resetManifestCache() {
    cachedManifest = null;
}

/** @param {string} commonRoot */
function getHubModule(commonRoot) {
    return loadManifest(commonRoot).hubModule;
}

/** @param {string} commonRoot */
function getPlatformFeRoot(commonRoot) {
    const manifest = loadManifest(commonRoot);
    const monorepo = monorepoRootFromCommonRoot(commonRoot);
    const rel = manifest.platform.feRelativePath
        || manifest.platform.commonRelativePath
        || 'src/main/webapp';
    return path.join(monorepo, manifest.platform.module, rel);
}

/** @deprecated */
function getPlatformCommonRoot(commonRoot) {
    return getPlatformFeRoot(commonRoot);
}

/** @param {string} commonRoot */
function listWebapps(commonRoot) {
    return loadManifest(commonRoot).webapps;
}

/** @param {string} commonRoot @param {string} [webAppId] */
function resolveWebAppId(commonRoot, webAppId) {
    const id = (webAppId || process.env.UK_WEBAPP || '').trim().toLowerCase();
    if (!id || id === 'all') {
        const def = listWebapps(commonRoot).find((w) => w.default);
        return def ? def.id : 'fn';
    }
    return id;
}

/** @param {string} commonRoot @param {string} webAppId */
function getWebAppDef(commonRoot, webAppId) {
    const def = listWebapps(commonRoot).find((w) => w.id === webAppId);
    if (!def) {
        throw new Error(`[webapps] unknown webAppId: ${webAppId}`);
    }
    return def;
}

/** @param {string} commonRoot @param {string} webAppId */
function moduleRoot(commonRoot, webAppId) {
    const def = getWebAppDef(commonRoot, webAppId);
    const monorepo = monorepoRootFromCommonRoot(commonRoot);
    return path.join(monorepo, def.module);
}

/** @param {string} commonRoot */
function getHubGradleModule(commonRoot) {
    const manifest = loadManifest(commonRoot);
    return manifest.hubGradleModule || manifest.hubModule;
}

/** @param {string} commonRoot @param {string} webAppId */
function gradleModuleFor(commonRoot, webAppId) {
    const def = getWebAppDef(commonRoot, webAppId);
    return def.gradleModule || def.module;
}

/** @param {string} commonRoot @param {string} webAppId — src/main/webapp */
function webappRootForApp(commonRoot, webAppId) {
    const def = getWebAppDef(commonRoot, webAppId);
    const webappRel = def.viewRelativePath.replace(/\/view\/?$/, '');
    return path.join(moduleRoot(commonRoot, webAppId), webappRel);
}

/** @param {string} commonRoot @param {string} webAppId */
function javaRootFor(commonRoot, webAppId) {
    const def = getWebAppDef(commonRoot, webAppId);
    return path.join(moduleRoot(commonRoot, webAppId), def.javaRelativePath);
}

/** @param {string} commonRoot */
function getProgramsRegistry(commonRoot) {
    const manifest = loadManifest(commonRoot);
    if (manifest.programsRegistry) {
        return manifest.programsRegistry;
    }
    const fn = getWebAppDef(commonRoot, 'fn');
    return {
        ownerWebAppId: 'fn',
        module: fn.module,
        programsJsonRelativePath: 'src/main/webapp/view/_registry/programs.json',
    };
}

/**
 * Program registry paths — JSON SSOT under fn.web (programs.json).
 * Does not require a Java source tree.
 * @param {string} commonRoot
 */
function programsRegistryJavaPaths(commonRoot) {
    const reg = getProgramsRegistry(commonRoot);
    const monorepo = monorepoRootFromCommonRoot(commonRoot);
    const moduleRoot = path.join(monorepo, reg.module);

    const jsonRel = reg.programsJsonRelativePath
        || 'src/main/webapp/view/_registry/programs.json';
    const programsJsonPath = path.join(moduleRoot, jsonRel);
    return {
        programsJsonPath,
        // Fingerprint / legacy field names point at JSON after cutover
        programsManagerPath: programsJsonPath,
        programIdConstsPath: programsJsonPath,
    };
}

/** @param {string} commonRoot @param {string} webAppId — legacy; registry luôn trên COM */
function programsManagerPathFor(commonRoot, webAppId) {
    return programsRegistryJavaPaths(commonRoot).programsManagerPath;
}

/** @param {string} commonRoot @param {string} webAppId */
function programIdConstsPathFor(commonRoot, webAppId) {
    return programsRegistryJavaPaths(commonRoot).programIdConstsPath;
}

/**
 * @param {string} commonRoot
 * @param {{ vueOnly?: boolean, webAppId?: string }} [options]
 */
function listWebappRoots(commonRoot, options = {}) {
    const filterId = options.webAppId;
    return listWebapps(commonRoot)
        .filter((w) => {
            if (filterId && filterId !== 'all' && w.id !== filterId) {
                return false;
            }
            if (options.vueOnly && !w.vuePipeline) {
                return false;
            }
            return true;
        })
        .map((w) => ({
            webAppId: w.id,
            webappRoot: webappRootForApp(commonRoot, w.id),
            module: w.module,
            appName: w.appName,
        }));
}

/**
 * @param {string} commonRoot
 * @param {string} webAppId
 * @returns {string[]}
 */
function screenModulesFor(commonRoot, webAppId) {
    const { loadRoutingCatalog } = require('../codegen/load-routing-catalog.cjs');
    const { modules } = loadRoutingCatalog(commonRoot);
    const fromGraph = modules
        .filter((m) => m.webAppId === webAppId)
        .map((m) => String(m.modulePath).replace(/\\/g, '/'));
    if (fromGraph.length > 0) {
        return fromGraph;
    }
    const { modulePathsFromPrograms } = require('../codegen/parse-programs-manager.cjs');
    const fromPrograms = modulePathsFromPrograms(commonRoot, webAppId);
    if (fromPrograms.length > 0) {
        return fromPrograms;
    }
    const { discoverModules } = require('../screen-discovery/discover-screen-modules.cjs');
    return discoverModules(webappRootForApp(commonRoot, webAppId));
}

module.exports = {
    MANIFEST_NAME,
    monorepoRootFromCommonRoot,
    manifestPathFromCommonRoot,
    loadManifest,
    resetManifestCache,
    getHubModule,
    getHubGradleModule,
    gradleModuleFor,
    getPlatformFeRoot,
    getPlatformCommonRoot,
    listWebapps,
    resolveWebAppId,
    getWebAppDef,
    moduleRoot,
    webappRootForApp,
    javaRootFor,
    getProgramsRegistry,
    programsRegistryJavaPaths,
    programsManagerPathFor,
    programIdConstsPathFor,
    listWebappRoots,
    screenModulesFor,
};
