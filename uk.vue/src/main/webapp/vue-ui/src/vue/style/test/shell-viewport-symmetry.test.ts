/**
 * R-shell-symmetry — 画面カードの左右余白が一致すること。
 *
 * `overflow: hidden` の要素に `scrollbar-gutter: stable` を付けると、出ることのない
 * スクロールバーのために右端だけ溝を確保する。さらに body が `width: 100vw`
 * （溝を含む幅）だと html の内容ボックスからはみ出し、右端が切り落とされて
 * ページカードの右上角と枠線が消える。
 */
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {describe, it} from 'node:test';

import {uiSrcRoot} from '../../../test/test-harness';

/** 宣言だけを見る — 解説コメント内の記述を誤検出しない */
function declarationsOf(file: string): string {
    return readFileSync(join(uiSrcRoot(), file), 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/(^|\s)\/\/.*$/gm, '$1');
}

const shellShim = declarationsOf('vue/style/shims/shell-shim.scss');
const frameShim = declarationsOf('vue/style/shims/frame-shim.scss');
const appShell = declarationsOf('vue/style/uk-app-shell.scss');

/** `selector { ... }` の中身を取り出す（ネストは 1 段だけ想定） */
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
    it('body は 100vw を使わない（html の溝を無視して右端が切れる）', () => {
        assert.doesNotMatch(shellShim, /width:\s*100vw/);
        assert.match(blockOf(shellShim, /^\s*body\s*\{/m), /width:\s*100%/);
    });

    it('html は overflow:hidden なので溝を確保しない', () => {
        const html = blockOf(shellShim, /^html\s*\{/m);
        assert.match(html, /overflow:\s*hidden/);
        assert.doesNotMatch(html, /scrollbar-gutter:\s*stable/);
    });

    it('contents-area は overflow:hidden なので溝を確保しない', () => {
        const contentsArea = blockOf(frameShim, />\s*div\[id\^='contents-area'\]\s*\{/);
        assert.match(contentsArea, /overflow:\s*hidden/);
        assert.doesNotMatch(contentsArea, /scrollbar-gutter:\s*stable/);
    });

    it('モーダル開閉で contents-area の溝が変わらない', () => {
        assert.doesNotMatch(appShell, /scrollbar-gutter:\s*stable\s*!important/);
    });

    it('実際に縦スクロールするページカードは溝を維持する（both-edges で左右対称）', () => {
        const scrollingPage = blockOf(
            frameShim,
            /\.uk-app-screen-body\s*>\s*\.uk-app-page:not\(\.app-workspace__scroll-host\)\s*\{/,
        );
        assert.match(scrollingPage, /overflow-y:\s*auto/);
        assert.match(scrollingPage, /scrollbar-gutter:\s*stable\s+both-edges/);
        assert.match(scrollingPage, /min-width:\s*0/);
    });

    it('one-panel は min-width:0（flex min-content で右角が切れない）', () => {
        const panel = blockOf(frameShim, /\.uk-app-screen-body\s*\{/);
        assert.match(panel, /min-width:\s*0/);
        assert.match(panel, /max-width:\s*100%/);
    });

    it('fill カードは overflow:hidden なので gutter を外す（右角クリップ防止）', () => {
        const fillPage = blockOf(
            frameShim,
            /\.uk-app-screen-body\s*>\s*\.uk-app-page--fill:not\(\.app-workspace__scroll-host\)\s*\{/,
        );
        assert.match(fillPage, /overflow:\s*hidden/);
        assert.match(fillPage, /scrollbar-gutter:\s*auto/);
    });

    it('page card は border-box + max-width min(100%, token)', () => {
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
