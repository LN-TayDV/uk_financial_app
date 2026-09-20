import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    clampMegaMenuSheetLeftPx,
    resolveMegaMenuBridgeHeightPx,
    resolveMegaMenuSheetWidthPx,
    subGroupNeedsScroll,
} from '../header-mega-menu-layout';

describe('header-mega-menu-layout', () => {
    it('resolveMegaMenuSheetWidthPx â€” theo sá»‘ cá»™t subGroup', () => {
        assert.equal(resolveMegaMenuSheetWidthPx(1), 212);
        assert.equal(resolveMegaMenuSheetWidthPx(2), 422);
    });

    it('resolveMegaMenuSheetWidthPx â€” khÃ´ng vÆ°á»£t viewport', () => {
        assert.equal(resolveMegaMenuSheetWidthPx(5, 400), 376);
    });

    it('clampMegaMenuSheetLeftPx', () => {
        assert.equal(clampMegaMenuSheetLeftPx(500, 300, 800), 488);
        assert.equal(clampMegaMenuSheetLeftPx(5, 300, 800), 12);
    });

    it('resolveMegaMenuBridgeHeightPx', () => {
        assert.equal(resolveMegaMenuBridgeHeightPx(100, 90), 12);
    });

    it('subGroupNeedsScroll', () => {
        assert.equal(subGroupNeedsScroll(20), false);
        assert.equal(subGroupNeedsScroll(21), true);
    });
});
