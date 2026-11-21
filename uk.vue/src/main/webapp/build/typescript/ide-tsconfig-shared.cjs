'use strict';

/**
 * SSOT danh sÃ¡ch file hub cho IDE TypeScript â€” paths relative to build/typescript/.
 * DÃ¹ng chung: ts-config-product-views.generated.json, ts-config-modules/*.json
 */
const HUB_IDE_INCLUDES = [
    '../../config/env.d.ts',
    '../../config/global-components.d.ts',
    '../../config/screen-globals.d.ts',
    '../../config/i18n-globals.d.ts',
    '../../build/typescript/env-screen.d.ts',
    '../../runtime/types/ambient.d.ts',
    '../../runtime/types/screen-bean-ids.d.ts',
    '../../runtime/types/**/*.generated.ts',
    '../../vue-ui/types/env.d.ts',
    '../../vue-ui/types/vue-input-intellij.d.ts',
    '../../vue-ui/src/vue/components/registry.ts',
    '../../vue-ui/src/vue/**/*.vue',
    '../../runtime/**/*.ts',
    '../../runtime/**/*.vue',
];

/** @param {string} baseDir â€” thÆ° má»¥c chá»©a tsconfig (vd build/typescript/ts-config-modules) */
function hubIdeIncludesFor(baseDir) {
    const path = require('path');
    const typescriptDir = path.join(baseDir, '..');
    const relSteps = path.relative(baseDir, typescriptDir).replace(/\\/g, '/');
    const prefix = relSteps ? `${relSteps}/` : '';
    return HUB_IDE_INCLUDES.map((rel) => `${prefix}${rel}`);
}

module.exports = { HUB_IDE_INCLUDES, hubIdeIncludesFor };

