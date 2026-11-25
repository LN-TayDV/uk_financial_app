/**
 * FRM 102 — A: Môi trường kiểm tra Công thức — unit tests
 * Dùng node:test + node:assert (khớp harness run-view-vm-tests, tránh lỗi resolve vitest).
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import * as vmModule from './frm102.a.vm';

describe('FRM102A ViewModel', () => {
    it('exports I18N_VI and I18N_EN with matching keys', () => {
        const viKeys = Object.keys(vmModule.I18N_VI).sort();
        const enKeys = Object.keys(vmModule.I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
    });

    it('t() returns Vietnamese by default', () => {
        assert.equal(vmModule.t('FRM102_1'), 'Môi trường kiểm tra Công thức');
    });

    it('t() returns English when lang is en', () => {
        vmModule.setLang('en');
        assert.equal(vmModule.t('FRM102_1'), 'Formula Test Environment');
        vmModule.setLang('vi');
    });

    it('formatTemplate replaces placeholders', () => {
        assert.equal(vmModule.formatTemplate('Hello {name}', {name: 'World'}), 'Hello World');
    });

    it('formatTemplate is a function', () => {
        assert.equal(typeof vmModule.formatTemplate, 'function');
    });
});