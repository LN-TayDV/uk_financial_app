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

describe('screen-routing-catalog — runtime Singleton', () => {
    it('initialize — load toàn bộ path từ sync một lần', () => {
        resetScreenRoutingCatalogForTests();
        assert.equal(isScreenRoutingCatalogReady(), false);
        initializeScreenRoutingCatalog();
        assert.equal(isScreenRoutingCatalogReady(), true);
        assert.equal(listAllScreenRoutes().length, ROUTING_GRAPH.length);
        assert.equal(screenRoutingCatalog.list().length, ROUTING_GRAPH.length);
    });

    it('getByPath — tra cứu O(1) sau init', () => {
        initializeScreenRoutingCatalog();
        const entry = screenRoutingCatalog.getByPath('ffr/001/a');
        assert.ok(entry);
        assert.equal(entry.screenId, 'FFR001_A');
        assert.equal(entry.programId, 'FFR001A');
    });

    it('getByProgramId — menu click', () => {
        initializeScreenRoutingCatalog();
        const entry = screenRoutingCatalog.getByProgramId('DEMO001A');
        assert.ok(entry);
        assert.equal(entry.path, 'demo/001/a');
    });
});
