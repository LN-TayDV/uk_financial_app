import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {createTGridOptions} from '../create-tgrid-options';
import {FEATURE} from '../types';

describe('createTGridOptions â€” fleet defaults', () => {
    it('máº·c Ä‘á»‹nh stretch content (H-scroll khi tá»•ng cá»™t > pane)', () => {
        const opts = createTGridOptions({
            primaryKey: 'id',
            columns: [{key: 'code', headerText: 'MÃ£', width: 110}],
            dataSource: [],
        });
        assert.equal(opts.stretch, 'content');
        assert.equal(opts.fillParent, true);
    });

    it('fixIdentityKeys â†’ COLUMN_FIX isFixed cho code + name; khÃ´ng leak field', () => {
        const opts = createTGridOptions({
            primaryKey: 'id',
            fixIdentityKeys: ['code', 'tenBien'],
            columns: [
                {key: 'code', headerText: 'MÃ£', width: 110},
                {key: 'tenBien', headerText: 'TÃªn', width: 240},
            ],
            dataSource: [],
        });
        assert.equal('fixIdentityKeys' in opts, false);
        const fix = opts.features?.find((f) => f.name === FEATURE.COLUMN_FIX);
        assert.ok(fix);
        assert.deepEqual(
            (fix as {columnSettings: Array<{columnKey: string; isFixed: boolean}>}).columnSettings,
            [
                {columnKey: 'code', isFixed: true},
                {columnKey: 'tenBien', isFixed: true},
            ],
        );
    });

    it('tgridPaging â†’ FEATURE.PAGING', async () => {
        const {tgridPaging} = await import('../create-tgrid-options');
        const opts = createTGridOptions({
            primaryKey: 'id',
            columns: [{key: 'code', headerText: 'MÃ£', width: 110}],
            dataSource: [],
            features: [tgridPaging(10)],
        });
        const page = opts.features?.find((f) => f.name === FEATURE.PAGING);
        assert.ok(page);
        assert.equal((page as {pageSize: number}).pageSize, 10);
    });
});
