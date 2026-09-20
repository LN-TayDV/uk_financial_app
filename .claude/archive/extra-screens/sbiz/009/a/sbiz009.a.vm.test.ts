/**
 * SBIZ009_A — test ViewModel không DOM. Scope: lifecycle, product selection, and every computed
 * that must behave correctly BEFORE `calculate()` runs (no auto-calculation on mount — the brief's
 * explicit "không tự động chạy tất cả mọi calculation khi mở màn hình" rule). `calculate()` itself
 * calls the real Formula Evaluate HTTP endpoint (`postFormulaEvaluate`) — like every other
 * formula-calling VM in this codebase (e.g. cbm/005/a), that network path isn't unit-tested here;
 * it was verified live via the browser instead.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {breakEvenStatusOf, Sbiz009A} from './sbiz009.a.vm';

describe('breakEvenStatusOf — pure status classification', () => {
    it('chưa nhập sản lượng hiện tại (<=0) — trung lập AT_BREAK_EVEN, không phán LOSS/PROFITABLE', () => {
        assert.equal(breakEvenStatusOf(0, 470.59), 'AT_BREAK_EVEN');
        assert.equal(breakEvenStatusOf(-5, 470.59), 'AT_BREAK_EVEN');
    });

    it('sản lượng hiện tại trên điểm hòa vốn — PROFITABLE', () => {
        assert.equal(breakEvenStatusOf(600, 470.59), 'PROFITABLE');
    });

    it('sản lượng hiện tại dưới điểm hòa vốn — LOSS', () => {
        assert.equal(breakEvenStatusOf(300, 470.59), 'LOSS');
    });

    it('sản lượng hiện tại đúng bằng điểm hòa vốn — AT_BREAK_EVEN', () => {
        assert.equal(breakEvenStatusOf(470.59, 470.59), 'AT_BREAK_EVEN');
    });
});

describe('SBIZ009_A — Điểm hòa vốn', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sbiz009A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state ban đầu — chọn sẵn sản phẩm đầu tiên, sản lượng hiện tại = 0, chưa có kết quả', () => {
        const vm = new Sbiz009A();
        assert.equal(vm.selectedProductId.value, vm.products.value[0]?.id);
        assert.equal(vm.currentQuantity.value, 0);
        assert.equal(vm.result.value, null);
        assert.equal(vm.kpiItems.value.length, 0);
        assert.deepEqual(vm.chartOption.value, {});
    });

    it('selectProduct — đổi sản phẩm đang chọn và xoá kết quả cũ', () => {
        const vm = new Sbiz009A();
        vm.selectProduct('does-not-exist');
        assert.equal(vm.selectedProductId.value, 'does-not-exist');
        assert.equal(vm.selectedProduct.value, null);
        assert.equal(vm.result.value, null);
    });

    it('kpiItems — rỗng khi chưa có result', () => {
        const vm = new Sbiz009A();
        assert.deepEqual(vm.kpiItems.value, []);
    });
});
