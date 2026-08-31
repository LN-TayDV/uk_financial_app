// @ts-check
/// <reference types="node" />
/**
 * Kiểm tra L0 static — numbered icons, vendor JS/CSS tối thiểu.
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const {
    PUBLIC_LIB,
    DIST_RUNTIME_LIB,
    NUMBERED_REL,
    ensurePlatformStaticLib,
} = require('./ensure-platform-static-lib.cjs');
const { restoreNittsuLib } = require('./restore-nittsu-lib.cjs');

function main() {
    const errors = [];
    const warnings = [];

    restoreNittsuLib();
    const sync = ensurePlatformStaticLib();
    const numberedPublic = path.join(PUBLIC_LIB, NUMBERED_REL);
    const numberedDist = path.join(DIST_RUNTIME_LIB, NUMBERED_REL);

    if (sync.numberedPublic < 10) {
        errors.push(`numbered icons missing in public/lib (${sync.numberedPublic} files)`);
    }
    for (const id of ['1.svg', '1.png', '103.svg']) {
        const p = path.join(numberedPublic, id);
        if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
            errors.push(`missing sample icon: vue-ui/public/lib/${NUMBERED_REL}/${id}`);
        }
    }

    const vendorChecks = [
        'generic/jquery/jquery.min.js',
        'generic/jqueryui/jquery-ui.css',
        'generic/spectrum/spectrum.css',
        'generic/pdfjs/pdf.js',
        'generic/pdfjs/pdf.worker.js',
    ];
    for (const rel of vendorChecks) {
        const p = path.join(PUBLIC_LIB, rel);
        if (!fs.existsSync(p) || fs.statSync(p).size === 0) {
            warnings.push(`vendor static missing or empty: ${rel} (run npm install / restore-vendor-libs)`);
        }
    }

    if (sync.numberedDist === 0 && sync.numberedPublic > 0) {
        warnings.push('dist-runtime/lib numbered icons empty — run npm run vite:common');
    }

    if (errors.length) {
        console.error('[verify-static-assets] FAILED');
        errors.forEach((e) => console.error(`  ✗ ${e}`));
        process.exit(1);
    }

    console.log('[verify-static-assets] OK');
    console.log(`  numbered public: ${sync.numberedPublic}`);
    console.log(`  numbered dist-runtime: ${sync.numberedDist}`);
    if (warnings.length) {
        console.log('  warnings:');
        warnings.forEach((w) => console.warn(`    ⚠ ${w}`));
    }
}

main();
