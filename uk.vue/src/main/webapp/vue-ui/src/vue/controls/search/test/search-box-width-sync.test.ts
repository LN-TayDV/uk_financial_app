import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {loadHappyDom} from '../../../../test/test-harness';
import {resolveSearchBoxWidthPx, resolveSearchTargetShell, SEARCH_TREE_MIN_WIDTH_PX,} from '../search-box-width-sync';

loadHappyDom();

describe('search-box-width-sync', () => {
    it('resolveSearchTargetShell â€” Æ°u tiÃªn ig-tree-background', () => {
        const root = document.createElement('div');
        root.id = 'host';
        const tree = document.createElement('div');
        tree.className = 'ig-tree-background';
        root.appendChild(tree);
        document.body.appendChild(root);
        try {
            assert.equal(resolveSearchTargetShell(root), tree);
        } finally {
            root.remove();
        }
    });

    it('resolveSearchTargetShell â€” gridlist', () => {
        const grid = document.createElement('div');
        grid.className = 'nts-gridlist ui-iggrid';
        document.body.appendChild(grid);
        try {
            assert.equal(resolveSearchTargetShell(grid), grid);
        } finally {
            grid.remove();
        }
    });

    it('resolveSearchBoxWidthPx â€” tree chÆ°a khÃ³a width dÃ¹ng min', () => {
        const shell = document.createElement('div');
        shell.className = 'ig-tree-background';
        Object.defineProperty(shell, 'offsetWidth', {value: 100, configurable: true});
        assert.equal(
            resolveSearchBoxWidthPx(shell, {isIgTree: true}),
            SEARCH_TREE_MIN_WIDTH_PX,
        );
    });
});
