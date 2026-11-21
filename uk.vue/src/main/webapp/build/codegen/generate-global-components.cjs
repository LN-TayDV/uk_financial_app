// @ts-check
/**
 * Sinh config/global-components.d.ts â€” tag â†’ typeof SFC (props Ä‘Ãºng cho Volar).
 */
const fs = require('fs');
const path = require('path');

const WEBAPP_ROOT = path.resolve(__dirname, '../..');
const REGISTRY_TS = path.join(WEBAPP_ROOT, 'vue-ui/src/vue/components/registry.ts');
const LAYOUT_TS = path.join(
    WEBAPP_ROOT,
    'runtime/src/layout/register-screen-layouts.ts',
);
const OUT_FILE = path.join(WEBAPP_ROOT, 'config/global-components.d.ts');

/** @param {string} file @param {RegExp} importRe */
function parseVueImports(file, importRe) {
    const code = fs.readFileSync(file, 'utf8');
    /** @type {Map<string, string>} exportName â†’ relative import */
    const map = new Map();
    for (const match of code.matchAll(importRe)) {
        map.set(match[1], match[2]);
    }
    return map;
}

/** @returns {{ tag: string, exportName: string }[]} */
function parseRegistryTags() {
    const code = fs.readFileSync(REGISTRY_TS, 'utf8');
    /** @type {{ tag: string, exportName: string }[]} */
    const entries = [];
    const entryRe = /\{\s*tags:\s*\[([^\]]+)\][\s\S]*?exportName:\s*'(\w+)'/g;
    for (const match of code.matchAll(entryRe)) {
        const exportName = match[2];
        const tags = match[1]
            .split(',')
            .map((part) => part.trim().replace(/['"]/g, ''))
            .filter(Boolean);
        for (const tag of tags) {
            entries.push({ tag, exportName });
        }
    }
    return entries;
}

/** @returns {{ tag: string, exportName: string }[]} */
function parseLayoutTags() {
    const code = fs.readFileSync(LAYOUT_TS, 'utf8');
    /** @type {{ tag: string, exportName: string }[]} */
    const entries = [];
    for (const match of code.matchAll(/\[\s*(\w+)\s*,\s*'([^']+)'\s*\]/g)) {
        entries.push({ tag: match[2], exportName: match[1] });
    }
    return entries;
}

function generateGlobalComponentsDts() {
    const registryImports = parseVueImports(
        REGISTRY_TS,
        /import\s+(\w+)\s+from\s+'(\.\.\/[^']+\.vue)';/g,
    );
    const layoutImports = parseVueImports(
        LAYOUT_TS,
        /import\s+(\w+)\s+from\s+'(\.\/[^']+\.vue)';/g,
    );
    const layoutExtraImports = parseVueImports(
        LAYOUT_TS,
        /import\s+(\w+)\s+from\s+'(\.\.\/[^']+\.vue)';/g,
    );

    /** @type {Map<string, { exportName: string, importPath: string }>} */
    const tagMap = new Map();

    for (const { tag, exportName } of parseRegistryTags()) {
        if (tag === 'nts-dialog') {
            continue;
        }
        const rel = registryImports.get(exportName);
        if (!rel) {
            continue;
        }
        const entry = {
            exportName,
            importPath: `../vue-ui/src/vue/${rel.replace(/^\.\.\//, '')}`,
        };
        tagMap.set(tag, entry);
        tagMap.set(exportName, entry);
    }

    for (const { tag, exportName } of parseLayoutTags()) {
        const rel = layoutImports.get(exportName) ?? layoutExtraImports.get(exportName);
        if (!rel) {
            continue;
        }
        const importPath = rel.startsWith('../')
            ? `../runtime/src/${rel.replace(/^\.\.\//, '')}`
            : `../runtime/src/layout/${rel.replace(/^\.\//, '')}`;
        const entry = { exportName, importPath };
        tagMap.set(tag, entry);
        tagMap.set(exportName, entry);
    }

    /** @type {Map<string, string>} exportName â†’ importPath */
    const exportImports = new Map();
    for (const entry of tagMap.values()) {
        exportImports.set(entry.exportName, entry.importPath);
    }

    const importLines = [...exportImports.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, importPath]) => `import type ${name} from '${importPath}';`);

    const uniqueTags = [...tagMap.keys()].sort((a, b) => a.localeCompare(b));

    const mapLines = uniqueTags.map((tag) => {
        const { exportName } = tagMap.get(tag);
        const key = /^[A-Za-z_][A-Za-z0-9_]*$/.test(tag) ? tag : `'${tag}'`;
        return `    ${key}: typeof ${exportName};`;
    });

    const lines = [
        '/**',
        ' * @generated uk-build â€” GlobalComponents SSOT. KhÃ´ng sá»­a tay.',
        ' * Cáº­p nháº­t: npm run uk -- sync',
        ' * Nguá»“n: vue-ui/.../registry.ts + register-screen-layouts.ts',
        ' */',
        '',
        "import type ScreenDialog from '../runtime/src/dialog/ScreenDialog.vue';",
        "import type ScreenDialogFooter from '../runtime/src/dialog/ScreenDialogFooter.vue';",
        ...importLines,
        '',
        'type GlobalComponentsMap = {',
        "    /** ScreenDialog â€” thay NtsDialog cho ntsModal */",
        "    'nts-dialog': typeof ScreenDialog;",
        '    NtsDialog: typeof ScreenDialog;',
        ...mapLines,
        "    ScreenDialogFooter: typeof ScreenDialogFooter;",
        "    'screen-dialog-footer': typeof ScreenDialogFooter;",
        '};',
        '',
        "declare module 'vue' {",
        '    export interface GlobalComponents extends GlobalComponentsMap {}',
        '}',
        '',
        "declare module '@vue/runtime-core' {",
        '    export interface GlobalComponents extends GlobalComponentsMap {}',
        '}',
        '',
        '/// <reference path="../runtime/types/ambient.d.ts" />',
        '/// <reference path="./screen-globals.d.ts" />',
        '',
        'export {};',
        '',
    ];

    fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
    fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');
    return { written: uniqueTags.length };
}

if (require.main === module) {
    const result = generateGlobalComponentsDts();
    const { line } = require('../cli/lib/build-log.cjs');
    line(`global-components â€” ${result.written} tag(s)`);
}

module.exports = { generateGlobalComponentsDts };

