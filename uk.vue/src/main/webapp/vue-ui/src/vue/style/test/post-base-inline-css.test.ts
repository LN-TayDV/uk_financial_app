import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {buildPostBaseInlineCss, HR_HELP_BUTTON_POPUP_CSS} from '../post-base-inline-css';

describe('post-base-inline-css — popup nút trợ giúp', () => {
    it('nền popup là #e0f59e (sticky note)', () => {
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /--hr-help-popup-bg:#e0f59e/i);
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /background:var\(--hr-help-popup-bg\)/i);
    });

    it('mũi tên caret dùng fill #e0f59e', () => {
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /caret-helpbutton:after[\s\S]*#e0f59e/i);
    });

    it('caret ::after có content — tam giác cùng màu tooltip', () => {
        assert.match(HR_HELP_BUTTON_POPUP_CSS, /caret-helpbutton:after[\s\S]*content:""\s*!important/i);
        assert.match(
            HR_HELP_BUTTON_POPUP_CSS,
            /caret-helpbutton:after[\s\S]*color:var\(--hr-help-popup-bg,#e0f59e\)!important/i,
        );
    });

    it('buildPostBaseInlineCss chứa help-button-popup', () => {
        const css = buildPostBaseInlineCss();
        assert.match(css, /#e0f59e/i);
        assert.match(css, /\.ntsHelpButton \.nts-help-button-image/);
    });
});
