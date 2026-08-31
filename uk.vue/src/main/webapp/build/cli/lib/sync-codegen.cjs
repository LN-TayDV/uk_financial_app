// @ts-check
/**
 * Phase 0 — đồng bộ codegen trước / sau build (types + manifest).
 *
 * SSOT 1 pass: buildSyncCatalog() → vm-types + routing-graph (incl. dev loaders) + asset-manifest.
 * Fingerprint: view/ui/common mtime + ProgramsManager + ProgramIdConsts + codegen tools.
 */
const fs = require('fs');
const path = require('path');
const { generateScreenVmTypes } = require('../../codegen/generate-screen-vm-types.cjs');
const { generateGlobalComponentsDts } = require('../../codegen/generate-global-components.cjs');
const { writeHubIdeConfig } = require('../../codegen/generate-hub-ide-config.cjs');
const { generateHubViewTsconfig } = require('../../codegen/generate-hub-view-tsconfig.cjs');
const { generateMonorepoViewTsconfig } = require('../../codegen/generate-monorepo-view-tsconfig.cjs');
const { generateScreenAssetManifest } = require('../../codegen/generate-screen-asset-manifest.cjs');
const { buildSyncCatalog } = require('../../codegen/sync-catalog.cjs');
const { getWebappRoot } = require('../../screen-discovery/discover-screen-modules.cjs');
const { COMMON_ROOT } = require('./paths.cjs');
const { pruneAllGeneratedHtml, pruneAllScreenDist } = require('./prune-screen-dist.cjs');
const { getCodegenFingerprint } = require('./screen-build-incremental.cjs');

const CODEGEN_STAMP = path.join(COMMON_ROOT, '.generated/.codegen-stamp.json');

/** @returns {ReturnType<typeof getCodegenFingerprint> | null} */
function readCodegenStamp() {
    if (!fs.existsSync(CODEGEN_STAMP)) {
        return null;
    }
    try {
        return JSON.parse(fs.readFileSync(CODEGEN_STAMP, 'utf8'));
    } catch {
        return null;
    }
}

/** @param {ReturnType<typeof getCodegenFingerprint>} fingerprint */
function writeCodegenStamp(fingerprint) {
    fs.mkdirSync(path.dirname(CODEGEN_STAMP), { recursive: true });
    fs.writeFileSync(CODEGEN_STAMP, JSON.stringify(fingerprint));
}

/**
 * @param {ReturnType<typeof getCodegenFingerprint>} a
 * @param {ReturnType<typeof getCodegenFingerprint>} b
 */
function fingerprintsEqual(a, b) {
    return a.viewMtime === b.viewMtime
        && a.uiMtime === b.uiMtime
        && a.commonMtime === b.commonMtime
        && a.programsManagerMtime === b.programsManagerMtime
        && a.programIdConstsMtime === b.programIdConstsMtime
        && a.codegenToolsMtime === b.codegenToolsMtime;
}

/** @param {{ refreshManifest?: boolean, viewRoot?: string, typesOutFile?: string, webappRoot?: string, force?: boolean, webAppId?: string }} [options] */
function syncCodegen(options = {}) {
    const webappRoot = options.webappRoot ?? getWebappRoot(COMMON_ROOT);
    const force = options.force === true
        || process.argv.includes('--force')
        || process.env.FORCE_SCREEN_BUILD === '1';
    const isolated = Boolean(options.viewRoot || options.typesOutFile);

    const fingerprint = getCodegenFingerprint(webappRoot);

    if (!force && !isolated) {
        const stamp = readCodegenStamp();
        if (stamp && fingerprintsEqual(stamp, fingerprint)) {
            return {
                skipped: true,
                types: { written: 0 },
                globalComponents: { written: 0 },
                hubIde: { written: 0 },
                hubViewTs: { written: 0 },
                monorepoViewTs: { written: 0 },
                manifest: { written: 0 },
                pruned: { modules: [], orphanModules: [], generated: [] },
            };
        }
    }

    const catalog = buildSyncCatalog(COMMON_ROOT, {
        viewRoot: options.viewRoot,
        webAppId: options.webAppId,
    });

    if (!force && !isolated) {
        writeCodegenStamp(fingerprint);
    }

    let refreshManifest = options.refreshManifest !== false;

    const types = generateScreenVmTypes({
        viewRoot: options.viewRoot,
        outFile: options.typesOutFile,
        catalog,
        webAppId: options.webAppId,
    });
    const globalComponents = generateGlobalComponentsDts();
    const hubIde = writeHubIdeConfig();
    const hubViewTs = generateHubViewTsconfig();
    const monorepoViewTs = generateMonorepoViewTsconfig();
    let manifest = { written: 0 };
    let pruned = { modules: [], orphanModules: [], generated: [] };
    if (refreshManifest) {
        manifest = generateScreenAssetManifest(catalog);
        const distPrune = pruneAllScreenDist(webappRoot);
        pruned = {
            modules: distPrune.modules,
            orphanModules: distPrune.orphanModules,
            generated: pruneAllGeneratedHtml(webappRoot),
        };
    }
    return { types, globalComponents, hubIde, hubViewTs, monorepoViewTs, manifest, pruned };
}

module.exports = { syncCodegen };
