import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    CELL_OVERFLOW_TOOLTIP_MAX_WIDTH,
    findTooltipContainerBounds,
    getCellTooltipMeasureEl,
    isCellTextOverflowed,
    isTextOverflowed,
    resolveCellTooltipPosition,
    showOverflowTooltipIfNeeded,
} from '../../shared/cell-overflow-tooltip';
import {setupMinimalDom} from './dom-minimal';

function mockRect(left: number, top: number, width: number, height: number) {
    return {
        left,
        top,
        right: left + width,
        bottom: top + height,
        width,
        height,
    } as DOMRect;
}

function overflowEl(text = 'long text') {
    setupMinimalDom();
    const el = document.createElement('span');
    el.textContent = text;
    Object.defineProperty(el, 'scrollWidth', {value: 200, configurable: true});
    Object.defineProperty(el, 'clientWidth', {value: 80, configurable: true});
    Object.defineProperty(el, 'scrollHeight', {value: 20, configurable: true});
    Object.defineProperty(el, 'clientHeight', {value: 20, configurable: true});
    return el;
}

describe('cell-overflow-tooltip core', () => {
    it('isTextOverflowed  â€” width ã¨ height', () => {
        setupMinimalDom();
        const el = document.createElement('span');
        Object.defineProperty(el, 'scrollWidth', {value: 120});
        Object.defineProperty(el, 'clientWidth', {value: 60});
        Object.defineProperty(el, 'scrollHeight', {value: 20});
        Object.defineProperty(el, 'clientHeight', {value: 20});
        assert.equal(isTextOverflowed(el), true);

        Object.defineProperty(el, 'scrollWidth', {value: 60});
        Object.defineProperty(el, 'scrollHeight', {value: 40});
        Object.defineProperty(el, 'clientHeight', {value: 20});
        assert.equal(isTextOverflowed(el), true);

        Object.defineProperty(el, 'scrollHeight', {value: 20});
        assert.equal(isTextOverflowed(el), false);
    });

    it('isCellTextOverflowed Etext-limited td scrollWidth', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        td.className = 'nts-column text-limited';
        const span = document.createElement('span');
        span.textContent = 'Product A â€Elong truncated name';
        Object.defineProperty(span, 'scrollWidth', {value: 80, configurable: true});
        Object.defineProperty(span, 'clientWidth', {value: 80, configurable: true});
        Object.defineProperty(span, 'scrollHeight', {value: 16, configurable: true});
        Object.defineProperty(span, 'clientHeight', {value: 16, configurable: true});
        span.getBoundingClientRect = () => mockRect(0, 0, 80, 16);
        Object.defineProperty(td, 'scrollWidth', {value: 220, configurable: true});
        Object.defineProperty(td, 'clientWidth', {value: 80, configurable: true});
        Object.defineProperty(td, 'scrollHeight', {value: 16, configurable: true});
        Object.defineProperty(td, 'clientHeight', {value: 16, configurable: true});
        td.getBoundingClientRect = () => mockRect(0, 0, 80, 16);
        td.appendChild(span);
        assert.equal(isCellTextOverflowed(td), true);
    });

    it('isCellTextOverflowed  â€” span ã¾ãŸï¿½E td ã®ã©ã¡ã‚‰ã‹ãŒçœç•¥ãªã‚Etrue', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const span = document.createElement('span');
        span.textContent = 'truncated';
        Object.defineProperty(span, 'scrollWidth', {value: 40, configurable: true});
        Object.defineProperty(span, 'clientWidth', {value: 40, configurable: true});
        Object.defineProperty(span, 'scrollHeight', {value: 16, configurable: true});
        Object.defineProperty(span, 'clientHeight', {value: 16, configurable: true});
        Object.defineProperty(td, 'scrollWidth', {value: 120, configurable: true});
        Object.defineProperty(td, 'clientWidth', {value: 60, configurable: true});
        Object.defineProperty(td, 'scrollHeight', {value: 20, configurable: true});
        Object.defineProperty(td, 'clientHeight', {value: 20, configurable: true});
        td.appendChild(span);
        assert.equal(isCellTextOverflowed(td), true);
    });

    it('getCellTooltipMeasureEl  â€” mlabel > span > td', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const plain = document.createElement('span');
        plain.textContent = 'plain';
        const label = document.createElement('span');
        label.className = 'mlabel';
        td.appendChild(plain);
        td.appendChild(label);
        assert.equal(getCellTooltipMeasureEl(td), label);

        const td2 = document.createElement('td');
        const onlySpan = document.createElement('span');
        td2.appendChild(onlySpan);
        assert.equal(getCellTooltipMeasureEl(td2), onlySpan);

        const td3 = document.createElement('td');
        assert.equal(getCellTooltipMeasureEl(td3), td3);
    });

    it('getCellTooltipMeasureEl Etree-text / tree-node-label', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const wrap = document.createElement('span');
        wrap.className = 'tree-cell-content';
        const treeText = document.createElement('span');
        treeText.className = 'tree-text';
        treeText.textContent = 'long';
        wrap.appendChild(treeText);
        td.appendChild(wrap);
        assert.equal(getCellTooltipMeasureEl(td), treeText);

        const label = document.createElement('span');
        label.className = 'tree-node-label';
        label.textContent = 'node';
        assert.equal(getCellTooltipMeasureEl(label), label);
    });

    it('findTooltipContainerBounds  â€” è¤Eï¿½ï¿½ã‚¯ãƒ©ã‚¹ .ui-iggrid.nts-gridlist', () => {
        setupMinimalDom();
        const grid = document.createElement('div');
        grid.className = 'ui-iggrid nts-gridlist';
        grid.getBoundingClientRect = () => mockRect(0, 0, 320, 200);
        const td = document.createElement('td');
        grid.appendChild(td);
        document.body.appendChild(grid);

        const bounds = findTooltipContainerBounds(td, ['.ui-iggrid.nts-gridlist']);
        assert.equal(bounds.right - bounds.left, 320);
    });

    it('findTooltipContainerBounds  â€” TreeGrid .nts-treegridview', () => {
        setupMinimalDom();
        const host = document.createElement('div');
        host.className = 'nts-treegridview ui-igtreegrid';
        host.getBoundingClientRect = () => mockRect(10, 0, 280, 240);
        const td = document.createElement('td');
        host.appendChild(td);

        const bounds = findTooltipContainerBounds(td, ['.nts-treegridview', '.ui-igtreegrid']);
        assert.equal(bounds.left, 10);
        assert.equal(bounds.right, 290);
    });
});

