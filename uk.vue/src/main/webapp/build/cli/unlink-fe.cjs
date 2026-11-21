// @ts-check
/// <reference types="node" />
/**
 * Gỡ webapp/common junction/copy — product WAR chỉ giữ view/ + config/.
 * IDE compile trỏ trực tiếp uk.vue hub (npm run uk -- sync).
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT, IS_WIN } = require('./lib/paths.cjs');
const { listWebappRoots } = require('../config/webapps.cjs');
const { line } = require('./lib/build-log.cjs');

/** @param {string} target */
function isJunctionOrSymlink(target) {
    try {
        const st = fs.lstatSync(target);
        return st.isSymbolicLink();
    } catch {
        return false;
    }
}

/** @param {string} commonDir */
function removeCommonDir(commonDir) {
    if (!fs.existsSync(commonDir)) {
        return false;
    }
    fs.rmSync(commonDir, { recursive: true, force: true });
    return true;
}

const entries = listWebappRoots(COMMON_ROOT, { vueOnly: true, webAppId: 'all' });
for (const entry of entries) {
    const commonDir = path.join(entry.webappRoot, 'common');
    const rel = path.relative(COMMON_ROOT, commonDir).replace(/\\/g, '/');
    if (!fs.existsSync(commonDir)) {
        line(`unlink-fe skip — ${rel} (absent)`);
        continue;
    }
    const linked = isJunctionOrSymlink(commonDir);
    removeCommonDir(commonDir);
    line(`unlink-fe ok — ${rel}${linked ? ' (junction removed)' : ''}`);
}

line('unlink-fe done — product webapp = view/ + config/ only; IDE → uk.vue via npm run uk -- sync');
