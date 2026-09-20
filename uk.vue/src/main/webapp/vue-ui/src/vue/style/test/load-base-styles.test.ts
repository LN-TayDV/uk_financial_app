import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';
import {Window} from 'happy-dom';

import {
    hasPrebuiltCommonBundleCss,
    injectBaseStyles,
    prepareStylesWhenPlatformBundlePresent,
    resolveStyleLoadMode,
} from '../load-base-styles';
import {POST_BASE_STYLE_ELEMENT_ID, STYLE_RUNTIME_ORDER} from '../style-stack';

function installDom(): void {
    const win = new Window();
    (globalThis as any).window = win;
    (globalThis as any).document = win.document;
    (globalThis as any).__hrBaseStylesInjected = undefined;
}

function setupHead(): void {
    document.head.innerHTML = '';
}

describe('load-base-styles  Ecascade inject', () => {
    beforeEach(() => {
        installDom();
    });
    it('STYLE_RUNTIME_ORDER  Evendor trước bundle trọng DOM', () => {
        const vendor = STYLE_RUNTIME_ORDER.indexOf('l0-vendor');
        const bundle = STYLE_RUNTIME_ORDER.indexOf('bundle');
        const l4 = STYLE_RUNTIME_ORDER.indexOf('l4-post-base-inline');
        assert.ok(vendor >= 0 && vendor < bundle);
        assert.ok(l4 > bundle);
    });

    it('hasPrebuiltCommonBundleCss  Edetect link trọng head', () => {
        setupHead();
        assert.equal(hasPrebuiltCommonBundleCss(), false);

        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/common/screen-runtime/dist-runtime/common.bundle.css';
        document.head.appendChild(link);
        assert.equal(hasPrebuiltCommonBundleCss(), true);
    });

    it('resolveStyleLoadMode  Eplatform-bundle khi có link', () => {
        setupHead();
        assert.equal(resolveStyleLoadMode(), 'legacy-base');

        const bundle = document.createElement('link');
        bundle.rel = 'stylesheet';
        bundle.href = '/common/screen-runtime/dist-runtime/common.bundle.css';
        document.head.appendChild(bundle);
        assert.equal(resolveStyleLoadMode(), 'platform-bundle');
    });

    it('injectBaseStyles  Ebundle mode: vendor trước bundle, skip base.css', async () => {
        setupHead();

        const bundle = document.createElement('link');
        bundle.rel = 'stylesheet';
        bundle.href = '/common/screen-runtime/dist-runtime/common.bundle.css';
        document.head.appendChild(bundle);

        await injectBaseStyles();

        const links = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'));
        const hrefs = links.map((l) => l.getAttribute('href') ?? '');
        const bundleIdx = hrefs.findIndex((h) => h.includes('common.bundle.css'));
        const jqueryUiIdx = hrefs.findIndex((h) => h.includes('jquery-ui.css'));
        const igIdx = hrefs.findIndex((h) => h.includes('infragistics.css'));
        const baseIdx = hrefs.findIndex((h) => h.includes('/base.css'));

        assert.ok(bundleIdx >= 0);
        assert.ok(jqueryUiIdx >= 0 && jqueryUiIdx < bundleIdx);
        assert.ok(igIdx >= 0 && igIdx < bundleIdx);
        assert.equal(baseIdx, -1);

        const l4 = document.getElementById(POST_BASE_STYLE_ELEMENT_ID);
        assert.ok(l4);
        assert.equal(l4, document.head.lastElementChild);
    });

    it('prepareStylesWhenPlatformBundlePresent  Ekhông inject L4 sớm', () => {
        setupHead();

        const bundle = document.createElement('link');
        bundle.rel = 'stylesheet';
        bundle.href = '/common/screen-runtime/dist-runtime/common.bundle.css';
        document.head.appendChild(bundle);

        prepareStylesWhenPlatformBundlePresent();
        assert.equal(document.getElementById(POST_BASE_STYLE_ELEMENT_ID), null);
    });
});
