import assert from 'node:assert/strict';
import {before, describe, it} from 'node:test';
import {formLabelDisplayText, measureFormLabelColumnWidth} from '../src/form/fit-form-label-column';

before(() => {
    const g = globalThis as any;
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win: any = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
        g.getComputedStyle = win.getComputedStyle.bind(win);
    }
});

describe('fit-form-label-column', () => {
    it('reads display text including required mark', () => {
        const el = document.createElement('label');
        el.className = 'form-label';
        el.innerHTML =
            '<span class="text"><span class="text-body">NgÆ°á»¡ng tiá»n máº·t an toÃ n</span><sub class="required-mark">(Báº¯t buá»™c)</sub></span>';
        assert.equal(formLabelDisplayText(el), 'NgÆ°á»¡ng tiá»n máº·t an toÃ n(Báº¯t buá»™c)');
    });

    it('measures max label width above floor', () => {
        const root = document.createElement('div');
        root.innerHTML = `
          <label class="form-label"><span class="text"><span class="text-body">A</span></span></label>
          <label class="form-label"><span class="text"><span class="text-body">NgÆ°á»¡ng tiá»n máº·t an toÃ n</span><sub class="required-mark">(Báº¯t buá»™c)</sub></span></label>
        `;
        document.body.appendChild(root);
        const px = measureFormLabelColumnWidth(root, {paddingPx: 8, minPx: 40});
        // Long VN label + required must exceed floor (canvas or length estimate).
        assert.ok(px > 80, `expected measured width > 80, got ${px}`);
        root.remove();
    });
});
