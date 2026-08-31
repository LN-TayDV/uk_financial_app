// @ts-check
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { describe, it } = require('node:test');

const { generateRoutingGraph, GRAPH_OUT, DEV_LOADERS_OUT } = require('../codegen/generate-routing-graph.cjs');
const { buildSyncCatalog } = require('../codegen/sync-catalog.cjs');
const { COMMON_ROOT } = require('../cli/lib/paths.cjs');

describe('routing-graph dev loaders', () => {
    it('sinh SCREEN_DEV_LOADERS (file riêng) cho mọi @Bean — path SSOT ở ROUTING_GRAPH', () => {
        const catalog = buildSyncCatalog(COMMON_ROOT);
        generateRoutingGraph(COMMON_ROOT, catalog);
        assert.equal(fs.existsSync(GRAPH_OUT), true);
        assert.equal(fs.existsSync(DEV_LOADERS_OUT), true);

        const graphSrc = fs.readFileSync(GRAPH_OUT, 'utf8');
        const devSrc = fs.readFileSync(DEV_LOADERS_OUT, 'utf8');
        assert.match(graphSrc, /ROUTING_GRAPH/);
        assert.doesNotMatch(graphSrc, /SCREEN_DEV_LOADERS/);
        assert.match(devSrc, /SCREEN_DEV_LOADERS/);
        assert.doesNotMatch(devSrc, /SCREEN_DEV_LOADER_PATHS/);
        assert.match(devSrc, /@view\/ffr\/001\/b\/ffr001\.b\.vm\.ts/);
        assert.match(devSrc, /@view\/ffr\/001\/b\/index\.vue/);

        for (const bean of catalog.beans) {
            const viewPath = bean.parsed.path.replace(/\\/g, '/').replace(/^view\//, '').replace(/\/+$/, '');
            assert.ok(graphSrc.includes(`path: '${viewPath}'`), `missing ROUTING_GRAPH path ${bean.parsed.screenId}`);
            assert.ok(devSrc.includes(`'${viewPath}'`), `missing loader for ${bean.parsed.screenId}`);
        }
    });
});
