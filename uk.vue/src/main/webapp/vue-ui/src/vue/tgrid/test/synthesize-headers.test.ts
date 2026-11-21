import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {flattenColumns, partitionFixedColumns, synthesizeHeaderLevels,} from '../synthesize-headers';

describe('flattenColumns', () => {
    it('expand groups and exclude hidden', () => {
        const flat = flattenColumns([
            {key: 'a'},
            {key: 'g', group: [{key: 'b'}, {key: 'c', hidden: true}]},
        ]);
        assert.deepEqual(flat.map((c) => c.key), ['a', 'b']);
    });
});

describe('partitionFixedColumns', () => {
    it('split columns by fixedKeys', () => {
        const fixedKeys = new Set(['b']);
        const [fixed, free] = partitionFixedColumns(
            [
                {key: 'grp', group: [{key: 'a'}, {key: 'b'}]},
                {key: 'c'},
            ],
            fixedKeys,
        );
        assert.equal(fixed.length, 1);
        assert.equal(fixed[0].group?.map((c) => c.key).join(','), 'b');
        assert.equal(free.length, 2);
    });
});

describe('synthesizeHeaderLevels', () => {
    it('multi-level header build level colspan/rowspan', () => {
        const levels = synthesizeHeaderLevels([
            {
                key: 'grp',
                headerText: 'Group',
                group: [
                    {key: 'a', headerText: 'A'},
                    {key: 'b', headerText: 'B'},
                ],
            },
            {key: 'c', headerText: 'C'},
        ]);
        assert.ok(levels[0]);
        assert.ok(levels[1]);
        const top = levels[0];
        const grp = top.find((c) => c.key === 'grp');
        assert.ok(grp?.colspan != null && grp.colspan >= 2);
        assert.equal(levels[1].filter((c) => c.key === 'a' || c.key === 'b').length, 2);
        const solo = levels[0].find((c) => c.key === 'c');
        assert.equal(solo?.rowspan, 2);
    });
});
