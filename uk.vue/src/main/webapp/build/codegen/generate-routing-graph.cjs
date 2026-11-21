// @ts-check
/**
 * SSOT routing graph â€” ProgramsManager (COM registry) + @Bean â†’ build + runtime.
 */
const fs = require('fs');
const path = require('path');
const { modulePathFromViewPath, normalizeViewPath } = require('./routing-path-utils.cjs');
const { buildSyncCatalog } = require('./sync-catalog.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

const RUNTIME_TYPES = path.join(COMMON_ROOT, 'runtime/types');
const GRAPH_OUT = path.join(RUNTIME_TYPES, 'routing-graph.generated.ts');
const DEV_LOADERS_OUT = path.join(RUNTIME_TYPES, 'screen-dev-loaders.generated.ts');

/**
 * @param {ReturnType<typeof buildSyncCatalog>} catalog
 */
function devLoaderRowsFromCatalog(catalog) {
    const { screenModelFile } = require('../screen-discovery/discover-screen-modules.cjs');
    /** @type {Array<{ viewPath: string, screenId: string, beanImport: string, viewImport: string }>} */
    const rows = [];

    for (const bean of catalog.beans) {
        const viewPath = normalizeViewPath(bean.parsed.path);
        if (!viewPath) {
            continue;
        }
        const parts = viewPath.split('/').filter(Boolean);
        if (parts.length < 2) {
            throw new Error(`[routing-graph] Invalid @Bean path "${bean.parsed.path}" in ${bean.vmFile}`);
        }
        const screenId = parts[parts.length - 1];
        const modulePath = parts.slice(0, -1).join('/');
        const screenDir = path.dirname(bean.vmFile);
        const indexVue = path.join(screenDir, 'index.vue');
        if (!fs.existsSync(indexVue)) {
            throw new Error(`[routing-graph] Missing index.vue for @Bean ${bean.parsed.screenId} at ${indexVue}`);
        }
        const beanFile = screenModelFile(modulePath, screenId);
        rows.push({
            viewPath,
            screenId: bean.parsed.screenId,
            beanImport: `@view/${viewPath}/${beanFile}`,
            viewImport: `@view/${viewPath}/index.vue`,
        });
    }

    return rows.sort((a, b) => a.viewPath.localeCompare(b.viewPath));
}

/**
 * @param {ReturnType<typeof buildSyncCatalog>} catalog
 */
function routingScreensFromCatalog(catalog) {
    /** @type {Array<{ screenId: string, path: string, modulePath: string, webAppId: string, registerOnly: boolean, programId?: string, programPath?: string }>} */
    const screens = [];

    for (const bean of catalog.beans) {
        const viewPath = normalizeViewPath(bean.parsed.path);
        const modulePath = modulePathFromViewPath(viewPath);
        if (!modulePath) {
            throw new Error(`[routing-graph] invalid @Bean path (need module/screen): ${bean.parsed.path}`);
        }
        /** @type {{ screenId: string, path: string, modulePath: string, webAppId: string, registerOnly: boolean, programId?: string, programPath?: string }} */
        const screen = {
            screenId: bean.parsed.screenId,
            path: viewPath,
            modulePath,
            webAppId: bean.webAppId,
            registerOnly: bean.parsed.registerOnly,
        };
        if (bean.programId) {
            screen.programId = bean.programId;
            screen.programPath = bean.programPath;
        }
        screens.push(screen);
    }

    return screens.sort((a, b) => a.path.localeCompare(b.path));
}

/**
 * @param {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>} programsById
 * @param {ReturnType<typeof routingScreensFromCatalog>} screens
 */
function buildRoutingModules(programsById, screens) {
    const { modulePathFromViewPath } = require('./routing-path-utils.cjs');

    /** @type {Map<string, { webAppId: string, modulePath: string }>} */
    const modules = new Map();

    for (const [, program] of programsById) {
        const modulePath = modulePathFromViewPath(program.path);
        if (!modulePath) {
            throw new Error(
                `[routing-graph] ProgramsManager ${program.programId} â€” path khÃ´ng há»£p lá»‡: ${program.pPath}`,
            );
        }
        modules.set(`${program.webAppId}:${modulePath}`, {
            webAppId: program.webAppId,
            modulePath,
        });
    }

    for (const [, { webAppId, modulePath }] of modules) {
        const hasScreen = screens.some((s) => s.webAppId === webAppId && s.modulePath === modulePath);
        if (!hasScreen) {
            throw new Error(
                `[routing-graph] ProgramsManager ${webAppId}/${modulePath} â€” thiáº¿u @Bean screen trong view`,
            );
        }
    }

    for (const [programId, program] of programsById) {
        const modulePath = modulePathFromViewPath(program.path);
        const linked = screens.some(
            (s) => s.webAppId === program.webAppId
                && s.modulePath === modulePath
                && s.programId === programId,
        );
        if (!linked) {
            throw new Error(
                `[routing-graph] ProgramsManager ${programId} (${program.webAppId}/${modulePath}) â€” @Bean thiáº¿u programId khá»›p`,
            );
        }
    }

    return [...modules.values()].sort((a, b) => {
        const byApp = a.webAppId.localeCompare(b.webAppId);
        return byApp !== 0 ? byApp : a.modulePath.localeCompare(b.modulePath);
    });
}

/** @param {ReturnType<typeof devLoaderRowsFromCatalog>} devRows */
function writeDevLoaders(devRows) {
    const lines = [
        '/**',
        ' * @generated uk-build â€” dev screen loaders (sync catalog). KhÃ´ng sá»­a tay.',
        ' * Path SSOT: ROUTING_GRAPH[].path â€” keys á»Ÿ Ä‘Ã¢y khá»›p path, khÃ´ng cÃ³ path array riÃªng.',
        ' * SSOT codegen: build/codegen/generate-routing-graph.cjs',
        ' */',
        '// @ts-nocheck â€” import @view/* chá»‰ resolve bá»Ÿi Vite dev (alias)',
        '',
        "import type { Component } from 'vue';",
        '',
        'export type ScreenDevViewModule = { default: Component };',
        '',
        'export type ScreenDevLoaderEntry = {',
        '    readonly screenId: string;',
        '    readonly loadBean: () => Promise<unknown>;',
        '    readonly loadView: () => Promise<ScreenDevViewModule>;',
        '};',
        '',
        '/** Dev â€” literal import(); Record keys = ROUTING_GRAPH[].path */',
        'export const SCREEN_DEV_LOADERS: Readonly<Record<string, ScreenDevLoaderEntry>> = {',
        ...devRows.map((row) => `    '${row.viewPath}': {
        screenId: '${row.screenId}',
        loadBean: () => import('${row.beanImport}'),
        loadView: () => import('${row.viewImport}'),
    },`),
        '};',
        '',
    ];

    fs.mkdirSync(path.dirname(DEV_LOADERS_OUT), { recursive: true });
    fs.writeFileSync(DEV_LOADERS_OUT, lines.join('\n'), 'utf8');
}

/** @param {ReturnType<typeof routingScreensFromCatalog>} screens @param {ReturnType<typeof buildRoutingModules>} modules @param {ReturnType<typeof buildSyncCatalog>} catalog */
function writeRoutingGraph(screens, modules, catalog) {
    const webAppIds = [...new Set(screens.map((s) => s.webAppId))].sort();
    const webAppIdType = webAppIds.map((id) => `'${id}'`).join(' | ') || 'never';
    const devRows = devLoaderRowsFromCatalog(catalog);

    const lines = [
        '/**',
        ' * @generated uk-build â€” routing SSOT (ProgramsManager + @Bean). KhÃ´ng sá»­a tay.',
        ' * Path list duy nháº¥t: ROUTING_GRAPH[].path',
        ' */',
        '',
        'export type RoutingGraphEntry = {',
        '    readonly screenId: string;',
        '    readonly path: string;',
        '    readonly modulePath: string;',
        `    readonly webAppId: ${webAppIdType};`,
        '    readonly registerOnly: boolean;',
        '    readonly navigable: boolean;',
        '    readonly isProgram: boolean;',
        '    readonly programId?: string;',
        '    readonly programPath?: string;',
        '};',
        '',
        'export type RoutingBuildModule = {',
        `    readonly webAppId: ${webAppIdType};`,
        '    readonly modulePath: string;',
        '};',
        '',
        '/** Má»i @Bean screen â€” modal/catalog tab ká»ƒ cáº£ khi khÃ´ng cÃ³ trong ProgramsManager. */',
        'export const ROUTING_GRAPH: readonly RoutingGraphEntry[] = [',
        ...screens.map((s) => {
            const parts = [
                `screenId: '${s.screenId}'`,
                `path: '${s.path}'`,
                `modulePath: '${s.modulePath}'`,
                `webAppId: '${s.webAppId}'`,
                `registerOnly: ${s.registerOnly}`,
                `navigable: ${!s.registerOnly}`,
                `isProgram: ${Boolean(s.programId)}`,
            ];
            if (s.programId) {
                parts.push(`programId: '${s.programId}'`);
            }
            if (s.programPath) {
                parts.push(`programPath: '${s.programPath}'`);
            }
            return `    { ${parts.join(', ')} },`;
        }),
        '] as const;',
        '',
        '/** Module build Vite â€” chá»‰ module cÃ³ program trong programs.json registry. */',
        'export const ROUTING_BUILD_MODULES: readonly RoutingBuildModule[] = [',
        ...modules.map((m) => `    { webAppId: '${m.webAppId}', modulePath: '${m.modulePath}' },`),
        '] as const;',
        '',
    ];

    fs.mkdirSync(path.dirname(GRAPH_OUT), { recursive: true });
    fs.writeFileSync(GRAPH_OUT, lines.join('\n'), 'utf8');
    writeDevLoaders(devRows);

    return { screens: screens.length, modules: modules.length };
}

/**
 * @param {string} [commonRoot]
 * @param {ReturnType<typeof buildSyncCatalog>} [catalog]
 */
function generateRoutingGraph(commonRoot = COMMON_ROOT, catalog) {
    const cat = catalog || buildSyncCatalog(commonRoot);
    const screens = routingScreensFromCatalog(cat);
    const modules = buildRoutingModules(cat.programsById, screens);
    return writeRoutingGraph(screens, modules, cat);
}

if (require.main === module) {
    const result = generateRoutingGraph();
    const { line } = require('../cli/lib/build-log.cjs');
    line(`routing graph â€” ${result.screens} screen(s), ${result.modules} module(s)`);
}

module.exports = {
    generateRoutingGraph,
    routingScreensFromCatalog,
    buildRoutingModules,
    writeRoutingGraph,
    devLoaderRowsFromCatalog,
    GRAPH_OUT,
    DEV_LOADERS_OUT,
};

