import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {
    applyHelpButtonPopupPosition,
    calcHelpButtonTextWidth,
    measureHelpButtonPopupBox,
    parseHelpButtonPosition,
} from '../helpbutton-position';
import {createHelpButtonFixture, installHelpButtonComputedStyle, MockHelpEl} from './helpbutton-dom-harness';

describe('parseHelpButtonPosition', () => {
    it('bottom center â€” Ä‘á»•i my/at + caret phÃ­a trÃªn', () => {
        const cfg = parseHelpButtonPosition('bottom center');
        assert.deepEqual(cfg.my, ['center', 'top']);
        assert.deepEqual(cfg.at, ['center', 'bottom']);
        assert.equal(cfg.caretDirection, 'top');
        assert.equal(cfg.caretEdge, 'left');
        assert.equal(cfg.marginCss, 'margin-top');
        assert.equal(cfg.marginSign, 1);
    });

    it('top center â€” margin Ã¢m', () => {
        const cfg = parseHelpButtonPosition('top center');
        assert.deepEqual(cfg.my, ['center', 'bottom']);
        assert.deepEqual(cfg.at, ['center', 'top']);
        assert.equal(cfg.caretDirection, 'bottom');
        assert.equal(cfg.marginSign, -1);
    });

    it('left center â€” popup bÃªn trÃ¡i nÃºt, khÃ´ng che nÃºt', () => {
        const cfg = parseHelpButtonPosition('left center');
        assert.deepEqual(cfg.my, ['right', 'center']);
        assert.deepEqual(cfg.at, ['left', 'center']);
        assert.equal(cfg.caretDirection, 'right');
        assert.equal(cfg.caretEdge, 'top');
        assert.equal(cfg.marginCss, 'margin-left');
        assert.equal(cfg.marginSign, -1);
    });

    it('right center â€” popup bÃªn pháº£i nÃºt', () => {
        const cfg = parseHelpButtonPosition('right center');
        assert.deepEqual(cfg.my, ['left', 'center']);
        assert.deepEqual(cfg.at, ['right', 'center']);
        assert.equal(cfg.caretDirection, 'left');
        assert.equal(cfg.marginSign, 1);
    });
});

describe('calcHelpButtonTextWidth', () => {
    it('tá»‘i Ä‘a 300px', () => {
        const long = 'a'.repeat(200);
        assert.equal(calcHelpButtonTextWidth(long), 300);
    });

    it('Ä‘áº¿m ná»­a kÃ½ tá»± (half-width)', () => {
        assert.equal(calcHelpButtonTextWidth('abc'), 7 * 3 + 5);
    });
});

describe('measureHelpButtonPopupBox', () => {
    it('Æ°u tiÃªn offsetWidth hÆ¡n scrollWidth', () => {
        const el = {
            style: {display: ''},
            offsetWidth: 120,
            offsetHeight: 30,
            scrollWidth: 999,
            scrollHeight: 999,
            getBoundingClientRect: () => ({width: 100, height: 20}),
        } as any;
        const box = measureHelpButtonPopupBox(el);
        assert.equal(box.width, 120);
        assert.equal(box.height, 30);
    });
});

describe('applyHelpButtonPopupPosition', () => {
    beforeEach(() => {
        installHelpButtonComputedStyle();
    });

    it('left center â€” popup sÃ¡t bÃªn trÃ¡i nÃºt (khoáº£ng cÃ¡ch ~20px)', () => {
        const {trigger, popup, caret} = createHelpButtonFixture();
        const cfg = parseHelpButtonPosition('left center');
        const ok = applyHelpButtonPopupPosition(
            popup as any,
            trigger as any,
            caret as any,
            cfg,
        );
        assert.equal(ok, true);
        assert.equal(popup.style.position, 'absolute');
        assert.equal(popup.style.marginLeft, '-20px');

        const popupRect = popup.getBoundingClientRect();
        const triggerRect = trigger.getBoundingClientRect();
        const gap = triggerRect.left - popupRect.right;
        assert.ok(gap >= 15 && gap <= 25, `gap=${gap}px`);
    });

    it('right center ï¿½ popup sï¿½t bï¿½n ph?i nï¿½t', () => {
        const {trigger, popup, caret} = createHelpButtonFixture();
        const cfg = parseHelpButtonPosition('right center');
        applyHelpButtonPopupPosition(
            popup as any,
            trigger as any,
            caret as any,
            cfg,
        );
        const popupRect = popup.getBoundingClientRect();
        const triggerRect = trigger.getBoundingClientRect();
        const gap = popupRect.left - triggerRect.right;
        assert.ok(gap >= 15 && gap <= 25, `gap=${gap}px`);
    });

    it('width/height=0 ï¿½ tr? v? false', () => {
        const {trigger, popup, caret} = createHelpButtonFixture();
        const mockPopup = popup as MockHelpEl;
        mockPopup.offsetWidth = 0;
        mockPopup.offsetHeight = 0;
        mockPopup.scrollWidth = 0;
        mockPopup.scrollHeight = 0;
        const cfg = parseHelpButtonPosition('bottom center');
        const ok = applyHelpButtonPopupPosition(
            popup as any,
            trigger as any,
            caret as any,
            cfg,
        );
        assert.equal(ok, false);
    });
});
