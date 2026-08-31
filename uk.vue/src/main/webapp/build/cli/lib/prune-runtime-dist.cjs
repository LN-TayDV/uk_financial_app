// @ts-check
/**
 * dist-runtime/ — dọn chunk Vite cũ (emptyOutDir:false) và guard không bundle pdfjs-dist.
 */
const fs = require('fs');
const path = require('path');
const { detail } = require('./build-log.cjs');

const STALE_CHUNK = /^(index|pdf)-[a-f0-9]+\.js$/i;
const KEEP_ROOT_JS = new Set(['common.bundle.js']);

/**
 * Xóa index-*.js / pdf-*.js cũ — tránh artefact bundle pdfjs-dist (eval warning).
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
 * pdf.js chỉ load qua /lib/generic/pdfjs/*.js — không import pdfjs-dist trong common.bundle.
 * @param {string} bundlePath
 */
function assertCommonBundleNoPdfjsImport(bundlePath) {
    if (!fs.existsSync(bundlePath)) {
        throw new Error(`[runtime-dist] missing ${bundlePath}`);
    }
    const src = fs.readFileSync(bundlePath, 'utf8');
    if (/pdfjs-dist/.test(src) || /loadPdfJsFromPackage/.test(src)) {
        throw new Error(
            '[runtime-dist] common.bundle.js must not bundle pdfjs-dist — use static /lib/generic/pdfjs (see pdf-preview-core.ts)',
        );
    }
}

/**
 * Named exports product import từ `nts.uk.vue.web` / `@common/screen` (importmap → common.bundle).
 * Mọi symbol mới trên public surface mà màn import → thêm vào đây + barrel screen-runtime/index.ts.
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
 * ESM lib: tên export nằm trong khối `export { … }` cuối file (Rollup không minify export name).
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
            `[runtime-dist] common.bundle.js missing named export(s): ${missing.join(', ')} — rebuild layer runtime (--force)`,
        );
    }
}

module.exports = {
    pruneStaleRuntimeBundleChunks,
    assertCommonBundleNoPdfjsImport,
    assertCommonBundleNamedExports,
    REQUIRED_COMMON_BUNDLE_EXPORTS,
};
