import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {applyThemeVariant, resolveThemeVariant, UK_APP_THEME_NAME} from '../theme-variant';
import {installMinimalDom} from '../../../test/test-harness';

describe('theme-variant', () => {
    beforeEach(() => {
        installMinimalDom();
        const w = globalThis as unknown as { window?: Record<string, unknown> };
        delete w.window?.__viewContext;
        delete w.window?.__ukFnThemeVariant;
    });

    it('mặc định là standard', () => {
        assert.equal(resolveThemeVariant(), 'standard');
    });

    it('đọc __viewContext.themeVariant joobee', () => {
        const w = globalThis as unknown as { window: Record<string, unknown> };
        w.window.__viewContext = {themeVariant: 'joobee'};
        assert.equal(resolveThemeVariant(), 'joobee');
    });

    it('applyThemeVariant không ném lỗi với variant hợp lệ', () => {
        assert.doesNotThrow(() => applyThemeVariant('standard'));
        assert.doesNotThrow(() => applyThemeVariant('joobee'));
    });

    it('applyThemeVariant gắn class uk-vue-app lên html', () => {
        applyThemeVariant('standard');
        const root = (globalThis as { document: { documentElement: HTMLElement } }).document.documentElement;
        assert.ok(root.classList.contains('uk-vue-app'));
        assert.ok(root.classList.contains('uk-fn-hr-theme'));
    });

    it('applyThemeVariant gắn data-uk-app-theme=msn', () => {
        applyThemeVariant('standard');
        const root = (globalThis as { document: { documentElement: HTMLElement } }).document.documentElement;
        assert.equal(root.dataset.ukAppTheme, UK_APP_THEME_NAME);
        assert.equal(UK_APP_THEME_NAME, 'msn');
    });
});
