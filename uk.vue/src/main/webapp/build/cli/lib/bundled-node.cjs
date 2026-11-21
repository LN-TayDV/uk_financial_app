// @ts-check
/// <reference types="node" />
/**
 * Bundled Node — độc lập OS (Win / macOS / Linux)
 * `.tools/node/<version>/bin/node` hoặc `node` trên PATH
 */
const fs = require('fs');
const path = require('path');

const { COMMON_ROOT } = require('./paths.cjs');

function readVoltaNodeVersion() {
    try {
        const pkg = JSON.parse(fs.readFileSync(path.join(COMMON_ROOT, 'package.json'), 'utf8'));
        return pkg.volta?.node || '20.19.0';
    } catch {
        return '20.19.0';
    }
}

const BUNDLED_NODE_VERSION = readVoltaNodeVersion();

/** @returns {boolean} */
function isWindows() {
    return process.platform === 'win32';
}

/** Slug OS-ARCH của Node dist chính thức — vd: darwin-arm64, linux-x64, win-x64 */
function nodeDistSlug() {
    const os = isWindows() ? 'win' : process.platform;
    const arch = process.arch === 'ia32' ? 'x86' : process.arch;
    return `${os}-${arch}`;
}

/** @returns {string} */
function nodeBinaryName() {
    return isWindows() ? 'node.exe' : 'node';
}

function npmBinaryName() {
    return isWindows() ? 'npm.cmd' : 'npm';
}

/**
 * @param {string} [commonRoot]
 * @returns {string}
 */
function bundledNodeRoot(commonRoot = COMMON_ROOT) {
    return path.join(commonRoot, '.tools', 'node', BUNDLED_NODE_VERSION);
}

/**
 * Thư mục chứa node/npm — Unix: `<root>/bin`, Windows zip: `<root>/`
 * @param {string} [commonRoot]
 * @returns {string}
 */
function bundledNodeBinDir(commonRoot = COMMON_ROOT) {
    const root = bundledNodeRoot(commonRoot);
    if (isWindows()) {
        return root;
    }
    return path.join(root, 'bin');
}

/**
 * @param {string} [commonRoot]
 * @returns {string|null}
 */
function bundledNodeExe(commonRoot = COMMON_ROOT) {
    const exe = path.join(bundledNodeBinDir(commonRoot), nodeBinaryName());
    return fs.existsSync(exe) ? exe : null;
}

/**
 * @param {string} [commonRoot]
 * @returns {string|null}
 */
function bundledNpmExe(commonRoot = COMMON_ROOT) {
    const exe = path.join(bundledNodeBinDir(commonRoot), npmBinaryName());
    return fs.existsSync(exe) ? exe : null;
}

/**
 * Resolve theo thứ tự bundled → `node` trên PATH
 * @param {string} [commonRoot]
 * @returns {string}
 */
function resolveNodeCommand(commonRoot = COMMON_ROOT) {
    return bundledNodeExe(commonRoot) ?? 'node';
}

/**
 * Resolve npm — bundled trước, fallback PATH
 * @param {string} [commonRoot]
 * @returns {string}
 */
function resolveNpmCommand(commonRoot = COMMON_ROOT) {
    return bundledNpmExe(commonRoot) ?? (isWindows() ? 'npm.cmd' : 'npm');
}

/** Tên thư mục sau khi giải nén tarball / zip chính thức */
function extractedNodeDirName() {
    return `node-v${BUNDLED_NODE_VERSION}-${nodeDistSlug()}`;
}

module.exports = {
    BUNDLED_NODE_VERSION,
    COMMON_ROOT,
    bundledNodeRoot,
    bundledNodeBinDir,
    bundledNodeExe,
    bundledNpmExe,
    extractedNodeDirName,
    isWindows,
    nodeBinaryName,
    npmBinaryName,
    nodeDistSlug,
    resolveNodeCommand,
    resolveNpmCommand,
};
