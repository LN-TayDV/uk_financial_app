import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    checkSwapListLimit,
    computeLeftRows,
    filterSwapListBySearch,
    normalizeSwapRightValue,
    resolveSwapListLayout,
    resolveSwapTableWidth,
} from '../swap-list-logic';

describe('swap-list-logic', () => {
    const dataSource = [
        {code: '1', name: 'Má»™t'},
        {code: '2', name: 'Hai'},
        {code: '3', name: 'Ba'},
    ];

    it('normalizeSwapRightValue â€” id hoáº·c object', () => {
        assert.deepEqual(
            normalizeSwapRightValue(['2'], dataSource, 'code'),
            [{code: '2', name: 'Hai'}],
        );
        assert.deepEqual(
            normalizeSwapRightValue([{code: '9', name: 'ChÃ­n'}], dataSource, 'code'),
            [{code: '9', name: 'ChÃ­n'}],
        );
    });

    it('computeLeftRows â€” loáº¡i hÃ ng Ä‘Ã£ sang pháº£i', () => {
        const right = [{code: '2', name: 'Hai'}];
        const left = computeLeftRows(dataSource, right, 'code');
        assert.equal(left.length, 2);
        assert.equal(left[0].code, '1');
    });

    it('filterSwapListBySearch â€” lá»c theo criterion', () => {
        const filtered = filterSwapListBySearch(dataSource, ['name'], 'Hai');
        assert.equal(filtered.length, 1);
        assert.equal(filtered[0].code, '2');
    });

    it('checkSwapListLimit â€” giá»›i háº¡n trÃ¡i/pháº£i', () => {
        assert.equal(checkSwapListLimit(true, 2, {right: 3}, 2, 2), false);
        assert.equal(checkSwapListLimit(false, 1, {left: 5}, 3, 1), true);
    });

    it('resolveSwapTableWidth / resolveSwapListLayout', () => {
        assert.equal(resolveSwapTableWidth(180, 200), 490);
        const layout = resolveSwapListLayout({
            height: 300,
            showLeftSearch: true,
            showRightSearch: false,
            leftCols: [{key: 'name', width: 140}],
            rightCols: [{key: 'name', width: 140}],
        });
        assert.equal(layout.leftPaneWidth, 180);
        assert.ok(layout.gridHeight >= 80);
    });
});
