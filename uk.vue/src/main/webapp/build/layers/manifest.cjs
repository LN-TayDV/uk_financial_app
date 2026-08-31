// @ts-check
/**
 * 3 層ビルド — 単一ソース（契約・入出力・スクリプト）
 *
 * ① vue-ui         … component library
 * ② screen-runtime … common.bundle (UI + runtime, dist-runtime/)
 * ③ view/screens   … per-module HTML + chunks (dist/)
 *
 * ── Entity scan (Screen Bean / @Bean) — chỉ tầng INFRA ──
 * "Entity" ở FE = Screen Bean (*.vm.ts + @Bean metadata), không phải JPA.
 *
 * | Tầng        | Quét filesystem? | Vai trò |
 * |-------------|------------------|---------|
 * | build/      | CÓ (SSOT)        | findVmFiles + parseBeanScreen → *.generated.ts, manifest JSON |
 * | ② runtime   | KHÔNG            | Bundle cố định từ screen-runtime/index.ts — không walk view/ |
 * | ③ screens   | Chỉ lấy input    | Vite entry từ ROUTING_BUILD_MODULES (nên derive từ graph, không re-walk) |
 * | runtime/src | KHÔNG (mục tiêu) | Map in-memory khi module *.vm.ts được import; routing từ const generated |
 *
 * Dev modal: screen-dev-loaders.generated.ts (cùng codegen routing-graph, keys = ROUTING_GRAPH[].path).
 *
 * Tối ưu sync: một lần findVmFiles → truyền parsed beans cho routing-graph, asset-manifest,
 * discoverHtmlScreens (tránh 3–4 lần walk view/ hiện tại).
 */
const path = require('path');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

/** @typedef {'ui' | 'runtime' | 'screens'} BuildLayerId */

/** @type {Record<BuildLayerId, {
 *   id: BuildLayerId,
 *   order: number,
 *   label: string,
 *   sourceRoot: string,
 *   script: string,
 *   outputs: string[],
 *   envForce: string,
 * }>} */
const BUILD_LAYER_MANIFEST = {
    ui: {
        id: 'ui',
        order: 1,
        label: 'vue-ui',
        sourceRoot: path.join(COMMON_ROOT, 'vue-ui/src'),
        script: path.join(COMMON_ROOT, 'build/cli/layers/layer-01-ui.cjs'),
        outputs: [
            path.join(COMMON_ROOT, 'vue-ui/dist/nts.uk.vue.web.js'),
            path.join(COMMON_ROOT, 'vue-ui/dist/style.css'),
        ],
        envForce: 'FORCE_BUILD_UI',
    },
    runtime: {
        id: 'runtime',
        order: 2,
        label: 'screen-runtime',
        sourceRoot: path.join(COMMON_ROOT, 'screen-runtime'),
        script: path.join(COMMON_ROOT, 'build/cli/layers/layer-02-runtime.cjs'),
        outputs: [
            path.join(COMMON_ROOT, 'screen-runtime/dist-runtime/common.bundle.js'),
            path.join(COMMON_ROOT, 'screen-runtime/dist-runtime/common.bundle.css'),
        ],
        envForce: 'FORCE_BUILD_LIB',
    },
    screens: {
        id: 'screens',
        order: 3,
        label: 'screens',
        sourceRoot: path.join(COMMON_ROOT, '../view'),
        script: path.join(COMMON_ROOT, 'build/cli/layers/layer-03-screens.cjs'),
        outputs: [
            path.join(COMMON_ROOT, 'screen-runtime/dist'),
        ],
        envForce: 'FORCE_SCREEN_BUILD',
    },
};

/** @type {BuildLayerId[]} */
const BUILD_LAYER_ORDER = ['ui', 'runtime', 'screens'];

/**
 * @param {string} name
 * @returns {BuildLayerId | null}
 */
function parseLayerId(name) {
    const n = (name || '').trim().toLowerCase();
    if (n === 'ui' || n === '1' || n === 'layer-1' || n === 'layer-ui') {
        return 'ui';
    }
    if (n === 'runtime' || n === 'lib' || n === 'bundle' || n === '2' || n === 'layer-2') {
        return 'runtime';
    }
    if (n === 'screens' || n === 'screen' || n === '3' || n === 'layer-3') {
        return 'screens';
    }
    if (n === 'all' || n === '') {
        return null;
    }
    return null;
}

module.exports = {
    BUILD_LAYER_MANIFEST,
    BUILD_LAYER_ORDER,
    parseLayerId,
};
