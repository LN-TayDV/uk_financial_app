import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {mountExposeApi} from './dom-harness';

describe('useTGridExposeApi DOM', () => {
    it('updateCell / cellAt  â€” imperative API', () => {
        const {expose, unmount} = mountExposeApi();
        expose.updateCell('2', 'name', 'Expose Updated');
        assert.equal(expose.cellAt('2', 'name'), 'Expose Updated');
        unmount();
    });

    it('dataSource  â€” return merged rows', () => {
        const {expose, unmount} = mountExposeApi();
        const ds = expose.dataSource();
        assert.equal(ds.length, 3);
        assert.equal(ds[0].id, '1');
        unmount();
    });

    it('validate + errors', () => {
        const {expose, optionsRef, unmount} = mountExposeApi({
            columns: [{key: 'id'}, {key: 'name', constraint: {required: true}}],
            dataSource: [{id: '1', name: ''}],
        });
        const errs = expose.validate(false);
        assert.equal(errs.length, 1);
        assert.equal(expose.errors(false).length, 1);
        expose.clearErrors();
        assert.equal(expose.errors(false).length, 0);
        assert.equal(optionsRef.value.dataSource.length, 1);
        unmount();
    });

    it('viewErrors  â€” scrollToRowIndex callback', () => {
        const {expose, scrolled, unmount} = mountExposeApi({
            columns: [{key: 'id'}, {key: 'name', constraint: {required: true}}],
            dataSource: [{id: '1', name: ''}],
        });
        expose.validate(false);
        expose.viewErrors();
        assert.deepEqual(scrolled, [0]);
        unmount();
    });

    it('hideColumn / showColumn', () => {
        const {expose, unmount} = mountExposeApi();
        const before = expose.columnOrder();
        expose.hideColumn('dept');
        const hidden = expose.columnOrder();
        assert.ok(before.includes('dept'));
        assert.ok(!hidden.includes('dept'));
        expose.showColumn('dept');
        assert.ok(expose.columnOrder().includes('dept'));
        unmount();
    });
});
