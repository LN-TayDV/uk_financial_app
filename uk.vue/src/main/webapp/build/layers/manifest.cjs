// @ts-check
/**
 * 3 å±¤ãƒ“ãƒ«ãƒ‰ â€” å˜ä¸€ã‚½ãƒ¼ã‚¹ï¼ˆå¥‘ç´„ãƒ»å…¥å‡ºåŠ›ãƒ»ã‚¹ã‚¯ãƒªãƒ—ãƒˆï¼‰
 *
 * â‘  vue-ui         â€¦ component library
 * â‘¡ runtime â€¦ common.bundle (UI + runtime, dist-runtime/)
 * â‘¢ view/screens   â€¦ per-module HTML + chunks (dist/)
 *
 * â”€â”€ Entity scan (Screen Bean / @Bean) â€” chá»‰ táº§ng INFRA â”€â”€
 * "Entity" á»Ÿ FE = Screen Bean (*.vm.ts + @Bean metadata), khÃ´ng pháº£i JPA.
 *
 * | Táº§ng        | QuÃ©t filesystem? | Vai trÃ² |
 * |-------------|------------------|---------|
 * | build/      | CÃ“ (SSOT)        | findVmFiles + parseBeanScreen â†’ *.generated.ts, manifest JSON |
 * | â‘¡ runtime   | KHÃ”NG            | Bundle cá»‘ Ä‘á»‹nh tá»« runtime/index.ts â€” khÃ´ng walk view/ |
 * | â‘¢ screens   | Chá»‰ láº¥y input    | Vite entry tá»« ROUTING_BUILD_MODULES (nÃªn derive tá»« graph, khÃ´ng re-walk) |
 * | runtime/src | KHÃ”NG (má»¥c tiÃªu) | Map in-memory khi module *.vm.ts Ä‘Æ°á»£c import; routing tá»« const generated |
 *
 * Dev modal: screen-dev-loaders.generated.ts (cÃ¹ng codegen routing-graph, keys = ROUTING_GRAPH[].path).
 *
 * Tá»‘i Æ°u sync: má»™t láº§n findVmFiles â†’ truyá»n parsed beans cho routing-graph, asset-manifest,
 * discoverHtmlScreens (trÃ¡nh 3â€“4 láº§n walk view/ hiá»‡n táº¡i).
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
        label: 'runtime',
        sourceRoot: path.join(COMMON_ROOT, 'runtime'),
        script: path.join(COMMON_ROOT, 'build/cli/layers/layer-02-runtime.cjs'),
        outputs: [
            path.join(COMMON_ROOT, 'runtime/dist-runtime/common.bundle.js'),
            path.join(COMMON_ROOT, 'runtime/dist-runtime/common.bundle.css'),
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
            path.join(COMMON_ROOT, 'runtime/dist'),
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

