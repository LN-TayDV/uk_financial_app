import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    allRowsSelected,
    columnsContentWidthPx,
    fillsShellWidth,
    formatGridCellText,
    isRowSelected,
    needsHorizontalScroll,
    normalizeGridListColumns,
    selectAllRowIds,
    toggleRowSelection,
    withTextLimitedClass,
} from '../grid-list-logic';

describe('grid-list-logic', () => {
    const rows = [
        {code: 'A', name: 'Alpha'},
        {code: 'B', name: 'Beta'},
    ];

    it('withTextLimitedClass — thêm text-limited trừ cột đặc biệt', () => {
        assert.equal(withTextLimitedClass('nts-column'), 'nts-column text-limited');
        assert.equal(withTextLimitedClass('ui-iggrid-rowselector'), 'ui-iggrid-rowselector');
    });

    it('normalizeGridListColumns — suy cột từ dataSource', () => {
        const cols = normalizeGridListColumns(undefined, rows);
        assert.equal(cols.length, 2);
        assert.equal(cols[0].key, 'code');
    });

    it('needsHorizontalScroll / fillsShellWidth', () => {
        const content = columnsContentWidthPx(
            normalizeGridListColumns([{key: 'name', width: 200}], rows),
            false,
            150,
        );
        assert.equal(needsHorizontalScroll(150, content), true);
        assert.equal(fillsShellWidth(150, true), false);
        assert.equal(fillsShellWidth(300, false), true);
    });

    it('isRowSelected — đơn và nhiều', () => {
        assert.equal(isRowSelected(rows[0], 'code', false, 'A'), true);
        assert.equal(isRowSelected(rows[0], 'code', true, ['B']), false);
        assert.equal(isRowSelected(rows[0], 'code', true, ['A', 'B']), true);
    });

    it('toggleRowSelection — thêm/bỏ trong multiple', () => {
        assert.deepEqual(toggleRowSelection(rows[0], 'code', true, []), ['A']);
        assert.deepEqual(toggleRowSelection(rows[0], 'code', true, ['A']), []);
        assert.equal(toggleRowSelection(rows[1], 'code', false, 'A'), 'B');
    });

    it('allRowsSelected / selectAllRowIds', () => {
        assert.equal(allRowsSelected(rows, 'code', true, ['A', 'B'], []), true);
        assert.deepEqual(selectAllRowIds(rows, 'code', ['B']), ['A']);
    });

    it('formatGridCellText — formatter tùy chỉnh', () => {
        const col = {
            key: 'name',
            formatter: (val: unknown) => `*${val}*`,
        };
        assert.equal(formatGridCellText(rows[0], col), '*Alpha*');
    });
});
