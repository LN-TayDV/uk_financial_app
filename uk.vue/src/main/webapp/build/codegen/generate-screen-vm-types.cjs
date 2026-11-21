// @ts-check
/**
 * uk-build â€” Táº¡o khai bÃ¡o kiá»ƒu cho getModel(screenId) tá»« @Bean screenId.
 *
 * INFRA entry: buildSyncCatalog() (1 pass) â†’ sinh:
 *   routing-graph.generated.ts (path SSOT), screen-dev-loaders.generated.ts (dev import),
 *   screen-bean-ids.d.ts (screenId â†’ VM type only; path map suy tá»« ROUTING_GRAPH trong ambient.d.ts).
 */
const fs = require('fs');
const path = require('path');
const { findVmFiles, parseBeanScreen, screenIdFromPathJs } = require('./parse-screen-bean.cjs');
const { normalizeViewPath } = require('./routing-path-utils.cjs');
const { generateRoutingGraph } = require('./generate-routing-graph.cjs');
const { buildSyncCatalog } = require('./sync-catalog.cjs');
const { screenModelFile } = require('../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const RUNTIME_TYPES = path.join(COMMON_ROOT, 'runtime/types');
const OUT_FILE = path.join(RUNTIME_TYPES, 'screen-bean-ids.d.ts');
const LEGACY_OUT_FILE = path.join(__dirname, '../typescript/generated/screen-bean-ids.d.ts');
const LEGACY_VIEW_TYPES = path.join(COMMON_ROOT, '../view/types');

/** @param {{ viewRoot?: string, outFile?: string, catalog?: ReturnType<typeof buildSyncCatalog>, webAppId?: string }} [options] */
function generateScreenBeanIdTypes(options = {}) {
    const outFile = options.outFile || OUT_FILE;
    const catalog = options.catalog || buildSyncCatalog(COMMON_ROOT, {
        viewRoot: options.viewRoot,
        webAppId: options.webAppId,
    });
    const vmFiles = catalog.vmFiles;
    /** @type {Array<{ screenId: string, className: string, importPath: string }>} */
    const entries = [];

    for (const bean of catalog.beans) {
        const { vmFile, parsed } = bean;
        const viewRootGuess = vmFile.replace(/[\\/]view[\\/].*$/, `${path.sep}view`);
        if (parsed.isScreenModal && !parsed.registerOnly) {
            console.warn(
                `[uk-build] ${path.relative(viewRootGuess, vmFile)} â€” ScreenModal cáº§n registerOnly: true (modal registry)`,
            );
        }
        if (!parsed.isScreenModal && parsed.registerOnly) {
            console.warn(
                `[uk-build] ${path.relative(viewRootGuess, vmFile)} â€” registerOnly: true nhÆ°ng khÃ´ng extends ScreenModal`,
            );
        }
        const viewPath = normalizeViewPath(parsed.path);
        const parts = viewPath.split('/').filter(Boolean);
        const folderId = parts[parts.length - 1];
        const modulePath = parts.slice(0, -1).join('/');
        const beanFile = screenModelFile(modulePath, folderId);
        const importPath = `@view/${viewPath}/${beanFile.replace(/\.ts$/, '')}`;
        entries.push({
            screenId: parsed.screenId,
            className: parsed.className,
            importPath,
        });
    }

    entries.sort((a, b) => a.screenId.localeCompare(b.screenId));

    const lines = [
        '/**',
        ' * @generated uk-build â€” UkScreenBeanMap (screenId â†’ VM). KhÃ´ng sá»­a tay.',
        ' * Path / ntsModal: UkScreenBeanPathMap suy tá»« ROUTING_GRAPH (ambient.d.ts).',
        ' * Cáº­p nháº­t: npm run uk -- sync',
        ' */',
        '',
        'declare global {',
        '    interface UkScreenBeanMap {',
        ...entries.map(
            (e) => `        '${e.screenId}': import('${e.importPath}').${e.className};`,
        ),
        '    }',
        '}',
        '',
        'export {};',
        '',
    ];

    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, lines.join('\n'), 'utf8');
    if (fs.existsSync(LEGACY_OUT_FILE)) {
        fs.unlinkSync(LEGACY_OUT_FILE);
    }

    let routing = { screens: 0, modules: 0 };

    if (!options.viewRoot) {
        routing = generateRoutingGraph(catalog.commonRoot, catalog);
    }

    if (fs.existsSync(LEGACY_VIEW_TYPES)) {
        fs.rmSync(LEGACY_VIEW_TYPES, { recursive: true, force: true });
    }

    for (const vmFile of vmFiles) {
        const dts = vmFile.replace(/\.vm\.ts$/, '.vm.d.ts');
        if (fs.existsSync(dts)) {
            fs.unlinkSync(dts);
        }
        const js = vmFile.replace(/\.vm\.ts$/, '.vm.js');
        if (fs.existsSync(js)) {
            fs.unlinkSync(js);
        }
    }

    return { written: entries.length, routing, catalog };
}

if (require.main === module) {
    const result = generateScreenBeanIdTypes();
    const { line } = require('../cli/lib/build-log.cjs');
    line(`sync types â€” ${result.written} screenId(s)`);
}

module.exports = {
    generateScreenBeanIdTypes,
    generateScreenVmTypes: generateScreenBeanIdTypes,
    findVmFiles,
    parseBeanScreen,
    screenIdFromPathJs,
};

