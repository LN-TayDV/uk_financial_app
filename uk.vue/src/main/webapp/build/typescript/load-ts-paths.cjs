// @ts-check
/**
 * Đọc path alias từ ts-config.base.json (dùng chung Node / verify)
 */
const fs = require('fs');
const path = require('path');

const BASE_REL = 'build/typescript/ts-config.base.json';

/**
 * @param {string} commonRoot
 */
function loadTsPathsJson(commonRoot) {
    const baseFile = path.join(commonRoot, BASE_REL);
    const json = JSON.parse(fs.readFileSync(baseFile, 'utf8'));
    const paths = json.compilerOptions?.paths;
    if (!paths || typeof paths !== 'object') {
        throw new Error(`[load-ts-paths] missing compilerOptions.paths in ${BASE_REL}`);
    }
    return { baseFile, paths };
}

/**
 * Cho Node require hook — map prefix alias sang đường dẫn tuyệt đối
 * @param {string} commonRoot
 */
function resolveNodeAliases(commonRoot) {
    const { paths } = loadTsPathsJson(commonRoot);
    /** @type {Record<string, string>} */
    const aliases = {};

    for (const [key, raw] of Object.entries(paths)) {
        const pattern = Array.isArray(raw) ? raw[0] : raw;
        if (typeof pattern !== 'string') continue;

        if (key.endsWith('/*')) {
            const prefix = key.slice(0, -2);
            aliases[prefix] = path.join(commonRoot, pattern.replace(/\/\*$/, ''));
            continue;
        }
        if (!key.includes('*')) {
            aliases[key] = path.join(commonRoot, pattern);
        }
    }

    return aliases;
}

module.exports = {
    BASE_REL,
    loadTsPathsJson,
    resolveNodeAliases,
};
