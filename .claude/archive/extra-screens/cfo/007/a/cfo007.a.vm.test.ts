/**
 * CFO007_A — test ViewModel không DOM (P4). Scope: lifecycle, state mock ban đầu (8 chỉ tiêu,
 * canonical BA §10: ROE=18,5%/Z″=2,71, trend điểm xếp hạng tổng thể 8Q Δ P52→P68 +16 điểm), và
 * hành động chính (thêm/xoá đối thủ tự khai — PEER_SET).
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {runScreenModelLifecycle} from '@common/screen';

import {Cfo007A} from './cfo007.a.vm';

describe('CFO007_A — So sánh ngành & Benchmark đối thủ', () => {
    it('lifecycle init/mount/destroy không throw', async () => {
        const vm = new Cfo007A();
        const log = await runScreenModelLifecycle(vm);
        assert.deepEqual(log, ['init', 'mount', 'unmounted', 'destroy']);
    });

    it('state mock ban đầu — 8 chỉ tiêu, canonical ROE=18,5% (fn-cfo-001), Z″=2,71 (fn-cfo-002)', () => {
        const vm = new Cfo007A();
        assert.equal(vm.nganh.value, 'C10');
        assert.equal(vm.nhomSoSanh.value, 'INDUSTRY_MEDIAN');
        assert.equal(vm.metrics.value.length, 8);
        assert.equal(vm.mauNganhNho.value, false);
        assert.equal(vm.metrics.value.find((m) => m.id === 'roe')?.giaTriCongTy, 18.5);
        assert.equal(vm.metrics.value.find((m) => m.id === 'zScore')?.giaTriCongTy, 2.71);
    });

    it('trend điểm xếp hạng tổng thể 8Q — canonical Δ P52→P68 (+16 điểm, BA §10)', () => {
        const vm = new Cfo007A();
        assert.equal(vm.trendStart, 52);
        assert.equal(vm.trendEnd, 68);
        assert.equal(vm.trendDelta, 16);
    });

    it('themDoiThu/xoaDoiThu — thêm rồi xoá đối thủ tự khai không throw', () => {
        const vm = new Cfo007A();
        vm.newPeerName.value = 'Công ty CP Đối thủ A';
        vm.themDoiThu();
        assert.deepEqual(vm.peerList.value, ['Công ty CP Đối thủ A']);
        assert.equal(vm.newPeerName.value, '');

        vm.xoaDoiThu('Công ty CP Đối thủ A');
        assert.deepEqual(vm.peerList.value, []);
    });
});
