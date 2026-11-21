// @ts-check
/// <reference types="node" />
/**
 * Build tÄƒng dáº§n module mÃ n hÃ¬nh â€” so sÃ¡nh mtime source / common.bundle vá»›i dist
 */
const fs = require('fs');
const { evaluateModuleBuildNeed, evaluateFastSkipAll } = require('./build-eval.cjs');
const path = require('path');
const { COMMON_ROOT } = require('./paths.cjs');
const { programsRegistryJavaPaths } = require('../../config/webapps.cjs');
const { moduleSourceRoot, getWebappRoot } = require('../../screen-discovery/discover-screen-modules.cjs');

const BUNDLE_JS = path.join(COMMON_ROOT, 'runtime/dist-runtime/common.bundle.js');
const BUNDLE_CSS = path.join(COMMON_ROOT, 'runtime/dist-runtime/common.bundle.css');
const DIST_ROOT = path.join(COMMON_ROOT, 'runtime/dist');
const MANIFEST_PATH = path.join(DIST_ROOT, '.build-manifest.json');
const UI_SRC = path.join(COMMON_ROOT, 'vue-ui/src');
const CODEGEN_TOOL_FILES = [
    path.join(COMMON_ROOT, 'build/codegen/parse-screen-bean.cjs'),
    path.join(COMMON_ROOT, 'build/codegen/sync-catalog.cjs'),
    path.join(COMMON_ROOT, 'build/codegen/generate-screen-asset-manifest.cjs'),
    path.join(COMMON_ROOT, 'build/codegen/generate-screen-vm-types.cjs'),
    path.join(COMMON_ROOT, 'build/codegen/generate-routing-graph.cjs'),
];
const SOURCE_EXT = /\.(ts|tsx|vue|scss|sass|css)$/;
const SKIP_DIR_NAMES = new Set(['node_modules', 'dist', 'dist-runtime', 'test-dist', '.generated', '.vite', 'assets']);

/** @type {Map<string, 'vite' | 'esbuild'>} */
const pendingBuildEngines = new Map();

/** @param {string} modulePath @param {'vite' | 'esbuild'} engine */
function recordModuleBuildEngine(modulePath, engine) {
    pendingBuildEngines.set(modulePath, engine);
}

/** @param {string} file */
function fileMtime(file) {
    return fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
}

/**
 * @param {string} dir
 * @param {(name: string) => boolean} [accept]
 */
function latestMtimeInDir(dir, accept) {
    if (!fs.existsSync(dir)) {
        return 0;
    }
    /** @type {number} */
    let latest = 0;
    /** @param {string} current */
    function walk(current) {
        for (const ent of fs.readdirSync(current, { withFileTypes: true })) {
            if (ent.name.startsWith('.')) {
                continue;
            }
            const full = path.join(current, ent.name);
            if (ent.isDirectory()) {
                if (SKIP_DIR_NAMES.has(ent.name)) {
                    continue;
                }
                walk(full);
                continue;
            }
            if (accept && !accept(ent.name)) {
                continue;
            }
            latest = Math.max(latest, fs.statSync(full).mtimeMs);
        }
    }
    walk(dir);
    return latest;
}

/** @param {string} modulePath */
function moduleDistDir(modulePath) {
    return path.join(DIST_ROOT, modulePath.replace(/\\/g, '/'));
}

function getCommonBundleMtime() {
    return Math.max(fileMtime(BUNDLE_JS), fileMtime(BUNDLE_CSS));
}

/**
 * @param {string} webappRoot
 * @param {string} modulePath
 */
function getModuleSourceMtime(webappRoot, modulePath) {
    const moduleRoot = moduleSourceRoot(webappRoot, modulePath);
    return latestMtimeInDir(moduleRoot, (name) => SOURCE_EXT.test(name));
}

/** @param {string} modulePath */
function moduleDistHasValidOutput(modulePath) {
    const distDir = moduleDistDir(modulePath);
    if (!fs.existsSync(distDir)) {
        return false;
    }
    for (const ent of fs.readdirSync(distDir, { withFileTypes: true })) {
        if (!ent.isDirectory()) {
            continue;
        }
        const index = path.join(distDir, ent.name, 'index.html');
        if (fs.existsSync(index) && fs.statSync(index).size > 0) {
            return true;
        }
    }
    return false;
}

/** @param {string} modulePath */
function getModuleDistMtime(modulePath) {
    if (!moduleDistHasValidOutput(modulePath)) {
        return 0;
    }
    return latestMtimeInDir(moduleDistDir(modulePath));
}

/**
 * @param {string} webappRoot
 * @param {string} modulePath
 * @param {{ commonMtime?: number, commonChanged?: boolean }} [options]
 */
function needsModuleBuild(webappRoot, modulePath, options) {
    const force = process.env.FORCE_SCREEN_BUILD === '1' || process.argv.includes('--force');
    const distMtime = getModuleDistMtime(modulePath);
    const commonMtime = options?.commonMtime ?? getCommonBundleMtime();
    const commonChanged =
        options?.commonChanged ??
        (distMtime > 0 && commonMtime > distMtime);
    return evaluateModuleBuildNeed({
        force,
        distMtime,
        sourceMtime: getModuleSourceMtime(webappRoot, modulePath),
        commonMtime,
        commonChanged,
    });
}

