import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {describe, it} from 'node:test';

import {resolveBeanLayout} from '../src/mvvm/registration/screen-bean.resolve';

const runtimeRoot = path.join(__dirname, '..');
const screenLayoutVue = path.join(runtimeRoot, 'src/layout/ScreenLayout.vue');

describe('resolveBeanLayout â€” showErrorButton', () => {
    it('layout=false â€” shell ç„¡åŠ¹', () => {
        assert.equal(resolveBeanLayout({shell: false}), false);
    });

    it('showErrorButton æ˜Žç¤º â€” layout ã«åæ˜ ', () => {
        assert.deepEqual(
            resolveBeanLayout({showErrorButton: false}),
            {showErrorButton: false},
        );
    });

    it('screenTitle ã®ã¿ â€” showErrorButton çœç•¥ï¼ˆScreenLayout default trueï¼‰', () => {
        assert.deepEqual(resolveBeanLayout({title: 'FFR 001 â€” A'}), {
            screenTitle: 'FFR 001 â€” A',
        });
    });
});

describe('ScreenLayout.vue â€” error popup shell', () => {
    it('toolbar ãªã— â€” functions-area è¡Œ + c-errorï¼ˆheader ç›´ä¸‹ Teleport ãªã—ï¼‰', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.match(src, /showTopFunctionBar/);
        assert.match(src, /showErrorInTopFunctionBar/);
        assert.doesNotMatch(src, /ui-screen-error-popup/);
        assert.doesNotMatch(src, /Teleport[\s\S]*to="body"[\s\S]*NtsErrorButton/);
    });

    it('footer ã®ã¿ â€” error ã¯ footer function area', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.match(src, /showErrorInFooterFunctionBar/);
        assert.match(src, /!!slots\.footer && !slots\.toolbar/);
    });

    it('toolbar ã‚ã‚Š â€” error-only ui-function-bar ã‚’äºŒé‡ã«ã—ãªã„', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.doesNotMatch(src, /ui-function-bar[\s\S]{0,120}v-if="showErrorButton && !\$slots\.toolbar"/);
    });

    it('ãƒ¢ãƒ¼ãƒ€ãƒ«è¡¨ç¤ºä¸­ â€” è¦ª / å­ã§ error dialog ã‚’åˆ†é›¢', () => {
        const src = fs.readFileSync(screenLayoutVue, 'utf8');
        assert.match(src, /ERROR_SCOPE_KEY/);
        assert.match(src, /getParentDisplayErrors/);
        assert.match(src, /parentErrorDialogOpen/);
        assert.doesNotMatch(src, /screenModalErrorsActive/);
    });
});

describe('ScreenDialog.vue â€” modal error scope', () => {
    const screenDialogVue = path.join(runtimeRoot, 'src/dialog/ScreenDialog.vue');

    it('open watch â€” beginModalErrors ã‚’åˆå›ž mount ã‹ã‚‰å®Ÿè¡Œ', () => {
        const src = fs.readFileSync(screenDialogVue, 'utf8');
        assert.match(src, /beginScreenModalErrors\(\)/);
        assert.match(src, /\{ immediate: true \}/);
        assert.match(src, /error-scope="modal"/);
        assert.match(src, /position="bottom"/);
        assert.match(src, /compose="panel"/);
        assert.match(src, /#layer-front/);
    });
});
