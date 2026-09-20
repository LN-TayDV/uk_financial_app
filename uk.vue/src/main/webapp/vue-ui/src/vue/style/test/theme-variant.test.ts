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

    it('máº·c Ä‘á»‹nh lÃ  standard', () => {
        assert.equal(resolveThemeVariant(), 'standard');
    });

    it('Ä‘á»c __viewContext.themeVariant joobee', () => {
        const w = globalThis as unknown as { window: Record<string, unknown> };
        w.window.__viewContext = {themeVariant: 'joobee'};
        assert.equal(resolveThemeVariant(), 'joobee');
    });

    it('applyThemeVariant khÃ´ng nÃ©m lá»—i vá»›i variant há»£p lá»‡', () => {
        assert.doesNotThrow(() => applyThemeVariant('standard'));
        assert.doesNotThrow(() => applyThemeVariant('joobee'));
    });

    it('applyThemeVariant gáº¯n class uk-vue-app lÃªn html', () => {
        applyThemeVariant('standard');
        const root = (globalThis as { document: { documentElement: HTMLElement } }).document.documentElement;
        assert.ok(root.classList.contains('uk-vue-app'));
        assert.ok(root.classList.contains('uk-fn-hr-theme'));
    });

    it('applyThemeVariant gáº¯n data-uk-app-theme=msn', () => {
        applyThemeVariant('standard');
        const root = (globalThis as { document: { documentElement: HTMLElement } }).document.documentElement;
        assert.equal(root.dataset.ukAppTheme, UK_APP_THEME_NAME);
        assert.equal(UK_APP_THEME_NAME, 'msn');
    });
});
