import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';

import {resolveBeanLayout} from '../src/mvvm/registration/screen-bean.resolve';

const runtimeRoot = path.join(__dirname, '..');
const screenLayoutVue = path.join(runtimeRoot, 'src/layout/ScreenLayout.vue');

describe('resolveBeanLayout — showErrorButton', () => {
    it('layout=false — shell 無効', () => {
        assert.equal(resolveBeanLayout({shell: false}), false);
    });

    it('showErrorButton 明示 — layout に反映', () => {
        assert.deepEqual(
            resolveBeanLayout({showErrorButton: false}),
            {showErrorButton: false},
        );
    });

    it('screenTitle のみ — showErrorButton 省略（ScreenLayout default true）', () => {
        assert.deepEqual(resolveBeanLayout({title: 'FFR 001 — A'}), {
            screenTitle: 'FFR 001 — A',
        });
    });
});

describe('ScreenLayout.vue — error popup shell', () => {
    it('toolbar なし — functions-area 行 + c-error（header 直下 Teleport なし）', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.match(src, /showTopFunctionBar/);
        assert.match(src, /showErrorInTopFunctionBar/);
        assert.doesNotMatch(src, /ui-screen-error-popup/);
        assert.doesNotMatch(src, /Teleport[\s\S]*to="body"[\s\S]*NtsErrorButton/);
    });

    it('footer のみ — error は footer function area', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.match(src, /showErrorInFooterFunctionBar/);
        assert.match(src, /!!slots\.footer && !slots\.toolbar/);
    });

    it('toolbar あり — error-only ui-function-bar を二重にしない', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.doesNotMatch(src, /ui-function-bar[\s\S]{0,120}v-if="showErrorButton && !\$slots\.toolbar"/);
    });

    it('モーダル表示中 — 親 / 子で error dialog を分離', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.match(src, /ERROR_SCOPE_KEY/);
        assert.match(src, /getParentDisplayErrors/);
        assert.match(src, /parentErrorDialogOpen/);
        assert.doesNotMatch(src, /screenModalErrorsActive/);
    });
});

describe('ScreenDialog.vue — modal error scope', () => {
    const screenDialogVue = path.join(runtimeRoot, 'src/dialog/ScreenDialog.vue');

    it('open watch — beginModalErrors を初回 mount から実行', () => {
        const src = fs.readFileSync(screenDialogVue, 'utf8');
        assert.match(src, /beginScreenModalErrors\(\)/);
        assert.match(src, /\{ immediate: true \}/);
        assert.match(src, /error-scope="modal"/);
        assert.match(src, /position="bottom"/);
        assert.match(src, /compose="panel"/);
        assert.match(src, /#layer-front/);
    });
});
