/**
 * DATA004_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (AR/AP bucket
 * aging tính động từ asOf), và cross-check tổng "Còn nợ" hợp lệ PHẢI khớp field AR/AP phẳng ở
 * `view/data/002/a/data002.a.vm.ts` (kỳ 2026-Q2, theo comment đầu file data004.a.vm.ts).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Data002A} from '../../002/a/data002.a.vm';
import {Data004A} from './data004.a.vm';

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

describe('DATA004_A — Công nợ mở (Phải thu / Phải trả)', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Data004A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — tab AR mặc định, 6 dòng (5 hợp lệ + 1 lỗi V-AR-01)', () => {
        const vm = new Data004A();
        assert.equal(vm.activeTab.value, 'AR');
        assert.equal(vm.soDong.value, 6);
        assert.equal(vm.soLoiValidate.value, 1);
        assert.equal(vm.errorRows.value[0].loiValidate, 'V-AR-01');
    });

    it('cross-check — tổng AR/AP hợp lệ PHẢI khớp field AR/AP phẳng ở DATA002_A (kỳ 2026-Q2)', () => {
        const arApVm = new Data004A();
        const bctcVm = new Data002A();
        const arFlat = bctcVm.flatRows.value.find((r) => r.code === 'AR')?.giaTri;
        const apFlat = bctcVm.flatRows.value.find((r) => r.code === 'AP')?.giaTri;

        assert.equal(arApVm.tongMo.value, arFlat);
        arApVm.setTab('AP');
        assert.equal(arApVm.tongMo.value, apFlat);
    });

    it('bucket aging tính động từ asOf — dòng quá hạn > 90 ngày rơi vào PD90P', () => {
        const vm = new Data004A();
        const overdueOldest = vm.arRows.value.find((r) => r.invoiceId === 'INV-AR-2026-075');
        assert.equal(overdueOldest?.bucketId, 'PD90P');
    });

    it('setTab — chuyển AR/AP, đổi luôn currentRows', () => {
        const vm = new Data004A();
        const arCount = vm.currentRows.value.length;
        vm.setTab('AP');
        assert.equal(vm.activeTab.value, 'AP');
        assert.equal(vm.currentRows.value.length, 4);
        assert.notEqual(vm.currentRows.value.length, arCount);
    });

    it('exportErrorRows — không throw khi có dòng lỗi (client-side blob)', () => {
        const vm = new Data004A();
        assert.doesNotThrow(() => vm.exportErrorRows());
    });
});
