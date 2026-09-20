import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridCellNavigation} from '../composables/useTGridCellNavigation';
import {mountGridStack} from './integration-harness';
import {useTGridSelection} from '../composables/useTGridSelection';

describe('useTGridCellNavigation integration', () => {
    it('Tab  â€” move right', () => {
        const stack = mountGridStack();
        const selection = useTGridSelection();
        const nav = useTGridCellNavigation(
            stack.optionsRef,
            selection,
            () => ['id', 'name', 'dept'],
            () => stack.paging.pageData.value,
        );
        selection.selectCell(0, 'id');
        const handled = nav.navigateOnKeyDown({
            key: 'Tab', shiftKey: false, preventDefault() {
            }, stopPropagation() {
            }
        } as KeyboardEvent);
        assert.equal(handled, true);
        assert.equal(selection.lastSelected.value?.columnKey, 'name');
    });

    it('Enter down  â€” move to next row', () => {
        const stack = mountGridStack({enter: 'down'});
        const selection = useTGridSelection();
        const nav = useTGridCellNavigation(
            stack.optionsRef,
            selection,
            () => ['id', 'name'],
            () => stack.paging.pageData.value,
        );
        selection.selectCell(0, 'name');
        nav.navigateOnKeyDown({
            key: 'Enter', shiftKey: false, preventDefault() {
            }, stopPropagation() {
            }
        } as KeyboardEvent);
        assert.equal(selection.lastSelected.value?.rowIndex, 1);
        assert.equal(selection.lastSelected.value?.columnKey, 'name');
    });

    it('ArrowRight  â€” next column', () => {
        const stack = mountGridStack();
        const selection = useTGridSelection();
        const nav = useTGridCellNavigation(
            stack.optionsRef,
            selection,
            () => ['id', 'name', 'dept'],
            () => stack.paging.pageData.value,
        );
        selection.selectCell(1, 'name');
        nav.navigateArrowKeys({
            key: 'ArrowRight', preventDefault() {
            }, stopPropagation() {
            }
        } as KeyboardEvent);
        assert.equal(selection.lastSelected.value?.columnKey, 'dept');
    });

    it('directEnter  â€” toggle direction', () => {
        const stack = mountGridStack();
        const selection = useTGridSelection();
        const nav = useTGridCellNavigation(
            stack.optionsRef,
            selection,
            () => ['id'],
            () => [],
        );
        nav.directEnter('down');
        assert.equal(nav.enterDirection.value, 'down');
        nav.directEnter(true);
        assert.equal(nav.enterDirection.value, 'right');
    });
});
