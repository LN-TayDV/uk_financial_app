import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {exposeOnTabPanel, focusErrorControl, focusGridCellError, isGridCellError} from '../error-focus';

function installFocusHarness(): void {
    const g: any = globalThis;
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win: any = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
        g.CustomEvent = win.CustomEvent;
        g.requestAnimationFrame = (cb: any) => {
            cb(0);
            return 0;
        };
        win.requestAnimationFrame = g.requestAnimationFrame;
    }
    document.body.innerHTML = '';
}

function installJQueryStub(): void {
    const events: any[] = [];
    (globalThis as any).window.jQuery = (_el: any) => ({
        trigger: (name: string, detail: any) => events.push({type: name, detail}),
    });
    (globalThis as any).window.__focusEvents = events;
}

describe('exposeOnTabPanel', () => {
    beforeEach(() => {
        installFocusHarness();
        installJQueryStub();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('tab áº©n â€Edispatch change-tab', () => {
        const input = document.createElement('input');
        const panel = document.createElement('div');
        panel.id = 'tab-panel-1';
        panel.className = 'ui-tabs-panel';
        const tabs = document.createElement('div');
        tabs.className = 'ui-tabs';
        tabs.appendChild(panel);
        panel.appendChild(input);
        document.body.appendChild(tabs);

        const result = exposeOnTabPanel(input);
        assert.equal(result, input);
        const events: any[] = (globalThis as any).window.__focusEvents;
        assert.equal(events.length, 1);
        assert.equal(events[0].type, 'change-tab');
        assert.equal(events[0].detail, 'tab-panel-1');
    });
});

describe('focusErrorControl', () => {
    beforeEach(() => {
        installFocusHarness();
        installJQueryStub();
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('focus input trong .ntsControl', () => {
        const wrap = document.createElement('div');
        wrap.className = 'ntsControl';
        const input = document.createElement('input');
        wrap.appendChild(input);
        document.body.appendChild(wrap);

        let focused: any = null;
        input.addEventListener('focus', () => {
            focused = input;
        });

        const target = focusErrorControl(wrap);
        assert.equal(target, input);
        assert.equal(focused, input);
    });

    it('focusGridCellError â€Ewrapper å†EE nts-t-grid ã¸ dispatch', () => {
        const wrap = document.createElement('div');
        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        wrap.appendChild(grid);
        document.body.appendChild(wrap);
        let detail: any = null;
        grid.addEventListener('tgrid-focus-cell', (e: Event) => {
            detail = (e as CustomEvent).detail;
        });

        focusGridCellError({grid: wrap, rowId: 2, columnKey: 'workTime', message: 'err'});
        assert.deepEqual(detail, {rowId: 2, columnKey: 'workTime'});
        assert.equal(isGridCellError({grid: wrap, rowId: 1, columnKey: 'a', message: 'x'}), true);
    });
});
