// @ts-check
/// <reference types="node" />
/**
 * Lọc module màn hình từ env UK_SCREEN_MODULE / UK_SCREEN_MODULES
 */
const { normalizeModulePath } = require('../../screen-discovery/discover-screen-modules.cjs');

/**
 * @returns {string[] | null} null = không lọc (build tất cả module của webapp)
 */
function parseScreenModuleFilterEnv() {
    const single = (process.env.UK_SCREEN_MODULE || '').trim();
    if (single) {
        return [normalizeModulePath(single)];
    }
    const multi = (process.env.UK_SCREEN_MODULES || '').trim();
    if (multi) {
        return multi.split(',')
            .map((part) => normalizeModulePath(part.trim()))
            .filter(Boolean);
    }
    return null;
}

/**
 * @param {Array<{ webAppId: string, modulePath: string, webappRoot: string }>} refs
 * @param {string[] | null} filter
 */
function filterModuleRefs(refs, filter) {
    if (!filter || filter.length === 0) {
        return refs;
    }
    const allowed = new Set(filter);
    const matched = refs.filter((ref) => allowed.has(ref.modulePath));
    if (matched.length === 0) {
        const available = refs.map((r) => r.modulePath).join(', ') || '(none)';
        throw new Error(
            `Screen module filter matched nothing: [${filter.join(', ')}] — available: ${available}`,
        );
    }
    return matched;
}

module.exports = {
    parseScreenModuleFilterEnv,
    filterModuleRefs,
};
