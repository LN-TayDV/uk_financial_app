// @ts-check
/**
 * Đọc componentRegistry + layout tags — auto-import index.vue (SSOT: registry.ts).
 */
const fs = require('fs');
const path = require('path');

const COMMON_ROOT = path.resolve(__dirname, '../..');
const REGISTRY_TS = path.join(COMMON_ROOT, 'vue-ui/src/vue/components/registry.ts');
const LAYOUT_TS = path.join(COMMON_ROOT, 'screen-runtime/src/layout/register-screen-layouts.ts');

/** @typedef {{ exportName: string, importFrom: string }} ComponentImportSpec */

/** @returns {Map<string, ComponentImportSpec>} tag → import */
function loadUiComponentTagMap() {
    const code = fs.readFileSync(REGISTRY_TS, 'utf8');
    /** @type {Map<string, string>} */
    const exportToImport = new Map();

    for (const match of code.matchAll(/import\s+(\w+)\s+from\s+'(\.\.\/[^']+\.vue)';/g)) {
        const exportName = match[1];
        const rel = match[2].replace(/^\.\.\//, '');
        exportToImport.set(exportName, `@/vue/${rel}`);
    }

    /** @type {Map<string, ComponentImportSpec>} */
    const tagMap = new Map();
    const entryRe = /\{\s*tags:\s*\[([^\]]+)\][\s\S]*?exportName:\s*'(\w+)'/g;

    for (const match of code.matchAll(entryRe)) {
        const tags = match[1]
            .split(',')
            .map((part) => part.trim().replace(/['"]/g, ''))
            .filter(Boolean);
        const exportName = match[2];
        const importFrom = exportToImport.get(exportName);
        if (!importFrom) {
            continue;
        }
        for (const tag of tags) {
            tagMap.set(tag, { exportName, importFrom });
        }
        tagMap.set(exportName, { exportName, importFrom });
    }

    return tagMap;
}

/** @returns {Map<string, ComponentImportSpec>} */
function loadLayoutTagMap() {
    const code = fs.readFileSync(LAYOUT_TS, 'utf8');
    /** @type {Map<string, string>} */
    const exportToImport = new Map();

    for (const match of code.matchAll(/import\s+(\w+)\s+from\s+'(\.\/[^']+\.vue)';/g)) {
        exportToImport.set(match[1], `@screen/layout/${match[2].replace(/^\.\//, '')}`);
    }

    /** @type {Map<string, ComponentImportSpec>} */
    const tagMap = new Map();
    for (const match of code.matchAll(/\[\s*(\w+)\s*,\s*'([^']+)'\s*\]/g)) {
        const exportName = match[1];
        const tag = match[2];
        const importFrom = exportToImport.get(exportName);
        if (!importFrom) {
            continue;
        }
        tagMap.set(tag, { exportName, importFrom });
        tagMap.set(exportName, { exportName, importFrom });
    }

    return tagMap;
}

let cachedTagMap;

/** @returns {Map<string, ComponentImportSpec>} */
function getScreenComponentTagMap() {
    if (!cachedTagMap) {
        cachedTagMap = new Map([...loadUiComponentTagMap(), ...loadLayoutTagMap()]);
        // screen-runtime dialog footer (modal)
        cachedTagMap.set('screen-dialog-footer', {
            exportName: 'ScreenDialogFooter',
            importFrom: '@screen/dialog/ScreenDialogFooter.vue',
        });
        cachedTagMap.set('ScreenDialogFooter', {
            exportName: 'ScreenDialogFooter',
            importFrom: '@screen/dialog/ScreenDialogFooter.vue',
        });
    }
    return cachedTagMap;
}

/** @param {string} source */
function findUsedTemplateTags(source) {
    const templateMatch = source.match(/<template[^>]*>([\s\S]*?)<\/template>/i);
    if (!templateMatch) {
        return [];
    }
    const body = templateMatch[1];
    const tagMap = getScreenComponentTagMap();
    const used = new Set();

    for (const tag of tagMap.keys()) {
        if (/^[A-Z]/.test(tag)) {
            const re = new RegExp(`<${tag}(?:\\s|>|/)`, 'g');
            if (re.test(body)) {
                used.add(tag);
            }
            continue;
        }
        const re = new RegExp(`<${tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:\\s|>|/)`, 'g');
        if (re.test(body)) {
            used.add(tag);
        }
    }

    return [...used];
}

/** @param {string} source */
function buildComponentImportLines(source) {
    const tagMap = getScreenComponentTagMap();
    const usedTags = findUsedTemplateTags(source);
    /** @type {Map<string, ComponentImportSpec>} */
    const toImport = new Map();

    for (const tag of usedTags) {
        const spec = tagMap.get(tag);
        if (!spec) {
            continue;
        }
        if (new RegExp(`import\\s+${spec.exportName}\\s+from`).test(source)) {
            continue;
        }
        toImport.set(spec.exportName, spec);
    }

    return [...toImport.values()].map(
        (spec) => `import ${spec.exportName} from '${spec.importFrom}';`,
    );
}

module.exports = {
    getScreenComponentTagMap,
    buildComponentImportLines,
};
