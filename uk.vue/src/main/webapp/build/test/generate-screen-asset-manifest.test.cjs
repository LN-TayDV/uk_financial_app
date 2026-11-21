// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, it } = require('node:test');

const { generateScreenAssetManifest, OUT_FILE } = require('../codegen/generate-screen-asset-manifest.cjs');
const { generateRoutingGraph, DEV_LOADERS_OUT } = require('../codegen/generate-routing-graph.cjs');
const { buildSyncCatalog } = require('../codegen/sync-catalog.cjs');
const { folderScreenIdFromViewPath } = require('../codegen/routing-path-utils.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

describe('generate-screen-asset-manifest', () => {
    it('keys + js paths khớp dev-loaders và esbuild folder id', () => {
        const catalog = buildSyncCatalog(COMMON_ROOT);
        generateRoutingGraph(COMMON_ROOT, catalog);
        const result = generateScreenAssetManifest(catalog);
        assert.ok(result.written >= catalog.beans.length);

        const manifest = JSON.parse(fs.readFileSync(OUT_FILE, 'utf8'));
        const devSrc = fs.readFileSync(DEV_LOADERS_OUT, 'utf8');

        for (const bean of catalog.beans) {
            const viewPath = bean.parsed.path.replace(/\\/g, '/').replace(/^view\//, '').replace(/\/+$/, '');
            assert.ok(manifest[viewPath], `missing manifest key ${viewPath}`);
            const folder = folderScreenIdFromViewPath(viewPath);
            assert.equal(manifest[viewPath].folderScreenId, folder);
            assert.match(manifest[viewPath].js, new RegExp(`/assets/${folder}\\.js$`));
            assert.ok(devSrc.includes(`'${viewPath}'`), `dev loader missing ${viewPath}`);
        }
    });
});
