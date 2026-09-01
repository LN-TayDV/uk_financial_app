/**
 * CFO009_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (canonical BA §10:
 * k=Re=12,825% từ fn-cfo-101 — KHÔNG phải WACC, Gordon P0≈40.895 ₫/CP), hành động chính
 * (validateSoLuongMuaLai chặn vượt trần 30%, xacNhanDuDieuKien chỉ cho phép khi đủ VB-16), và test
 * đối chiếu d (TyLeChiTraCoTuc=60%) PHẢI khớp fn-cfo-008 (cùng batch, chung field d).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Cfo009A} from './cfo009.a.vm';
import {Cfo008A} from '../../008/a/cfo008.a.vm';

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

describe('CFO009_A — Cổ tức, Mua lại cổ phần & Phát hành chứng khoán', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo009A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — canonical BA §10: k=Re=12,825% (KHÔNG phải WACC), Gordon P0≈40.895 ₫/CP', () => {
        const vm = new Cfo009A();
        assert.equal(vm.activeTab.value, 'co-tuc');
        assert.equal(vm.lnst, 19_600_000_000);
        assert.equal(vm.k, 12.825);
        assert.equal(vm.gordonHopLe.value, true);
        assert.equal(Math.round(vm.giaThamChieu.value!), 40895);
    });

    it('coTucPhanDu (residual) — max(0, LNST − NhuCauVCSHDuAn) = 7,6 tỷ, lệch chính sách d=60%', () => {
        const vm = new Cfo009A();
        assert.equal(vm.coTucPhanDu.value, 7_600_000_000);
        assert.equal(vm.coTucTheoChinhSach.value, 11_760_000_000);
        assert.equal(vm.khacChinhSach.value, true);
    });

    it('validateSoLuongMuaLai — chặn khi nhập vượt trần 30% vốn điều lệ, clamp về mức tối đa', () => {
        const vm = new Cfo009A();
        vm.soLuongCPMuaLai.value = 10_000_000;
        vm.validateSoLuongMuaLai();
        assert.ok(vm.errorMessage.value);
        assert.equal(vm.soLuongCPMuaLai.value, 5_880_000);
    });

    it('xacNhanDuDieuKien — chặn khi VB-16 chưa tick đủ 4 điều kiện, cho phép khi đã đủ', () => {
        const vm = new Cfo009A();
        vm.xacNhanDuDieuKien();
        assert.equal(vm.dieuKienDaXacNhan.value, false);

        vm.dieuKienVB16.value = vm.dieuKienVB16.value.map((c) => ({...c, checked: true}));
        vm.xacNhanDuDieuKien();
        assert.equal(vm.dieuKienDaXacNhan.value, true);
        assert.equal(vm.modalOpen.value, false);
    });

    it('explain — không throw', async () => {
        const vm = new Cfo009A();
        await vm.explain();
    });

    it('d (TyLeChiTraCoTuc=60%) — PHẢI khớp fn-cfo-008 (cùng batch, chung field d cho SGR/EFN và cổ tức phần dư)', () => {
        const vm009 = new Cfo009A();
        const vm008 = new Cfo008A();
        assert.equal(vm009.d, 60);
        assert.equal(vm009.d, vm008.d);
    });
});
