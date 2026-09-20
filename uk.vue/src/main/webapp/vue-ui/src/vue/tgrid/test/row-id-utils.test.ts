import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {normalizeUpdatedRowId, shouldUseNumericRowId} from '../composables/row-id-utils';
import {baseTGridOptions} from './helpers';

describe('shouldUseNumericRowId', () => {
    it('primaryKeyDataType returns true when number', () => {
        assert.equal(shouldUseNumericRowId(baseTGridOptions({primaryKeyDataType: 'number'})), true);
        assert.equal(shouldUseNumericRowId(baseTGridOptions({primaryKeyDataType: 'Number'})), true);
    });

    it('PK column dataType returns true when number', () => {
        assert.equal(
            shouldUseNumericRowId(
                baseTGridOptions({
                    columns: [{key: 'id', dataType: 'number'}, {key: 'name'}],
                }),
            ),
            true,
        );
    });

    it('within group PK column dataType number detect', () => {
        assert.equal(
            shouldUseNumericRowId(
                baseTGridOptions({
                    columns: [
                        {
                            key: 'grp',
                            group: [{key: 'id', dataType: 'number'}, {key: 'name'}],
                        },
                    ],
                }),
            ),
            true,
        );
    });

    it('string PK column is false', () => {
        assert.equal(shouldUseNumericRowId(baseTGridOptions()), false);
    });
});

describe('normalizeUpdatedRowId', () => {
    it('numeric primary key  â€” return rowId via parseFloat', () => {
        const opts = baseTGridOptions({primaryKeyDataType: 'number'});
        assert.equal(normalizeUpdatedRowId('42', opts), 42);
        assert.equal(normalizeUpdatedRowId('3.14', opts), 3.14);
    });

    it('string PK column  â€” idKey return as-is', () => {
        assert.equal(normalizeUpdatedRowId('row-1', baseTGridOptions()), 'row-1');
    });

    it('parseFloat is NaN fallback to idKey when', () => {
        const opts = baseTGridOptions({primaryKeyDataType: 'number'});
        assert.equal(normalizeUpdatedRowId('abc', opts), 'abc');
    });
});
