import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {flattenTreeRows} from '../tree-grid-flatten';

describe('tree-grid-flatten', () => {
    const tree = [
        {
            code: 'root',
            name: 'Gá»‘c',
            children: [
                {code: 'c1', name: 'Con 1', children: []},
                {code: 'c2', name: 'Con 2', children: [{code: 'gc', name: 'ChÃ¡u'}]},
            ],
        },
    ];

    it('flattenTreeRows â€” chá»‰ node Ä‘Ã£ expand', () => {
        const flat = flattenTreeRows(tree, {
            primaryKey: 'code',
            childDataKey: 'children',
            expandedIds: new Set(['root']),
        });
        assert.equal(flat.length, 3);
        assert.equal(flat[0]._depth, 0);
        assert.equal(flat[1]._depth, 1);
        assert.equal(flat[2]._hasChildren, true);
    });

    it('flattenTreeRows â€” expand sÃ¢u hÆ¡n', () => {
        const flat = flattenTreeRows(tree, {
            primaryKey: 'code',
            childDataKey: 'children',
            expandedIds: new Set(['root', 'c2']),
        });
        assert.equal(flat.length, 4);
        assert.equal(flat[3].code, 'gc');
        assert.equal(flat[3]._depth, 2);
    });
});
