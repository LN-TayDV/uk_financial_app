// @ts-check
/// <reference types="node" />
/** Tham số CLI → danh sách modulePath (mọi webapp) */
const {
    DEFAULT_SCREEN_MODULE,
    discoverAllModuleRefs,
    isModuleRoot,
    moduleSourceRoot,
} = require('../../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./paths.cjs');
const { resolveRoutingBuildModuleRefs } = require('./resolve-routing-modules.cjs');
const { resolveActiveWebAppIds } = require('./spring-dev-modules.cjs');

/**
 * @param {string} commonRoot
 * @param {string} modulePath
 */
function findModuleRef(commonRoot, modulePath) {
    const refs = discoverAllModuleRefs(commonRoot, { webAppId: 'all' });
    return refs.find((r) => r.modulePath === modulePath);
}

/**
 * Danh sách module dev — SSOT routing-graph.generated.ts (@Bean + ProgramsManager).
 * @param {string} commonRoot
 * @param {string[]} cliArgs — modulePath | programId | view path (tùy chọn, mặc định = tất cả module)
 * @returns {Array<{ webAppId: string, modulePath: string, webappRoot: string }>}
 */
function resolveDevStackModuleRefs(commonRoot, cliArgs) {
    const root = commonRoot || COMMON_ROOT;
    const args = cliArgs
        .filter((a) => a && !a.startsWith('-'))
        .map((a) => a.replace(/\\/g, '/').replace(/^\/+|\/+$/g, ''));

    if (args.length > 0) {
        return resolveRoutingBuildModuleRefs(root, args);
    }

    const activeIds = new Set(resolveActiveWebAppIds());
    return resolveRoutingBuildModuleRefs(root).filter((ref) => activeIds.has(ref.webAppId));
}

/** @deprecated */
function resolveDevStackModules(webappRoot, cliArgs) {
    return resolveDevStackModuleRefs(COMMON_ROOT, cliArgs).map((r) => r.modulePath);
}

module.exports = { resolveDevStackModuleRefs, resolveDevStackModules, findModuleRef };
