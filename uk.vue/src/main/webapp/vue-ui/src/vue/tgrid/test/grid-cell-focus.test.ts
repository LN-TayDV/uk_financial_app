import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    blinkGridCell,
    findGridCellElement,
    requestGridCellFocus,
    TGRID_FOCUS_CELL_EVENT,
} from '../composables/grid-cell-focus';

function installDom(): void {
    const g: any = globalThis;
    const {Window} = require('happy-dom');
    const win: any = new Window();
    g.window = win;
    g.document = win.document;
    g.HTMLElement = win.HTMLElement;
    g.CustomEvent = win.CustomEvent;
    g.CSS = win.CSS;
    document.body.innerHTML = '';
}

describe('grid-cell-focus', () => {
    it('findGridCellElement Edata-tg-* td', () => {
        installDom();
        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        const table = document.createElement('table');
        const tr = document.createElement('tr');
        const td = document.createElement('td');
        td.setAttribute('data-tg-row-id', '2');
        td.setAttribute('data-tg-col-key', 'workTime');
        tr.appendChild(td);
        table.appendChild(tr);
        grid.appendChild(table);
        document.body.appendChild(grid);

        const found = findGridCellElement(grid, 2, 'workTime');
        assert.equal(found, td);
    });

    it('requestGridCellFocus  â€” tgrid-focus-cell ã‚Edispatch', () => {
        installDom();
        const grid = document.createElement('div');
        document.body.appendChild(grid);
        let detail: any = null;
        grid.addEventListener(TGRID_FOCUS_CELL_EVENT, (e: Event) => {
            detail = (e as CustomEvent).detail;
        });
        requestGridCellFocus(grid, 2, 'name');
        assert.deepEqual(detail, {rowId: 2, columnKey: 'name'});
    });

    it('blinkGridCell E', () => {
        installDom();
        const td = document.createElement('td');
        document.body.appendChild(td);
        blinkGridCell(td, 1, 10);
        assert.equal(td.classList.contains('tgrid-cell-error-focus'), true);
    });
});
