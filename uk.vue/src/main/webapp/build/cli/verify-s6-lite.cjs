// @ts-check
/// <reference types="node" />
/**
 * Kiá»ƒm tra tÄ©nh artefact S6 lite (tiÃªn quyáº¿t Â§4.6)
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');

const BASE_FULL = path.join(
    COMMON_ROOT,
    'vue-ui/public/lib/nittsu/ui/style/stylesheets/base.css',
);
const BASE_LITE = path.join(
    COMMON_ROOT,
    'vue-ui/public/lib/nittsu/ui/style/stylesheets/base-lite.css',
);

/** Selector Ä‘áº¡i diá»‡n partial Ä‘Ã£ loáº¡i khá»i base-lite (strict) */
const STRIPPED_MARKERS = [
    '.ntsSwapList',
    '.ui-accordion',
    '.nts-wizard',
    '.listbox-hiring-wrapper',
];

/** CÃ³ thá»ƒ cÃ²n trong menu/commons â€” chá»‰ hiá»ƒn thá»‹ tham kháº£o */
const SOFT_MARKERS = ['#pg-area', '#functions-area', '.ntsAccordion'];

/** @param {string} file */
function read(file) {
    return fs.readFileSync(file, 'utf8');
}

function main() {
    let failed = 0;

    if (!fs.existsSync(BASE_LITE)) {
        console.error('[verify-s6-lite] missing base-lite.css â€” run: npm run build:base-lite');
        process.exit(1);
    }
    if (!fs.existsSync(BASE_FULL)) {
        console.error('[verify-s6-lite] missing base.css');
        process.exit(1);
    }

    const fullKb = (fs.statSync(BASE_FULL).size / 1024).toFixed(1);
    const liteKb = (fs.statSync(BASE_LITE).size / 1024).toFixed(1);
    const fullCss = read(BASE_FULL);
    const liteCss = read(BASE_LITE);

    console.log(`[verify-s6-lite] base.css      ${fullKb} kB`);
    console.log(`[verify-s6-lite] base-lite.css ${liteKb} kB`);

    if (Number(liteKb) >= Number(fullKb)) {
        console.error('[verify-s6-lite] FAIL: base-lite not smaller than base.css');
        failed += 1;
    } else {
        const saved = (Number(fullKb) - Number(liteKb)).toFixed(1);
        console.log(`[verify-s6-lite] OK saved ~${saved} kB vs base.css`);
    }

    for (const marker of STRIPPED_MARKERS) {
        const inFull = fullCss.includes(marker);
        const inLite = liteCss.includes(marker);
        if (inFull && inLite) {
            console.error(`[verify-s6-lite] FAIL: "${marker}" still in base-lite`);
            failed += 1;
        } else if (inFull && !inLite) {
            console.log(`[verify-s6-lite] OK stripped: ${marker}`);
        }
    }

    for (const marker of SOFT_MARKERS) {
        const inLite = liteCss.includes(marker);
        if (inLite) {
            console.log(`[verify-s6-lite] note: "${marker}" in lite (menu/commons ç”±æ¥ã®å¯èƒ½æ€§)`);
        }
    }

    const bundleCss = path.join(COMMON_ROOT, 'runtime/dist-runtime/common.bundle.css');
    if (fs.existsSync(bundleCss)) {
        const bundle = read(bundleCss);
        const hasS6DialogOverride = bundle.includes('hr-dialog-header-bg') && bundle.includes('!important');
        const hasShell = bundle.includes('100dvh');
        if (!hasShell) {
            console.warn('[verify-s6-lite] WARN: shell-shim (100dvh) not in bundle');
            failed += 1;
        } else {
            console.log('[verify-s6-lite] OK bundle has shell-shim');
        }
        if (!hasS6DialogOverride) {
            console.log('[verify-s6-lite] OK bundle L3 lite or no dialog !important leak');
        }
    }

    if (failed > 0) {
        console.error(`[verify-s6-lite] ${failed} warning(s)`);
        process.exit(1);
    }
    console.log('[verify-s6-lite] PASS');
}

main();

