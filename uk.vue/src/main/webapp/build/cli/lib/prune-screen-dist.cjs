// @ts-check
/// <reference types="node" />
/**
 * Dọn dist / .generated — xóa màn hình đã đổi tên hoặc gỡ khỏi source.
 * Manifest/types đã subtractive; dist trước đây additive-only → URL cũ vẫn mở được.
 */
const fs = require('fs');
const path = require('path');

const {
    discoverModules,
    discoverScreens,
    discoverHtmlScreens,
    moduleSourceRoot,
} = require('../../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./paths.cjs');

const DIST_ROOT = path.join(COMMON_ROOT, 'screen-runtime/dist');
const GENERATED_ROOT = path.join(COMMON_ROOT, 'screen-runtime/.generated');

/** Chunk Vite đa entry — không phải bundle theo screenId */
const RESERVED_VITE_CHUNK_IDS = new Set(['index', 'vendor', 'shared', 'chunk']);

/** @param {string} filename */
function parseAssetScreenId(filename) {
    const m = filename.match(/^([^.]+?)(?:\.(js|css)|-[^/\\]+\.(js|css))$/i);
    return m ? m[1] : null;
}

/**
 * @param {string} assetsDir
 * @param {string[]} activeScreenIds
 */
function pruneAssetsDir(assetsDir, activeScreenIds) {
    /** @type {string[]} */
    const removed = [];
    if (!fs.existsSync(assetsDir)) {
        return removed;
    }

    const active = new Set(activeScreenIds);
    /** @param {string} sid */
    const hasCanonicalAsset = (sid) => {
        return fs.existsSync(path.join(assetsDir, `${sid}.js`))
            || fs.existsSync(path.join(assetsDir, `${sid}.css`));
    };

    for (const name of fs.readdirSync(assetsDir)) {
        const full = path.join(assetsDir, name);
        if (!fs.statSync(full).isFile()) {
            continue;
        }

        const screenId = parseAssetScreenId(name);
        if (screenId != null && RESERVED_VITE_CHUNK_IDS.has(screenId)) {
            continue;
        }
        const isCanonical = screenId != null && (name === `${screenId}.js` || name === `${screenId}.css`);
        const isHashedVite = screenId != null
            && /\.(js|css)$/i.test(name)
            && name.startsWith(`${screenId}-`);
        const isStaleScreen = screenId != null && !active.has(screenId);

        if (isStaleScreen) {
            fs.unlinkSync(full);
            removed.push(name);
            continue;
        }

        // esbuild fast path: a.js — xóa hash cũ a-*.js. Vite chỉ sinh a-*.js → giữ khi chưa có canonical.
        if (isHashedVite && screenId != null && active.has(screenId) && hasCanonicalAsset(screenId)) {
            fs.unlinkSync(full);
            removed.push(name);
            continue;
        }

        if (screenId == null && /\.(js|css)$/i.test(name)) {
            fs.unlinkSync(full);
            removed.push(name);
        }
    }

    return removed;
}

/**
 * @param {string} distModuleDir
 * @param {string[]} htmlScreenIds
 */
function pruneHtmlDirs(distModuleDir, htmlScreenIds) {
    /** @type {string[]} */
    const removed = [];
    if (!fs.existsSync(distModuleDir)) {
        return removed;
    }

    const active = new Set(htmlScreenIds);
    for (const entry of fs.readdirSync(distModuleDir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name === 'assets' || entry.name === 'common') {
            continue;
        }
        if (!active.has(entry.name)) {
            fs.rmSync(path.join(distModuleDir, entry.name), { recursive: true, force: true });
            removed.push(entry.name);
        }
    }

    return removed;
}

/**
 * @param {string} generatedRoot
 * @param {string[]} htmlScreenIds
 */
function pruneGeneratedHtmlDir(generatedRoot, htmlScreenIds) {
    /** @type {string[]} */
    const removed = [];
    if (!fs.existsSync(generatedRoot)) {
        return removed;
    }

    const active = new Set(htmlScreenIds);
    for (const entry of fs.readdirSync(generatedRoot, { withFileTypes: true })) {
        if (!entry.isDirectory()) {
            continue;
        }
        if (!active.has(entry.name)) {
            try {
                fs.rmSync(path.join(generatedRoot, entry.name), { recursive: true, force: true });
                removed.push(entry.name);
            } catch (err) {
                if (err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'ENOTEMPTY')) {
                    continue;
                }
                throw err;
            }
        }
    }

    return removed;
}

/**
 * @param {string} distModuleDir
 * @param {string[]} activeScreenIds
 * @param {string[]} htmlScreenIds
 */
function pruneModuleDist(distModuleDir, activeScreenIds, htmlScreenIds) {
    const assetsDir = path.join(distModuleDir, 'assets');
    return {
        assets: pruneAssetsDir(assetsDir, activeScreenIds),
        htmlDirs: pruneHtmlDirs(distModuleDir, htmlScreenIds),
    };
}

/**
 * @param {string} webappRoot
 * @param {string} modulePath
 */
function pruneModuleDistFromSource(webappRoot, modulePath) {
    const moduleRoot = moduleSourceRoot(webappRoot, modulePath);
    const activeScreenIds = discoverScreens(moduleRoot, modulePath);
    const htmlScreenIds = discoverHtmlScreens(moduleRoot, modulePath);
    const distModuleDir = path.join(DIST_ROOT, modulePath.replace(/\\/g, '/'));
    return pruneModuleDist(distModuleDir, activeScreenIds, htmlScreenIds);
}

