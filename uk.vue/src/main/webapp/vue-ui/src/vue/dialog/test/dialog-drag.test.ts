import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {loadHappyDom} from '../../../test/test-harness';
import {centerDialogElement, enableDialogDrag} from '../dialog-drag';

loadHappyDom();

/** Tranh ensureSortable treo khi load script jQuery UI trọng happy-dom. */
function installJQueryUiReadyWithoutDraggable(): void {
    const g = globalThis as typeof globalThis & { $?: unknown; jQuery?: unknown };
    const mock$ = Object.assign(() => ({}), {
        fn: {
            sortable: () => {
            },
        },
    }) as unknown as JQueryStatic;
    g.$ = mock$;
    g.jQuery = mock$;
}

describe('dialog-drag', () => {
    it('centerDialogElement ï¿½ fixed gi?a mï¿½n hï¿½nh', () => {
        const dialog = document.createElement('div');
        document.body.appendChild(dialog);
        Object.defineProperty(dialog, 'offsetWidth', {value: 200});
        Object.defineProperty(dialog, 'offsetHeight', {value: 100});

        centerDialogElement(dialog);

        assert.equal(dialog.style.position, 'fixed');
        assert.match(dialog.style.top, /^\d+px$/);
        assert.match(dialog.style.left, /^\d+px$/);
        dialog.remove();
    });

    it('enableDialogDrag ï¿½ titlebar kï¿½o th?', async () => {
        installJQueryUiReadyWithoutDraggable();
        const dialog = document.createElement('div');
        dialog.className = 'ui-dialog';
        const titleBar = document.createElement('div');
        titleBar.className = 'ui-dialog-titlebar';
        dialog.appendChild(titleBar);
        document.body.appendChild(dialog);
        Object.defineProperty(dialog, 'offsetWidth', {value: 320});
        Object.defineProperty(dialog, 'offsetHeight', {value: 180});

        const destroy = await enableDialogDrag(dialog);
        assert.equal(titleBar.style.cursor, 'move');
        destroy();
        dialog.remove();
    });
});
