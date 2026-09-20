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

    it('withTextLimitedClass â€” thÃªm text-limited trá»« cá»™t Ä‘áº·c biá»‡t', () => {
        assert.equal(withTextLimitedClass('nts-column'), 'nts-column text-limited');
        assert.equal(withTextLimitedClass('ui-iggrid-rowselector'), 'ui-iggrid-rowselector');
    });

    it('normalizeGridListColumns â€” suy cá»™t tá»« dataSource', () => {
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

    it('isRowSelected â€” Ä‘Æ¡n vÃ  nhiá»u', () => {
        assert.equal(isRowSelected(rows[0], 'code', false, 'A'), true);
        assert.equal(isRowSelected(rows[0], 'code', true, ['B']), false);
        assert.equal(isRowSelected(rows[0], 'code', true, ['A', 'B']), true);
    });

    it('toggleRowSelection â€” thÃªm/bá» trong multiple', () => {
        assert.deepEqual(toggleRowSelection(rows[0], 'code', true, []), ['A']);
        assert.deepEqual(toggleRowSelection(rows[0], 'code', true, ['A']), []);
        assert.equal(toggleRowSelection(rows[1], 'code', false, 'A'), 'B');
    });

    it('allRowsSelected / selectAllRowIds', () => {
        assert.equal(allRowsSelected(rows, 'code', true, ['A', 'B'], []), true);
        assert.deepEqual(selectAllRowIds(rows, 'code', ['B']), ['A']);
    });

    it('formatGridCellText â€” formatter tÃ¹y chá»‰nh', () => {
        const col = {
            key: 'name',
            formatter: (val: unknown) => `*${val}*`,
        };
        assert.equal(formatGridCellText(rows[0], col), '*Alpha*');
    });
});
