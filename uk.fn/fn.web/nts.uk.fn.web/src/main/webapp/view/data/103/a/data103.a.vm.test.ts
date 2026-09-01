/**
 * DATA103_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (ngưỡng stale
 * khớp SPEC §5), và hành động lưu/khôi phục/gửi email thử.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data103A} from './data103.a.vm';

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

describe('DATA103_A — Ngưỡng stale & cảnh báo thiếu field', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data103A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — khớp SPEC §5 (BCTC 30, NH 2, AR/AP 3)', () => {
        const vm = new Data103A();
        assert.equal(vm.form.value.soNgayStaleBctc, 30);
        assert.equal(vm.form.value.soNgayStaleBank, 2);
        assert.equal(vm.form.value.soNgayStaleArAp, 3);
    });

    it('saveThresholds — chặn khi số ngày stale < 1', async () => {
        const vm = new Data103A();
        vm.form.value = {...vm.form.value, soNgayStaleBank: 0};
        await vm.saveThresholds();
        assert.ok(vm.errorMessage.value?.includes('>= 1') || vm.errorMessage.value?.includes('≥ 1'));
    });

    it('saveThresholds — chặn khi email cảnh báo sai định dạng', async () => {
        const vm = new Data103A();
        vm.form.value = {...vm.form.value, emailCanhBao: 'khong-hop-le'};
        await vm.saveThresholds();
        assert.ok(vm.errorMessage.value?.includes('Email'));
    });

    it('saveThresholds — lưu thành công khi input hợp lệ', async () => {
        const vm = new Data103A();
        vm.form.value = {...vm.form.value, soNgayStaleBank: 5};
        await vm.saveThresholds();
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancelEdit — khôi phục về snapshot đã lưu gần nhất', async () => {
        const vm = new Data103A();
        await vm.saveThresholds(); // chốt snapshot mặc định
        vm.form.value = {...vm.form.value, soNgayStaleBank: 99};
        vm.cancelEdit();
        assert.equal(vm.form.value.soNgayStaleBank, 2);
    });

    it('sendTestEmail — chặn khi email sai định dạng trước khi gửi', async () => {
        const vm = new Data103A();
        vm.form.value = {...vm.form.value, emailCanhBao: 'sai'};
        await vm.sendTestEmail();
        assert.ok(vm.errorMessage.value?.includes('Email'));
        assert.equal(vm.testEmailSending.value, false);
    });
});
