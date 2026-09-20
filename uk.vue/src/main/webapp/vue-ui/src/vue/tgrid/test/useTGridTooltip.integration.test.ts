import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {
    getCellTooltipMeasureEl,
    isTextOverflowed,
    resolveCellTooltipPosition,
    useTGridTooltip,
} from '../composables/useTGridTooltip';
import {setupMinimalDom} from './dom-minimal';
import {createOptionsRef} from './integration-harness';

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

describe('resolveCellTooltipPosition', () => {
    it('top  â€” ã‚»ãƒ«ä¸‹ç«¯ã«æŽ¥ã™ã‚‹', () => {
        setupMinimalDom();
        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        grid.getBoundingClientRect = () => mockRect(0, 0, 400, 300);
        const td = document.createElement('td');
        td.getBoundingClientRect = () => mockRect(50, 30, 100, 30);
        grid.appendChild(td);
        document.body.appendChild(grid);

        const pos = resolveCellTooltipPosition(td, 'short');
        assert.equal(pos.top, 60);
        assert.equal(pos.left, 50);
        assert.equal(pos.minWidth, 100);
    });

    it('E Egrid E', () => {
        setupMinimalDom();
        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        grid.getBoundingClientRect = () => mockRect(0, 0, 200, 300);
        const td = document.createElement('td');
        td.getBoundingClientRect = () => mockRect(150, 10, 60, 30);
        grid.appendChild(td);
        document.body.appendChild(grid);

        const long = 'A'.repeat(80);
        const pos = resolveCellTooltipPosition(td, long);
        assert.ok(pos.left >= 0);
        assert.ok(pos.left + pos.maxWidth <= 200 + 1);
        assert.equal(pos.top, 40);
    });
});

describe('useTGridTooltip integration', () => {
    it('showAt / hide  â€” position and text', () => {
        setupMinimalDom();
        const optionsRef = createOptionsRef({features: [{name: FEATURE.INFOBULLE}]});
        const tooltip = useTGridTooltip(optionsRef);

        const grid = document.createElement('div');
        grid.className = 'nts-tgrid';
        grid.getBoundingClientRect = () => mockRect(0, 0, 400, 300);
        const td = document.createElement('td');
        td.getBoundingClientRect = () => mockRect(10, 20, 80, 20);
        grid.appendChild(td);
        document.body.appendChild(grid);

        tooltip.showAt('hint', td);
        assert.equal(tooltip.tooltipState.value.visible, true);
        assert.equal(tooltip.tooltipState.value.text, 'hint');
        assert.equal(tooltip.tooltipState.value.left, 10);
        assert.equal(tooltip.tooltipState.value.top, 40);
        assert.equal(tooltip.tooltipState.value.minWidth, 80);
        tooltip.hide();
        assert.equal(tooltip.tooltipState.value.visible, false);
    });

    it('tooltip when disabled skips showAt', () => {
        setupMinimalDom();
        const optionsRef = createOptionsRef({features: []});
        const tooltip = useTGridTooltip(optionsRef);
        const td = document.createElement('td');
        tooltip.showAt('x', td);
        assert.equal(tooltip.tooltipState.value.visible, false);
    });

    it('isTextOverflowed  â€” scrollWidth vs clientWidth', () => {
        setupMinimalDom();
        const el = document.createElement('span');
        Object.defineProperty(el, 'scrollWidth', {value: 120});
        Object.defineProperty(el, 'clientWidth', {value: 60});
        Object.defineProperty(el, 'scrollHeight', {value: 20});
        Object.defineProperty(el, 'clientHeight', {value: 20});
        assert.equal(isTextOverflowed(el), true);
        Object.defineProperty(el, 'scrollWidth', {value: 60});
        assert.equal(isTextOverflowed(el), false);
    });

    it('getCellTooltipMeasureEl prefers .mlabel', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const label = document.createElement('span');
        label.className = 'mlabel';
        td.appendChild(label);
        assert.equal(getCellTooltipMeasureEl(td), label);
    });

    it('getCellTooltipMeasureEl prefers span in GridList td', () => {
        setupMinimalDom();
        const td = document.createElement('td');
        const span = document.createElement('span');
        span.textContent = 'cell';
        td.appendChild(span);
        assert.equal(getCellTooltipMeasureEl(td), span);
    });
});
