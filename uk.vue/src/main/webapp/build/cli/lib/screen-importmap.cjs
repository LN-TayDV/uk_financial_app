// @ts-check
/// <reference types="node" />
/**
 * Shared vue / @common/screen importmap for hub + prod HTML.
 * MUST appear in <head> before any link[rel=modulepreload] or script[type=module]
 * (HTML: modulepreload flips “acquiring import maps” off → bare "vue" fails).
 */
const VUE_RUNTIME = '/common/node_modules/vue/dist/vue.runtime.esm-bundler.js';
const COMMON_BUNDLE = '/common/screen-runtime/dist-runtime/common.bundle.js';
const COMMON_BUNDLE_CSS = '/common/screen-runtime/dist-runtime/common.bundle.css';

function createScreenImportMapObject() {
    return {
        imports: {
            '@common/screen': COMMON_BUNDLE,
            'nts.uk.vue.web': COMMON_BUNDLE,
            vue: VUE_RUNTIME,
            '@vue/runtime-dom': '/common/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js',
            '@vue/runtime-core': '/common/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js',
            '@vue/reactivity': '/common/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js',
            '@vue/shared': '/common/node_modules/@vue/shared/dist/shared.esm-bundler.js',
        },
    };
}

/** Inline <script type="importmap"> — place immediately after charset meta */
function createScreenImportMapScriptTag() {
    return `<script type="importmap">\n${JSON.stringify(createScreenImportMapObject(), null, 2)}\n</script>`;
}

/**
 * Head fragments AFTER importmap (CSS + optional modulepreload).
 * Never put modulepreload before importmap.
 */
function createScreenResourceHeadLines() {
    return [
        `<link rel="stylesheet" href="${COMMON_BUNDLE_CSS}">`,
        `<link rel="modulepreload" href="${COMMON_BUNDLE}">`,
        `<link rel="modulepreload" href="${VUE_RUNTIME}">`,
    ];
}

/**
 * @param {string} html
 * @returns {{ hasMap: boolean, mapBeforePreload: boolean }}
 */
function analyzeImportMapOrder(html) {
    const mapIdx = html.search(/type\s*=\s*["']importmap["']/i);
    const preloadIdx = html.search(/rel\s*=\s*["']modulepreload["']/i);
    const hasMap = mapIdx >= 0 && /["']vue["']\s*:/.test(html);
    const mapBeforePreload = hasMap && (preloadIdx < 0 || mapIdx < preloadIdx);
    return { hasMap, mapBeforePreload };
}

module.exports = {
    VUE_RUNTIME,
    COMMON_BUNDLE,
    COMMON_BUNDLE_CSS,
    createScreenImportMapObject,
    createScreenImportMapScriptTag,
    createScreenResourceHeadLines,
    analyzeImportMapOrder,
};
