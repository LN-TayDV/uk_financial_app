// @ts-check
/**
 * uk.vue â€” tsconfig gom má»i product view/ (com, fn, â€¦). Product WAR chá»‰ cÃ³ view/.
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const { listWebappRoots } = require('../config/webapps.cjs');
const { createViewScreenTsPaths } = require('../paths/view-import-paths.cjs');
const { loadTsPathsJson } = require('../typescript/load-ts-paths.cjs');
const { HUB_IDE_INCLUDES } = require('../typescript/ide-tsconfig-shared.cjs');

const TYPES_DIR = path.join(COMMON_ROOT, 'build/typescript');
const OUT_FILE = path.join(TYPES_DIR, 'ts-config-product-views.generated.json');

/** @param {string} fromDir @param {string} toDir */
function relPosix(fromDir, toDir) {
    const rel = path.relative(fromDir, toDir).replace(/\\/g, '/');
    return rel.startsWith('.') ? rel : `./${rel}`;
}

/** @param {string} [commonRoot] */
function mergeProductViewPaths(commonRoot = COMMON_ROOT) {
    const { paths: basePaths } = loadTsPathsJson(commonRoot);
    return {
        ...basePaths,
        ...createViewScreenTsPaths(commonRoot),
    };
}

/** @param {string} [commonRoot] */
function generateHubViewTsconfig(commonRoot = COMMON_ROOT) {
    /** @type {string[]} */
    const productIncludes = [];

    for (const entry of listWebappRoots(commonRoot, { vueOnly: true, webAppId: 'all' })) {
        const viewDir = path.join(entry.webappRoot, 'view');
        if (!fs.existsSync(viewDir)) {
            continue;
        }
        const relView = relPosix(TYPES_DIR, viewDir);
        productIncludes.push(`${relView}/**/*`);
    }

    const json = {
        $comment: '@generated uk-build â€” npm run uk -- sync. Product WAR: view/ only.',
        extends: './ts-config.base.json',
        compilerOptions: {
            baseUrl: '../..',
            types: ['vite/client'],
            paths: mergeProductViewPaths(commonRoot),
        },
        vueCompilerOptions: {
            target: 3,
            globalTypesPath: '../../config/vue-volar-global.d.ts',
            strictTemplates: false,
        },
        include: [
            ...HUB_IDE_INCLUDES,
            ...productIncludes,
        ],
        exclude: [
            '../../runtime/test/**',
            '../../**/node_modules/**',
            '../../**/dist/**',
            '../../**/dist-runtime/**',
            '../../**/test-dist/**',
            '../../**/.generated/**',
            '../../**/assets/**',
        ],
    };

    fs.mkdirSync(TYPES_DIR, { recursive: true });
    fs.writeFileSync(OUT_FILE, `${JSON.stringify(json, null, 2)}\n`, 'utf8');
    return { written: productIncludes.length, outFile: OUT_FILE, webapps: productIncludes.length };
}

if (require.main === module) {
    const result = generateHubViewTsconfig();
    const { line } = require('../cli/lib/build-log.cjs');
    line(`hub-view-tsconfig â€” ${result.webapps} webapp(s), ${result.outFile}`);
}

module.exports = { generateHubViewTsconfig, mergeProductViewPaths, relPosix };

