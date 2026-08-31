// @ts-check
/**
 * Kiểm tra legacy-ref component SCSS đã có L1 shim tương ứng (bundle mode, không base.css)
 */
const fs = require('fs');
const path = require('path');
const { COMMON_ROOT } = require('./lib/paths.cjs');

const LEGACY_DIR = path.join(COMMON_ROOT, 'vue-ui/src/vue/style/legacy-ref/components');
const SHIMS_DIR = path.join(COMMON_ROOT, 'vue-ui/src/vue/style/shims');
const STACK_TS = path.join(COMMON_ROOT, 'vue-ui/src/vue/style/style-stack.ts');

/** legacy _foo.scss → shim name (null = covered elsewhere) */
const LEGACY_TO_SHIM = {
    accordion: 'accordion-shim',
    buttontable: 'buttons-shim',
    button: 'buttons-shim',
    caret: null,
    checkbox: 'forms-shim',
    color: null,
    combobox: 'combobox-shim',
    commons: 'frame-shim',
    datetime: 'forms-shim',
    datepicker: 'datepicker-panel-shim',
    dialog: 'dialog-shim',
    editor: 'forms-shim',
    extable: null,
    'form-label': 'forms-shim',
    'fileupload': 'fileupload-multi-shim',
    fixedtable: 'fixed-table-shim',
    functionpanel: 'misc-shim',
    gridlist: 'gridlist-shim',
    helpbutton: 'helpbutton-shim',
    icons: 'icons-shim',
    ignitecommons: null,
    images: null,
    'imagepreview': null,
    legendbutton: 'helpbutton-shim',
    linkbutton: 'buttons-shim',
    listbox: 'listbox-shim',
    'listbox-hiring': 'listbox-hiring-shim',
    mgrid: null,
    monthdays: 'forms-shim',
    ntsgrid: null,
    panel: 'panel-shim',
    radiobox: 'forms-shim',
    searchbox: 'searchbox-shim',
    swaplist: 'swaplist-shim',
    switchbutton: 'buttons-shim',
    tabpanel: 'tabpanel-shim',
    tgrid: null,
    treedrag: 'tree-shim',
    treegridview: 'treegrid-shim',
    updown: 'buttons-shim',
    userguide: 'userguide-shim',
    widget: 'widget-shim',
    wizard: 'wizard-shim',
    assy: null,
    'block-ui': null,
    contextmenu: null,
    limitedlabel: null,
};

function readRegistry() {
    const src = fs.readFileSync(STACK_TS, 'utf8');
    const m = src.match(/export const SHIM_REGISTRY = \[([\s\S]*?)\] as const/);
    if (!m) throw new Error('SHIM_REGISTRY not found');
    return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
}

function main() {
    const registry = new Set(readRegistry());
    const warnings = [];
    const errors = [];

    const legacyFiles = fs
        .readdirSync(LEGACY_DIR)
        .filter((f) => f.startsWith('_') && f.endsWith('.scss'))
        .map((f) => f.slice(1, -'.scss'.length));

    for (const name of legacyFiles.sort()) {
        const shim = LEGACY_TO_SHIM[name];
        if (shim == null) {
            warnings.push(`legacy _${name}.scss — no L1 shim mapped (may need port)`);
            continue;
        }
        if (shim.endsWith('.scss')) continue;
        if (!registry.has(shim)) {
            errors.push(`mapped shim missing from SHIM_REGISTRY: ${name} → ${shim}`);
        }
        const shimPath = path.join(SHIMS_DIR, `${shim}.scss`);
        if (!fs.existsSync(shimPath)) {
            errors.push(`shim file missing: ${shim}.scss (for _${name}.scss)`);
        }
    }

    const nittsuRefs = [];
    function walk(dir) {
        for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, ent.name);
            if (ent.isDirectory()) {
                if (['legacy-ref', 'test-dist', 'node_modules', 'dist'].includes(ent.name)) continue;
                walk(full);
            } else if (ent.name.endsWith('.scss') && !ent.name.startsWith('_embedded')) {
                const text = fs.readFileSync(full, 'utf8');
                if (/nittsu\/ui\/style|uk-numbered-icon-base|uk-icon-base/.test(text)) {
                    nittsuRefs.push(path.relative(COMMON_ROOT, full).replace(/\\/g, '/'));
                }
            }
        }
    }
    walk(path.join(COMMON_ROOT, 'vue-ui/src/vue'));

    console.log('[verify-component-styles] legacy components:', legacyFiles.length);
    console.log('[verify-component-styles] SHIM_REGISTRY:', registry.size);
    if (warnings.length) {
        console.log('  warnings (no shim yet):');
        warnings.forEach((w) => console.warn(`    ⚠ ${w}`));
    }
    if (nittsuRefs.length) {
        console.log('  files still referencing /lib/nittsu icons:');
        nittsuRefs.forEach((f) => console.warn(`    ⚠ ${f}`));
    }
    if (errors.length) {
        console.error('[verify-component-styles] FAILED');
        errors.forEach((e) => console.error(`  ✗ ${e}`));
        process.exit(1);
    }
    console.log('[verify-component-styles] OK');
}

main();
