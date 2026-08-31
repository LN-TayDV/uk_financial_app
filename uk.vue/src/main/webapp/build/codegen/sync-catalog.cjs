// @ts-check
/**
 * SSOT codegen catalog — một pass: ProgramsManager + @Bean trên mọi webapp.
 * generate-screen-vm-types / routing-graph / asset-manifest đọc catalog, không re-walk.
 */
const fs = require('fs');
const path = require('path');
const { findVmFiles, parseScreenBeanEntry } = require('./parse-screen-bean.cjs');
const { loadAllProgramsFromJava } = require('./parse-programs-manager.cjs');
const { normalizeViewPath } = require('./routing-path-utils.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');
const { listWebappRoots, programsRegistryJavaPaths } = require('../config/webapps.cjs');

/** @param {string} file */
function fileMtime(file) {
    return fs.existsSync(file) ? fs.statSync(file).mtimeMs : 0;
}

/**
 * @typedef {Object} SyncCatalogBean
 * @property {string} vmFile
 * @property {import('./parse-screen-bean.cjs').ParsedBeanScreen} parsed
 * @property {string} webAppId
 * @property {string} webappRoot
 * @property {string} [programId]
 * @property {string} [programPath]
 */

/**
 * @param {SyncCatalogBean[]} beans
 * @param {Map<string, { programId: string, path: string, webAppId: string, pPath: string }>} programsById
 */
function linkProgramsToBeans(beans, programsById) {
    for (const [programId, program] of programsById) {
        const bean = beans.find((b) => {
            const derived = b.parsed.screenId.replace(/_([A-Z])$/, '$1');
            return derived === programId;
        });
        if (!bean) {
            continue;
        }
        if (bean.webAppId !== program.webAppId) {
            throw new Error(
                `[sync-catalog] ${bean.parsed.screenId}: @Bean nằm trong WAR ${bean.webAppId} `
                + `nhưng ProgramsManager.${programId} là ${program.webAppId} — đặt *.vm.ts đúng module`,
            );
        }
        const beanPath = normalizeViewPath(bean.parsed.path);
        if (beanPath !== program.path) {
            throw new Error(
                `[sync-catalog] ${bean.parsed.screenId}: @Bean path "${bean.parsed.path}" `
                + `!== ProgramsManager pPath "${program.pPath}" (programId ${programId})`,
            );
        }
        bean.programId = programId;
        bean.programPath = program.pPath;
    }
}

/**
 * @param {string} commonRoot
 * @param {{ viewRoot?: string, webAppId?: string }} [options]
 */
function buildSyncCatalog(commonRoot = COMMON_ROOT, options = {}) {
    const programsById = loadAllProgramsFromJava(commonRoot);
    const registryPaths = programsRegistryJavaPaths(commonRoot);

    /** @type {Array<{ webAppId: string, webappRoot: string, viewRoot: string }>} */
    let roots;
    if (options.viewRoot) {
        roots = [{
            webAppId: options.webAppId || 'fn',
            webappRoot: path.dirname(options.viewRoot),
            viewRoot: options.viewRoot,
        }];
    } else {
        roots = listWebappRoots(commonRoot, { vueOnly: true, webAppId: 'all' }).map((entry) => ({
            webAppId: entry.webAppId,
            webappRoot: entry.webappRoot,
            viewRoot: path.join(entry.webappRoot, 'view'),
        }));
    }

    /** @type {SyncCatalogBean[]} */
    const beans = [];
    /** @type {string[]} */
    const vmFiles = [];

    for (const entry of roots) {
        if (!fs.existsSync(entry.viewRoot)) {
            continue;
        }
        for (const vmFile of findVmFiles(entry.viewRoot)) {
            vmFiles.push(vmFile);
            const code = fs.readFileSync(vmFile, 'utf8');
            if (/export\s*\{\s*vm\s*\}\s*from/.test(code) && !/@Bean\s*\(/.test(code)) {
                continue;
            }
            const parsed = parseScreenBeanEntry(code);
            if (!parsed) {
                continue;
            }
            const viewPath = normalizeViewPath(parsed.path);
            const indexVue = path.join(path.dirname(vmFile), 'index.vue');
            if (!fs.existsSync(indexVue)) {
                console.warn(
                    `[sync-catalog] Missing index.vue for @Bean ${parsed.screenId} — ${indexVue}`,
                );
            }
            beans.push({
                vmFile,
                parsed,
                webAppId: entry.webAppId,
                webappRoot: entry.webappRoot,
            });
        }
    }

    linkProgramsToBeans(beans, programsById);

    return {
        commonRoot,
        programsById,
        beans,
        vmFiles,
        registryMtimes: {
            programsManagerMtime: fileMtime(registryPaths.programsManagerPath),
            programIdConstsMtime: fileMtime(registryPaths.programIdConstsPath),
        },
    };
}

/**
 * @param {ReturnType<typeof buildSyncCatalog>} catalog
 */
function beanEntriesFromCatalog(catalog) {
    return catalog.beans.map((b) => ({
        screenId: b.parsed.screenId,
        path: normalizeViewPath(b.parsed.path),
        registerOnly: b.parsed.registerOnly,
        webAppId: b.webAppId,
        programId: b.programId,
        programPath: b.programPath,
    }));
}

module.exports = {
    buildSyncCatalog,
    beanEntriesFromCatalog,
    linkProgramsToBeans,
    fileMtime,
};