/**
 * @param {string} startDir
 * @param {string} stopDir
 */
function pruneEmptyParents(startDir, stopDir) {
    let current = startDir;
    const stop = path.resolve(stopDir);
    while (current.startsWith(stop) && current !== stop) {
        if (!fs.existsSync(current)) {
            current = path.dirname(current);
            continue;
        }
        const entries = fs.readdirSync(current);
        if (entries.length > 0) {
            break;
        }
        fs.rmdirSync(current);
        current = path.dirname(current);
    }
}

/**
 * @param {string} webappRoot
 * @param {string} [distRoot]
 */
function findModuleDistDirs(webappRoot, distRoot = DIST_ROOT) {
    void webappRoot;
    /** @type {Array<{ abs: string, rel: string }>} */
    const results = [];

    /** @param {string} dir @param {string[]} parts */
    function walk(dir, parts) {
        if (!fs.existsSync(dir)) {
            return;
        }
        const assets = path.join(dir, 'assets');
        if (fs.existsSync(assets) && fs.statSync(assets).isDirectory()) {
            results.push({ abs: dir, rel: parts.join('/') });
            return;
        }
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (!entry.isDirectory() || entry.name.startsWith('.')) {
                continue;
            }
            walk(path.join(dir, entry.name), [...parts, entry.name]);
        }
    }

    if (!fs.existsSync(distRoot)) {
        return results;
    }

    for (const entry of fs.readdirSync(distRoot, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.name.startsWith('.')) {
            continue;
        }
        walk(path.join(distRoot, entry.name), [entry.name]);
    }

    return results;
}

/**
 * @param {string} webappRoot
 * @param {string} [distRoot]
 */
function pruneOrphanModuleDirs(webappRoot, distRoot = DIST_ROOT) {
    const active = new Set(discoverModules(webappRoot));
    /** @type {string[]} */
    const removed = [];

    for (const { abs, rel } of findModuleDistDirs(webappRoot, distRoot)) {
        if (active.has(rel)) {
            continue;
        }
        fs.rmSync(abs, { recursive: true, force: true });
        removed.push(rel);
        pruneEmptyParents(path.dirname(abs), distRoot);
    }

    return removed;
}

/** @param {string} modulePath */
function moduleGeneratedDir(modulePath) {
    const key = modulePath.replace(/\\/g, '/').replace(/\//g, '-');
    return path.join(GENERATED_ROOT, key);
}

/**
 * @param {string} webappRoot
 * @param {string} [distRoot]
 */
function pruneAllScreenDist(webappRoot, distRoot = DIST_ROOT) {
    /** @type {Array<{ modulePath: string, assets: string[], htmlDirs: string[] }>} */
    const modules = [];

    for (const modulePath of discoverModules(webappRoot)) {
        const moduleRoot = moduleSourceRoot(webappRoot, modulePath);
        const activeScreenIds = discoverScreens(moduleRoot, modulePath);
        const htmlScreenIds = discoverHtmlScreens(moduleRoot, modulePath);
        const distModuleDir = path.join(distRoot, modulePath.replace(/\\/g, '/'));
        const pruned = pruneModuleDist(distModuleDir, activeScreenIds, htmlScreenIds);
        if (pruned.assets.length || pruned.htmlDirs.length) {
            modules.push({ modulePath, ...pruned });
        }
    }

    const orphanModules = pruneOrphanModuleDirs(webappRoot, distRoot);
    return { modules, orphanModules };
}

/** @param {string} webappRoot */
function pruneAllGeneratedHtml(webappRoot) {
    /** @type {Array<{ modulePath: string, removed: string[] }>} */
    const modules = [];
    const active = new Set(discoverModules(webappRoot));

    if (fs.existsSync(GENERATED_ROOT)) {
        for (const entry of fs.readdirSync(GENERATED_ROOT, { withFileTypes: true })) {
            if (!entry.isDirectory()) {
                continue;
            }
            const modulePath = entry.name.replace(/-/g, '/');
            if (!active.has(modulePath)) {
                try {
                    fs.rmSync(path.join(GENERATED_ROOT, entry.name), { recursive: true, force: true });
                    modules.push({ modulePath, removed: ['*'] });
                } catch (err) {
                    if (err && (err.code === 'EPERM' || err.code === 'EBUSY' || err.code === 'ENOTEMPTY')) {
                        continue;
                    }
                    throw err;
                }
            }
        }
    }

    for (const modulePath of active) {
        const moduleRoot = moduleSourceRoot(webappRoot, modulePath);
        const htmlScreenIds = discoverHtmlScreens(moduleRoot, modulePath);
        const generatedRoot = moduleGeneratedDir(modulePath);
        const removed = pruneGeneratedHtmlDir(generatedRoot, htmlScreenIds);
        if (removed.length) {
            modules.push({ modulePath, removed });
        }
    }

    return modules;
}

module.exports = {
    DIST_ROOT,
    GENERATED_ROOT,
    parseAssetScreenId,
    pruneAssetsDir,
    pruneHtmlDirs,
    pruneGeneratedHtmlDir,
    pruneModuleDist,
    pruneModuleDistFromSource,
    pruneOrphanModuleDirs,
    pruneAllScreenDist,
    pruneAllGeneratedHtml,
    moduleGeneratedDir,
};
