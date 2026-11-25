/**
 * FRM 101 — A: Quản lý Biến Hệ thống — unit tests
 * Dùng node:test + node:assert (khớp harness run-view-vm-tests, tránh lỗi resolve vitest).
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import * as vmModule from './frm101.a.vm';

describe('FRM101A ViewModel', () => {
    it('exports I18N_VI and I18N_EN with matching keys', () => {
        const viKeys = Object.keys(vmModule.I18N_VI).sort();
        const enKeys = Object.keys(vmModule.I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
    });

    it('t() returns Vietnamese by default', () => {
        assert.equal(vmModule.t('FRM101_1'), 'Quản lý Biến Hệ thống');
    });

    it('t() returns English when lang is en', () => {
        vmModule.setLang('en');
        assert.equal(vmModule.t('FRM101_1'), 'System Variable Management');
        vmModule.setLang('vi');
    });

    it('formatTemplate replaces placeholders', () => {
        assert.equal(vmModule.formatTemplate('Hello {name}', {name: 'World'}), 'Hello World');
    });
});