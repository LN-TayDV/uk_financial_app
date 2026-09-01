/**
 * SYS105_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (period spine 4
 * kỳ, kỳ hiện tại = 2026-Q2 trạng thái THIEU), chọn kỳ + validate Lưu.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';
import {setDialogService} from 'nts.uk.vue.web';

import {Sys105A} from './sys105.a.vm';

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

describe('SYS105_A — Kỳ phân tích & báo cáo', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sys105A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 4 kỳ, kỳ hiện tại 2026-Q2 trạng thái Thiếu', () => {
        const vm = new Sys105A();
        assert.equal(vm.periodSpine.value.length, 4);
        assert.equal(vm.kyHienTai.value, '2026-Q2');
        assert.equal(vm.trangThaiHienTai, 'THIEU');
        assert.equal(vm.trangThaiLabel, 'Thiếu');
    });

    it('selectPeriod — đổi kỳ đang xem, badge trạng thái cập nhật theo', () => {
        const vm = new Sys105A();
        vm.selectPeriod('2025-Q3');
        assert.equal(vm.kyHienTai.value, '2025-Q3');
        assert.equal(vm.trangThaiHienTai, 'DAY_DU');
        assert.equal(vm.trangThaiLabel, 'Đầy đủ');
    });

    it('updateDeadline — cập nhật hạn nộp BCTC năm', () => {
        const vm = new Sys105A();
        vm.updateDeadline('2027-03-31');
        assert.equal(vm.hanNopBCTCNam.value, '2027-03-31');
    });

    it('saveCurrentPeriod — chặn khi kỳ không có trong period spine', async () => {
        const vm = new Sys105A();
        vm.selectPeriod('2099-Q1');
        await vm.saveCurrentPeriod();
        assert.ok(vm.errorMessage.value?.includes('chưa được khởi tạo'));
    });

    it('saveCurrentPeriod — lưu thành công khi kỳ hợp lệ', async () => {
        const vm = new Sys105A();
        vm.selectPeriod('2026-Q1');
        await vm.saveCurrentPeriod();
        assert.equal(vm.errorMessage.value, null);
    });

    it('cancelEdit — khôi phục kỳ hiện tại & hạn nộp về giá trị đã lưu', () => {
        const vm = new Sys105A();
        vm.selectPeriod('2025-Q3');
        vm.updateDeadline('2027-03-31');
        vm.cancelEdit();
        assert.equal(vm.kyHienTai.value, '2026-Q2');
        assert.equal(vm.hanNopBCTCNam.value, null);
    });
});
