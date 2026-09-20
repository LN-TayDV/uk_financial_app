import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {buildPostBaseInlineCss, HR_HELP_BUTTON_POPUP_CSS} from '../post-base-inline-css';

describe('post-base-inline-css â€” popup nÃºt trá»£ giÃºp', () => {
    it('ná»n popup lÃ  #e0f59e (sticky note)', () => {
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /--hr-help-popup-bg:#e0f59e/i);
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /background:var\(--hr-help-popup-bg\)/i);
    });

    it('mÅ©i tÃªn caret dÃ¹ng fill #e0f59e', () => {
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /caret-helpbutton:after[\s\S]*#e0f59e/i);
    });

    it('caret ::after cÃ³ content â€” tam giÃ¡c cÃ¹ng mÃ u tooltip', () => {
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /caret-helpbutton:after[\s\S]*content:""\s*!important/i);
        assert.match(
            HR_HELP_BUTTON_POPUP_CSS,
            /caret-helpbutton:after[\s\S]*color:var\(--hr-help-popup-bg,#e0f59e\)!important/i,
        );
    });

    it('buildPostBaseInlineCss chá»©a help-button-popup', () => {
        const css = buildPostBaseInlineCss();
        assert.match(css, /#e0f59e/i);
        assert.match(css, /\.ntsHelpButton \.nts-help-button-image/);
    });
});
