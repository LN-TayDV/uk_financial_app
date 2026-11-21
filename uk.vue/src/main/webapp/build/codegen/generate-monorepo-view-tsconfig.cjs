// @ts-check
/**
 * IDE tsconfig — hub sinh ts-config-modules/{webAppId}.json; product chỉ extends 1 dòng.
 *
 * Product (fn/com/at): tsconfig.json → extends hub ts-config-modules/{id}.json
 * Monorepo root: tsconfig.product-views.json → extends ts-config-modules/all.json
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const { hubIdeIncludesFor } = require('../typescript/ide-tsconfig-shared.cjs');
const {
    monorepoRootFromCommonRoot,
    listWebappRoots,
    moduleRoot,
} = require('../config/webapps.cjs');

const OUT_NAME = 'tsconfig.product-views.json';
const MODULE_TS_NAME = 'tsconfig.json';
const MODULE_JS_NAME = 'jsconfig.json';
const MODULES_DIR_NAME = 'ts-config-modules';

/** @param {string} fromDir @param {string} toDir */
function relPosix(fromDir, toDir) {
    const rel = path.relative(fromDir, toDir).replace(/\\/g, '/');
    return rel.startsWith('.') ? rel : `./${rel}`;
}

/** @param {string} commonRoot */
function modulesConfigDir(commonRoot) {
    return path.join(commonRoot, 'build/typescript', MODULES_DIR_NAME);
}

/**
 * @param {string} commonRoot
 * @param {string} webAppId
 * @param {string[]} [extraViewDirs] — absolute view roots (optional, for all.json)
 */
function buildHubModuleTsconfig(commonRoot, webAppId, extraViewDirs) {
    const modulesDir = modulesConfigDir(commonRoot);
    const hubViewTs = relPosix(modulesDir, path.join(commonRoot, 'build/typescript/ts-config-view.json'));
    /** @type {string[]} */
    const includes = [...hubIdeIncludesFor(modulesDir)];

    const viewRoots = extraViewDirs ?? [];
    if (!extraViewDirs) {
        const viewDir = path.join(moduleRoot(commonRoot, webAppId), 'src/main/webapp/view');
        if (fs.existsSync(viewDir)) {
            viewRoots.push(viewDir);
        }
    }

    for (const viewDir of viewRoots) {
        if (!fs.existsSync(viewDir)) {
            continue;
        }
        const relView = relPosix(modulesDir, viewDir);
        includes.push(`${relView}/**/*`);
    }

    return {
        $comment: `@generated uk-build — npm run uk -- sync. IDE hub config (${webAppId}); không sửa tay.`,
        extends: hubViewTs,
        compilerOptions: {
            types: [],
        },
        include: includes,
    };
}

/** @param {string} commonRoot */
function writeHubModuleTsconfigs(commonRoot = COMMON_ROOT) {
    const modulesDir = modulesConfigDir(commonRoot);
    fs.mkdirSync(modulesDir, { recursive: true });
    /** @type {string[]} */
    const written = [];

    /** @type {string[]} */
    const allViewDirs = [];

    for (const entry of listWebappRoots(commonRoot, { vueOnly: true, webAppId: 'all' })) {
        const viewDir = path.join(entry.webappRoot, 'view');
        if (fs.existsSync(viewDir)) {
            allViewDirs.push(viewDir);
        }
        const json = buildHubModuleTsconfig(commonRoot, entry.webAppId);
        const outFile = path.join(modulesDir, `${entry.webAppId}.json`);
        fs.writeFileSync(outFile, `${JSON.stringify(json, null, 2)}\n`, 'utf8');
        written.push(outFile);
    }

    const allJson = buildHubModuleTsconfig(commonRoot, 'all', allViewDirs);
    const allFile = path.join(modulesDir, 'all.json');
    fs.writeFileSync(allFile, `${JSON.stringify(allJson, null, 2)}\n`, 'utf8');
    written.push(allFile);

    return { written, count: written.length, modulesDir };
}

