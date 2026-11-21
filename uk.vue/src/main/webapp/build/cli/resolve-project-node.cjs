// @ts-check
/// <reference types="node" />
/**
 * Chọn Node.js 18+ để chạy Vite / vue-tsc.
 * Nếu hệ thống đang Node 14, dùng bản trong `.tools/node/` (npm run node:install).
 */
const {
    BUNDLED_NODE_VERSION,
    bundledNodeExe,
} = require('./lib/bundled-node.cjs');

const MIN_MAJOR = 18;

function currentNodeMajor() {
    return parseInt(process.versions.node.split('.')[0], 10);
}

/** @returns {string|null} đường dẫn tuyệt đối tới file thực thi `node` */
function resolveProjectNode() {
    if (currentNodeMajor() >= MIN_MAJOR) {
        return process.execPath;
    }
    const bundled = bundledNodeExe();
    if (bundled) {
        return bundled;
    }
    return null;
}

module.exports = { resolveProjectNode, BUNDLED_NODE_VERSION, MIN_MAJOR };
