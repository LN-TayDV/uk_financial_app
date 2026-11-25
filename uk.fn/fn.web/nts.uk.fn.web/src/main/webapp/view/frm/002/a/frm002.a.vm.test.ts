/**
 * FRM 002 — A: Trình chỉnh sửa Công thức — unit tests
 * Dùng node:test + node:assert (khớp harness run-view-vm-tests, tránh lỗi resolve vitest).
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import * as vmModule from './frm002.a.vm';

describe('FRM002A ViewModel', () => {
    it('exports I18N_VI and I18N_EN with matching keys', () => {
        const viKeys = Object.keys(vmModule.I18N_VI).sort();
        const enKeys = Object.keys(vmModule.I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
    });

    it('t() returns Vietnamese by default', () => {
        assert.equal(vmModule.t('FRM002_1'), 'Trình chỉnh sửa Công thức');
    });

    it('t() returns English when lang is en', () => {
        vmModule.setLang('en');
        assert.equal(vmModule.t('FRM002_1'), 'Formula Editor');
        vmModule.setLang('vi');
    });

    it('formatTemplate replaces placeholders', () => {
        assert.equal(vmModule.formatTemplate('Hello {name}', {name: 'World'}), 'Hello World');
    });
});