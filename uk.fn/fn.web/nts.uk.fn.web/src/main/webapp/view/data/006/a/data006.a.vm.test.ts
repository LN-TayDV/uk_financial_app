/**
 * DATA006_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (spine 10 quý
 * tái dùng đúng dải fn-data-001, 2024-Q3 Trống, 2024-Q1/Q2 đã CERT chặn ghi đè H-05), và hành
 * động publish tôn trọng chặn CERT.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data006A} from './data006.a.vm';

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

describe('DATA006_A — Nạp lịch sử đa kỳ (bulk)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data006A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — spine 10 quý, 2024-Q3 Trống (H-04), 2 kỳ đã CERT chặn ghi đè (H-05)', () => {
        const vm = new Data006A();
        assert.equal(vm.matrix.value.length, 10);
        assert.equal(vm.hasGapPeriod.value, true);
        assert.equal(vm.matrix.value.find((r) => r.periodId === '2024-Q3')?.validate, 'Trống');
        assert.equal(vm.blockedPeriods.value.length, 2);
        assert.ok(vm.blockedPeriods.value.every((r) => r.trungVersion));
    });

    it('publishablePeriods — loại trừ đúng các kỳ đã CERT khỏi danh sách publish', () => {
        const vm = new Data006A();
        const publishableIds = vm.publishablePeriods.value.map((r) => r.periodId);
        assert.ok(!publishableIds.includes('2024-Q1'));
        assert.ok(!publishableIds.includes('2024-Q2'));
        assert.ok(publishableIds.includes('2026-Q2'));
    });

    it('rangeExceedsMax — dải mặc định 2024-Q1→2026-Q2 (10 quý) không vượt MaxHistory (20 quý)', () => {
        const vm = new Data006A();
        assert.equal(vm.rangeExceedsMax.value, false);
    });

    it('uploadFile — chặn khi rangeExceedsMax (H-03)', async () => {
        const vm = new Data006A();
        vm.tuKy.value = '2000-Q1';
        vm.denKy.value = '2026-Q2';
        await vm.uploadFile();
        assert.ok(vm.lastActionMessage.value?.includes('vượt quá MaxHistory'));
    });

    it('publishAll — bulk draft vẫn tôn trọng chặn CERT, báo rõ kỳ bị chặn', async () => {
        const vm = new Data006A();
        await vm.publishAll();
        assert.ok(vm.lastActionMessage.value?.includes('2024-Q1'));
        assert.ok(vm.lastActionMessage.value?.includes('2024-Q2'));
    });

    it('flagGapPeriods — đánh dấu đúng kỳ trống trên spine', async () => {
        const vm = new Data006A();
        await vm.flagGapPeriods();
        // không throw — verify qua matrix vẫn còn đúng 1 kỳ Trống
        assert.equal(vm.matrix.value.filter((r) => r.validate === 'Trống').length, 1);
    });
});
