/**
 * CFO008_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (canonical BA §10:
 * S0=238,9 tỷ, SGR=7,4%, ROE dự kiến≈19,5%), hành động chính (explainEfn/explainRoeDuKien không
 * throw), và test đối chiếu d (TyLeChiTraCoTuc=60%) PHẢI khớp fn-cfo-009 (cùng batch, chung field d).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo008A} from './cfo008.a.vm';
import {Cfo009A} from '../../009/a/cfo009.a.vm';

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

describe('CFO008_A — Hoạch định tăng trưởng & Dự phóng', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo008A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — canonical BA §10: S0=238,9 tỷ, SGR=7,4%, TangTruongDuKien mặc định 8,2%', () => {
        const vm = new Cfo008A();
        assert.equal(vm.activeTab.value, 'efn');
        assert.equal(vm.s0, 238_900_000_000);
        assert.equal(vm.sgr, 7.4);
        assert.equal(vm.tangTruongDuKien.value, 8.2);
        assert.equal(vm.history.length, 8);
        assert.equal(vm.efn.value, 728_740_560);
        assert.equal(vm.efnDuong.value, true);
        assert.equal(vm.bienDieuChinh.value, 'Vay ngắn hạn bổ sung');
    });

    it('roeDuKien — ≈19,5% từ 3 nhân tố Dupont dự kiến 8,4%×1,47×1,58 (canonical BA §10)', () => {
        const vm = new Cfo008A();
        assert.equal(vm.roeDuKien.value.toFixed(1), '19.5');
    });

    it('explainEfn/explainRoeDuKien — không throw', async () => {
        const vm = new Cfo008A();
        await vm.explainEfn();
        await vm.explainRoeDuKien();
    });

    it('d (TyLeChiTraCoTuc=60%) — PHẢI khớp fn-cfo-009 (cùng batch, chung field d cho SGR/EFN và cổ tức phần dư)', () => {
        const vm008 = new Cfo008A();
        const vm009 = new Cfo009A();
        assert.equal(vm008.d, 60);
        assert.equal(vm008.d, vm009.d);
    });
});