/** @param {string} commonRoot */
function generateProductModuleTsconfigs(commonRoot = COMMON_ROOT) {
    const modulesDir = modulesConfigDir(commonRoot);
    /** @type {string[]} */
    const written = [];

    for (const entry of listWebappRoots(commonRoot, { vueOnly: true, webAppId: 'all' })) {
        const gradleRoot = moduleRoot(commonRoot, entry.webAppId);
        if (!fs.existsSync(gradleRoot)) {
            continue;
        }
        const extendsPath = relPosix(
            gradleRoot,
            path.join(modulesDir, `${entry.webAppId}.json`),
        );
        const json = {
            $comment: `@generated uk-build — npm run uk -- sync. IDE only (${entry.webAppId}); chỉ extends hub.`,
            extends: extendsPath,
        };
        const outFile = path.join(gradleRoot, MODULE_TS_NAME);
        fs.writeFileSync(outFile, `${JSON.stringify(json, null, 2)}\n`, 'utf8');
        fs.writeFileSync(
            path.join(gradleRoot, MODULE_JS_NAME),
            `${JSON.stringify({ ...json, $comment: `${json.$comment} (jsconfig — IntelliJ Java module)` }, null, 2)}\n`,
            'utf8',
        );
        written.push(outFile);
    }

    return { written, count: written.length };
}

/** @param {string} [commonRoot] */
function generateMonorepoViewTsconfig(commonRoot = COMMON_ROOT) {
    const monorepoRoot = monorepoRootFromCommonRoot(commonRoot);
    const modulesDir = modulesConfigDir(commonRoot);
    const extendsPath = relPosix(monorepoRoot, path.join(modulesDir, 'all.json'));

    const json = {
        $comment: '@generated uk-build — npm run uk -- sync. IDE monorepo — extends hub ts-config-modules/all.json.',
        extends: extendsPath,
    };

    const outFile = path.join(monorepoRoot, OUT_NAME);
    fs.writeFileSync(outFile, `${JSON.stringify(json, null, 2)}\n`, 'utf8');

    writeIntelliJTypescriptHint(monorepoRoot, commonRoot);
    const hubModules = writeHubModuleTsconfigs(commonRoot);
    const modules = generateProductModuleTsconfigs(commonRoot);

    return {
        outFile,
        hubModuleConfigs: hubModules.count,
        moduleTsconfigs: modules.count,
    };
}

/** @param {string} monorepoRoot @param {string} commonRoot */
function writeIntelliJTypescriptHint(monorepoRoot, commonRoot) {
    const ideaDir = path.join(monorepoRoot, '.idea');
    if (!fs.existsSync(ideaDir)) {
        return;
    }

    const tsNode = relPosix(monorepoRoot, path.join(commonRoot, 'node_modules/typescript/lib'));
    const xmlPath = path.join(ideaDir, 'typescript.xml');
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<project version="4">
  <component name="TypeScriptSettings">
    <option name="useTypeScriptService" value="true" />
    <option name="useSingleFileTsConfig" value="true" />
    <option name="nodeInterpreterTextField" value="${tsNode}" />
  </component>
</project>
`;
    fs.writeFileSync(xmlPath, xml, 'utf8');
}

if (require.main === module) {
    const result = generateMonorepoViewTsconfig();
    const { line } = require('../cli/lib/build-log.cjs');
    line(
        `monorepo-view-tsconfig — hub ${result.hubModuleConfigs} + product ${result.moduleTsconfigs}, ${result.outFile}`,
    );
}

module.exports = {
    generateMonorepoViewTsconfig,
    generateProductModuleTsconfigs,
    writeHubModuleTsconfigs,
    buildHubModuleTsconfig,
    OUT_NAME,
    MODULE_TS_NAME,
    MODULE_JS_NAME,
    MODULES_DIR_NAME,
};
