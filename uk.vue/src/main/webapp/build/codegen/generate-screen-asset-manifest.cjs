// @ts-check
/**
 * uk-build — manifest runtime: screen path → prod asset (modal loadScreenVm).
 * Key = normalizeViewPath (ffr/001/a) — cùng runtime + dev-loaders.
 * Asset file = folder screen id (a.js) — cùng esbuild entryNames.
 */
const fs = require('fs');
const path = require('path');
const {
    screenStyleFile,
    viewBaseFor,
} = require('../screen-discovery/discover-screen-modules.cjs');
const {
    folderScreenIdFromViewPath,
    modulePathFromViewPath,
    normalizeViewPath,
} = require('./routing-path-utils.cjs');
const { buildSyncCatalog } = require('./sync-catalog.cjs');

const COMMON_ROOT = path.resolve(__dirname, '../..');
const OUT_FILE = path.join(COMMON_ROOT, 'screen-runtime/dist/screen-asset-manifest.json');

/**
 * @typedef {Object} ScreenAssetEntry
 * @property {string} js
 * @property {string} [css]
 * @property {boolean} registerOnly
 * @property {string} screenId
 * @property {string} modulePath
 * @property {string} [webAppId]
 * @property {string} folderScreenId
 */

/**
 * @param {ReturnType<typeof buildSyncCatalog>} [catalog]
 */
function generateScreenAssetManifest(catalog) {
    const cat = catalog || buildSyncCatalog(COMMON_ROOT);
    /** @type {Record<string, ScreenAssetEntry>} */
    const manifest = {};

    for (const bean of cat.beans) {
        const viewPath = normalizeViewPath(bean.parsed.path);
        const modulePath = modulePathFromViewPath(viewPath);
        if (!modulePath) {
            continue;
        }
        const folderScreenId = folderScreenIdFromViewPath(viewPath);
        const screenId = bean.parsed.screenId;
        const screenDir = path.dirname(bean.vmFile);
        const viewBase = viewBaseFor(modulePath, bean.webAppId);

        /** @type {ScreenAssetEntry} */
        const entry = {
            js: `${viewBase}assets/${folderScreenId}.js`,
            registerOnly: bean.parsed.registerOnly,
            screenId,
            modulePath,
            webAppId: bean.webAppId,
            folderScreenId,
        };

        const stylePath = path.join(screenDir, screenStyleFile(modulePath, folderScreenId));
        const distCss = path.join(
            COMMON_ROOT,
            'screen-runtime/dist',
            modulePath.replace(/\\/g, '/'),
            'assets',
            `${folderScreenId}.css`,
        );
        if (fs.existsSync(distCss) && fs.statSync(distCss).size > 0) {
            entry.css = `${viewBase}assets/${folderScreenId}.css`;
        } else if (fs.existsSync(stylePath) && fs.statSync(stylePath).size > 0) {
            entry.css = `${viewBase}assets/${folderScreenId}.css`;
        }

        manifest[viewPath] = entry;
    }

    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
    fs.writeFileSync(OUT_FILE, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    return { written: Object.keys(manifest).length, outFile: OUT_FILE };
}

if (require.main === module) {
    const result = generateScreenAssetManifest();
    const { line } = require('../cli/lib/build-log.cjs');
    line(`sync manifest — ${result.written} screen(s)`);
}

module.exports = { generateScreenAssetManifest, OUT_FILE };
