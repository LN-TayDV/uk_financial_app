'use strict';

/**
 * SSOT danh sách file hub cho IDE TypeScript — paths relative to build/typescript/.
 * Dùng chung: ts-config-product-views.generated.json, ts-config-modules/*.json
 */
const HUB_IDE_INCLUDES = [
    '../../config/env.d.ts',
    '../../config/global-components.d.ts',
    '../../config/screen-globals.d.ts',
    '../../config/i18n-globals.d.ts',
    '../../build/typescript/env-screen.d.ts',
    '../../screen-runtime/types/ambient.d.ts',
    '../../screen-runtime/types/screen-bean-ids.d.ts',
    '../../screen-runtime/types/**/*.generated.ts',
    '../../vue-ui/types/env.d.ts',
    '../../vue-ui/types/vue-input-intellij.d.ts',
    '../../vue-ui/src/vue/components/registry.ts',
    '../../vue-ui/src/vue/**/*.vue',
    '../../screen-runtime/**/*.ts',
    '../../screen-runtime/**/*.vue',
];

/** @param {string} baseDir — thư mục chứa tsconfig (vd build/typescript/ts-config-modules) */
function hubIdeIncludesFor(baseDir) {
    const path = require('path');
    const typescriptDir = path.join(baseDir, '..');
    const relSteps = path.relative(baseDir, typescriptDir).replace(/\\/g, '/');
    const prefix = relSteps ? `${relSteps}/` : '';
    return HUB_IDE_INCLUDES.map((rel) => `${prefix}${rel}`);
}

module.exports = { HUB_IDE_INCLUDES, hubIdeIncludesFor };