/** @returns {Record<string, unknown> | null} */
function loadBuildManifest() {
    if (!fs.existsSync(MANIFEST_PATH)) {
        return null;
    }
    try {
        return JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    } catch {
        return null;
    }
}

/**
 * Cho quy mÃ´ lá»›n â€” náº¿u mtime toÃ n view/ui khá»›p manifest thÃ¬ skip táº¥t cáº£ module (duyá»‡t cÃ¢y 1 láº§n)
 * @param {string} webappRoot
 * @param {string[]} modules
 * @param {number} commonMtime
 */
function canFastSkipAllModules(webappRoot, modules, commonMtime) {
    const force = process.env.FORCE_SCREEN_BUILD === '1' || process.argv.includes('--force');
    const viewMtime = latestMtimeInDir(path.join(webappRoot, 'view'), (name) => SOURCE_EXT.test(name));
    const uiMtime = latestMtimeInDir(UI_SRC, (name) => SOURCE_EXT.test(name));
    const modulesDistReady = modules.every((modulePath) => moduleDistHasValidOutput(modulePath));
    return evaluateFastSkipAll({
        force,
        manifest: loadBuildManifest(),
        commonMtime,
        viewMtime,
        uiMtime,
        modulesDistReady,
    });
}

/**
 * @param {string} webappRoot
 * @param {string[]} modules
 * @param {{ commonMtime?: number, commonChanged?: boolean }} [options]
 */
function partitionModules(webappRoot, modules, options) {
    const commonMtime = options?.commonMtime ?? getCommonBundleMtime();
    if (canFastSkipAllModules(webappRoot, modules, commonMtime)) {
        return { toBuild: [], skipped: [...modules] };
    }

    /** @type {string[]} */
    const toBuild = [];
    /** @type {string[]} */
    const skipped = [];
    for (const modulePath of modules) {
        if (needsModuleBuild(webappRoot, modulePath, { ...options, commonMtime })) {
            toBuild.push(modulePath);
        } else {
            skipped.push(modulePath);
        }
    }
    return { toBuild, skipped };
}

/**
 * Cáº­p nháº­t manifest sau build-all thÃ nh cÃ´ng (Ä‘á»ƒ fast skip láº§n khá»Ÿi Ä‘á»™ng sau)
 * @param {string} webappRoot
 * @param {string[]} modules
 * @param {number} commonMtime
 */
function saveBuildManifest(webappRoot, modules, commonMtime) {
    const viewMtime = latestMtimeInDir(path.join(webappRoot, 'view'), (name) => SOURCE_EXT.test(name));
    const uiMtime = latestMtimeInDir(UI_SRC, (name) => SOURCE_EXT.test(name));
    /** @type {Record<string, { sourceMtime: number, distMtime: number }>} */
    const moduleRecords = {};
    for (const modulePath of modules) {
        const prev = /** @type {{ buildEngine?: string } | undefined} */ (
            loadBuildManifest()?.modules?.[modulePath]
        );
        moduleRecords[modulePath] = {
            sourceMtime: getModuleSourceMtime(webappRoot, modulePath),
            distMtime: getModuleDistMtime(modulePath),
            buildEngine: pendingBuildEngines.get(modulePath)
                ?? prev?.buildEngine
                ?? 'esbuild',
        };
    }
    pendingBuildEngines.clear();
    fs.mkdirSync(DIST_ROOT, { recursive: true });
    fs.writeFileSync(
        MANIFEST_PATH,
        JSON.stringify({
            version: 1,
            commonMtime,
            viewMtime,
            uiMtime,
            builtAt: Date.now(),
            modules: moduleRecords,
        }),
    );
}

/** @param {string} webappRoot */
function getCodegenFingerprint(webappRoot) {
    const registryPaths = programsRegistryJavaPaths(COMMON_ROOT);
    const codegenToolsMtime = CODEGEN_TOOL_FILES.reduce(
        (max, file) => Math.max(max, fileMtime(file)),
        0,
    );
    return {
        viewMtime: latestMtimeInDir(path.join(webappRoot, 'view'), (name) => SOURCE_EXT.test(name)),
        uiMtime: latestMtimeInDir(UI_SRC, (name) => SOURCE_EXT.test(name)),
        commonMtime: getCommonBundleMtime(),
        programsManagerMtime: fileMtime(registryPaths.programsManagerPath),
        programIdConstsMtime: fileMtime(registryPaths.programIdConstsPath),
        codegenToolsMtime,
    };
}

module.exports = {
    DIST_ROOT,
    getCodegenFingerprint,
    getCommonBundleMtime,
    getModuleDistMtime,
    getModuleSourceMtime,
    getWebappRoot,
    loadBuildManifest,
    moduleDistDir,
    needsModuleBuild,
    partitionModules,
    recordModuleBuildEngine,
    saveBuildManifest,
    evaluateModuleBuildNeed,
    evaluateFastSkipAll,
};

