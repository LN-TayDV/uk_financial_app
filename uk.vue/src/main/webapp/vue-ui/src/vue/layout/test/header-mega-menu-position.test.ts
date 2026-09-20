import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {computeMegaMenuSheetLayout, eventDomElement} from '../header-mega-menu-position';

describe('header-mega-menu-position', () => {
    it('computeMegaMenuSheetLayout â€” Æ°u tiÃªn tab active', () => {
        const layout = computeMegaMenuSheetLayout(
            {
                navbarBottom: 80,
                activeTabBottom: 70,
                activeTabLeft: 100,
                menuSetLeft: 12,
            },
            400,
            1200,
        );
        assert.equal(layout.sheetTopPx, 80);
        assert.equal(layout.sheetLeftPx, 100);
        assert.equal(layout.bridgeTopPx, 69);
    });

    it('eventDomElement â€” text node â†’ parent', () => {
        const parent = {closest: () => null, nodeType: 1} as unknown as Element;
        const text = {nodeType: 3, parentElement: parent} as unknown as Text;
        assert.equal(eventDomElement(text), parent);
    });
});
