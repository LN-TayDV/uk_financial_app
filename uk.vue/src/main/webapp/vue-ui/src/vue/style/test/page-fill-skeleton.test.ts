/**
 * R-fill-03 â€” `uk-app-page--fill` ã®é«˜ã•é…åˆ†ã€‚
 *
 * ãƒšãƒ¼ã‚¸ã‚«ãƒ¼ãƒ‰ã¯ `overflow: hidden` ãªã®ã§ã€chrome å¸¯ãŒæ—¢å®šã® `flex-shrink: 1` ã®ã¾ã¾ã ã¨
 * å†…å®¹ãŒé«˜ã„ã¨ãæ½°ã‚Œã‚‹ã€‚ã¨ãã« `#alert` ã¯ `min-height: 0` ã‚’æŒã¤ãŸã‚ 0 ã¾ã§ç¸®ã¿ã€
 * ãƒ†ã‚­ã‚¹ãƒˆãŒæ¬¡ã®å¸¯ï¼ˆcriteria ãƒœãƒƒã‚¯ã‚¹ç­‰ï¼‰ã«é‡ãªã£ã¦è¦‹ãˆã‚‹ã€‚
 * å¸¯ã¯ç¸®ã¾ãšã€æœ¬æ–‡ã ã‘ãŒæ®‹ã‚Šã‚’å–ã‚‹ â€” ã“ã®éª¨æ ¼ã‚’ L1 ã§ä¿è¨¼ã™ã‚‹ã€‚
 */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, it} from 'node:test';

import {uiSrcRoot} from '../../../test/test-harness';

/** å®£è¨€ã ã‘ã‚’è¦‹ã‚‹ â€” è§£èª¬ã‚³ãƒ¡ãƒ³ãƒˆå†…ã®è¨˜è¿°ã‚’èª¤æ¤œå‡ºã—ãªã„ */
function declarationsOf(file: string): string {
    return readFileSync(join(uiSrcRoot(), file), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(^|\s)\/\/.*$/gm, '$1');
}

const frameShim = declarationsOf('vue/style/shims/frame-shim.scss');
const appComponents = declarationsOf('vue/style/uk-app-components.scss');

function blockOf(css: string, startPattern: RegExp): string {
    const head = css.search(startPattern);
    assert.notEqual(head, -1, `block not found: ${startPattern}`);
    let depth = 0;
    let start = -1;
    for (let i = head; i < css.length; i += 1) {
        if (css[i] === '{') {
            depth += 1;
            if (depth === 1) start = i + 1;
        } else if (css[i] === '}') {
            depth -= 1;
            if (depth === 0) return css.slice(start, i);
        }
    }
    throw new Error(`unbalanced block: ${startPattern}`);
}

describe('page fill skeleton', () => {
    it('#alert å¸¯ã¯ç¸®ã¾ãªã„ï¼ˆmin-height:0 ã®ã¾ã¾æ½°ã‚Œã¦é‡ãªã‚‹ã®ã‚’é˜²ãï¼‰', () => {
        const alert = blockOf(appComponents, /^html\.uk-vue-app \.uk-app-page-alert\s*\{/m);
        assert.match(alert, /flex:\s*0\s+0\s+auto/);
    });

    it('fill ã® chrome å¸¯ï¼ˆheader Â· alert Â· tabs Â· actionsï¼‰ãŒ flex:0 0 auto', () => {
        const chrome = blockOf(
            frameShim,
            /\.uk-app-page--fill\s*>\s*\.uk-app-page-actions\s*\{/,
        );
        assert.match(chrome, /flex:\s*0\s+0\s+auto/);
        for (const band of ['header', 'alert', 'tabs']) {
            assert.match(
                frameShim,
                new RegExp(`\\.uk-app-page--fill\\s*>\\s*\\.uk-app-page-${band},`),
                `chrome å¸¯ãŒæŠœã‘ã¦ã„ã‚‹: ${band}`,
            );
        }
    });

    it('æœ¬æ–‡ãŒæ®‹ã‚Šé«˜ã•ã‚’æ‰€æœ‰ã™ã‚‹ï¼ˆã‚¹ã‚¯ãƒ­ãƒ¼ãƒ«ã¯å†…å´ãƒšã‚¤ãƒ³ï¼‰', () => {
        const body = blockOf(frameShim, /\.uk-app-page--fill\s*>\s*\.uk-app-page-body\s*\{/);
        assert.match(body, /flex:\s*1\s+1\s+auto/);
        assert.match(body, /min-height:\s*0/);
        assert.match(frameShim, /\.uk-app-page--fill\s*>\s*\.uk-app-gallery,/);
    });
});
