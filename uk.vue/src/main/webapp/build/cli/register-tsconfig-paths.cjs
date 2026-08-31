// @ts-check
/// <reference types="node" />
/**
 * Resolve path alias từ ts-config.base.json khi khởi động Node
 */
const fs = require('fs');
const Module = require('module');
const path = require('path');
const { resolveNodeAliases } = require('../typescript/load-ts-paths.cjs');

const COMMON_ROOT = path.join(__dirname, '../..');
const ALIASES = resolveNodeAliases(COMMON_ROOT);

const EXTENSIONS = ['.ts', '.tsx', '.js', '.mjs', '.cjs', '/index.ts', '/index.js'];

let esbuild;
try {
    esbuild = require(path.join(COMMON_ROOT, 'node_modules/esbuild'));
} catch {
    esbuild = null;
}

/** @param {string} base */
function resolveWithExtensions(base) {
    if (fs.existsSync(base) && fs.statSync(base).isFile()) {
        return base;
    }
    for (const ext of EXTENSIONS) {
        const candidate = base + ext;
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return candidate;
        }
    }
    return null;
}

if (esbuild && !require.extensions['.ts']) {
    require.extensions['.ts'] = function compileTs(/** @type {any} */ module, filename) {
        const source = fs.readFileSync(filename, 'utf8');
        const { code } = esbuild.transformSync(source, {
            loader: 'ts',
            format: 'cjs',
            target: 'node18',
            sourcefile: filename,
        });
        module._compile(code, filename);
    };
}

/** @type {any} */
const ModuleAny = Module;
const originalResolveFilename = ModuleAny._resolveFilename;

/**
 * @param {string} request
 * @param {any} parent
 * @param {boolean} isMain
 * @param {any} options
 */
ModuleAny._resolveFilename = function patchedResolveFilename(request, parent, isMain, options) {
    for (const [alias, target] of Object.entries(ALIASES)) {
        if (request === alias) {
            const resolved = resolveWithExtensions(target);
            if (resolved) {
                return originalResolveFilename.call(this, resolved, parent, isMain, options);
            }
        }
        const prefix = `${alias}/`;
        if (request.startsWith(prefix)) {
            const sub = request.slice(prefix.length);
            const base = path.join(target, sub);
            const resolved = resolveWithExtensions(base);
            if (resolved) {
                return originalResolveFilename.call(this, resolved, parent, isMain, options);
            }
        }
    }
    return originalResolveFilename.call(this, request, parent, isMain, options);
};
