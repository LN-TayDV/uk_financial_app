import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {buildUkAppL0LeakCss, UK_APP_L0_LEAK_PANEL_SELECTORS} from '../uk-app-l0-leaks';
import {buildPostBaseInlineCss} from '../post-base-inline-css';
import {STYLE_L4_POLICY} from '../style-stack';

describe('uk-app-l0-leaks â€Echá»EvÃ¡ L0, khÃ´ng Ä‘á»‹nh nghÄ©a shell', () => {
    it('L4 chá»Ebackground canvas â€EkhÃ´ng pad-shell / pg-area', () => {
        const css = buildUkAppL0LeakCss();
        assert.ok(UK_APP_L0_LEAK_PANEL_SELECTORS.length >= 4);
        assert.match(css, /--uk-app-canvas/);
        assert.doesNotMatch(css, /--uk-app-pad-shell/);
        assert.doesNotMatch(css, /pg-area/);
        assert.doesNotMatch(css, /uk-app-page-max-width/);
    });

    it('STYLE_L4_POLICY cáº¥m shell geometry trong L4', () => {
        assert.ok(STYLE_L4_POLICY.forbidden.includes('shell geometry'));
        assert.ok(STYLE_L4_POLICY.allowed.some((x) => x.includes('#fff')));
    });

    it('buildPostBaseInlineCss chá»©a uk-app-l0-leaks', () => {
        const css = buildPostBaseInlineCss();
        assert.match(css, /--uk-app-canvas/);
        assert.doesNotMatch(css, /padding-inline:28px/);
    });
});
