/**
 * R-fill-03 — `uk-app-page--fill` の高さ配分。
 *
 * ページカードは `overflow: hidden` なので、chrome 帯が既定の `flex-shrink: 1` のままだと
 * 内容が高いとき潰れる。とくに `#alert` は `min-height: 0` を持つため 0 まで縮み、
 * テキストが次の帯（criteria ボックス等）に重なって見える。
 * 帯は縮まず、本文だけが残りを取る — この骨格を L1 で保証する。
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
    it('#alert 帯は縮まない（min-height:0 のまま潰れて重なるのを防ぐ）', () => {
        const alert = blockOf(appComponents, /^html\.uk-vue-app \.uk-app-page-alert\s*\{/m);
        assert.match(alert, /flex:\s*0\s+0\s+auto/);
    });

    it('fill の chrome 帯（header · alert · tabs · actions）が flex:0 0 auto', () => {
        const chrome = blockOf(
            frameShim,
            /\.uk-app-page--fill\s*>\s*\.uk-app-page-actions\s*\{/,
        );
        assert.match(chrome, /flex:\s*0\s+0\s+auto/);
        for (const band of ['header', 'alert', 'tabs']) {
            assert.match(
                frameShim,
                new RegExp(`\\.uk-app-page--fill\\s*>\\s*\\.uk-app-page-${band},`),
                `chrome 帯が抜けている: ${band}`,
            );
        }
    });

    it('本文が残り高さを所有する（スクロールは内側ペイン）', () => {
        const body = blockOf(frameShim, /\.uk-app-page--fill\s*>\s*\.uk-app-page-body\s*\{/);
        assert.match(body, /flex:\s*1\s+1\s+auto/);
        assert.match(body, /min-height:\s*0/);
        assert.match(frameShim, /\.uk-app-page--fill\s*>\s*\.uk-app-gallery,/);
    });
});
