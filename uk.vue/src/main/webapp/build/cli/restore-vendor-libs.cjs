// @ts-check
/// <reference types="node" />
/**
 * KhÃ´i phá»¥c vendor JS/CSS dÆ°á»›i vue-ui/public/lib khi file rá»—ng (0 byte).
 * NguyÃªn nhÃ¢n thÆ°á»ng gáº·p: junction webapp/common â†” hub bá»‹ sync Gradle ghi Ä‘Ã¨.
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');
const { detail } = require('./lib/build-log.cjs');

const PUBLIC_LIB = path.join(COMMON_ROOT, 'vue-ui/public/lib');
const DIST_RUNTIME_LIB = path.join(COMMON_ROOT, 'runtime/dist-runtime/lib');
const VENDOR_DIR = path.join(COMMON_ROOT, 'build/vendor');

/** @param {string} filePath */
function needsRestore(filePath) {
    try {
        const st = fs.statSync(filePath);
        return st.size === 0;
    } catch {
        return true;
    }
}

/**
 * @param {string} from
 * @param {string} to
 * @param {string} label
 */
function copyIfNeeded(from, to, label, always = false) {
    if (!always && !needsRestore(to)) {
        return false;
    }
    if (!fs.existsSync(from)) {
        detail(`restore-vendor skip â€” missing npm package: ${label} (${from})`);
        return false;
    }
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    detail(`restore-vendor ${path.relative(COMMON_ROOT, to).replace(/\\/g, '/')}`);
    mirrorPublicLibToDistRuntime(to);
    return true;
}

/** @param {string} publicLibFile */
function mirrorPublicLibToDistRuntime(publicLibFile) {
    const rel = path.relative(PUBLIC_LIB, publicLibFile);
    if (rel.startsWith('..')) {
        return;
    }
    const distTarget = path.join(DIST_RUNTIME_LIB, rel);
    fs.mkdirSync(path.dirname(distTarget), { recursive: true });
    fs.copyFileSync(publicLibFile, distTarget);
}

function restoreVendorLibs() {
    const nm = path.join(COMMON_ROOT, 'node_modules');
    const copies = [
        {
            from: path.join(nm, 'jquery/dist/jquery.min.js'),
            to: path.join(PUBLIC_LIB, 'generic/jquery/jquery.min.js'),
            label: 'jquery',
        },
        {
            from: path.join(nm, 'jquery-ui/dist/jquery-ui.min.js'),
            to: path.join(PUBLIC_LIB, 'generic/jqueryui/jquery-ui.min.js'),
            label: 'jquery-ui',
        },
        {
            from: path.join(nm, 'jquery-ui/dist/themes/base/jquery-ui.min.css'),
            to: path.join(PUBLIC_LIB, 'generic/jqueryui/jquery-ui.css'),
            label: 'jquery-ui css',
        },
        {
            from: path.join(nm, 'jquery-ui/dist/themes/base/jquery-ui.min.css'),
            to: path.join(PUBLIC_LIB, 'generic/jqueryui/jquery-ui.min.css'),
            label: 'jquery-ui min css',
        },
        {
            from: path.join(nm, 'spectrum-colorpicker/spectrum.js'),
            to: path.join(PUBLIC_LIB, 'generic/spectrum/spectrum.js'),
            label: 'spectrum',
        },
        {
            from: path.join(nm, 'spectrum-colorpicker/spectrum.css'),
            to: path.join(PUBLIC_LIB, 'generic/spectrum/spectrum.css'),
            label: 'spectrum css',
        },
        {
            from: path.join(nm, '@chenfengyuan/datepicker/dist/datepicker.js'),
            to: path.join(PUBLIC_LIB, 'generic/jquery/datepicker.js'),
            label: 'datepicker',
        },
        {
            from: path.join(VENDOR_DIR, 'datepicker.vi-VN.js'),
            to: path.join(PUBLIC_LIB, 'generic/jquery/datepicker.vi-VN.js'),
            label: 'datepicker vi-VN',
            always: true,
        },
        {
            from: path.join(nm, 'pdfjs-dist/legacy/build/pdf.min.js'),
            to: path.join(PUBLIC_LIB, 'generic/pdfjs/pdf.js'),
            label: 'pdfjs',
            always: true,
        },
        {
            from: path.join(nm, 'pdfjs-dist/legacy/build/pdf.worker.min.js'),
            to: path.join(PUBLIC_LIB, 'generic/pdfjs/pdf.worker.js'),
            label: 'pdfjs worker',
            always: true,
        },
        {
            from: path.join(nm, 'echarts/dist/echarts.min.js'),
            to: path.join(PUBLIC_LIB, 'generic/echarts/echarts.min.js'),
            label: 'echarts',
        },
    ];

    let restored = 0;
    for (const entry of copies) {
        if (copyIfNeeded(entry.from, entry.to, entry.label, entry.always)) {
            restored += 1;
        }
    }
    return restored;
}

if (require.main === module) {
    const count = restoreVendorLibs();
    const { restoreNittsuLib } = require('./restore-nittsu-lib.cjs');
    restoreNittsuLib();
    const { ensurePlatformStaticLib } = require('./ensure-platform-static-lib.cjs');
    ensurePlatformStaticLib();
    if (count === 0) {
        detail('restore-vendor skip â€” public/lib vendor files already present');
    }
}

module.exports = { restoreVendorLibs, needsRestore, restoreNittsuLib: require('./restore-nittsu-lib.cjs').restoreNittsuLib };

