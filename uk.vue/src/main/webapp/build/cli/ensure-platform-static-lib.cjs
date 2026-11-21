// @ts-check
/// <reference types="node" />
/**
 * SSOT â€” vue-ui/public/lib (L0 static: nittsu icons, base.css, vendor).
 * Äá»“ng bá»™ public/lib â†” dist-runtime/lib sau vite:common (copyPublicDir).
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { detail } = require('./lib/build-log.cjs');

const PUBLIC_LIB = path.join(COMMON_ROOT, 'vue-ui/public/lib');
const DIST_RUNTIME_LIB = path.join(COMMON_ROOT, 'runtime/dist-runtime/lib');
const NUMBERED_REL = path.join('nittsu', 'ui', 'style', 'stylesheets', 'images', 'icons', 'numbered');

/** @param {string} dir */
function countFiles(dir) {
    if (!fs.existsSync(dir)) {
        return 0;
    }
    return fs.readdirSync(dir).filter((f) => fs.statSync(path.join(dir, f)).isFile()).length;
}

/** @param {string} fromDir @param {string} toDir */
function copyTree(fromDir, toDir) {
    if (!fs.existsSync(fromDir)) {
        return 0;
    }
    fs.mkdirSync(toDir, { recursive: true });
    let copied = 0;
    for (const entry of fs.readdirSync(fromDir, { withFileTypes: true })) {
        const src = path.join(fromDir, entry.name);
        const dest = path.join(toDir, entry.name);
        if (entry.isDirectory()) {
            copied += copyTree(src, dest);
        } else if (entry.isFile()) {
            const srcSize = fs.statSync(src).size;
            if (srcSize === 0) {
                continue;
            }
            const destSize = fs.existsSync(dest) ? fs.statSync(dest).size : 0;
            if (destSize === 0 || destSize < srcSize) {
                fs.mkdirSync(path.dirname(dest), { recursive: true });
                fs.copyFileSync(src, dest);
                copied += 1;
            }
        }
    }
    return copied;
}

/**
 * Äáº£m báº£o public/lib cÃ³ nittsu assets; mirror sang dist-runtime/lib khi thiáº¿u.
 * @returns {{ numberedPublic: number, numberedDist: number, copied: number }}
 */
function ensurePlatformStaticLib() {
    const numberedPublic = path.join(PUBLIC_LIB, NUMBERED_REL);
    const numberedDist = path.join(DIST_RUNTIME_LIB, NUMBERED_REL);

    let copied = 0;
    const publicCount = countFiles(numberedPublic);
    const distCount = countFiles(numberedDist);

    if (publicCount === 0 && distCount > 0) {
        copied += copyTree(numberedDist, numberedPublic);
        detail(`ensure-platform-static-lib: restored public numbered icons from dist-runtime (${distCount})`);
    } else if (publicCount > 0 && distCount === 0) {
        copied += copyTree(numberedPublic, numberedDist);
        detail(`ensure-platform-static-lib: mirrored numbered icons to dist-runtime/lib (${publicCount})`);
    }

    return {
        numberedPublic: countFiles(numberedPublic),
        numberedDist: countFiles(numberedDist),
        copied,
    };
}

if (require.main === module) {
    const result = ensurePlatformStaticLib();
    if (result.numberedPublic === 0) {
        console.error('[ensure-platform-static-lib] FAILED â€” no numbered icons in vue-ui/public/lib');
        process.exit(1);
    }
    console.log(`[ensure-platform-static-lib] OK numbered=${result.numberedPublic} copied=${result.copied}`);
}

module.exports = { ensurePlatformStaticLib, PUBLIC_LIB, DIST_RUNTIME_LIB, NUMBERED_REL };

