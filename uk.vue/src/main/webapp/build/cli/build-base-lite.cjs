// @ts-check
/// <reference types="node" />
/**
 * base-s6-lite.scss â†’ base-lite.css (L0 thu gá»n)
 * Output: vue-ui/public/lib/.../base-lite.css
 *         vue-ui/dist/lib/... (náº¿u cÃ³)
 */
const fs = require('fs');
const path = require('path');
const sass = require('sass');
const { COMMON_ROOT } = require('./lib/paths.cjs');

const LEGACY_REF = path.join(
    COMMON_ROOT,
    'vue-ui/src/vue/style/legacy-ref',
);
const ENTRY = path.join(LEGACY_REF, 'base-s6-lite.scss');
const OUT_PUBLIC = path.join(
    COMMON_ROOT,
    'vue-ui/public/lib/nittsu/ui/style/stylesheets/base-lite.css',
);
const OUT_DIST = path.join(
    COMMON_ROOT,
    'vue-ui/dist/lib/nittsu/ui/style/stylesheets/base-lite.css',
);
const OUT_RUNTIME = path.join(
    COMMON_ROOT,
    'runtime/dist-runtime/lib/nittsu/ui/style/stylesheets/base-lite.css',
);

/** @param {string} file */
function fileMtime(file) {
    return fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
}

/** @param {string} dir */
function latestMtimeInDir(dir) {
    /** @type {number} */
    let latest = 0;
    /** @param {string} current */
    function walk(current) {
        for (const ent of fs.readdirSync(current, { withFileTypes: true })) {
            const full = path.join(current, ent.name);
            if (ent.isDirectory()) {
                if (ent.name === 'node_modules') {
                    continue;
                }
                walk(full);
                continue;
            }
            if (!/\.(scss|sass)$/.test(ent.name)) {
                continue;
            }
            latest = Math.max(latest, fs.statSync(full).mtimeMs);
        }
    }
    walk(dir);
    return latest;
}

function needsBuild() {
    if (process.env.FORCE_BUILD_BASE_LITE === '1' || process.argv.includes('--force')) {
        return true;
    }
    const srcMtime = Math.max(fileMtime(ENTRY), latestMtimeInDir(LEGACY_REF));
    const outMtime = Math.min(
        fileMtime(OUT_PUBLIC) || Infinity,
        fileMtime(OUT_DIST) || Infinity,
        fileMtime(OUT_RUNTIME) || Infinity,
    );
    if (!fs.existsSync(OUT_PUBLIC)) {
        return true;
    }
    return outMtime < srcMtime;
}

if (!needsBuild()) {
    console.log('[build-base-lite] base-lite.css æœ€æ–° â€” skipï¼ˆå†ãƒ“ãƒ«ãƒ‰: FORCE_BUILD_BASE_LITE=1ï¼‰');
    process.exit(0);
}

fs.mkdirSync(path.dirname(OUT_PUBLIC), { recursive: true });

console.log('[build-base-lite] Compile base-s6-lite.scssâ€¦');
let compiled;
try {
    compiled = sass.compile(ENTRY, {
        style: 'expanded',
        loadPaths: [LEGACY_REF],
        silenceDeprecations: ['import'],
    });
} catch (err) {
    console.error('[build-base-lite] SCSS compile failed:');
    console.error(err);
    process.exit(1);
}

const banner =
    '/* uk.fn S6 lite â€” generated from legacy-ref/base-s6-lite.scss â€” do not edit */\n';
fs.writeFileSync(OUT_PUBLIC, banner + compiled.css, 'utf8');

/** @param {string} dest */
function copyOut(dest) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(OUT_PUBLIC, dest);
}

if (fs.existsSync(path.dirname(OUT_DIST))) {
    copyOut(OUT_DIST);
}
if (fs.existsSync(path.dirname(OUT_RUNTIME))) {
    copyOut(OUT_RUNTIME);
}

const sizeKb = (fs.statSync(OUT_PUBLIC).size / 1024).toFixed(1);
console.log(`[build-base-lite] OK â€” ${OUT_PUBLIC} (${sizeKb} kB)`);

