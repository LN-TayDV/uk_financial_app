import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ROUTING_GRAPH } from '../types/routing-graph.generated';
import {
    initializeScreenRoutingCatalog,
    isScreenRoutingCatalogReady,
    listAllScreenRoutes,
    resetScreenRoutingCatalogForTests,
    screenRoutingCatalog,
} from '../src/url/screen-routing-catalog';

describe('screen-routing-catalog â€” runtime Singleton', () => {
    it('initialize â€” load toÃ n bá»™ path tá»« sync má»™t láº§n', () => {
        resetScreenRoutingCatalogForTests();
        assert.equal(isScreenRoutingCatalogReady(), false);
        initializeScreenRoutingCatalog();
        assert.equal(isScreenRoutingCatalogReady(), true);
        assert.equal(listAllScreenRoutes().length, ROUTING_GRAPH.length);
        assert.equal(screenRoutingCatalog.list().length, ROUTING_GRAPH.length);
    });

    it('getByPath â€” tra cá»©u O(1) sau init', () => {
        initializeScreenRoutingCatalog();
        const entry = screenRoutingCatalog.getByPath('ffr/001/a');
        assert.ok(entry);
        assert.equal(entry.screenId, 'FFR001_A');
        assert.equal(entry.programId, 'FFR001A');
    });

    it('getByProgramId â€” menu click', () => {
        initializeScreenRoutingCatalog();
        const entry = screenRoutingCatalog.getByProgramId('DEMO001A');
        assert.ok(entry);
        assert.equal(entry.path, 'demo/001/a');
    });
});
