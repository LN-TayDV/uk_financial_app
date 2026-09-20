import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {
    cacheScreenVm,
    clearScreenCache,
    ensureScreenStylesOnce,
    getCachedScreenVm,
    getOrLoadScreenScript,
    getScreenCacheStats,
    isScreenBeanLoaded,
    isScreenScriptLoaded,
    markScreenBeanLoaded,
    markScreenScriptLoaded,
    normalizeScreenAssetUrl,
    prefetchScreenAssets,
} from '../src/mvvm/assets/screen-cache';

function installDom(): void {
    const g = globalThis as any;
    if (!g.document?.createElement) {
        const {Window} = require('happy-dom');
        const win: any = new Window();
        g.window = win;
        g.document = win.document;
        g.HTMLElement = win.HTMLElement;
    }
    document.head.innerHTML = '';
}

describe('screen-cache', () => {
    beforeEach(() => {
        clearScreenCache();
        installDom();
    });

    it('ensureScreenStylesOnce â€” åŒä¸€ CSS URL ã¯ 1 link ã®ã¿', () => {
        const url = '/common/screen-runtime/dist/ffr/001/assets/b.css';
        assert.equal(ensureScreenStylesOnce(url), true);
        assert.equal(ensureScreenStylesOnce(url), false);
        assert.equal(document.querySelectorAll('link[data-screen-asset-css]').length, 1);
        assert.equal(getScreenCacheStats().styleUrls, 1);
    });

    it('normalizeScreenAssetUrl â€” query/hash ã‚’é™¤åŽ»', () => {
        assert.equal(
            normalizeScreenAssetUrl('/assets/a.css?v=2#x'),
            '/assets/a.css',
        );
    });

    it('cacheScreenVm â€” path æ­£è¦åŒ–ã§ get/set', () => {
        const stub = {} as any;
        cacheScreenVm('ffr/001/b', stub);
        assert.equal(getCachedScreenVm('ffr/001/b'), stub);
        assert.equal(getCachedScreenVm('ffr/001/b/'), stub);
    });

    it('getOrLoadScreenScript â€” åŒä¸€ JS ã¯ loader 1 å›ž', async () => {
        let calls = 0;
        const loader = async () => {
            calls += 1;
            return {default: {}};
        };
        const url = '/common/screen-runtime/dist/ffr/001/assets/b.js';
        const a = getOrLoadScreenScript(url, loader);
        const b = getOrLoadScreenScript(url, loader);
        assert.equal(a, b);
        await a;
        await b;
        assert.equal(calls, 1);
        assert.equal(isScreenScriptLoaded(url), true);
    });

    it('markScreenBeanLoaded â€” bean import æ¸ˆã¿ãƒ•ãƒ©ã‚°', () => {
        assert.equal(isScreenBeanLoaded('ffr/001/b'), false);
        markScreenBeanLoaded('ffr/001/b');
        assert.equal(isScreenBeanLoaded('ffr/001/b/'), true);
    });

    it('prefetchScreenAssets â€” modulepreload ã‚’ 1 å›žã ã‘æ³¨å…¥', () => {
        prefetchScreenAssets({
            js: '/common/screen-runtime/dist/ffr/001/assets/a.js',
            css: '/common/screen-runtime/dist/ffr/001/assets/a.css',
        });
        prefetchScreenAssets({
            js: '/common/screen-runtime/dist/ffr/001/assets/a.js',
        });
        assert.equal(document.querySelectorAll('link[data-screen-asset-preload]').length, 1);
        assert.equal(document.querySelectorAll('link[data-screen-asset-css]').length, 1);
    });

    it('clearScreenCache â€” å…¨ã‚¯ãƒªã‚¢', () => {
        cacheScreenVm('ffr/001/b', {} as any);
        markScreenScriptLoaded('/a.js');
        markScreenBeanLoaded('ffr/001/b');
        ensureScreenStylesOnce('/a.css');
        clearScreenCache({ includeBeanRegistry: true });
        assert.equal(getScreenCacheStats().vmComponents, 0);
        assert.equal(getScreenCacheStats().styleUrls, 0);
        assert.equal(getScreenCacheStats().scriptPromises, 0);
        assert.equal(getScreenCacheStats().loadedBeans, 0);
        assert.equal(getCachedScreenVm('ffr/001/b'), undefined);
    });

    it('prefetchScreenAssets â€” registerOnly modal khi includeRegisterOnly', () => {
        prefetchScreenAssets(
            {
                js: '/common/screen-runtime/dist/ffr/001/assets/b.js',
                registerOnly: true,
            },
            { includeRegisterOnly: true },
        );
        assert.equal(document.querySelectorAll('link[data-screen-asset-preload]').length, 1);
    });
});
