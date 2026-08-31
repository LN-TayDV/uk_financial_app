/**
 * CF003_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (năm 2022 thiếu
 * dữ liệu — tienDauKy/values đều null), và hành động chính setViewMode (chốt G4 19/07/2026: đổi
 * ViewMode PHẢI giữ nguyên kyBaoCao).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Cf003A} from './cf003.a.vm';

describe('CF003_A — Báo cáo Lưu chuyển Tiền tệ B03', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cf003A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — năm 2022 thiếu dữ liệu (tienDauKy null, luuChuyenThuan/tienCuoiKy null)', () => {
        const vm = new Cf003A();
        assert.equal(vm.isYearMissing('2022'), true);
        assert.equal(vm.tienDauKy.value['2022'], null);
        assert.equal(vm.luuChuyenThuan.value['2022'], null);
        assert.equal(vm.tienCuoiKy.value['2022'], null);
        // Các năm còn lại phải có dữ liệu đầy đủ
        for (const y of ['2023', '2024', '2025', '2026']) {
            assert.equal(vm.isYearMissing(y), false);
            assert.notEqual(vm.tienCuoiKy.value[y], null);
        }
    });

    it('setViewMode — đổi RANGE_5Y → FILING_2COL vẫn giữ nguyên kyBaoCao (chốt G4)', () => {
        const vm = new Cf003A();
        vm.kyBaoCao.value = '2025';
        vm.setViewMode('FILING_2COL');
        assert.equal(vm.viewMode.value, 'FILING_2COL');
        assert.equal(vm.kyBaoCao.value, '2025');
        assert.deepEqual(vm.filingYears.value, ['2025', '2024']);
        assert.deepEqual(vm.displayYears.value, ['2025', '2024']);

        vm.setViewMode('RANGE_5Y');
        assert.equal(vm.kyBaoCao.value, '2025', 'kyBaoCao không được đổi khi chuyển view mode');
        assert.deepEqual(vm.displayYears.value, vm.years);
    });
});
