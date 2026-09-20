/**
 * R-shell-symmetry â€” ç”»é¢ã‚«ãƒ¼ãƒ‰ã®å·¦å³ä½™ç™½ãŒä¸€è‡´ã™ã‚‹ã“ã¨ã€‚
 *
 * `overflow: hidden` ã®è¦ç´ ã« `scrollbar-gutter: stable` ã‚’ä»˜ã‘ã‚‹ã¨ã€å‡ºã‚‹ã“ã¨ã®ãªã„
 * ã‚¹ã‚¯ãƒ­ãƒ¼ãƒ«ãƒãƒ¼ã®ãŸã‚ã«å³ç«¯ã ã‘æºã‚’ç¢ºä¿ã™ã‚‹ã€‚ã•ã‚‰ã« body ãŒ `width: 100vw`
 * ï¼ˆæºã‚’å«ã‚€å¹…ï¼‰ã ã¨ html ã®å†…å®¹ãƒœãƒƒã‚¯ã‚¹ã‹ã‚‰ã¯ã¿å‡ºã—ã€å³ç«¯ãŒåˆ‡ã‚Šè½ã¨ã•ã‚Œã¦
 * ãƒšãƒ¼ã‚¸ã‚«ãƒ¼ãƒ‰ã®å³ä¸Šè§’ã¨æž ç·šãŒæ¶ˆãˆã‚‹ã€‚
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

const shellShim = declarationsOf('vue/style/shims/shell-shim.scss');
const frameShim = declarationsOf('vue/style/shims/frame-shim.scss');
const appShell = declarationsOf('vue/style/uk-app-shell.scss');

/** `selector { ... }` ã®ä¸­èº«ã‚’å–ã‚Šå‡ºã™ï¼ˆãƒã‚¹ãƒˆã¯ 1 æ®µã ã‘æƒ³å®šï¼‰ */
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

describe('shell viewport symmetry', () => {
    it('body ã¯ 100vw ã‚’ä½¿ã‚ãªã„ï¼ˆhtml ã®æºã‚’ç„¡è¦–ã—ã¦å³ç«¯ãŒåˆ‡ã‚Œã‚‹ï¼‰', () => {
        assert.doesNotMatch(shellShim, /width:\s*100vw/);
        assert.match(blockOf(shellShim, /^\s*body\s*\{/m), /width:\s*100%/);
    });

    it('html ã¯ overflow:hidden ãªã®ã§æºã‚’ç¢ºä¿ã—ãªã„', () => {
        const html = blockOf(shellShim, /^html\s*\{/m);
        assert.match(html, /overflow:\s*hidden/);
        assert.doesNotMatch(html, /scrollbar-gutter:\s*stable/);
    });

    it('contents-area ã¯ overflow:hidden ãªã®ã§æºã‚’ç¢ºä¿ã—ãªã„', () => {
        const contentsArea = blockOf(frameShim, />\s*div\[id\^='contents-area'\]\s*\{/);
        assert.match(contentsArea, /overflow:\s*hidden/);
        assert.doesNotMatch(contentsArea, /scrollbar-gutter:\s*stable/);
    });

    it('ãƒ¢ãƒ¼ãƒ€ãƒ«é–‹é–‰ã§ contents-area ã®æºãŒå¤‰ã‚ã‚‰ãªã„', () => {
        assert.doesNotMatch(appShell, /scrollbar-gutter:\s*stable\s*!important/);
    });

    it('å®Ÿéš›ã«ç¸¦ã‚¹ã‚¯ãƒ­ãƒ¼ãƒ«ã™ã‚‹ãƒšãƒ¼ã‚¸ã‚«ãƒ¼ãƒ‰ã¯æºã‚’ç¶­æŒã™ã‚‹ï¼ˆboth-edges ã§å·¦å³å¯¾ç§°ï¼‰', () => {
        const scrollingPage = blockOf(
            frameShim,
            /\.uk-app-screen-body\s*>\s*\.uk-app-page:not\(\.app-workspace__scroll-host\)\s*\{/,
        );
        assert.match(scrollingPage, /overflow-y:\s*auto/);
        assert.match(scrollingPage, /scrollbar-gutter:\s*stable\s+both-edges/);
        assert.match(scrollingPage, /min-width:\s*0/);
    });

    it('one-panel ã¯ min-width:0ï¼ˆflex min-content ã§å³è§’ãŒåˆ‡ã‚Œãªã„ï¼‰', () => {
        const panel = blockOf(frameShim, /\.uk-app-screen-body\s*\{/);
        assert.match(panel, /min-width:\s*0/);
        assert.match(panel, /max-width:\s*100%/);
    });

    it('fill ã‚«ãƒ¼ãƒ‰ã¯ overflow:hidden ãªã®ã§ gutter ã‚’å¤–ã™ï¼ˆå³è§’ã‚¯ãƒªãƒƒãƒ—é˜²æ­¢ï¼‰', () => {
        const fillPage = blockOf(
            frameShim,
            /\.uk-app-screen-body\s*>\s*\.uk-app-page--fill:not\(\.app-workspace__scroll-host\)\s*\{/,
        );
        assert.match(fillPage, /overflow:\s*hidden/);
        assert.match(fillPage, /scrollbar-gutter:\s*auto/);
    });

    it('page card ã¯ border-box + max-width min(100%, token)', () => {
        const appComponents = declarationsOf('vue/style/uk-app-components.scss');
        const page = blockOf(appComponents, /^html\.uk-vue-app \.uk-app-page\s*\{/m);
        assert.match(page, /box-sizing:\s*border-box/);
        assert.match(page, /max-width:\s*min\(\s*100%\s*,/);
        const inShell = blockOf(
            frameShim,
            /\.uk-app-screen-body\s*>\s*\.uk-app-page:not\(\.app-workspace__scroll-host\)\s*\{/,
        );
        assert.match(inShell, /box-sizing:\s*border-box/);
        assert.match(inShell, /align-self:\s*stretch/);
    });
});
