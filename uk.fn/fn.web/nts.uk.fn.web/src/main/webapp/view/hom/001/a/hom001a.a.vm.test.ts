/**
 * HOM001_A — test ViewModel không DOM.
 * Scope: lifecycle, i18n parity, computed (isCashSafe, critical/warning alerts), BR-HOM-001.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Hom001A, I18N_VI, I18N_EN, t} from './hom001a.a.vm';

async function initVm(): Promise<Hom001A> {
    const vm = new Hom001A();
    await vm.init();
    return vm;
}

describe('HOM001_A — lifecycle', () => {
    it('init/destroy không throw', async () => {
        const vm = new Hom001A();
        const log = await runScreenModelLifecycle(vm, {phases: ['init', 'destroy']});
        assert.deepEqual(log, ['init', 'destroy']);
    });

    it('init sets state INITIAL', async () => {
        const vm = await initVm();
        assert.equal(vm.state.value, 'INITIAL');
        assert.equal(vm.vm.value, null);
    });
});

describe('HOM001_A — i18n', () => {
    it('vi/en key parity', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(viKeys, enKeys);
        assert.ok(viKeys.length >= 15);
    });

    it('t() returns translated Vietnamese string', () => {
        const vm = new Hom001A();
        assert.equal(vm.t('HOM001A_1'), 'Trung tâm Ra quyết định Tài chính');
        assert.equal(vm.t('HOM001A_31'), 'Xử lý ngay');
        assert.equal(vm.t('HOM001A_35'), 'Dự báo dòng tiền');
    });
});

describe('HOM001_A — computed / business rules', () => {
    it('isCashSafe theo BR-HOM-001 (liquidity >= threshold)', async () => {
        const vm = await initVm();
        // Thiết lập vm thủ công để kiểm tra computed
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (vm as any).vm.value = {
            cashPosition: {liquidityAmount: 150, safetyThreshold: 120, isSafe: true},
        } as any;
        assert.equal(vm.isCashSafe.value, true);

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (vm as any).vm.value = {
            cashPosition: {liquidityAmount: 100, safetyThreshold: 120, isSafe: false},
        } as any;
        assert.equal(vm.isCashSafe.value, false);
    });

    it('criticalAlerts / warningAlerts lọc đúng severity', async () => {
        const vm = await initVm();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (vm as any).vm.value = {
            alerts: [
                {alertId: 'a1', severity: 'CRITICAL', title: 'T ngắn'},
                {alertId: 'a2', severity: 'WARNING', title: 'C warns'},
                {alertId: 'a3', severity: 'INFO', title: 'D stale'},
            ],
        } as any;
        assert.equal(vm.criticalAlerts.value.length, 1);
        assert.equal(vm.warningAlerts.value.length, 1);
        assert.equal(vm.criticalAlerts.value[0].alertId, 'a1');
    });

    it('kpis / quarterlyMetrics / alerts / shortcuts computed trống khi chưa load', async () => {
        const vm = await initVm();
        assert.deepEqual(vm.kpis.value, []);
        assert.deepEqual(vm.quarterlyMetrics.value, []);
        assert.deepEqual(vm.alerts.value, []);
        assert.deepEqual(vm.shortcuts.value, []);
    });
});
