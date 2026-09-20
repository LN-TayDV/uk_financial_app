import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {loadHappyDom} from '../../test/test-harness';
import {
    SCREEN_LOADING_ROOT_ID,
    getScreenLoadingCount,
    hideScreenLoading,
    invisibleScreenLoading,
    isScreenLoadingActive,
    resetScreenLoading,
    showScreenLoading,
    withScreenLoading,
} from './screen-loading';

describe('screen-loading', () => {
    beforeEach(() => {
        loadHappyDom();
        document.body.innerHTML = '';
        resetScreenLoading();
    });

    afterEach(() => {
        resetScreenLoading();
    });

    it('show â€” overlay + spinner ngay, hide khi count=0', () => {
        showScreenLoading();
        const el = document.getElementById(SCREEN_LOADING_ROOT_ID);
        assert.ok(el);
        assert.equal(isScreenLoadingActive(), true);
        assert.ok(el.querySelector('.uk-screen-loading__spinner'));
        assert.equal(el.classList.contains('uk-screen-loading--invisible'), false);

        hideScreenLoading();
        assert.equal(document.getElementById(SCREEN_LOADING_ROOT_ID), null);
        assert.equal(isScreenLoadingActive(), false);
        assert.equal(document.body.getAttribute('aria-busy'), 'false');
    });

    it('nested show/hide â€” chá»‰ gá»¡ overlay khi count=0', () => {
        showScreenLoading();
        showScreenLoading();
        assert.equal(getScreenLoadingCount(), 2);
        assert.ok(document.getElementById(SCREEN_LOADING_ROOT_ID));

        hideScreenLoading();
        assert.equal(getScreenLoadingCount(), 1);
        assert.ok(document.getElementById(SCREEN_LOADING_ROOT_ID));

        hideScreenLoading();
        assert.equal(getScreenLoadingCount(), 0);
        assert.equal(document.getElementById(SCREEN_LOADING_ROOT_ID), null);
    });

    it('hide khi count=0 â€” no-op, khÃ´ng Ã¢m', () => {
        hideScreenLoading();
        hideScreenLoading();
        assert.equal(getScreenLoadingCount(), 0);
        assert.equal(document.getElementById(SCREEN_LOADING_ROOT_ID), null);
    });

    it('invisible â€” overlay khÃ´ng spinner nhÃ¬n tháº¥y; grayout tháº¯ng khi lá»“ng', () => {
        invisibleScreenLoading();
        const el = document.getElementById(SCREEN_LOADING_ROOT_ID);
        assert.ok(el);
        assert.equal(el.classList.contains('uk-screen-loading--invisible'), true);

        showScreenLoading();
        assert.equal(el.classList.contains('uk-screen-loading--invisible'), false);

        hideScreenLoading();
        assert.equal(el.classList.contains('uk-screen-loading--invisible'), true);
        hideScreenLoading();
        assert.equal(document.getElementById(SCREEN_LOADING_ROOT_ID), null);
    });

    it('withScreenLoading â€” finally luÃ´n hide (success + throw)', async () => {
        const ok = await withScreenLoading(async () => 7);
        assert.equal(ok, 7);
        assert.equal(isScreenLoadingActive(), false);

        await assert.rejects(
            () =>
                withScreenLoading(async () => {
                    assert.ok(document.getElementById(SCREEN_LOADING_ROOT_ID));
                    throw new Error('boom');
                }),
            /boom/,
        );
        assert.equal(isScreenLoadingActive(), false);
        assert.equal(document.getElementById(SCREEN_LOADING_ROOT_ID), null);
    });

    it('withScreenLoading â€” timeout clear overlay, work váº«n cháº¡y xong', async () => {
        const p = withScreenLoading(
            () => new Promise((resolve) => setTimeout(() => resolve('late'), 80)),
            20,
        );
        await new Promise((r) => setTimeout(r, 40));
        assert.equal(isScreenLoadingActive(), false);
        assert.equal(await p, 'late');
    });
});
