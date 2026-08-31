// @ts-check
/**
 * Resolve build targets từ routing SSOT — module / programId / screenId / view path.
 */
const { loadRoutingCatalog } = require('../../codegen/load-routing-catalog.cjs');
const { loadAllProgramsFromJava } = require('../../codegen/parse-programs-manager.cjs');
const { normalizeViewPath, modulePathFromViewPath } = require('../../codegen/routing-path-utils.cjs');
const { discoverAllModuleRefs, normalizeModulePath } = require('../../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./paths.cjs');

/** @typedef {{ webAppId: string, modulePath: string, webappRoot: string }} ModuleRef */

function loadRoutingModulesJson(commonRoot = COMMON_ROOT) {
    const { screens, modules } = loadRoutingCatalog(commonRoot);
    return { screens, modules };
}

/** @param {string} commonRoot */
function loadRoutingBuildModules(commonRoot = COMMON_ROOT) {
    return loadRoutingModulesJson(commonRoot).modules;
}

/**
 * @param {string} commonRoot
 * @param {string} modulePath
 * @returns {ModuleRef}
 */
function requireModuleRef(commonRoot, modulePath) {
    const normalized = normalizeModulePath(modulePath);
    const refs = discoverAllModuleRefs(commonRoot, { webAppId: 'all' });
    const ref = refs.find((r) => r.modulePath === normalized);
    if (!ref) {
        throw new Error(`[routing] not a screen module: ${normalized} — run: npm run uk -- list --app all`);
    }
    // Product WAR = programs.json. Dev Vite (`uk demo`, `uk dev demo/001`) vẫn chạy @Bean
    // module không nằm trong product registry.
    return ref;
}

/**
 * @param {string} commonRoot
 * @param {string} arg — modulePath | viewPath | programId | screenId
 * @returns {ModuleRef}
 */
function resolveBuildTarget(commonRoot, arg) {
    const token = arg.trim().replace(/\\/g, '/');
    if (!token) {
        throw new Error('[routing] empty build target');
    }

    const graph = loadRoutingModulesJson(commonRoot);

    if (/^[A-Z][A-Z0-9]*[A-Z]$/.test(token) && !token.includes('_')) {
        const programs = loadAllProgramsFromJava(commonRoot);
        const program = programs.get(token);
        if (!program) {
            throw new Error(`[routing] unknown programId: ${token}`);
        }
        return requireModuleRef(commonRoot, modulePathFromViewPath(program.path));
    }

    if (/^[A-Z][A-Z0-9]*_[A-Z]$/.test(token)) {
        const screen = graph.screens.find((s) => s.screenId === token);
        if (!screen) {
            throw new Error(`[routing] unknown screenId: ${token}`);
        }
        return requireModuleRef(commonRoot, screen.modulePath);
    }

    const normalized = normalizeViewPath(token);
    const asView = graph.screens.find((s) => s.path === normalized);
    if (asView) {
        return requireModuleRef(commonRoot, asView.modulePath);
    }

    const asModule = requireModuleRef(commonRoot, normalized);
    return asModule;
}

/**
 * @param {string} commonRoot
 * @param {string[]} [cliArgs]
 * @returns {ModuleRef[]}
 */
function resolveRoutingBuildModuleRefs(commonRoot, cliArgs = []) {
    const args = cliArgs
        .filter((a) => a && !a.startsWith('-'))
        .map((a) => a.trim())
        .filter(Boolean);

    if (args.length > 0) {
        /** @type {ModuleRef[]} */
        const refs = [];
        /** @type {Set<string>} */
        const seen = new Set();
        for (const arg of args) {
            const ref = resolveBuildTarget(commonRoot, arg);
            const key = `${ref.webAppId}:${ref.modulePath}`;
            if (!seen.has(key)) {
                seen.add(key);
                refs.push(ref);
            }
        }
        return refs;
    }

    const declared = loadRoutingBuildModules(commonRoot);
    const allRefs = discoverAllModuleRefs(commonRoot, { webAppId: 'all' });
    return declared.map(({ webAppId, modulePath }) => {
        const ref = allRefs.find((r) => r.webAppId === webAppId && r.modulePath === modulePath);
        if (!ref) {
            throw new Error(`[routing] manifest module ${webAppId}/${modulePath} — thiếu thư mục view`);
        }
        return ref;
    });
}

module.exports = {
    loadRoutingModulesJson,
    loadRoutingBuildModules,
    resolveBuildTarget,
    resolveRoutingBuildModuleRefs,
    requireModuleRef,
};
