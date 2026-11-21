// @ts-check
/**
 * Build CLI — routing catalog từ buildSyncCatalog (@Bean + ProgramsManager).
 * Không parse/eval file generated — cùng nguồn với npm run uk -- sync.
 */
const { buildSyncCatalog } = require('./sync-catalog.cjs');
const {
    routingScreensFromCatalog,
    buildRoutingModules,
} = require('./generate-routing-graph.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

/**
 * @param {string} [commonRoot]
 * @returns {{ screens: Array<Record<string, unknown>>, modules: Array<{ webAppId: string, modulePath: string }> }}
 */
function loadRoutingCatalog(commonRoot = COMMON_ROOT) {
    const catalog = buildSyncCatalog(commonRoot);
    const screens = routingScreensFromCatalog(catalog);
    const modules = buildRoutingModules(catalog.programsById, screens);
    return { screens, modules };
}

module.exports = {
    loadRoutingCatalog,
};