describe('resolveCellTooltipPosition â€Econtainer åˆ¥', () => {
    const GRIDLIST_BOUNDS = ['.ui-iggrid.nts-gridlist', '.nts-gridlist', '.ui-iggrid'];

    it('TGrid  â€” ã‚»ãƒ«ä¸‹ç«¯ãƒ»å·¦æEï¿½ï¿½', () => {
        setupMinimalDom();
        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        grid.getBoundingClientRect = () => mockRect(0, 0, 400, 300);
        const td = document.createElement('td');
        td.getBoundingClientRect = () => mockRect(0, 40, 80, 28);
        grid.appendChild(td);

        const pos = resolveCellTooltipPosition(td, 'short', ['.nts-tgrid']);
        assert.equal(pos.top, 68);
        assert.equal(pos.left, 0);
        assert.equal(pos.minWidth, 80);
        assert.equal(pos.maxWidth, CELL_OVERFLOW_TOOLTIP_MAX_WIDTH);
    });

    it('GridList E', () => {
        setupMinimalDom();
        const grid = document.createElement('div');
        grid.className = 'ui-iggrid nts-gridlist';
        grid.getBoundingClientRect = () => mockRect(0, 0, 200, 180);
        const td = document.createElement('td');
        td.getBoundingClientRect = () => mockRect(155, 12, 52, 30);
        grid.appendChild(td);

        const pos = resolveCellTooltipPosition(td, 'A'.repeat(60), GRIDLIST_BOUNDS);
        assert.ok(pos.left >= 0);
        assert.ok(pos.left + pos.maxWidth <= 200 + 1);
        assert.equal(pos.top, 42);
        assert.equal(pos.minWidth, 52);
    });

    it('maxWidth  â€” ç‹­ãEcontainer ã¯ grid å¹Eï¿½ï¿½åˆã‚ã›ã‚‹', () => {
        setupMinimalDom();
        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        grid.getBoundingClientRect = () => mockRect(0, 0, 120, 100);
        const td = document.createElement('td');
        td.getBoundingClientRect = () => mockRect(0, 0, 40, 30);
        grid.appendChild(td);

        const pos = resolveCellTooltipPosition(td, 'text', ['.nts-tgrid']);
        assert.equal(pos.maxWidth, 120);
    });
});

describe('showOverflowTooltipIfNeeded', () => {
    it('çœç•¥æ™‚ï¿½Eã¿ showAt ã‚’å‘¼ã¶', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const span = overflowEl('truncated label');
        td.appendChild(span);

        const calls: Array<{ text: string; anchor: HTMLElement }> = [];
        showOverflowTooltipIfNeeded(td, (text, anchor) => {
            calls.push({text, anchor});
        });
        assert.equal(calls.length, 1);
        assert.equal(calls[0].text, 'truncated label');
        assert.equal(calls[0].anchor, td);
    });

    it('éžçœç•¥ãƒ»ç©ºæ–Eï¿½ï¿½ï¿½Eã‚¹ã‚­ãƒEï¿½E', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const span = document.createElement('span');
        span.textContent = 'fit';
        Object.defineProperty(span, 'scrollWidth', {value: 40, configurable: true});
        Object.defineProperty(span, 'clientWidth', {value: 40, configurable: true});
        Object.defineProperty(span, 'scrollHeight', {value: 16, configurable: true});
        Object.defineProperty(span, 'clientHeight', {value: 16, configurable: true});
        span.getBoundingClientRect = () => mockRect(0, 0, 40, 16);
        Object.defineProperty(td, 'scrollWidth', {value: 40, configurable: true});
        Object.defineProperty(td, 'clientWidth', {value: 40, configurable: true});
        Object.defineProperty(td, 'scrollHeight', {value: 16, configurable: true});
        Object.defineProperty(td, 'clientHeight', {value: 16, configurable: true});
        td.getBoundingClientRect = () => mockRect(0, 0, 40, 16);
        td.appendChild(span);

        let count = 0;
        showOverflowTooltipIfNeeded(td, () => {
            count++;
        });
        assert.equal(count, 0);

        const emptyTd = document.createElement('td');
        const emptySpan = overflowEl('   ');
        emptyTd.appendChild(emptySpan);
        showOverflowTooltipIfNeeded(emptyTd, () => {
            count++;
        });
        assert.equal(count, 0);
    });
});
