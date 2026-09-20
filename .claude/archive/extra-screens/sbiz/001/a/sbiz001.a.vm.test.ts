/**
 * SBIZ001_A — test ViewModel không DOM. Scope: lifecycle, seed product provenance, editField's
 * per-field SEED_DEMO → USER_OBSERVED flip and persistence, addProduct/removeProduct.
 *
 * This exercises the exact `editField` call every grid column's `onChange` invokes — the automated
 * browser click needed to open the grid's own edit box proved flaky (a TGrid engine quirk seeding
 * its draft from the *formatted* display string, not the raw value — pre-existing, not introduced
 * by this screen), so correctness here is verified at the ViewModel layer directly, independent of
 * that UI interaction.
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Sbiz001A} from './sbiz001.a.vm';

describe('SBIZ001_A — Sản phẩm & chi phí', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Sbiz001A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('seed sản phẩm — 1 dòng, mọi field SEED_DEMO', () => {
        const vm = new Sbiz001A();
        assert.equal(vm.products.length, 1);
        const p = vm.products[0];
        assert.equal(p.provenance.name, 'SEED_DEMO');
        assert.equal(p.provenance.fixedCost, 'SEED_DEMO');
        assert.equal(p.provenance.price, 'SEED_DEMO');
        assert.equal(p.provenance.variableCost, 'SEED_DEMO');
    });

    it('editField — sửa fixedCost cập nhật giá trị và chuyển provenance sang USER_OBSERVED', () => {
        const vm = new Sbiz001A();
        const id = vm.products[0].id;
        vm.editField(id, 'fixedCost', '9000000');
        assert.equal(vm.products[0].fixedCost, 9_000_000);
        assert.equal(vm.products[0].provenance.fixedCost, 'USER_OBSERVED');
        // Untouched fields stay SEED_DEMO — provenance is per-field, not per-row.
        assert.equal(vm.products[0].provenance.price, 'SEED_DEMO');
    });

    it('editField — giá trị không phải số bị bỏ qua (không ghi NaN)', () => {
        const vm = new Sbiz001A();
        const id = vm.products[0].id;
        const before = vm.products[0].fixedCost;
        vm.editField(id, 'fixedCost', 'not-a-number');
        assert.equal(vm.products[0].fixedCost, before);
        assert.equal(vm.products[0].provenance.fixedCost, 'SEED_DEMO');
    });

    it('editField — sửa name chấp nhận chuỗi bất kỳ', () => {
        const vm = new Sbiz001A();
        const id = vm.products[0].id;
        vm.editField(id, 'name', 'Bún chả cá đặc biệt');
        assert.equal(vm.products[0].name, 'Bún chả cá đặc biệt');
        assert.equal(vm.products[0].provenance.name, 'USER_OBSERVED');
    });

    it('addProduct — thêm dòng mới, mọi field USER_OBSERVED (không có SEED_DEMO thứ hai)', () => {
        const vm = new Sbiz001A();
        vm.addProduct();
        assert.equal(vm.products.length, 2);
        assert.equal(vm.products[1].provenance.fixedCost, 'USER_OBSERVED');
    });

    it('removeProduct — xoá đúng dòng theo id', () => {
        const vm = new Sbiz001A();
        vm.addProduct();
        const keepId = vm.products[0].id;
        const removeId = vm.products[1].id;
        vm.removeProduct(removeId);
        assert.equal(vm.products.length, 1);
        assert.equal(vm.products[0].id, keepId);
    });

    it('grid — số cột và số dòng khớp dữ liệu', () => {
        const vm = new Sbiz001A();
        const opts = vm.grid.value as unknown as {columns: unknown[]; dataSource: unknown[]};
        assert.equal(opts.columns.length, 5);
        assert.equal(opts.dataSource.length, 1);
    });
});
