// @ts-check
/**
 * dist-runtime/ â€” dá»n chunk Vite cÅ© (emptyOutDir:false) vÃ  guard khÃ´ng bundle pdfjs-dist.
 */
const fs = require('fs');
const path = require('path');
const { detail } = require('./build-log.cjs');

const STALE_CHUNK = /^(index|pdf)-[a-f0-9]+\.js$/i;
const KEEP_ROOT_JS = new Set(['common.bundle.js']);

/**
 * XÃ³a index-*.js / pdf-*.js cÅ© â€” trÃ¡nh artefact bundle pdfjs-dist (eval warning).
 * @param {string} distRuntimeDir
 */
function pruneStaleRuntimeBundleChunks(distRuntimeDir) {
    if (!fs.existsSync(distRuntimeDir)) {
        return 0;
    }
    let removed = 0;
    for (const name of fs.readdirSync(distRuntimeDir)) {
        if (!name.endsWith('.js') || KEEP_ROOT_JS.has(name) || !STALE_CHUNK.test(name)) {
            continue;
        }
        fs.unlinkSync(path.join(distRuntimeDir, name));
        detail(`prune dist-runtime/${name}`);
        removed += 1;
    }
    return removed;
}

/**
 * pdf.js chá»‰ load qua /lib/generic/pdfjs/*.js â€” khÃ´ng import pdfjs-dist trong common.bundle.
 * @param {string} bundlePath
 */
function assertCommonBundleNoPdfjsImport(bundlePath) {
    if (!fs.existsSync(bundlePath)) {
        throw new Error(`[runtime-dist] missing ${bundlePath}`);
    }
    const src = fs.readFileSync(bundlePath, 'utf8');
    if (/pdfjs-dist/.test(src) || /loadPdfJsFromPackage/.test(src)) {
        throw new Error(
            '[runtime-dist] common.bundle.js must not bundle pdfjs-dist â€” use static /lib/generic/pdfjs (see pdf-preview-core.ts)',
        );
    }
}

/**
 * Named exports product import tá»« `nts.uk.vue.web` / `@common/screen` (importmap â†’ common.bundle).
 * Má»i symbol má»›i trÃªn public surface mÃ  mÃ n import â†’ thÃªm vÃ o Ä‘Ã¢y + barrel runtime/index.ts.
 */
const REQUIRED_COMMON_BUNDLE_EXPORTS = [
    'withScreenLoading',
    'showScreenLoading',
    'hideScreenLoading',
    'createChartOptions',
    'fmtMoney',
    'fmtNum',
    'fmtPct',
    'fmtRatio',
    'useFitFormLabelWidth',
    'newEntityId',
    'nextBusinessCode',
    'createTGridOptions',
    'tgridPaging',
    'PAGE_HEIGHT',
    'vmModel',
    'navigateToScreenId',
    'errors',
];

/**
 * ESM lib: tÃªn export náº±m trong khá»‘i `export { â€¦ }` cuá»‘i file (Rollup khÃ´ng minify export name).
 * @param {string} bundlePath
 * @param {string[]} [names]
 */
function assertCommonBundleNamedExports(bundlePath, names = REQUIRED_COMMON_BUNDLE_EXPORTS) {
    if (!fs.existsSync(bundlePath)) {
        throw new Error(`[runtime-dist] missing ${bundlePath}`);
    }
    const src = fs.readFileSync(bundlePath, 'utf8');
    const exportIdx = src.lastIndexOf('export {');
    const tail = exportIdx >= 0 ? src.slice(exportIdx) : src;
    const missing = names.filter((name) => !new RegExp(`\\b${name}\\b`).test(tail));
    if (missing.length) {
        throw new Error(
            `[runtime-dist] common.bundle.js missing named export(s): ${missing.join(', ')} â€” rebuild layer runtime (--force)`,
        );
    }
}

module.exports = {
    pruneStaleRuntimeBundleChunks,
    assertCommonBundleNoPdfjsImport,
    assertCommonBundleNamedExports,
    REQUIRED_COMMON_BUNDLE_EXPORTS,
};

