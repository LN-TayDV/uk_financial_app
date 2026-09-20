import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {stabilizeHelpPopupLayout} from '../helpbutton-popup-layout';

describe('helpbutton-popup-layout', () => {
    it('stabilizeHelpPopupLayout â€” dá»«ng khi kÃ­ch thÆ°á»›c á»•n Ä‘á»‹nh', async () => {
        let w = 0;
        const place = () => {
            w += 50;
            return w >= 100;
        };
        const measure = () => ({width: w, height: 20});
        await stabilizeHelpPopupLayout(place, measure, async () => undefined, 6);
        assert.ok(w >= 100);
    });
});
