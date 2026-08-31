// @ts-check
/**
 * ソース mtime 走査 — ビルド層共通
 */
const fs = require('fs');
const path = require('path');

const DEFAULT_SKIP_DIRS = new Set([
    'node_modules', 'dist', 'dist-runtime', 'test-dist', '.generated', '.vite', 'assets',
]);

/**
 * @param {string} dir
 * @param {{ extensions?: RegExp, skipDirs?: Set<string> }} [options]
 */
function latestSourceMtime(dir, options = {}) {
    const extensions = options.extensions ?? /\.(ts|tsx|vue|scss|sass|css)$/;
    const skipDirs = options.skipDirs ?? DEFAULT_SKIP_DIRS;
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
                if (skipDirs.has(ent.name)) {
                    continue;
                }
                walk(full);
                continue;
            }
            if (!extensions.test(ent.name)) {
                continue;
            }
            latest = Math.max(latest, fs.statSync(full).mtimeMs);
        }
    }
    walk(dir);
    return latest;
}

/**
 * @param {string} file
 */
function fileMtime(file) {
    return fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
}

/**
 * @param {string[]} files
 */
function maxFileMtime(files) {
    return files.reduce((max, f) => Math.max(max, fileMtime(f)), 0);
}

module.exports = {
    latestSourceMtime,
    fileMtime,
    maxFileMtime,
    DEFAULT_SKIP_DIRS,
};
