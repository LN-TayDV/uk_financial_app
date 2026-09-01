/**
 * DATA001_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (ma trận 4
 * pack + spine 10 quý với 2024-Q3 "Trống"), và hành động chính (refreshMatrix / confirmAndCloseCert
 * chặn khi có ô Thiếu/Lỗi).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data001A} from './data001.a.vm';

setDialogService({
    info: async () => {
    },
    caution: async () => {
    },
    error: async () => {
    },
    alertError: async () => {
    },
    confirm: async () => true,
});

describe('DATA001_A — Trung tâm & Ma trận sẵn sàng dữ liệu', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 pack, spine 10 quý với 2024-Q3 Trống', () => {
        const vm = new Data001A();
        assert.equal(vm.matrix.value.length, 4);
        assert.equal(vm.history.value.length, 10);
        assert.ok(vm.hasGapPeriod.value);
        assert.equal(vm.history.value.find((h) => h.periodId === '2024-Q3')?.bctcStatus, 'Trống');
    });

    it('hasBlockingCell — true vì pack CF-02 có ô Vay = Thiếu', () => {
        const vm = new Data001A();
        assert.equal(vm.hasBlockingCell.value, true);
    });

    it('setTab — chuyển tab current/history', () => {
        const vm = new Data001A();
        assert.equal(vm.activeTab.value, 'current');
        vm.setTab('history');
        assert.equal(vm.activeTab.value, 'history');
    });

    it('refreshMatrix — làm mới ma trận không throw, giữ nguyên số pack', async () => {
        const vm = new Data001A();
        await vm.refreshMatrix();
        assert.equal(vm.matrix.value.length, 4);
    });

    it('confirmAndCloseCert — chặn khi có ô blocking (Thiếu/Lỗi), không điều hướng', async () => {
        const vm = new Data001A();
        assert.equal(vm.hasBlockingCell.value, true);
        await vm.confirmAndCloseCert(); // không throw, chỉ return sớm vì hasBlockingCell
        assert.equal(vm.certificationBadge.value, 'Nháp');
    });
});
